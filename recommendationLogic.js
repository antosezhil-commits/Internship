// Recommendation algorithm for matching candidates with internships
export const calculateMatchScore = (candidate, internship) => {
  let score = 0;
  let maxScore = 0;

  // Education level matching (30% weight)
  const educationWeight = 30;
  maxScore += educationWeight;
  if (candidate.educationLevel === internship.educationLevel) {
    score += educationWeight;
  } else if (
    (candidate.educationLevel === 'Graduate' && internship.educationLevel === 'Undergraduate') ||
    (candidate.educationLevel === 'Post Graduate' && (internship.educationLevel === 'Graduate' || internship.educationLevel === 'Undergraduate'))
  ) {
    score += educationWeight * 0.8; // Partial match for higher education
  }

  // Skills matching (40% weight)
  const skillsWeight = 40;
  maxScore += skillsWeight;
  if (candidate.skills && candidate.skills.length > 0) {
    const matchingSkills = candidate.skills.filter(skill => 
      internship.skills.some(internshipSkill => 
        internshipSkill.toLowerCase().includes(skill.toLowerCase()) ||
        skill.toLowerCase().includes(internshipSkill.toLowerCase())
      )
    );
    const skillMatchRatio = matchingSkills.length / candidate.skills.length;
    score += skillsWeight * skillMatchRatio;
  }

  // Location preference (20% weight)
  const locationWeight = 20;
  maxScore += locationWeight;
  if (candidate.preferredLocation && candidate.preferredLocation.toLowerCase() === internship.location.toLowerCase()) {
    score += locationWeight;
  } else if (candidate.preferredLocation && internship.location.toLowerCase().includes(candidate.preferredLocation.toLowerCase())) {
    score += locationWeight * 0.7; // Partial match for city/state
  }

  // Sector interest (10% weight)
  const sectorWeight = 10;
  maxScore += sectorWeight;
  if (candidate.sectorInterests && candidate.sectorInterests.includes(internship.sector)) {
    score += sectorWeight;
  }

  return {
    score: Math.round((score / maxScore) * 100),
    matchingSkills: candidate.skills ? candidate.skills.filter(skill => 
      internship.skills.some(internshipSkill => 
        internshipSkill.toLowerCase().includes(skill.toLowerCase()) ||
        skill.toLowerCase().includes(internshipSkill.toLowerCase())
      )
    ) : []
  };
};

// Main recommendation function
export const getRecommendations = (candidate, internshipData, maxRecommendations = 5) => {
  if (!candidate || !internshipData || internshipData.length === 0) {
    return [];
  }

  // Calculate match scores for all internships
  const scoredInternships = internshipData.map(internship => {
    const matchResult = calculateMatchScore(candidate, internship);
    return {
      ...internship,
      matchScore: matchResult.score,
      matchingSkills: matchResult.matchingSkills
    };
  });

  // Sort by match score (descending) and return top recommendations
  return scoredInternships
    .sort((a, b) => b.matchScore - a.matchScore)
    .slice(0, maxRecommendations)
    .filter(internship => internship.matchScore > 0); // Only return internships with some match
};

// Function to get personalized recommendations based on candidate profile
export const generatePersonalizedRecommendations = (candidate, internshipData) => {
  const recommendations = getRecommendations(candidate, internshipData, 5);
  
  return recommendations.map((internship, index) => ({
    ...internship,
    rank: index + 1,
    recommendationReason: generateRecommendationReason(internship, candidate)
  }));
};

// Generate human-readable reason for recommendation
const generateRecommendationReason = (internship, candidate) => {
  const reasons = [];
  
  if (internship.matchScore >= 80) {
    reasons.push("Excellent match for your profile");
  } else if (internship.matchScore >= 60) {
    reasons.push("Good match for your skills");
  } else if (internship.matchScore >= 40) {
    reasons.push("Suitable opportunity to explore");
  }

  if (internship.matchingSkills.length > 0) {
    reasons.push(`Matches your skills: ${internship.matchingSkills.join(', ')}`);
  }

  if (candidate.preferredLocation && candidate.preferredLocation.toLowerCase() === internship.location.toLowerCase()) {
    reasons.push(`Located in your preferred city: ${internship.location}`);
  }

  if (candidate.sectorInterests && candidate.sectorInterests.includes(internship.sector)) {
    reasons.push(`In your interested sector: ${internship.sector}`);
  }

  return reasons.length > 0 ? reasons.join('. ') : "Based on your profile and preferences";
};

// Function to validate candidate profile
export const validateCandidateProfile = (candidate) => {
  const errors = [];
  
  if (!candidate.educationLevel) {
    errors.push("Education level is required");
  }
  
  if (!candidate.skills || candidate.skills.length === 0) {
    errors.push("At least one skill is required");
  }
  
  if (!candidate.sectorInterests || candidate.sectorInterests.length === 0) {
    errors.push("At least one sector interest is required");
  }
  
  return {
    isValid: errors.length === 0,
    errors
  };
};

// Function to get recommendation statistics
export const getRecommendationStats = (recommendations) => {
  if (recommendations.length === 0) {
    return {
      totalRecommendations: 0,
      averageMatchScore: 0,
      topSectors: [],
      topLocations: []
    };
  }

  const averageMatchScore = Math.round(
    recommendations.reduce((sum, rec) => sum + rec.matchScore, 0) / recommendations.length
  );

  const sectorCounts = {};
  const locationCounts = {};

  recommendations.forEach(rec => {
    sectorCounts[rec.sector] = (sectorCounts[rec.sector] || 0) + 1;
    locationCounts[rec.location] = (locationCounts[rec.location] || 0) + 1;
  });

  const topSectors = Object.entries(sectorCounts)
    .sort(([,a], [,b]) => b - a)
    .slice(0, 3)
    .map(([sector]) => sector);

  const topLocations = Object.entries(locationCounts)
    .sort(([,a], [,b]) => b - a)
    .slice(0, 3)
    .map(([location]) => location);

  return {
    totalRecommendations: recommendations.length,
    averageMatchScore,
    topSectors,
    topLocations
  };
};
