# Marine Data Platform MVP

An AI-enabled unified marine data platform built with Next.js that integrates oceanographic data, fish surveys, otolith images, and eDNA sequences for comprehensive marine ecosystem analysis.

## 🚀 Quick Start

### Prerequisites

- **Node.js** (version 18 or higher)
- **npm** or **yarn** package manager
- Modern web browser (Chrome, Firefox, Safari, Edge)

### Installation & Setup

1. **Clone or Download the Project**
   \`\`\`bash
   # If using Git
   git clone <repository-url>
   cd marine-data-platform

   # Or download and extract the ZIP file
   \`\`\`

2. **Install Dependencies**
   \`\`\`bash
   npm install
   # or
   yarn install
   \`\`\`

3. **Run Development Server**
   \`\`\`bash
   npm run dev
   # or
   yarn dev
   \`\`\`

4. **Open in Browser**
   Navigate to `http://localhost:3000`

### Production Build

\`\`\`bash
# Build for production
npm run build

# Start production server
npm run start
\`\`\`

## 🌊 Current Demo Context

The platform loads with the **"Arabian Sea Monsoon Impact Study"** - a realistic marine research scenario that demonstrates:

- **Active Research Files**: Pre-loaded oceanographic datasets, fish survey data, and eDNA sequences
- **Interactive Map**: Arabian Sea region with sampling locations around Kerala coast and Lakshadweep islands
- **Live Data Visualizations**: Species abundance trends, temperature correlations, and biodiversity metrics
- **Search Functionality**: Find specific species, datasets, or research files across the platform

## 🔍 Features & Capabilities

### Data Management
- **File Upload**: Support for CSV, FASTA, and image files
- **Data Validation**: Real-time preview and validation of uploaded datasets
- **Search & Discovery**: Global search across all data types and research files
- **Metadata Tracking**: Automatic cataloging of uploaded files with timestamps

### Visualization & Analysis
- **Interactive Charts**: Species abundance trends, temperature correlations, biodiversity indices
- **Geographic Mapping**: Interactive SVG map with sampling locations and depth contours
- **Real-time Updates**: Dynamic data visualization with hover interactions and detailed tooltips
- **Correlation Analysis**: Cross-dataset analysis tools for identifying patterns

### AI-Powered Features
- **Intelligent Search**: Natural language search across datasets and research files
- **Species Identification**: AI-powered classification from otolith images and eDNA sequences
- **Data Insights**: Automated pattern recognition and trend analysis
- **Research Assistant**: Contextual help and analysis suggestions

### User Interface
- **Responsive Design**: Works seamlessly on desktop, tablet, and mobile devices
- **Dark/Light Mode**: Automatic theme switching based on user preference
- **Modern UI Components**: Built with shadcn/ui and Tailwind CSS for professional appearance
- **Accessibility**: Screen reader support and keyboard navigation

## 🗂️ Project Structure

\`\`\`
marine-data-platform/
├── app/                    # Next.js app directory
│   ├── globals.css        # Global styles and Tailwind configuration
│   ├── layout.tsx         # Root layout component
│   └── page.tsx           # Main dashboard page
├── components/            # React components
│   ├── ui/               # shadcn/ui components (buttons, cards, etc.)
│   ├── data-visualization.tsx    # Charts and graphs
│   ├── real-map.tsx             # Interactive SVG map
│   ├── global-search.tsx        # Search functionality
│   ├── file-upload.tsx          # File upload interface
│   └── chat-interface.tsx       # AI assistant chat
├── data/                  # Sample datasets
│   ├── ocean_sample.csv          # Oceanographic measurements
│   ├── fish_survey.csv           # Fish abundance data
│   ├── reference_barcodes.fasta  # DNA reference sequences
│   └── sample_edna.fasta         # Sample eDNA sequences
├── public/               # Static assets
└── package.json          # Dependencies and scripts
\`\`\`

## 🧪 Demo Data & Testing

The platform includes comprehensive sample data for demonstration:

### Oceanographic Data
- Temperature, salinity, and oxygen measurements from Arabian Sea
- GPS coordinates and depth information
- Temporal data spanning monsoon and post-monsoon periods

### Fish Survey Data
- Species abundance counts for key commercial species
- Sardinella longiceps, Thunnus albacares, Scomber scombrus
- Geographic distribution and seasonal patterns

### eDNA Sequences
- COI barcode sequences for species identification
- Reference database with known species markers
- Sample sequences for matching and analysis

### Research Context
- **Study Area**: Arabian Sea, Kerala coast, Lakshadweep islands
- **Research Focus**: Monsoon impact on marine biodiversity
- **Time Period**: Pre-monsoon, monsoon, and post-monsoon seasons
- **Key Species**: Commercial fish species and their migration patterns

## 🛠️ Technology Stack

- **Framework**: Next.js 14 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS v4
- **UI Components**: shadcn/ui with Radix UI primitives
- **Charts**: Recharts for data visualization
- **Icons**: Lucide React
- **State Management**: React hooks and context
- **Development**: Hot reload, TypeScript checking, ESLint

## 🚀 Deployment Options

### Vercel (Recommended)
\`\`\`bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel
\`\`\`

### Other Platforms
- **Netlify**: Connect GitHub repository for automatic deployments
- **AWS Amplify**: Full-stack deployment with backend integration
- **Docker**: Use the included Dockerfile for containerized deployment

## 🔧 Development

### Available Scripts
- `npm run dev` - Start development server with hot reload
- `npm run build` - Create production build
- `npm run start` - Start production server
- `npm run lint` - Run ESLint for code quality

### Adding New Features
1. **Components**: Add new React components in `/components` directory
2. **Pages**: Create new pages in `/app` directory following Next.js App Router conventions
3. **Styles**: Use Tailwind CSS classes and extend theme in `globals.css`
4. **Data**: Add sample datasets in `/data` directory

### Environment Variables
Create `.env.local` for environment-specific configuration:
\`\`\`bash
# Example environment variables
NEXT_PUBLIC_APP_NAME="Marine Data Platform"
NEXT_PUBLIC_API_URL="http://localhost:3000/api"
\`\`\`

## 📊 Production Roadmap

For production deployment, consider implementing:

### Backend Integration
- **Database**: PostgreSQL or MongoDB for persistent data storage
- **API**: RESTful or GraphQL APIs for data management
- **Authentication**: User accounts and role-based access control
- **File Storage**: Cloud storage for large datasets and images

### Advanced Features
- **Real-time Data**: WebSocket connections for live sensor data
- **Machine Learning**: Advanced models for species classification
- **Collaboration**: Multi-user workspaces and data sharing
- **Integration**: APIs for external marine databases and sensors

### Scalability
- **Cloud Deployment**: AWS, Azure, or GCP for scalable infrastructure
- **CDN**: Content delivery network for global performance
- **Monitoring**: Application performance monitoring and error tracking
- **Security**: Data encryption, secure authentication, and compliance

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🆘 Support

For issues and questions:
1. Check the existing issues in the repository
2. Create a new issue with detailed description
3. Include steps to reproduce any bugs
4. Provide system information (OS, Node.js version, browser)

---

**Built with ❤️ for marine research and conservation**
