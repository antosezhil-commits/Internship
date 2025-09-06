// Data parser for internship opportunities

// Sample internship data structure - replace with actual Excel parsing
export const sampleInternshipData = [
  {
    id: 1,
    title: "Software Development Intern",
    company: "TechCorp India",
    location: "Bangalore",
    sector: "Technology",
    educationLevel: "Graduate",
    skills: ["JavaScript", "React", "Node.js"],
    duration: "3 months",
    stipend: "₹15,000/month",
    description: "Work on web development projects using modern technologies",
    requirements: "Basic programming knowledge, willingness to learn"
  },
  {
    id: 2,
    title: "Marketing Intern",
    company: "Digital Solutions",
    location: "Mumbai",
    sector: "Marketing",
    educationLevel: "Graduate",
    skills: ["Digital Marketing", "Social Media", "Content Writing"],
    duration: "2 months",
    stipend: "₹12,000/month",
    description: "Assist in digital marketing campaigns and social media management",
    requirements: "Good communication skills, creative thinking"
  },
  {
    id: 3,
    title: "Data Analysis Intern",
    company: "Analytics Pro",
    location: "Delhi",
    sector: "Data Science",
    educationLevel: "Graduate",
    skills: ["Python", "Excel", "Statistics"],
    duration: "4 months",
    stipend: "₹18,000/month",
    description: "Analyze data and create reports for business insights",
    requirements: "Basic knowledge of data analysis tools"
  },
  {
    id: 4,
    title: "Content Writing Intern",
    company: "Media House",
    location: "Chennai",
    sector: "Media",
    educationLevel: "Undergraduate",
    skills: ["Writing", "Research", "SEO"],
    duration: "3 months",
    stipend: "₹10,000/month",
    description: "Create engaging content for various platforms",
    requirements: "Good writing skills, research abilities"
  },
  {
    id: 5,
    title: "HR Intern",
    company: "PeopleFirst",
    location: "Pune",
    sector: "Human Resources",
    educationLevel: "Graduate",
    skills: ["Communication", "Recruitment", "Employee Relations"],
    duration: "2 months",
    stipend: "₹13,000/month",
    description: "Assist in recruitment and employee engagement activities",
    requirements: "Good interpersonal skills, organizational abilities"
  },
  {
    id: 6,
    title: "Graphic Design Intern",
    company: "Creative Studio",
    location: "Hyderabad",
    sector: "Design",
    educationLevel: "Undergraduate",
    skills: ["Photoshop", "Illustrator", "Design Thinking"],
    duration: "3 months",
    stipend: "₹14,000/month",
    description: "Create visual designs for marketing materials and websites",
    requirements: "Basic design skills, creativity"
  },
  {
    id: 7,
    title: "Finance Intern",
    company: "Finance Solutions",
    location: "Kolkata",
    sector: "Finance",
    educationLevel: "Graduate",
    skills: ["Excel", "Financial Analysis", "Accounting"],
    duration: "4 months",
    stipend: "₹16,000/month",
    description: "Assist in financial analysis and reporting",
    requirements: "Basic accounting knowledge, analytical skills"
  },
  {
    id: 8,
    title: "Sales Intern",
    company: "SalesForce India",
    location: "Ahmedabad",
    sector: "Sales",
    educationLevel: "Undergraduate",
    skills: ["Communication", "Negotiation", "Customer Service"],
    duration: "2 months",
    stipend: "₹11,000/month",
    description: "Support sales team in client acquisition and relationship building",
    requirements: "Good communication skills, sales aptitude"
  }
];

// Function to add new internship data (for administrators to add datasets)
export const addInternshipData = (newInternships) => {
  // This function can be used to add new internship opportunities
  // to the existing dataset when administrators want to update the data
  return [...sampleInternshipData, ...newInternships];
};

// Function to get all unique values for dropdowns
export const getUniqueValues = (data, field) => {
  const values = data.map(item => item[field]).filter(Boolean);
  return [...new Set(values)].sort();
};

// Function to get all unique skills
export const getAllSkills = (data) => {
  const allSkills = data.flatMap(item => item.skills).filter(Boolean);
  return [...new Set(allSkills)].sort();
};
