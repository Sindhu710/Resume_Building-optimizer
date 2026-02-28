document.addEventListener('DOMContentLoaded', function() {
    // Get DOM elements
    const methodTabs = document.querySelectorAll('.method-tab');
    const uploadArea = document.querySelector('.upload-area');
    const fileInput = document.querySelector('#file-input');
    const fileInfo = document.querySelector('.file-info');
    const removeFileBtn = document.querySelector('.remove-file');
    const skillsInput = document.querySelector('#skills-input');
    const skillsContainer = document.querySelector('.skills-input-container');
    const findMatchesBtn = document.querySelector('.find-matches-btn');
    const resultsContainer = document.querySelector('.results-container');
    const resultsCount = document.querySelector('.results-count');
    const jobMatches = document.querySelector('.job-matches');
    const browseBtn = document.querySelector('.browse-btn');

    // Job dataset directly embedded in the code
    const jobDataset = [
        {
            "Job Title": "Admin Big Data",
            "Job Description": "Responsible for managing and overseeing big data infrastructure, ensuring data integrity, security, and availability. Requires expertise in Hadoop, Spark, and data warehousing solutions.",
            "Skills": "Hadoop, Spark, MapReduce, Data Lakes, Data Warehousing, Big Data Architecture, NoSQL, Data Modeling, ETL, Cloud Computing, AWS, Azure, Data Governance, Security",
            "Certifications": "Cloudera Certified Professional (CCP), Hortonworks Certified Associate (HCA), AWS Certified Big Data – Specialty"
        },
        {
            "Job Title": "Ansible Operations Engineer",
            "Job Description": "Focuses on automating IT processes using Ansible. Responsibilities include writing playbooks, managing configurations, and ensuring system reliability.",
            "Skills": "Ansible, Linux, Automation, Cloud Platforms, CI/CD, Infrastructure as Code, Kubernetes, Docker, AWS, Terraform, Python, Scripting, Networking",
            "Certifications": "Red Hat Certified Specialist in Ansible Automation, AWS Certified DevOps Engineer – Professional"
        },
        {
            "Job Title": "Artifactory Administrator",
            "Job Description": "Manages the Artifactory repository for build artifacts. Responsibilities include configuring repositories, managing access permissions, and integrating with CI/CD pipelines.",
            "Skills": "Artifactory, CI/CD, Jenkins, Docker, Maven, Gradle, Build Automation, Version Control, Git, Cloud Computing, Linux, JFrog CLI",
            "Certifications": "JFrog Artifactory Certification, DevOps Institute Certifications"
        },
        {
            "Job Title": "Backend Developer",
            "Job Description": "Develops server-side logic and databases for web applications. Responsibilities include API development, database design, and server optimization.",
            "Skills": "Node.js, Python, Java, SQL, MongoDB, RESTful APIs, GraphQL, Microservices, Docker, Kubernetes, AWS, Azure, CI/CD",
            "Certifications": "AWS Certified Developer, MongoDB Certified Developer, Oracle Certified Professional"
        },
        {
            "Job Title": "Big Data Engineer",
            "Job Description": "Designs and implements big data solutions. Responsibilities include data pipeline development, ETL processes, and data warehousing.",
            "Skills": "Hadoop, Spark, Kafka, Hive, Pig, Scala, Python, SQL, NoSQL, Data Modeling, ETL, AWS, Azure, Data Warehousing",
            "Certifications": "Cloudera Certified Associate, Databricks Certified Associate, AWS Certified Big Data"
        },
        {
            "Job Title": "Cloud Architect",
            "Job Description": "Designs and implements cloud infrastructure solutions. Responsibilities include architecture planning, migration strategies, and cloud optimization.",
            "Skills": "AWS, Azure, GCP, Cloud Architecture, Infrastructure as Code, Terraform, CloudFormation, Kubernetes, Docker, Networking, Security, CI/CD",
            "Certifications": "AWS Solutions Architect, Azure Solutions Architect, Google Cloud Professional Architect"
        },
        {
            "Job Title": "Data Analyst",
            "Job Description": "Analyzes data to provide insights and support decision-making. Responsibilities include data cleaning, visualization, and statistical analysis.",
            "Skills": "SQL, Python, R, Tableau, Power BI, Excel, Data Visualization, Statistical Analysis, Machine Learning, Data Cleaning, ETL",
            "Certifications": "Google Data Analytics Professional, IBM Data Analyst Professional, Microsoft Power BI Data Analyst"
        },
        {
            "Job Title": "Data Engineer",
            "Job Description": "Builds and maintains data pipelines and infrastructure. Responsibilities include ETL development, data warehousing, and data quality assurance.",
            "Skills": "Python, SQL, ETL, Data Warehousing, Big Data, Hadoop, Spark, AWS, Azure, Data Modeling, Data Quality, Data Governance",
            "Certifications": "Google Data Engineer, IBM Data Engineer, Databricks Certified Data Engineer"
        },
        {
            "Job Title": "Data Scientist",
            "Job Description": "Develops machine learning models and performs advanced analytics. Responsibilities include model development, feature engineering, and data analysis.",
            "Skills": "Python, R, Machine Learning, Deep Learning, Statistical Analysis, SQL, Data Visualization, Big Data, AWS, Azure, TensorFlow, PyTorch",
            "Certifications": "IBM Data Science Professional, Google Data Science Professional, Microsoft Data Science Professional"
        },
        {
            "Job Title": "DevOps Engineer",
            "Job Description": "Combines development and operations to improve deployment efficiency. Responsibilities include CI/CD, infrastructure automation, and monitoring.",
            "Skills": "CI/CD, Jenkins, GitLab, Docker, Kubernetes, Terraform, Ansible, AWS, Azure, Linux, Scripting, Python, Shell, Monitoring",
            "Certifications": "AWS Certified DevOps Engineer, Azure DevOps Engineer, Docker Certified Associate"
        },
        {
            "Job Title": "Frontend Developer",
            "Job Description": "Develops user interfaces and client-side applications. Responsibilities include UI implementation, responsive design, and frontend optimization.",
            "Skills": "JavaScript, HTML, CSS, React, Angular, Vue.js, TypeScript, Responsive Design, Web Accessibility, UI/UX, Redux, GraphQL",
            "Certifications": "Meta Frontend Developer, Google Web Developer, Microsoft Frontend Developer"
        },
        {
            "Job Title": "Full Stack Developer",
            "Job Description": "Develops both frontend and backend components of web applications. Responsibilities include full application development, database design, and API development.",
            "Skills": "JavaScript, Python, Java, React, Node.js, SQL, MongoDB, RESTful APIs, HTML, CSS, Docker, AWS, CI/CD",
            "Certifications": "MERN Stack Developer, Full Stack Web Developer, AWS Certified Developer"
        },
        {
            "Job Title": "Machine Learning Engineer",
            "Job Description": "Develops and deploys machine learning models. Responsibilities include model development, training, and deployment in production environments.",
            "Skills": "Python, Machine Learning, Deep Learning, TensorFlow, PyTorch, Scikit-learn, SQL, AWS, Azure, Docker, Kubernetes, MLOps",
            "Certifications": "Google Machine Learning Engineer, IBM Machine Learning Professional, AWS Machine Learning Specialty"
        },
        {
            "Job Title": "Network Engineer",
            "Job Description": "Designs and maintains network infrastructure. Responsibilities include network configuration, security, and troubleshooting.",
            "Skills": "Networking, Routing, Switching, Security, Firewalls, VPN, SDN, Cloud Networking, AWS, Azure, Cisco, Linux, Scripting",
            "Certifications": "Cisco CCNA, CCNP, CompTIA Network+, AWS Certified Advanced Networking"
        },
        {
            "Job Title": "Security Engineer",
            "Job Description": "Implements and maintains security measures for systems and networks. Responsibilities include security assessment, vulnerability management, and incident response.",
            "Skills": "Security, Cybersecurity, Network Security, Cloud Security, AWS, Azure, Penetration Testing, Vulnerability Assessment, SIEM, Firewalls, IDS/IPS",
            "Certifications": "CompTIA Security+, CISSP, CEH, AWS Certified Security Specialty"
        },
        {
            "Job Title": "Software Engineer",
            "Job Description": "Develops software applications and systems. Responsibilities include coding, testing, debugging, and software design.",
            "Skills": "Java, Python, C++, JavaScript, SQL, Git, Agile, Software Design, Testing, Debugging, CI/CD, Docker, AWS",
            "Certifications": "Oracle Certified Professional, Microsoft Certified: Azure Developer, AWS Certified Developer"
        },
        {
            "Job Title": "UI/UX Designer",
            "Job Description": "Designs user interfaces and experiences for digital products. Responsibilities include wireframing, prototyping, and user research.",
            "Skills": "UI Design, UX Design, Figma, Adobe XD, Sketch, Prototyping, User Research, Wireframing, Visual Design, Responsive Design, Accessibility",
            "Certifications": "Google UX Design, IBM UX Design, Interaction Design Foundation"
        },
        {
            "Job Title": "AI Research Scientist",
            "Job Description": "Conducts research in artificial intelligence and develops innovative AI solutions. Responsibilities include algorithm development, model research, and publication of findings.",
            "Skills": "Python, Machine Learning, Deep Learning, Neural Networks, Natural Language Processing, Computer Vision, TensorFlow, PyTorch, Research, Mathematics, Statistics, AWS, Azure",
            "Certifications": "Google AI Professional, IBM AI Professional, Deep Learning Specialization"
        },
        {
            "Job Title": "Blockchain Developer",
            "Job Description": "Develops decentralized applications and smart contracts using blockchain technology. Responsibilities include DApp development, smart contract implementation, and blockchain integration.",
            "Skills": "Solidity, Ethereum, Hyperledger, Smart Contracts, Web3.js, JavaScript, Python, Cryptography, Distributed Systems, Solidity, Truffle, Ganache, IPFS",
            "Certifications": "Ethereum Certified Developer, Hyperledger Certified Developer, Blockchain Certified Developer"
        },
        {
            "Job Title": "Business Intelligence Analyst",
            "Job Description": "Analyzes business data to provide actionable insights and support decision-making. Responsibilities include data analysis, reporting, and dashboard creation.",
            "Skills": "SQL, BI Tools, Tableau, Power BI, QlikView, Data Visualization, Business Analysis, Reporting, Excel, Data Warehousing, ETL, Business Intelligence",
            "Certifications": "Tableau Certified Professional, Power BI Data Analyst, QlikView Business Analyst"
        },
        {
            "Job Title": "Cloud Security Engineer",
            "Job Description": "Secures cloud infrastructure and applications. Responsibilities include security assessment, compliance management, and incident response in cloud environments.",
            "Skills": "Cloud Security, AWS, Azure, GCP, Security, Compliance, Identity Management, Encryption, Network Security, Security Monitoring, SIEM, Firewalls, IDS/IPS",
            "Certifications": "AWS Certified Security Specialty, Azure Security Engineer, Google Cloud Security Engineer"
        },
        {
            "Job Title": "Computer Vision Engineer",
            "Job Description": "Develops algorithms and systems for processing and analyzing visual data. Responsibilities include image processing, object detection, and computer vision model development.",
            "Skills": "Python, Computer Vision, OpenCV, TensorFlow, PyTorch, Deep Learning, Image Processing, Object Detection, Machine Learning, C++, CUDA, AWS, Azure",
            "Certifications": "Google Computer Vision Professional, IBM Computer Vision Professional, Deep Learning Specialization"
        },
        {
            "Job Title": "Database Administrator",
            "Job Description": "Manages and maintains database systems. Responsibilities include database design, optimization, backup and recovery, and security management.",
            "Skills": "SQL, Database Administration, Oracle, MySQL, PostgreSQL, MongoDB, NoSQL, Database Design, Performance Tuning, Backup and Recovery, Security, AWS, Azure",
            "Certifications": "Oracle Certified Professional, Microsoft SQL Server Certification, MongoDB Certified DBA"
        },
        {
            "Job Title": "Embedded Systems Engineer",
            "Job Description": "Develops software for embedded systems and IoT devices. Responsibilities include firmware development, hardware integration, and real-time systems programming.",
            "Skills": "C, C++, Embedded Systems, RTOS, Microcontrollers, ARM, IoT, Hardware Integration, Firmware, Assembly, Python, Electronics, Debugging",
            "Certifications": "ARM Certified Engineer, Embedded Systems Professional, IoT Certified Developer"
        },
        {
            "Job Title": "Game Developer",
            "Job Description": "Develops video games and interactive entertainment software. Responsibilities include game design, programming, and testing.",
            "Skills": "C++, C#, Unity, Unreal Engine, Game Development, 3D Modeling, Animation, Physics, Game Design, DirectX, OpenGL, Mobile Development, VR/AR",
            "Certifications": "Unity Certified Developer, Unreal Engine Certified Developer, Game Development Professional"
        },
        {
            "Job Title": "IT Project Manager",
            "Job Description": "Manages IT projects and teams. Responsibilities include project planning, resource allocation, risk management, and stakeholder communication.",
            "Skills": "Project Management, Agile, Scrum, Waterfall, Risk Management, Resource Management, Stakeholder Management, Communication, Leadership, ITIL, PMP, JIRA, Microsoft Project",
            "Certifications": "PMP, PRINCE2, Agile Certified Practitioner, ITIL Foundation"
        },
        {
            "Job Title": "Mobile App Developer",
            "Job Description": "Develops applications for mobile devices. Responsibilities include app design, development, testing, and deployment to app stores.",
            "Skills": "Swift, Kotlin, Java, React Native, Flutter, Mobile Development, iOS, Android, UI/UX, App Design, Testing, App Store, Google Play, RESTful APIs",
            "Certifications": "Apple Certified iOS Developer, Google Certified Android Developer, React Native Certified Developer"
        },
        {
            "Job Title": "Natural Language Processing Engineer",
            "Job Description": "Develops systems for understanding and generating human language. Responsibilities include NLP model development, text analysis, and language understanding systems.",
            "Skills": "Python, NLP, Machine Learning, Deep Learning, TensorFlow, PyTorch, BERT, Transformers, Text Processing, Linguistics, AWS, Azure, Hugging Face",
            "Certifications": "Google NLP Professional, IBM NLP Professional, Deep Learning Specialization"
        },
        {
            "Job Title": "QA Engineer",
            "Job Description": "Ensures software quality through testing and validation. Responsibilities include test planning, execution, automation, and reporting.",
            "Skills": "Testing, QA, Test Automation, Selenium, JUnit, TestNG, API Testing, Performance Testing, Load Testing, Test Planning, Bug Tracking, CI/CD, Jenkins",
            "Certifications": "ISTQB Certified Tester, Selenium Certified Tester, AWS Certified DevOps Engineer"
        },
        {
            "Job Title": "Robotics Engineer",
            "Job Description": "Designs and develops robotic systems and automation solutions. Responsibilities include robot programming, control systems, and hardware integration.",
            "Skills": "Python, C++, Robotics, ROS, Control Systems, Computer Vision, Sensors, Hardware Integration, Machine Learning, Electronics, Mechanics, 3D Modeling, CAD",
            "Certifications": "ROS Certified Developer, Robotics Professional, Automation Certified Engineer"
        },
        {
            "Job Title": "Salesforce Developer",
            "Job Description": "Develops custom solutions on the Salesforce platform. Responsibilities include Apex development, Lightning components, and Salesforce integration.",
            "Skills": "Apex, Lightning, Salesforce, SOQL, SOSL, JavaScript, HTML, CSS, Salesforce DX, Visualforce, Integration, RESTful APIs, SOAP, Salesforce Admin",
            "Certifications": "Salesforce Certified Platform Developer, Salesforce Certified Administrator, Salesforce Certified App Builder"
        },
        {
            "Job Title": "Site Reliability Engineer",
            "Job Description": "Ensures system reliability and performance through automation and monitoring. Responsibilities include infrastructure management, incident response, and reliability engineering.",
            "Skills": "SRE, DevOps, Monitoring, Automation, Kubernetes, Docker, Terraform, Ansible, Prometheus, Grafana, ELK Stack, Incident Response, Chaos Engineering, SLO/SLI",
            "Certifications": "Google SRE Professional, AWS Certified DevOps Engineer, Kubernetes Administrator"
        },
        {
            "Job Title": "Systems Administrator",
            "Job Description": "Manages and maintains IT infrastructure and systems. Responsibilities include server administration, network management, and system security.",
            "Skills": "Linux, Windows Server, Networking, Active Directory, Virtualization, VMware, Hyper-V, Shell Scripting, PowerShell, Security, Backup and Recovery, Monitoring, ITIL",
            "Certifications": "CompTIA Server+, Microsoft Certified: Windows Server, Red Hat Certified System Administrator"
        },
        {
            "Job Title": "Technical Lead",
            "Job Description": "Leads development teams and provides technical guidance. Responsibilities include architecture design, code review, and team mentoring.",
            "Skills": "Leadership, Architecture, Software Design, Code Review, Mentoring, Communication, Project Management, Agile, Scrum, Technical Documentation, Problem Solving, Decision Making",
            "Certifications": "AWS Certified Solutions Architect, Microsoft Certified: Azure Solutions Architect, PMP"
        },
        {
            "Job Title": "Web Developer",
            "Job Description": "Develops websites and web applications. Responsibilities include frontend and backend development, responsive design, and web optimization.",
            "Skills": "HTML, CSS, JavaScript, PHP, Python, Ruby, SQL, WordPress, Drupal, Responsive Design, Web Accessibility, SEO, Web Performance, RESTful APIs",
            "Certifications": "Google Web Developer, Microsoft Web Developer, Full Stack Web Developer"
        }
    ];

    console.log('Job dataset loaded with', jobDataset.length, 'jobs');

    // Tab switching functionality
    methodTabs.forEach(tab => {
        tab.addEventListener('click', () => {
            // Remove active class from all tabs
            methodTabs.forEach(t => t.classList.remove('active'));
            // Add active class to clicked tab
            tab.classList.add('active');
            
            // Show/hide appropriate content
            const isUploadTab = tab.querySelector('i').classList.contains('fa-upload');
            uploadArea.style.display = isUploadTab ? 'block' : 'none';
            fileInfo.style.display = isUploadTab && fileInput.files[0] ? 'flex' : 'none';
            skillsContainer.style.display = isUploadTab ? 'none' : 'block';
        });
    });

    // File upload functionality
    browseBtn.addEventListener('click', () => fileInput.click());
    
    uploadArea.addEventListener('dragover', (e) => {
        e.preventDefault();
        uploadArea.style.borderColor = '#7752FE';
    });

    uploadArea.addEventListener('dragleave', () => {
        uploadArea.style.borderColor = '#ddd';
    });

    uploadArea.addEventListener('drop', (e) => {
        e.preventDefault();
        uploadArea.style.borderColor = '#ddd';
        const file = e.dataTransfer.files[0];
        handleFileUpload(file);
    });

    fileInput.addEventListener('change', (e) => {
        const file = e.target.files[0];
        handleFileUpload(file);
    });

    function handleFileUpload(file) {
        if (!file) {
            showError('Please select a file');
            return;
        }

        // Check file extension
        const fileName = file.name.toLowerCase();
        const allowedExtensions = ['.pdf', '.doc', '.docx'];
        const hasValidExtension = allowedExtensions.some(ext => fileName.endsWith(ext));

        if (!hasValidExtension) {
            showError('Please upload a PDF or Word document');
            return;
        }

        // Check file size (max 5MB)
        const maxSize = 5 * 1024 * 1024; // 5MB in bytes
        if (file.size > maxSize) {
            showError('File size should be less than 5MB');
            return;
        }

        // Show file info
        fileInfo.style.display = 'flex';
        fileInfo.querySelector('p').textContent = file.name;
        uploadArea.style.display = 'none';
    }

    // Remove file functionality
    removeFileBtn.addEventListener('click', () => {
        fileInput.value = '';
        fileInfo.style.display = 'none';
        uploadArea.style.display = 'block';
    });

    // Find matches functionality
    findMatchesBtn.addEventListener('click', () => {
        const activeTab = document.querySelector('.method-tab.active');
        const isUploadTab = activeTab.querySelector('i').classList.contains('fa-upload');
        
        if (isUploadTab && !fileInput.files[0]) {
            showError('Please upload a resume file');
            return;
        }
        
        if (!isUploadTab && !skillsInput.value.trim()) {
            showError('Please enter your skills');
            return;
        }

        // Show loading state
        findMatchesBtn.disabled = true;
        findMatchesBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Finding recommendations...';

        // Process the request
        let userSkills = [];
        
        if (isUploadTab) {
            // In a real application, you would parse the PDF here
            // For now, we'll use a sample set of skills
            userSkills = ['JavaScript', 'React', 'Node.js', 'HTML', 'CSS'];
        } else {
            // Get skills from textarea
            userSkills = skillsInput.value
                .split(',')
                .map(skill => skill.trim())
                .filter(skill => skill.length > 0);
        }

        // Find matching jobs
        const matches = findMatchingJobs(userSkills);
        displayResults(matches);
        
        // Reset button state
        findMatchesBtn.disabled = false;
        findMatchesBtn.innerHTML = '<i class="fas fa-search"></i> Job Recommendations';
    });

    function findMatchingJobs(userSkills) {
        // Convert user skills to lowercase for case-insensitive matching
        const normalizedUserSkills = userSkills.map(skill => skill.toLowerCase());
        
        // Calculate match score for each job
        const matches = jobDataset.map(job => {
            // Get skills from the job dataset
            const jobSkills = job.Skills ? job.Skills.split(',').map(skill => skill.trim()) : [];
            const normalizedJobSkills = jobSkills.map(skill => skill.toLowerCase());
            
            // Count matching skills
            const matchingSkills = normalizedJobSkills.filter(jobSkill => 
                normalizedUserSkills.some(userSkill => 
                    userSkill.includes(jobSkill) || jobSkill.includes(userSkill)
                )
            );
            
            // Calculate match score (percentage of matching skills)
            const matchScore = jobSkills.length > 0 
                ? Math.round((matchingSkills.length / jobSkills.length) * 100) 
                : 0;
            
            return {
                title: job["Job Title"],
                company: "Various Companies", // The dataset doesn't include company names
                description: job["Job Description"] || "No description available",
                skills: jobSkills,
                matchScore: matchScore
            };
        });

        // Filter jobs with at least 20% match, sort by match score, and take top 5-6
        return matches
            .filter(job => job.matchScore >= 20)
            .sort((a, b) => b.matchScore - a.matchScore)
            .slice(0, 6); // Only return top 6 matches
    }

    function displayResults(matches) {
        resultsContainer.style.display = 'block';
        resultsCount.textContent = matches.length;
        
        // Clear previous results
        jobMatches.innerHTML = '';
        
        if (matches.length === 0) {
            jobMatches.innerHTML = '<div class="no-results">No matching jobs found. Try adding more skills or different skills.</div>';
            return;
        }
        
        // Add new job cards with only titles and match percentages
        matches.forEach(job => {
            const jobCard = document.createElement('div');
            jobCard.className = 'job-card';
            jobCard.innerHTML = `
                <div class="job-title-match">
                    <h3>${job.title}</h3>
                    <div class="match-score">
                        <i class="fas fa-chart-line"></i>
                        ${job.matchScore}% Match
                    </div>
                </div>
            `;
            jobMatches.appendChild(jobCard);
        });
    }

    function showError(message) {
        // Create error element if it doesn't exist
        let errorElement = document.querySelector('.error-message');
        if (!errorElement) {
            errorElement = document.createElement('div');
            errorElement.className = 'error-message';
            findMatchesBtn.parentElement.insertBefore(errorElement, findMatchesBtn);
        }
        
        errorElement.textContent = message;
        errorElement.style.display = 'block';
        
        // Hide error after 3 seconds
        setTimeout(() => {
            errorElement.style.display = 'none';
        }, 3000);
    }
}); 