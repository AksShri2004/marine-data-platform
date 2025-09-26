from flask import Flask, request, jsonify, render_template, send_from_directory
from werkzeug.utils import secure_filename
import pandas as pd
import json
import os
from datetime import datetime
import difflib
from Bio import SeqIO
from io import StringIO
import plotly.graph_objs as go
import plotly.utils
import base64
from PIL import Image

app = Flask(__name__)
app.config['UPLOAD_FOLDER'] = 'data/ingested'
app.config['MAX_CONTENT_LENGTH'] = 16 * 1024 * 1024  # 16MB max file size

# Ensure directories exist
os.makedirs('data/ingested', exist_ok=True)
os.makedirs('static', exist_ok=True)

def save_metadata(filename, datatype, location_hint=None):
    """Save metadata for uploaded files"""
    metadata = {
        "filename": filename,
        "datatype": datatype,
        "uploader": "demo",
        "uploaded_at": datetime.now().isoformat(),
        "location_hint": location_hint
    }
    
    metadata_file = f"data/ingested/{filename}_metadata.json"
    with open(metadata_file, 'w') as f:
        json.dump(metadata, f, indent=2)
    
    return metadata

def classify_otolith(filename):
    """Simple filename-based otolith classification"""
    filename_lower = filename.lower()
    
    if 'sardinella' in filename_lower:
        return {"species": "Sardinella_longiceps", "confidence": 95.2}
    elif 'thunnus' in filename_lower:
        return {"species": "Thunnus_albacares", "confidence": 92.8}
    else:
        return {"species": "Unknown", "confidence": 45.0}

def match_edna_sequences(fasta_content):
    """Match eDNA sequences against reference database"""
    # Load reference sequences
    reference_file = 'data/reference_barcodes.fasta'
    reference_seqs = {}
    
    try:
        for record in SeqIO.parse(reference_file, "fasta"):
            reference_seqs[record.id] = str(record.seq)
    except FileNotFoundError:
        return {"error": "Reference database not found"}
    
    # Parse uploaded sequences
    matches = []
    fasta_io = StringIO(fasta_content)
    
    for record in SeqIO.parse(fasta_io, "fasta"):
        sample_seq = str(record.seq)
        best_match = None
        best_identity = 0
        
        for ref_name, ref_seq in reference_seqs.items():
            # Calculate sequence similarity
            similarity = difflib.SequenceMatcher(None, sample_seq, ref_seq).ratio()
            identity_percent = similarity * 100
            
            if identity_percent > best_identity:
                best_identity = identity_percent
                best_match = ref_name
        
        matches.append({
            "sample_id": record.id,
            "matched_species": best_match,
            "identity_percent": round(best_identity, 1)
        })
    
    return {"matches": matches}

@app.route('/')
def dashboard():
    return render_template('dashboard.html')

@app.route('/upload/ocean', methods=['POST'])
def upload_ocean():
    if 'file' not in request.files:
        return jsonify({"error": "No file provided"}), 400
    
    file = request.files['file']
    if file.filename == '':
        return jsonify({"error": "No file selected"}), 400
    
    try:
        # Read and validate CSV
        df = pd.read_csv(file)
        required_columns = ['date', 'latitude', 'longitude', 'depth_m', 'temperature_c', 'salinity', 'oxygen_mgL']
        
        if not all(col in df.columns for col in required_columns):
            return jsonify({"error": "Missing required columns"}), 400
        
        # Save file
        timestamp = datetime.now().strftime("%Y%m%d_%H%M%S")
        filename = f"{timestamp}_{secure_filename(file.filename)}"
        filepath = os.path.join(app.config['UPLOAD_FOLDER'], filename)
        df.to_csv(filepath, index=False)
        
        # Save metadata
        location_hint = f"{df['latitude'].iloc[0]},{df['longitude'].iloc[0]}" if len(df) > 0 else None
        save_metadata(filename, "ocean/csv", location_hint)
        
        # Generate preview and stats
        preview = df.head().to_dict('records')
        stats = {
            "min_temp": float(df['temperature_c'].min()),
            "max_temp": float(df['temperature_c'].max()),
            "avg_temp": float(df['temperature_c'].mean()),
            "record_count": len(df)
        }
        
        return jsonify({
            "success": True,
            "filename": filename,
            "preview": preview,
            "stats": stats
        })
        
    except Exception as e:
        return jsonify({"error": str(e)}), 500

@app.route('/upload/fish', methods=['POST'])
def upload_fish():
    if 'file' not in request.files:
        return jsonify({"error": "No file provided"}), 400
    
    file = request.files['file']
    if file.filename == '':
        return jsonify({"error": "No file selected"}), 400
    
    try:
        # Read and validate CSV
        df = pd.read_csv(file)
        required_columns = ['sample_id', 'date', 'latitude', 'longitude', 'species', 'abundance']
        
        if not all(col in df.columns for col in required_columns):
            return jsonify({"error": "Missing required columns"}), 400
        
        # Save file
        timestamp = datetime.now().strftime("%Y%m%d_%H%M%S")
        filename = f"{timestamp}_{secure_filename(file.filename)}"
        filepath = os.path.join(app.config['UPLOAD_FOLDER'], filename)
        df.to_csv(filepath, index=False)
        
        # Save metadata
        location_hint = f"{df['latitude'].iloc[0]},{df['longitude'].iloc[0]}" if len(df) > 0 else None
        save_metadata(filename, "fish/csv", location_hint)
        
        # Generate preview and stats
        preview = df.head().to_dict('records')
        species_list = df['species'].unique().tolist()
        
        return jsonify({
            "success": True,
            "filename": filename,
            "preview": preview,
            "species_found": species_list,
            "total_samples": len(df)
        })
        
    except Exception as e:
        return jsonify({"error": str(e)}), 500

@app.route('/upload/otolith', methods=['POST'])
def upload_otolith():
    if 'file' not in request.files:
        return jsonify({"error": "No file provided"}), 400
    
    file = request.files['file']
    if file.filename == '':
        return jsonify({"error": "No file selected"}), 400
    
    try:
        # Save image
        timestamp = datetime.now().strftime("%Y%m%d_%H%M%S")
        filename = f"{timestamp}_{secure_filename(file.filename)}"
        filepath = os.path.join(app.config['UPLOAD_FOLDER'], filename)
        file.save(filepath)
        
        # Save metadata
        save_metadata(filename, "otolith/image")
        
        # Classify otolith
        prediction = classify_otolith(file.filename)
        
        return jsonify({
            "success": True,
            "filename": filename,
            "prediction": prediction
        })
        
    except Exception as e:
        return jsonify({"error": str(e)}), 500

@app.route('/upload/edna', methods=['POST'])
def upload_edna():
    if 'file' not in request.files:
        return jsonify({"error": "No file provided"}), 400
    
    file = request.files['file']
    if file.filename == '':
        return jsonify({"error": "No file selected"}), 400
    
    try:
        # Read FASTA content
        fasta_content = file.read().decode('utf-8')
        
        # Save file
        timestamp = datetime.now().strftime("%Y%m%d_%H%M%S")
        filename = f"{timestamp}_{secure_filename(file.filename)}"
        filepath = os.path.join(app.config['UPLOAD_FOLDER'], filename)
        with open(filepath, 'w') as f:
            f.write(fasta_content)
        
        # Save metadata
        save_metadata(filename, "edna/fasta")
        
        # Match sequences
        matches = match_edna_sequences(fasta_content)
        
        return jsonify({
            "success": True,
            "filename": filename,
            "matches": matches
        })
        
    except Exception as e:
        return jsonify({"error": str(e)}), 500

@app.route('/api/species_trend')
def species_trend():
    species = request.args.get('species')
    if not species:
        return jsonify({"error": "Species parameter required"}), 400
    
    try:
        # Load fish survey data
        fish_data = pd.read_csv('data/fish_survey.csv')
        
        # Filter by species
        species_data = fish_data[fish_data['species'] == species]
        
        if species_data.empty:
            return jsonify({"error": f"No data found for species: {species}"}), 404
        
        # Convert date and sort
        species_data['date'] = pd.to_datetime(species_data['date'])
        species_data = species_data.sort_values('date')
        
        # Create trend data
        trend_data = {
            "species": species,
            "data_points": [
                {
                    "date": row['date'].strftime('%Y-%m-%d'),
                    "abundance": int(row['abundance']),
                    "location": f"{row['latitude']}, {row['longitude']}"
                }
                for _, row in species_data.iterrows()
            ]
        }
        
        return jsonify(trend_data)
        
    except Exception as e:
        return jsonify({"error": str(e)}), 500

@app.route('/chat', methods=['POST'])
def chat():
    data = request.get_json()
    message = data.get('message', '').lower()
    
    try:
        # Simple intent recognition
        if 'trend' in message or 'show' in message:
            # Extract species name
            species_keywords = ['sardinella_longiceps', 'thunnus_albacares', 'sardinella', 'thunnus']
            found_species = None
            
            for keyword in species_keywords:
                if keyword in message:
                    if keyword in ['sardinella', 'sardinella_longiceps']:
                        found_species = 'Sardinella_longiceps'
                    elif keyword in ['thunnus', 'thunnus_albacares']:
                        found_species = 'Thunnus_albacares'
                    break
            
            if found_species:
                # Get trend data
                trend_response = species_trend()
                if trend_response.status_code == 200:
                    trend_data = trend_response.get_json()
                    return jsonify({
                        "response": f"Found {len(trend_data['data_points'])} data points for {found_species}. Latest abundance: {trend_data['data_points'][-1]['abundance']} individuals.",
                        "data": trend_data,
                        "chart_url": f"/api/species_trend?species={found_species}"
                    })
                else:
                    return jsonify({"response": f"No trend data available for {found_species}"})
            else:
                return jsonify({"response": "Please specify a species name (e.g., 'Show me Sardinella_longiceps trend')"})
        
        elif 'otolith' in message:
            return jsonify({
                "response": "To identify an otolith, please upload an image using the Otolith Upload form. I can identify Sardinella and Thunnus species from otolith images."
            })
        
        elif 'edna' in message or 'fasta' in message:
            return jsonify({
                "response": "To match eDNA sequences, please upload a FASTA file using the eDNA Upload form. I'll compare your sequences against our reference database."
            })
        
        elif 'help' in message:
            return jsonify({
                "response": "I can help you with:\n• 'Show me [species] trend' - Display abundance trends\n• Upload otolith images for species identification\n• Upload eDNA FASTA files for sequence matching\n• Upload ocean and fish survey data for analysis"
            })
        
        else:
            return jsonify({
                "response": "I didn't understand that. Try asking about species trends, uploading data files, or type 'help' for more options."
            })
            
    except Exception as e:
        return jsonify({"response": f"Sorry, I encountered an error: {str(e)}"})

if __name__ == '__main__':
    app.run(debug=True)
