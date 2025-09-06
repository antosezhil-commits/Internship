import React, { useState } from 'react';
import ProfileForm from './ProfileForm';
import RecommendationsList from './RecommendationCard';
import { sampleInternshipData } from './dataParser';
import { generatePersonalizedRecommendations, validateCandidateProfile } from './recommendationLogic';
import './styles.css';

function App() {
  const [currentView, setCurrentView] = useState('form'); // 'form' or 'recommendations'
  const [recommendations, setRecommendations] = useState([]);
  const [candidateName, setCandidateName] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const handleFormSubmit = async (formData) => {
    setIsLoading(true);
    setCandidateName(formData.name);
    
    // Simulate API call delay
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    try {
      // Validate candidate profile
      const validation = validateCandidateProfile(formData);
      if (!validation.isValid) {
        alert('Please fill in all required fields: ' + validation.errors.join(', '));
        setIsLoading(false);
        return;
      }

      // Generate recommendations using the sample data
      const personalizedRecommendations = generatePersonalizedRecommendations(formData, sampleInternshipData);
      setRecommendations(personalizedRecommendations);
      setCurrentView('recommendations');
    } catch (error) {
      console.error('Error generating recommendations:', error);
      alert('Sorry, there was an error generating recommendations. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleNewSearch = () => {
    setCurrentView('form');
    setRecommendations([]);
    setCandidateName('');
  };

  const renderLoadingState = () => (
    <div className="main-content">
      <div className="loading-container">
        <div className="loading-spinner"></div>
        <p className="loading-text">Finding the perfect internships for you...</p>
      </div>
    </div>
  );

  const renderFormView = () => (
    <div className="main-content">
      <ProfileForm onSubmit={handleFormSubmit} isLoading={isLoading} />
    </div>
  );

  const renderRecommendationsView = () => (
    <div className="main-content">
      <RecommendationsList 
        recommendations={recommendations} 
        candidateName={candidateName}
        onNewSearch={handleNewSearch}
      />
    </div>
  );

  return (
    <div className="app-container">
      <header className="app-header">
        <h1>PM Internship Recommendation Engine</h1>
        <p>Find your perfect internship opportunity with AI-powered matching</p>
      </header>

      {isLoading ? (
        renderLoadingState()
      ) : (
        <>
          {currentView === 'form' && renderFormView()}
          {currentView === 'recommendations' && renderRecommendationsView()}
        </>
      )}

      <footer className="app-footer">
        <p>Empowering first-generation learners across India 🇮🇳</p>
        <p>Built for the PM Internship Scheme</p>
      </footer>
    </div>
  );
}

export default App;
