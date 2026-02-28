// Load and process the dataset
async function loadJobData() {
    try {
        // Load the dataset from Hugging Face
        const response = await fetch('https://huggingface.co/datasets/NxtGenIntern/IT_Job_Roles_Skills_Certifications_Dataset/raw/main/Top_207_IT_Job_Roles_Skills_Database.json');
        
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        
        const data = await response.json();
        console.log(`Loaded ${data.length} job entries from dataset`);
        return data;
    } catch (error) {
        console.error('Error loading job data:', error);
        
        // Fallback to sample data if loading fails
        console.log('Using sample data as fallback');
        return [
            {
                "Job Title": "Software Engineer",
                "Job Description": "Develop and maintain software applications",
                "Skills": "JavaScript, Python, Java, SQL",
                "Certifications": "AWS Certified Developer, Microsoft Certified: Azure Developer"
            },
            {
                "Job Title": "Data Scientist",
                "Job Description": "Analyze complex data sets to help organizations make better decisions",
                "Skills": "Python, R, Machine Learning, Statistics",
                "Certifications": "Google Data Analytics Professional Certificate, IBM Data Science Professional Certificate"
            },
            {
                "Job Title": "DevOps Engineer",
                "Job Description": "Combine development and operations to improve deployment efficiency",
                "Skills": "Linux, Docker, Kubernetes, CI/CD",
                "Certifications": "AWS Certified DevOps Engineer, Docker Certified Associate"
            }
        ];
    }
}

// Populate job titles dropdown
function populateJobTitles(jobData) {
    const jobSelect = document.getElementById('job-title-select');
    
    // Clear existing options except the first one
    while (jobSelect.options.length > 1) {
        jobSelect.remove(1);
    }
    
    // Sort job titles alphabetically
    const sortedJobs = jobData.map(job => job['Job Title']).sort();
    
    // Add job titles to dropdown
    sortedJobs.forEach(jobTitle => {
        const option = document.createElement('option');
        option.value = jobTitle;
        option.textContent = jobTitle;
        jobSelect.appendChild(option);
    });
    
    console.log(`Populated dropdown with ${sortedJobs.length} job titles`);
    
    // Store the full job data for search functionality
    window.allJobTitles = sortedJobs;
}

// Filter job titles based on search input
function filterJobTitles(searchTerm) {
    const jobSelect = document.getElementById('job-title-select');
    const searchTermLower = searchTerm.toLowerCase();
    
    // Clear existing options except the first one
    while (jobSelect.options.length > 1) {
        jobSelect.remove(1);
    }
    
    // Filter and add matching job titles
    const filteredJobs = window.allJobTitles.filter(jobTitle => 
        jobTitle.toLowerCase().includes(searchTermLower)
    );
    
    filteredJobs.forEach(jobTitle => {
        const option = document.createElement('option');
        option.value = jobTitle;
        option.textContent = jobTitle;
        jobSelect.appendChild(option);
    });
    
    console.log(`Filtered to ${filteredJobs.length} job titles matching "${searchTerm}"`);
}

// Display job details for selected job
function displayJobDetails(jobData, selectedJob) {
    const certificationsList = document.getElementById('certifications-list');
    
    // Clear previous content
    certificationsList.innerHTML = '';
    
    // Find the selected job's data
    const jobInfo = jobData.find(job => job['Job Title'] === selectedJob);
    
    if (jobInfo) {
        // Display certifications
        if (jobInfo['Certifications']) {
            const certifications = jobInfo['Certifications'].split(',').map(cert => cert.trim());
            
            if (certifications.length > 0) {
                // Create a container for certifications
                const certContainer = document.createElement('div');
                certContainer.className = 'certifications-list';
                
                certifications.forEach(certification => {
                    const certItem = document.createElement('div');
                    certItem.className = 'certification-item';
                    
                    // Add certification icon
                    const icon = document.createElement('i');
                    icon.className = 'fas fa-certificate';
                    
                    // Add certification text
                    const text = document.createElement('span');
                    text.textContent = certification;
                    
                    certItem.appendChild(icon);
                    certItem.appendChild(text);
                    certContainer.appendChild(certItem);
                });
                
                certificationsList.appendChild(certContainer);
            } else {
                certificationsList.innerHTML = '<p class="no-certifications">No certifications found for this job title.</p>';
            }
        } else {
            certificationsList.innerHTML = '<p class="no-certifications">No certifications found for this job title.</p>';
        }
    } else {
        certificationsList.innerHTML = '<p class="no-certifications">No information available for this job title.</p>';
    }
}

// Initialize Skill Boost functionality
async function initializeSkillBoost() {
    console.log('Initializing Skill Boost...');
    const jobData = await loadJobData();
    
    if (jobData.length > 0) {
        console.log(`Loaded ${jobData.length} job entries`);
        populateJobTitles(jobData);
        
        // Add event listener for job selection
        const jobSelect = document.getElementById('job-title-select');
        jobSelect.addEventListener('change', (event) => {
            if (event.target.value) {
                displayJobDetails(jobData, event.target.value);
            } else {
                document.getElementById('certifications-list').innerHTML = '<p>Select a job title to see recommended certifications.</p>';
            }
        });
        
        // Add event listener for search input
        const searchInput = document.getElementById('job-search');
        if (searchInput) {
            searchInput.addEventListener('input', (event) => {
                filterJobTitles(event.target.value);
            });
        }
    } else {
        console.error('No job data loaded');
        document.getElementById('certifications-list').innerHTML = '<p class="error-message">Error loading job data. Please try again later.</p>';
    }
}

// Initialize when the DOM is loaded
document.addEventListener('DOMContentLoaded', initializeSkillBoost); 