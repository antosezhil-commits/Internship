import React from 'react';

const RecommendationCard = ({ internship, rank }) => {
  const getMatchColor = (score) => {
    if (score >= 80) return '#4CAF50'; // Green
    if (score >= 60) return '#FF9800'; // Orange
    if (score >= 40) return '#2196F3'; // Blue
    return '#9E9E9E'; // Gray
  };

  const getMatchLabel = (score) => {
    if (score >= 80) return 'Excellent Match';
    if (score >= 60) return 'Good Match';
    if (score >= 40) return 'Fair Match';
    return 'Basic Match';
  };

  return (
    <div className="recommendation-card">
      <div className="card-header">
        <div className="rank-badge">
          <span className="rank-number">#{rank}</span>
        </div>
        <div className="match-score">
          <div 
            className="score-circle"
            style={{ backgroundColor: getMatchColor(internship.matchScore) }}
          >
            <span className="score-text">{internship.matchScore}%</span>
          </div>
          <span className="match-label">{getMatchLabel(internship.matchScore)}</span>
        </div>
      </div>

      <div className="card-content">
        <h3 className="internship-title">{internship.title}</h3>
        <p className="company-name">🏢 {internship.company}</p>
        
        <div className="internship-details">
          <div className="detail-item">
            <span className="detail-icon">📍</span>
            <span className="detail-text">{internship.location}</span>
          </div>
          
          <div className="detail-item">
            <span className="detail-icon">🏷️</span>
            <span className="detail-text">{internship.sector}</span>
          </div>
          
          <div className="detail-item">
            <span className="detail-icon">⏱️</span>
            <span className="detail-text">{internship.duration}</span>
          </div>
          
          <div className="detail-item">
            <span className="detail-icon">💰</span>
            <span className="detail-text">{internship.stipend}</span>
          </div>
        </div>

        <div className="description-section">
          <h4>📋 Description</h4>
          <p className="description-text">{internship.description}</p>
        </div>

        {internship.matchingSkills && internship.matchingSkills.length > 0 && (
          <div className="matching-skills-section">
            <h4>✅ Your Matching Skills</h4>
            <div className="skills-tags">
              {internship.matchingSkills.map((skill, index) => (
                <span key={index} className="skill-tag">
                  {skill}
                </span>
              ))}
            </div>
          </div>
        )}

        <div className="requirements-section">
          <h4>📝 Requirements</h4>
          <p className="requirements-text">{internship.requirements}</p>
        </div>

        {internship.recommendationReason && (
          <div className="recommendation-reason">
            <h4>💡 Why This Match?</h4>
            <p className="reason-text">{internship.recommendationReason}</p>
          </div>
        )}
      </div>

      <div className="card-actions">
        <button className="apply-btn">
          📝 Apply Now
        </button>
        <button className="save-btn">
          💾 Save for Later
        </button>
      </div>
    </div>
  );
};

const RecommendationsList = ({ recommendations, candidateName, onNewSearch }) => {
  if (!recommendations || recommendations.length === 0) {
    return (
      <div className="no-recommendations">
        <div className="no-recommendations-icon">🔍</div>
        <h3>No Recommendations Found</h3>
        <p>We couldn't find any matching internships based on your profile. Try adjusting your preferences or skills.</p>
      </div>
    );
  }

  return (
    <div className="recommendations-container">
      <div className="recommendations-header">
        <h2>🎯 Your Personalized Recommendations</h2>
        <p>Hi {candidateName}! Here are the best internship matches for you:</p>
      </div>

      <div className="recommendations-stats">
        <div className="stat-item">
          <span className="stat-number">{recommendations.length}</span>
          <span className="stat-label">Recommendations</span>
        </div>
        <div className="stat-item">
          <span className="stat-number">
            {Math.round(recommendations.reduce((sum, rec) => sum + rec.matchScore, 0) / recommendations.length)}%
          </span>
          <span className="stat-label">Avg. Match</span>
        </div>
      </div>

      <div className="recommendations-grid">
        {recommendations.map((internship, index) => (
          <RecommendationCard
            key={internship.id}
            internship={internship}
            rank={index + 1}
          />
        ))}
      </div>

      <div className="recommendations-footer">
        <p className="footer-text">
          💡 <strong>Tip:</strong> Apply to multiple internships to increase your chances of selection!
        </p>
        <button className="new-search-btn" onClick={onNewSearch}>
          🔄 Search Again
        </button>
      </div>
    </div>
  );
};

export default RecommendationsList;
