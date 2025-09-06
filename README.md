# PM Internship Recommendation Engine

An AI-powered recommendation engine designed to help diverse candidates from across India find the most suitable internship opportunities. Built specifically for the PM Internship Scheme to empower first-generation learners and students from rural areas, tribal districts, urban slums, and remote colleges.

## 🎯 Features

- **Personalized Matching**: AI-powered algorithm that matches candidates with internships based on skills, education level, location preferences, and sector interests
- **Pre-loaded Dataset**: Comprehensive internship database ready for immediate recommendations
- **Mobile-First Design**: Responsive design optimized for mobile devices and low-digital literacy users
- **Accessibility Focused**: Intuitive interface with clear visual cues and minimal text
- **Real-time Recommendations**: Get 3-5 most relevant internship suggestions instantly
- **Comprehensive Profile**: Capture education level, skills, sector interests, and location preferences

## 🚀 Getting Started

### Prerequisites

- Node.js (version 14 or higher)
- npm or yarn package manager

### Installation

1. Clone the repository or navigate to the project directory
2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm start
   ```

4. Open [http://localhost:3000](http://localhost:3000) to view the application

## 📱 Usage

### For Candidates

1. **Fill Your Profile**: Complete the candidate profile form with:
   - Personal information (name, email, phone)
   - Education level
   - Skills (select from available options)
   - Sector interests
   - Preferred location
   - Additional information

2. **Get Recommendations**: Click "Get My Recommendations" to receive personalized internship suggestions

3. **Review Results**: View detailed internship cards with:
   - Match percentage and ranking
   - Company details and location
   - Duration and stipend information
   - Required skills and qualifications
   - Personalized recommendation reasons

### For Administrators

1. **Add New Internships**: Use the `addInternshipData` function in `dataParser.js` to add new internship opportunities
2. **Data Structure**: Each internship should follow this format:
   ```javascript
   {
     id: uniqueId,
     title: "Internship Title",
     company: "Company Name",
     location: "City Name",
     sector: "Industry Sector",
     educationLevel: "Graduate/Undergraduate/Post Graduate",
     skills: ["Skill1", "Skill2", "Skill3"],
     duration: "Duration (e.g., 3 months)",
     stipend: "Stipend amount",
     description: "Detailed description",
     requirements: "Required qualifications"
   }
   ```

## 🏗️ Architecture

### Components

- **App.js**: Main application component with state management
- **ProfileForm.js**: Candidate input form with validation
- **RecommendationCard.js**: Display component for internship recommendations
- **dataParser.js**: Excel file parsing and data management utilities
- **recommendationLogic.js**: Core matching algorithm and scoring system
- **styles.css**: Responsive CSS with mobile-first approach

### Recommendation Algorithm

The matching algorithm uses weighted scoring across multiple factors:

- **Education Level (30%)**: Direct match with internship requirements
- **Skills Matching (40%)**: Percentage of candidate skills matching internship requirements
- **Location Preference (20%)**: Exact or partial location match
- **Sector Interest (10%)**: Alignment with candidate's sector preferences

## 🎨 Design Principles

- **Mobile-First**: Optimized for smartphone usage
- **Accessibility**: High contrast, clear typography, intuitive navigation
- **Low Digital Literacy**: Minimal text, visual cues, simple interactions
- **Inclusive Design**: Supports diverse user backgrounds and technical capabilities

## 📊 Sample Data

The application includes sample internship data across various sectors:
- Technology (Software Development, Data Analysis)
- Marketing (Digital Marketing, Content Writing)
- Design (Graphic Design)
- Finance (Financial Analysis)
- Human Resources
- Sales

## 🔧 Customization

### Adding New Skills
Update the `sampleInternshipData` in `dataParser.js` to include new skills in the skills array.

### Modifying Algorithm
Adjust weights in `calculateMatchScore` function in `recommendationLogic.js`.

### Styling Changes
Modify `styles.css` for visual customizations while maintaining accessibility standards.

## 🌟 Key Benefits

- **Reduces Application Misalignment**: Precise matching reduces irrelevant applications
- **Empowers First-Generation Learners**: Simple interface for users with limited digital exposure
- **Simplifies Discovery Process**: One-click recommendations instead of manual searching
- **Increases Placement Success**: Better matches lead to higher success rates
- **Supports Regional Diversity**: Works across different locations and educational backgrounds

## 🛠️ Technical Stack

- **Frontend**: React 19.1.1
- **Styling**: CSS3 with responsive design
- **Data Processing**: XLSX library for Excel file parsing
- **Build Tool**: Create React App
- **Package Manager**: npm

## 📱 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## 🤝 Contributing

This project is designed for the PM Internship Scheme. For contributions or modifications, please ensure:

1. Maintain accessibility standards
2. Test on mobile devices
3. Consider low-digital literacy users
4. Preserve the inclusive design principles

## 📄 License

Built for the PM Internship Scheme - Empowering India's youth through accessible technology.

---

**Built with ❤️ for first-generation learners across India 🇮🇳**