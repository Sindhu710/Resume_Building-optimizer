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