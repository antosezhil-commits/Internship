import React, { useState } from 'react';
import { sampleInternshipData, getUniqueValues, getAllSkills } from './dataParser';

const ProfileForm = ({ onSubmit, isLoading }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    educationLevel: '',
    skills: [],
    sectorInterests: [],
    preferredLocation: '',
    experience: '',
    additionalInfo: ''
  });

  const [errors, setErrors] = useState({});

  // Get unique values for dropdowns
  const educationLevels = ['Undergraduate', 'Graduate', 'Post Graduate'];
  const sectors = getUniqueValues(sampleInternshipData, 'sector');
  const locations = getUniqueValues(sampleInternshipData, 'location');
  const allSkills = getAllSkills(sampleInternshipData);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const handleMultiSelect = (name, value) => {
    setFormData(prev => ({
      ...prev,
      [name]: prev[name].includes(value) 
        ? prev[name].filter(item => item !== value)
        : [...prev[name], value]
    }));
  };

  const validateForm = () => {
    const newErrors = {};
    
    if (!formData.name.trim()) {
      newErrors.name = 'Name is required';
    }
    
    if (!formData.educationLevel) {
      newErrors.educationLevel = 'Education level is required';
    }
    
    if (formData.skills.length === 0) {
      newErrors.skills = 'Please select at least one skill';
    }
    
    if (formData.sectorInterests.length === 0) {
      newErrors.sectorInterests = 'Please select at least one sector interest';
    }
    
    if (!formData.preferredLocation) {
      newErrors.preferredLocation = 'Preferred location is required';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (validateForm()) {
      onSubmit(formData);
    }
  };

  return (
    <div className="profile-form-container">
      <div className="form-header">
        <h2>📝 Tell Us About Yourself</h2>
        <p>Help us find the perfect internship for you</p>
      </div>

      <form onSubmit={handleSubmit} className="profile-form">
        {/* Personal Information */}
        <div className="form-section">
          <h3>👤 Personal Information</h3>
          
          <div className="form-group">
            <label htmlFor="name">Full Name *</label>
            <input
              type="text"
              id="name"
              name="name"
              value={formData.name}
              onChange={handleInputChange}
              placeholder="Enter your full name"
              className={errors.name ? 'error' : ''}
            />
            {errors.name && <span className="error-message">{errors.name}</span>}
          </div>

          <div className="form-group">
            <label htmlFor="email">Email Address</label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleInputChange}
              placeholder="your.email@example.com"
            />
          </div>

          <div className="form-group">
            <label htmlFor="phone">Phone Number</label>
            <input
              type="tel"
              id="phone"
              name="phone"
              value={formData.phone}
              onChange={handleInputChange}
              placeholder="+91 98765 43210"
            />
          </div>
        </div>

        {/* Education */}
        <div className="form-section">
          <h3>🎓 Education</h3>
          
          <div className="form-group">
            <label htmlFor="educationLevel">Education Level *</label>
            <select
              id="educationLevel"
              name="educationLevel"
              value={formData.educationLevel}
              onChange={handleInputChange}
              className={errors.educationLevel ? 'error' : ''}
            >
              <option value="">Select your education level</option>
              {educationLevels.map(level => (
                <option key={level} value={level}>{level}</option>
              ))}
            </select>
            {errors.educationLevel && <span className="error-message">{errors.educationLevel}</span>}
          </div>
        </div>

        {/* Skills */}
        <div className="form-section">
          <h3>🛠️ Skills</h3>
          <div className="form-group">
            <label>Select your skills *</label>
            <div className="skills-grid">
              {allSkills.map(skill => (
                <label key={skill} className="skill-checkbox">
                  <input
                    type="checkbox"
                    checked={formData.skills.includes(skill)}
                    onChange={() => handleMultiSelect('skills', skill)}
                  />
                  <span>{skill}</span>
                </label>
              ))}
            </div>
            {errors.skills && <span className="error-message">{errors.skills}</span>}
          </div>
        </div>

        {/* Sector Interests */}
        <div className="form-section">
          <h3>🏢 Sector Interests</h3>
          <div className="form-group">
            <label>Select sectors you're interested in *</label>
            <div className="sectors-grid">
              {sectors.map(sector => (
                <label key={sector} className="sector-checkbox">
                  <input
                    type="checkbox"
                    checked={formData.sectorInterests.includes(sector)}
                    onChange={() => handleMultiSelect('sectorInterests', sector)}
                  />
                  <span>{sector}</span>
                </label>
              ))}
            </div>
            {errors.sectorInterests && <span className="error-message">{errors.sectorInterests}</span>}
          </div>
        </div>

        {/* Location Preference */}
        <div className="form-section">
          <h3>📍 Location Preference</h3>
          
          <div className="form-group">
            <label htmlFor="preferredLocation">Preferred Location *</label>
            <select
              id="preferredLocation"
              name="preferredLocation"
              value={formData.preferredLocation}
              onChange={handleInputChange}
              className={errors.preferredLocation ? 'error' : ''}
            >
              <option value="">Select your preferred location</option>
              {locations.map(location => (
                <option key={location} value={location}>{location}</option>
              ))}
            </select>
            {errors.preferredLocation && <span className="error-message">{errors.preferredLocation}</span>}
          </div>
        </div>

        {/* Additional Information */}
        <div className="form-section">
          <h3>💭 Additional Information</h3>
          
          <div className="form-group">
            <label htmlFor="experience">Previous Experience (if any)</label>
            <textarea
              id="experience"
              name="experience"
              value={formData.experience}
              onChange={handleInputChange}
              placeholder="Tell us about any previous work experience, projects, or achievements..."
              rows="3"
            />
          </div>

          <div className="form-group">
            <label htmlFor="additionalInfo">Anything else you'd like to share?</label>
            <textarea
              id="additionalInfo"
              name="additionalInfo"
              value={formData.additionalInfo}
              onChange={handleInputChange}
              placeholder="Any additional information that might help us find better matches..."
              rows="3"
            />
          </div>
        </div>

        {/* Submit Button */}
        <div className="form-actions">
          <button 
            type="submit" 
            className="submit-btn"
            disabled={isLoading}
          >
            {isLoading ? '🔍 Finding Recommendations...' : '🚀 Get My Recommendations'}
          </button>
        </div>
      </form>
    </div>
  );
};

export default ProfileForm;
