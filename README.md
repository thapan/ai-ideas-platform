# AI Ideas Hub - Discovery & Prototyping Platform

A full-stack web application for discovering AI ideas from online discussions, validating them with AI, and generating prototypes.

## 🚀 Features

### Core Functionality
- **AI-Powered Discovery**: Automatically discover AI ideas from Reddit, Hacker News, and Product Hunt
- **Smart Validation**: AI analyzes feasibility, finds similar solutions, and calculates confidence scores
- **Prototype Generation**: Generate detailed prototype specifications with features, tech stack, and wireframes
- **Project Outlines**: Create comprehensive development plans with phases, timelines, and success metrics

### Pages & Components
- **Dashboard**: Overview with stats, recent discoveries, and category breakdown
- **Discover**: AI-powered idea discovery with country/region and category filters
- **Ideas**: Browse all discovered ideas with search, filtering, and sorting
- **Idea Detail**: Full idea view with voting, AI generation tools, and similar solutions
- **Prototypes**: List of all generated prototypes with links to original ideas

### AI Integration Points
1. **Idea Discovery**: 3 LLM calls per idea for search, feasibility analysis, and validation
2. **Project Outline Generation**: Structured development plans in markdown format
3. **Prototype Generation**: Complete prototype specifications with technical details

## 🛠 Tech Stack

### Frontend
- **React 18** with TypeScript
- **Tailwind CSS** + **shadcn/ui** components
- **React Query** for data fetching and caching
- **Framer Motion** for smooth animations
- **React Router** for navigation
- **Lucide React** for icons

### Backend (Mock API)
- Mock API service with realistic data
- Simulated AI processing with delays
- Ready for integration with real backend (Node.js/Express, Python/FastAPI, or Supabase)

## 📊 Database Schema

### Core Entities
- **Idea**: title, description, category, source info, scores, status, tags, similar solutions
- **Prototype**: idea reference, features, tech stack, wireframes, feasibility analysis
- **Comment**: threaded comments for ideas and prototypes
- **ScrapingSession**: discovery session tracking with status and results

## 🎨 UI/UX Features

- **Gradient Backgrounds**: Beautiful indigo-purple-pink gradients
- **Color-Coded Elements**: Categories, priorities, confidence scores with intuitive colors
- **Responsive Design**: Mobile and desktop optimized
- **Loading States**: Smooth loading animations for all AI operations
- **Progress Tracking**: Real-time discovery progress with step-by-step logs
- **Interactive Voting**: Real-time upvote/downvote functionality

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd ai-ideas-platform
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start development server**
   ```bash
   npm run dev
   ```

4. **Open in browser**
   ```
   http://localhost:5173
   ```

### Build for Production
```bash
npm run build
npm run preview
```

## 🔧 Configuration

### Environment Variables
Create a `.env` file for production configuration:
```env
VITE_API_BASE_URL=your-backend-url
VITE_AI_API_KEY=your-ai-api-key
```

### Backend Integration
The current implementation uses a mock API service. To integrate with a real backend:

1. Replace the mock API in `src/api/index.ts`
2. Update the API endpoints to match your backend
3. Configure authentication if needed
4. Set up real AI service integration (OpenAI, Anthropic, etc.)

## 📱 Pages Overview

### Dashboard (`/`)
- Total ideas, prototypes, and production-ready count
- Recent discoveries with voting
- Category breakdown visualization
- Quick action to start discovery

### Discover (`/discover`)
- Country/region selector (Global, India, US, UK, China, Japan, Brazil, Germany, France, Nigeria, Australia)
- Category filter with icons
- Real-time discovery progress
- Results display with success metrics

### Ideas (`/ideas`)
- Search by title/description
- Category filtering with icons
- Sort by recent, popular, or feasibility
- Idea cards with key information and voting

### Idea Detail (`/ideas/:id`)
- Complete idea information with metadata
- Upvote/downvote functionality
- Similar solutions with clickable URLs
- AI-powered project outline generation
- AI-powered prototype generation
- Tabbed interface for different tools

### Prototypes (`/prototypes`)
- List of all generated prototypes
- Features, tech stack, and effort estimation
- Links back to original ideas
- Rating and review system

## 🎯 Key Features Implemented

### AI Discovery Process
1. **Search & Extract**: Find discussions about AI problems
2. **Feasibility Analysis**: Rate 0-10 + find similar solutions
3. **Validation**: Calculate confidence scores and priority levels
4. **Management**: Generate actionable next steps

### Color-Coded System
- **Confidence Scores**: Green (>70%), Yellow (40-70%), Red (<40%)
- **Priority Levels**: High (red), Medium (orange), Low (green)
- **Status Badges**: Discovered (blue), Analyzing (yellow), Prototype Ready (green), Production Ready (purple)
- **Categories**: Each category has unique icon and color

### Responsive Design
- Mobile-first approach
- Flexible grid layouts
- Touch-friendly interactions
- Optimized for all screen sizes

## 🔮 Future Enhancements

- Real AI integration with OpenAI/Anthropic APIs
- User authentication and personalization
- Real-time collaboration features
- Advanced analytics and insights
- Integration with development tools
- Community features and discussions

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📞 Support

For questions or support, please open an issue in the GitHub repository.