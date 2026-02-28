// Template selection
function selectTemplate(templateId) {
    console.log('Template selected:', templateId);
    
    // Store the selected template ID
    localStorage.setItem('selectedTemplate', templateId);
    
    // Check if user is logged in
    const currentUser = JSON.parse(localStorage.getItem('currentUser'));
    if (!currentUser || !currentUser.isLoggedIn) {
        // If not logged in, redirect to login page
        console.log('User not logged in, redirecting to login page');
        window.location.href = 'login.html';
        return;
    }
    
    // If logged in, show the template modal
    showTemplateModal(templateId);
}

function showTemplateModal(templateId) {
    const modal = document.getElementById('template-modal');
    const selectedTemplate = document.getElementById('selected-template');
    
    // Show the modal
    modal.style.display = 'block';
    
    // Load the template preview - using the same path as in the template cards
    selectedTemplate.innerHTML = `<img src="${templateId}.svg" alt="Selected Template" class="template-full">`;
    
    // Add event listener for closing the modal
    const closeBtn = document.querySelector('.close-modal');
    closeBtn.onclick = function() {
        modal.style.display = 'none';
    }
    
    // Close modal when clicking outside
    window.onclick = function(event) {
        if (event.target == modal) {
            modal.style.display = 'none';
        }
    }
}

// Add experience entry
function addExperienceEntry() {
    const container = document.getElementById('experience-container');
    const newEntry = document.createElement('div');
    newEntry.className = 'experience-entry';
    newEntry.innerHTML = `
        <div class="form-group">
            <label for="job-title">Job Title</label>
            <input type="text" id="job-title" placeholder="Software Engineer">
        </div>
        <div class="form-group">
            <label for="company">Company</label>
            <input type="text" id="company" placeholder="Tech Company Inc.">
        </div>
        <div class="form-group">
            <label for="duration">Duration</label>
            <input type="text" id="duration" placeholder="Jan 2020 - Present">
        </div>
        <div class="form-group">
            <label for="responsibilities">Responsibilities</label>
            <textarea id="responsibilities" rows="3" placeholder="Describe your key responsibilities and achievements"></textarea>
        </div>
        <button type="button" class="remove-entry-btn" onclick="this.parentElement.remove()">Remove</button>
    `;
    container.appendChild(newEntry);
}

// Add education entry
function addEducationEntry() {
    const container = document.getElementById('education-container');
    const newEntry = document.createElement('div');
    newEntry.className = 'education-entry';
    newEntry.innerHTML = `
        <div class="form-group">
            <label for="degree">Degree</label>
            <input type="text" id="degree" placeholder="Bachelor of Science in Computer Science">
        </div>
        <div class="form-group">
            <label for="school">School</label>
            <input type="text" id="school" placeholder="University of Technology">
        </div>
        <div class="form-group">
            <label for="grad-year">Graduation Year</label>
            <input type="text" id="grad-year" placeholder="2020">
        </div>
        <button type="button" class="remove-entry-btn" onclick="this.parentElement.remove()">Remove</button>
    `;
    container.appendChild(newEntry);
}

// Preview resume
function previewResume() {
    // Get the selected template
    const selectedTemplate = document.getElementById('selected-template').querySelector('img');
    const templateId = selectedTemplate.src.split('/').pop().replace('.svg', '');
    
    // Get form data
    const formData = getFormData();
    
    // Create preview modal
    const previewModal = document.createElement('div');
    previewModal.className = 'modal';
    previewModal.id = 'preview-modal';
    
    // Create preview content
    const previewContent = document.createElement('div');
    previewContent.className = 'modal-content preview-content';
    
    // Add close button
    const closeBtn = document.createElement('span');
    closeBtn.className = 'close-modal';
    closeBtn.innerHTML = '&times;';
    closeBtn.onclick = function() {
        document.body.removeChild(previewModal);
    };
    
    // Create preview container
    const previewContainer = document.createElement('div');
    previewContainer.className = 'preview-container';
    
    // Create resume preview based on template
    const resumePreview = createResumePreview(templateId, formData);
    
    // Assemble preview
    previewContainer.appendChild(resumePreview);
    previewContent.appendChild(closeBtn);
    previewContent.appendChild(previewContainer);
    previewModal.appendChild(previewContent);
    
    // Add to body
    document.body.appendChild(previewModal);
    
    // Show modal
    previewModal.style.display = 'block';
    
    // Close when clicking outside
    window.onclick = function(event) {
        if (event.target == previewModal) {
            document.body.removeChild(previewModal);
        }
    };
}

// Get form data
function getFormData() {
    // Personal Information
    const fullName = document.getElementById('full-name').value || 'John Doe';
    const email = document.getElementById('email').value || 'john.doe@email.com';
    const phone = document.getElementById('phone').value || '(123) 456-7890';
    
    // Professional Summary
    const summary = document.getElementById('summary').value || 'Experienced professional with a strong background in...';
    
    // Experience
    const experienceEntries = [];
    const experienceElements = document.querySelectorAll('.experience-entry');
    experienceElements.forEach(entry => {
        const jobTitle = entry.querySelector('#job-title').value || 'Job Title';
        const company = entry.querySelector('#company').value || 'Company Name';
        const duration = entry.querySelector('#duration').value || 'Duration';
        const responsibilities = entry.querySelector('#responsibilities').value || 'Responsibilities and achievements...';
        
        experienceEntries.push({
            jobTitle,
            company,
            duration,
            responsibilities
        });
    });
    
    // Education
    const educationEntries = [];
    const educationElements = document.querySelectorAll('.education-entry');
    educationElements.forEach(entry => {
        const degree = entry.querySelector('#degree').value || 'Degree';
        const school = entry.querySelector('#school').value || 'School Name';
        const gradYear = entry.querySelector('#grad-year').value || 'Graduation Year';
        
        educationEntries.push({
            degree,
            school,
            gradYear
        });
    });
    
    // Skills
    const skills = document.getElementById('skills').value || 'JavaScript, HTML, CSS, Project Management, Communication';
    
    return {
        fullName,
        email,
        phone,
        summary,
        experience: experienceEntries,
        education: educationEntries,
        skills
    };
}

// Create resume preview based on template
function createResumePreview(templateId, data) {
    const resumePreview = document.createElement('div');
    resumePreview.className = 'resume-preview';
    
    // Apply template-specific styling
    if (templateId === 'template1') {
        // Modern template
        resumePreview.innerHTML = `
            <div class="resume-header" style="background-color: #2c3e50; color: white; padding: 20px; text-align: center;">
                <h1 style="font-size: 28px; margin-bottom: 10px;">${data.fullName}</h1>
                <p style="margin: 5px 0;">${data.email} | ${data.phone}</p>
            </div>
            <div class="resume-body" style="padding: 20px;">
                <div class="resume-section">
                    <h2 style="color: #2c3e50; border-bottom: 2px solid #3498db; padding-bottom: 5px; margin-bottom: 15px;">PROFESSIONAL SUMMARY</h2>
                    <p>${data.summary}</p>
                </div>
                
                <div class="resume-section">
                    <h2 style="color: #2c3e50; border-bottom: 2px solid #3498db; padding-bottom: 5px; margin-bottom: 15px;">EXPERIENCE</h2>
                    ${data.experience.map(exp => `
                        <div class="experience-item" style="margin-bottom: 15px;">
                            <h3 style="color: #2c3e50; margin-bottom: 5px;">${exp.jobTitle}</h3>
                            <p style="font-style: italic; margin-bottom: 5px;">${exp.company} | ${exp.duration}</p>
                            <p>${exp.responsibilities}</p>
                        </div>
                    `).join('')}
                </div>
                
                <div class="resume-section">
                    <h2 style="color: #2c3e50; border-bottom: 2px solid #3498db; padding-bottom: 5px; margin-bottom: 15px;">EDUCATION</h2>
                    ${data.education.map(edu => `
                        <div class="education-item" style="margin-bottom: 15px;">
                            <h3 style="color: #2c3e50; margin-bottom: 5px;">${edu.degree}</h3>
                            <p style="font-style: italic; margin-bottom: 5px;">${edu.school} | ${edu.gradYear}</p>
                        </div>
                    `).join('')}
                </div>
                
                <div class="resume-section">
                    <h2 style="color: #2c3e50; border-bottom: 2px solid #3498db; padding-bottom: 5px; margin-bottom: 15px;">SKILLS</h2>
                    <p>${data.skills}</p>
                </div>
            </div>
        `;
    } else if (templateId === 'template2') {
        // Professional template
        resumePreview.innerHTML = `
            <div class="resume-container" style="display: flex;">
                <div class="resume-sidebar" style="width: 30%; background-color: #34495e; color: white; padding: 20px;">
                    <h1 style="font-size: 24px; margin-bottom: 20px; text-align: center;">${data.fullName}</h1>
                    <div class="contact-info" style="margin-bottom: 30px;">
                        <p style="margin: 5px 0;"><strong>Email:</strong> ${data.email}</p>
                        <p style="margin: 5px 0;"><strong>Phone:</strong> ${data.phone}</p>
                    </div>
                    <div class="skills-section">
                        <h2 style="font-size: 18px; border-bottom: 1px solid white; padding-bottom: 5px; margin-bottom: 10px;">SKILLS</h2>
                        <p>${data.skills}</p>
                    </div>
                </div>
                <div class="resume-main" style="width: 70%; padding: 20px;">
                    <div class="resume-section">
                        <h2 style="color: #2c3e50; border-bottom: 1px solid #ddd; padding-bottom: 5px; margin-bottom: 15px;">PROFESSIONAL SUMMARY</h2>
                        <p>${data.summary}</p>
                    </div>
                    
                    <div class="resume-section">
                        <h2 style="color: #2c3e50; border-bottom: 1px solid #ddd; padding-bottom: 5px; margin-bottom: 15px;">EXPERIENCE</h2>
                        ${data.experience.map(exp => `
                            <div class="experience-item" style="margin-bottom: 15px;">
                                <h3 style="color: #2c3e50; margin-bottom: 5px;">${exp.jobTitle}</h3>
                                <p style="font-style: italic; margin-bottom: 5px;">${exp.company} | ${exp.duration}</p>
                                <p>${exp.responsibilities}</p>
                            </div>
                        `).join('')}
                    </div>
                    
                    <div class="resume-section">
                        <h2 style="color: #2c3e50; border-bottom: 1px solid #ddd; padding-bottom: 5px; margin-bottom: 15px;">EDUCATION</h2>
                        ${data.education.map(edu => `
                            <div class="education-item" style="margin-bottom: 15px;">
                                <h3 style="color: #2c3e50; margin-bottom: 5px;">${edu.degree}</h3>
                                <p style="font-style: italic; margin-bottom: 5px;">${edu.school} | ${edu.gradYear}</p>
                            </div>
                        `).join('')}
                    </div>
                </div>
            </div>
        `;
    } else {
        // Creative template
        resumePreview.innerHTML = `
            <div class="resume-header" style="background-color: #3498db; color: white; padding: 20px; text-align: center;">
                <h1 style="font-size: 32px; margin-bottom: 10px;">${data.fullName}</h1>
                <p style="font-style: italic; margin-bottom: 15px;">Professional Resume</p>
                <p style="margin: 5px 0;">${data.email} | ${data.phone}</p>
            </div>
            <div class="resume-body" style="padding: 20px;">
                <div class="resume-section">
                    <h2 style="color: #3498db; border-bottom: 2px solid #3498db; padding-bottom: 5px; margin-bottom: 15px;">PROFESSIONAL SUMMARY</h2>
                    <p>${data.summary}</p>
                </div>
                
                <div class="resume-section">
                    <h2 style="color: #3498db; border-bottom: 2px solid #3498db; padding-bottom: 5px; margin-bottom: 15px;">EXPERIENCE</h2>
                    ${data.experience.map(exp => `
                        <div class="experience-item" style="margin-bottom: 15px;">
                            <h3 style="color: #2c3e50; margin-bottom: 5px;">${exp.jobTitle}</h3>
                            <p style="font-style: italic; margin-bottom: 5px;">${exp.company} | ${exp.duration}</p>
                            <p>${exp.responsibilities}</p>
                        </div>
                    `).join('')}
                </div>
                
                <div class="resume-section">
                    <h2 style="color: #3498db; border-bottom: 2px solid #3498db; padding-bottom: 5px; margin-bottom: 15px;">EDUCATION</h2>
                    ${data.education.map(edu => `
                        <div class="education-item" style="margin-bottom: 15px;">
                            <h3 style="color: #2c3e50; margin-bottom: 5px;">${edu.degree}</h3>
                            <p style="font-style: italic; margin-bottom: 5px;">${edu.school} | ${edu.gradYear}</p>
                        </div>
                    `).join('')}
                </div>
                
                <div class="resume-section">
                    <h2 style="color: #3498db; border-bottom: 2px solid #3498db; padding-bottom: 5px; margin-bottom: 15px;">SKILLS</h2>
                    <p>${data.skills}</p>
                </div>
            </div>
        `;
    }
    
    return resumePreview;
}

// Download resume as PDF
function downloadResume() {
    // Get the selected template
    const selectedTemplate = document.getElementById('selected-template').querySelector('img');
    const templateId = selectedTemplate.src.split('/').pop().replace('.svg', '');
    
    // Get form data
    const formData = getFormData();
    
    // Create a new window for the resume
    const resumeWindow = window.open('', '_blank');
    
    // Create the resume HTML
    const resumeHTML = `
        <!DOCTYPE html>
        <html>
        <head>
            <title>${formData.fullName} - Resume</title>
            <style>
                body {
                    font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
                    line-height: 1.6;
                    color: #333;
                    margin: 0;
                    padding: 0;
                }
                .resume-preview {
                    max-width: 800px;
                    margin: 0 auto;
                    padding: 20px;
                }
                @media print {
                    body {
                        print-color-adjust: exact;
                        -webkit-print-color-adjust: exact;
                    }
                }
            </style>
        </head>
        <body>
            <div class="resume-preview">
                ${createResumePreview(templateId, formData).outerHTML}
            </div>
            <script>
                window.onload = function() {
                    window.print();
                }
            </script>
        </body>
        </html>
    `;
    
    // Write the HTML to the new window
    resumeWindow.document.write(resumeHTML);
    resumeWindow.document.close();
}

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    // Only open template modal if user is logged in and had selected a template (e.g. after login redirect)
    const currentUserStr = localStorage.getItem('currentUser');
    let currentUser = null;
    try {
        if (currentUserStr) currentUser = JSON.parse(currentUserStr);
    } catch (e) {}
    if (currentUser && currentUser.isLoggedIn) {
        const selectedTemplate = localStorage.getItem('selectedTemplate');
        if (selectedTemplate) {
            localStorage.removeItem('selectedTemplate');
            showTemplateModal(selectedTemplate);
        }
    }
});

// Handle form submission
document.getElementById('resume-form').addEventListener('submit', function(e) {
    e.preventDefault();
    
    // Collect form data
    const formData = {
        fullName: document.getElementById('full-name').value,
        email: document.getElementById('email').value,
        phone: document.getElementById('phone').value,
        address: document.getElementById('address').value,
        summary: document.getElementById('summary').value,
        experience: Array.from(document.querySelectorAll('.experience-entry')).map(entry => ({
            company: entry.querySelector('[name="company"]').value,
            position: entry.querySelector('[name="position"]').value,
            duration: entry.querySelector('[name="duration"]').value,
            description: entry.querySelector('[name="description"]').value
        })),
        education: Array.from(document.querySelectorAll('.education-entry')).map(entry => ({
            school: entry.querySelector('[name="school"]').value,
            degree: entry.querySelector('[name="degree"]').value,
            year: entry.querySelector('[name="year"]').value
        })),
        skills: document.getElementById('skills').value
    };

    // Store form data in localStorage
    localStorage.setItem('resumeData', JSON.stringify(formData));
    
    // Update template preview
    updateTemplatePreview(formData);
});

// Add experience entry
document.getElementById('add-experience').addEventListener('click', function() {
    const container = document.getElementById('experience-container');
    const newEntry = document.createElement('div');
    newEntry.className = 'experience-entry';
    newEntry.innerHTML = `
        <input type="text" name="company" placeholder="Company Name" required>
        <input type="text" name="position" placeholder="Position" required>
        <input type="text" name="duration" placeholder="Duration" required>
        <textarea name="description" placeholder="Description" required></textarea>
        <button type="button" class="remove-entry" onclick="this.parentElement.remove()">Remove</button>
    `;
    container.appendChild(newEntry);
});

// Add education entry
document.getElementById('add-education').addEventListener('click', function() {
    const container = document.getElementById('education-container');
    const newEntry = document.createElement('div');
    newEntry.className = 'education-entry';
    newEntry.innerHTML = `
        <input type="text" name="school" placeholder="School/University" required>
        <input type="text" name="degree" placeholder="Degree" required>
        <input type="text" name="year" placeholder="Year" required>
        <button type="button" class="remove-entry" onclick="this.parentElement.remove()">Remove</button>
    `;
    container.appendChild(newEntry);
});

// Update template preview
function updateTemplatePreview(formData) {
    const iframe = document.getElementById('template-preview');
    const templateId = localStorage.getItem('selectedTemplate');
    
    // Load the template content
    fetch(`templates/${templateId}.html`)
        .then(response => response.text())
        .then(html => {
            // Replace placeholders with form data
            let templateContent = html
                .replace('{{fullName}}', formData.fullName)
                .replace('{{email}}', formData.email)
                .replace('{{phone}}', formData.phone)
                .replace('{{address}}', formData.address)
                .replace('{{summary}}', formData.summary)
                .replace('{{skills}}', formData.skills);

            // Handle experience entries
            const experienceHtml = formData.experience.map(exp => `
                <div class="experience-item">
                    <h3>${exp.position}</h3>
                    <p class="company">${exp.company}</p>
                    <p class="duration">${exp.duration}</p>
                    <p class="description">${exp.description}</p>
                </div>
            `).join('');
            templateContent = templateContent.replace('{{experience}}', experienceHtml);

            // Handle education entries
            const educationHtml = formData.education.map(edu => `
                <div class="education-item">
                    <h3>${edu.degree}</h3>
                    <p class="school">${edu.school}</p>
                    <p class="year">${edu.year}</p>
                </div>
            `).join('');
            templateContent = templateContent.replace('{{education}}', educationHtml);

            // Update iframe content
            iframe.contentWindow.document.open();
            iframe.contentWindow.document.write(templateContent);
            iframe.contentWindow.document.close();
        })
        .catch(error => console.error('Error loading template:', error));
} 