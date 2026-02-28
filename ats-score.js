// ATS Score Calculation
// List of 50 relevant keywords for resume scanning
const atsKeywords = [
    "leadership", "communication", "project management", "teamwork", "problem solving",
    "analytical", "strategic planning", "data analysis", "critical thinking",
    "time management", "organization", "collaboration", "adaptability", "initiative",
    "creativity", "decision making", "negotiation", "presentation", "technical skills",
    "customer service", "sales", "marketing",
    "python", "javascript", "sql", "git", "css", "html", "react", "node.js", "express", 
    "mongodb", "mysql", "c", "cpp" , "java", "js", "scrum", "ui/ux", "dsa", "os", "networking", 
    "cybersecurity", "aws", "azure", "ml", "nlp", "ai", "data science" 
];

// Function to calculate ATS score
function calculateATSScore(skills) {
    // Convert skills to lowercase for case-insensitive matching
    const userSkills = skills.toLowerCase().split(',').map(skill => skill.trim());
    
    // Count matched keywords
    let matchedCount = 0;
    
    userSkills.forEach(skill => {
        if (atsKeywords.includes(skill)) {
            matchedCount++;
        }
    });
    
    // Calculate score as percentage
    const score = (matchedCount / atsKeywords.length) * 100;
    
    // Round to 2 decimal places
    return Math.round(score * 100) / 100;
}

// Function to update ATS score display
function updateATSScore() {
    const skillsTextarea = document.getElementById('ats-skills-input');
    if (!skillsTextarea) return;
    
    const skills = skillsTextarea.value;
    const score = calculateATSScore(skills);
    
    // Update score display
    const scoreElement = document.getElementById('ats-score-value');
    if (scoreElement) {
        scoreElement.textContent = score + '%';
    }
    
    // Update score color based on value
    const scoreCircle = document.querySelector('.score-circle');
    if (scoreCircle) {
        if (score >= 80) {
            scoreCircle.style.background = 'linear-gradient(135deg, #2ecc71, #27ae60)';
        } else if (score >= 60) {
            scoreCircle.style.background = 'linear-gradient(135deg, #f1c40f, #f39c12)';
        } else {
            scoreCircle.style.background = 'linear-gradient(135deg, #e74c3c, #c0392b)';
        }
    }
}

// Add event listeners when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    // Add event listener to the ATS skills input
    const atsSkillsInput = document.getElementById('ats-skills-input');
    if (atsSkillsInput) {
        atsSkillsInput.addEventListener('input', updateATSScore);
    }
    
    // Add event listener to the calculate button
    const calculateButton = document.getElementById('calculate-ats-score');
    if (calculateButton) {
        calculateButton.addEventListener('click', updateATSScore);
    }
    
    // Also listen for changes in the resume form skills field
    const resumeSkillsField = document.getElementById('skills');
    if (resumeSkillsField) {
        resumeSkillsField.addEventListener('input', function() {
            // Copy the value to the ATS skills input
            const atsSkillsInput = document.getElementById('ats-skills-input');
            if (atsSkillsInput) {
                atsSkillsInput.value = this.value;
                updateATSScore();
            }
        });
    }
}); 