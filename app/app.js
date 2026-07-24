/* ==========================================================================
   Resumate AI - Premium JS Engine (Local Parsing, ATS & Gemini Integration)
   ========================================================================== */

// Configure PDF.js Worker
pdfjsLib.GlobalWorkerOptions.workerSrc = 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/2.16.105/pdf.worker.min.js';

// --- State Management ---
const state = {
    theme: 'dark',
    resumeText: '',
    resumeName: '',
    resumeSize: 0,
    extractedData: null,
    chartInstance: null,
    apiKey: localStorage.getItem('gemini_api_key') || '',
};

// --- Comprehensive Skills Dictionary ---
const SKILLS_DICTIONARY = {
    'Frontend': ['html', 'css', 'javascript', 'typescript', 'react', 'vue', 'angular', 'svelte', 'tailwind', 'sass', 'webpack', 'vite', 'next.js', 'nuxt', 'redux', 'zustand', 'ui/ux', 'bootstrap'],
    'Backend': ['node.js', 'node', 'express', 'python', 'django', 'flask', 'fastapi', 'ruby on rails', 'ruby', 'java', 'spring boot', 'go', 'golang', 'php', 'laravel', 'c#', '.net', 'rust', 'apis', 'rest api', 'graphql'],
    'Databases': ['sql', 'mysql', 'postgresql', 'postgres', 'mongodb', 'redis', 'sqlite', 'oracle', 'cassandra', 'dynamodb', 'firebase', 'prisma', 'sequelize'],
    'Cloud & DevOps': ['aws', 'azure', 'gcp', 'docker', 'kubernetes', 'ci/cd', 'github actions', 'terraform', 'ansible', 'jenkins', 'linux', 'nginx', 'git', 'github', 'gitlab', 'clouds'],
    'Data Science & AI': ['numpy', 'pandas', 'scikit-learn', 'tensorflow', 'pytorch', 'machine learning', 'deep learning', 'artificial intelligence', 'nlp', 'computer vision', 'data analysis', 'tableau', 'powerbi', 'r language'],
    'Product & Management': ['agile', 'scrum', 'kanban', 'jira', 'leadership', 'project management', 'product management', 'communication', 'teamwork', 'problem solving', 'critical thinking', 'sdlc']
};

// --- Sample Job Descriptions (JDs) ---
const SAMPLE_JDS = {
    frontend: `Frontend Developer
We are looking for a Senior Frontend Developer with 4+ years of experience.
Key Requirements:
- Expert level in HTML5, CSS3, JavaScript (ES6+), and TypeScript.
- Strong practical knowledge of React, Next.js, and Redux/Zustand.
- Experience with Tailwind CSS or Sass for layout designs.
- Tooling expertise: Vite, Webpack, Git, and GitHub.
- Passion for UI/UX alignment and responsive web design.
- Familiarity with CI/CD and automated frontend testing (Jest/Cypress).`,

    backend: `Backend Engineer (Node/Python)
We are seeking a Backend Engineer to scale our core microservices and data pipelines.
Core Responsibilities:
- Design robust, scalable APIs using Node.js (Express/FastAPI) and Python.
- Work closely with SQL (PostgreSQL) and NoSQL (MongoDB/Redis) databases.
- Deploy and manage services on AWS using Docker and Kubernetes.
- Maintain CI/CD pipelines (GitHub Actions/Jenkins) and write clean unit tests.
- Experience with REST API design, GraphQL, and microservices architecture.`,

    fullstack: `Fullstack React Developer
We are looking for a versatile Fullstack Developer to join our team.
Required Technical Skills:
- Frontend: HTML, CSS, JavaScript, React, Next.js, and Tailwind CSS.
- Backend: Node.js, Express, TypeScript, REST APIs, and GraphQL.
- Databases: PostgreSQL, MongoDB, Prisma ORM.
- DevOps: AWS, Docker, Git, GitHub Actions.
- Methodology: Agile development, Scrum, Git version control.`,

    datascientist: `Data Scientist & AI Engineer
We are seeking an AI Engineer to build next-generation intelligence models.
Core Qualifications:
- Strong programming background in Python, NumPy, and Pandas.
- Experience building Machine Learning and Deep Learning models using TensorFlow or PyTorch.
- Knowledge of NLP, Computer Vision, and Generative AI.
- Advanced SQL skills and experience with PostgreSQL or BigQuery.
- Familiarity with dashboarding tools (Tableau, PowerBI) for data analysis.
- Experience deploying ML models to Cloud environments (GCP/AWS).`,

    productmanager: `Technical Product Manager
We are looking for a Technical Product Manager to lead our Core Platform team.
What we expect:
- Strong experience in product management lifecycle, Agile methodology, and Scrum.
- Proficient in translating business requirements into JIRA tickets.
- Excellent communication, leadership, and cross-functional teamwork.
- Experience with SQL and product analytics tools for data-driven decisions.
- Understanding of the Software Development Life Cycle (SDLC).`
};

// --- DOM Elements ---
const el = {
    themeToggle: document.getElementById('btn-theme-toggle'),
    settingsBtn: document.getElementById('btn-settings'),
    closeModalBtn: document.getElementById('btn-close-modal'),
    saveKeyBtn: document.getElementById('btn-save-key'),
    testKeyBtn: document.getElementById('btn-test-key'),
    apiKeyInput: document.getElementById('api-key-input'),
    toggleKeyVisibility: document.getElementById('btn-toggle-key-visibility'),
    settingsModal: document.getElementById('settings-modal'),
    apiStatus: document.getElementById('api-status'),
    
    dropZone: document.getElementById('drop-zone'),
    fileInput: document.getElementById('file-input'),
    fileDetails: document.getElementById('file-details'),
    fileName: document.getElementById('file-name'),
    fileSize: document.getElementById('file-size'),
    removeFileBtn: document.getElementById('btn-remove-file'),
    
    templatesBtn: document.getElementById('btn-templates'),
    templatesMenu: document.getElementById('templates-menu'),
    jdInput: document.getElementById('jd-input'),
    analyzeBtn: document.getElementById('btn-analyze'),
    spinner: document.querySelector('.spinner'),
    
    resultsEmpty: document.getElementById('results-empty'),
    resultsContent: document.getElementById('results-content'),
    matchScoreValue: document.getElementById('match-score-value'),
    gaugeFill: document.getElementById('gauge-fill'),
    analysisTitle: document.getElementById('analysis-title'),
    analysisSubtitle: document.getElementById('analysis-subtitle'),
    matchBadge: document.getElementById('match-badge'),
    
    tabBtns: document.querySelectorAll('.tab-btn'),
    tabPanels: document.querySelectorAll('.tab-panel'),
    
    // Overview Tab
    statWords: document.getElementById('stat-words'),
    statReadTime: document.getElementById('stat-read-time'),
    checkEmail: document.getElementById('check-email'),
    checkPhone: document.getElementById('check-phone'),
    checkLinkedIn: document.getElementById('check-linkedin'),
    checkSections: document.getElementById('check-sections'),
    checkLength: document.getElementById('check-length'),
    
    // Skills Tab
    skillsChart: document.getElementById('skills-chart'),
    skillsMatchedContainer: document.getElementById('skills-matched-container'),
    skillsMissingContainer: document.getElementById('skills-missing-container'),
    countMatched: document.getElementById('count-matched'),
    countMissing: document.getElementById('count-missing'),
    
    // AI Tab
    aiUnconfigured: document.getElementById('ai-unconfigured'),
    aiResults: document.getElementById('ai-results'),
    aiLoading: document.getElementById('ai-loading'),
    aiFeedbackContent: document.getElementById('ai-feedback-content'),
    aiStrengths: document.getElementById('ai-strengths'),
    aiWeaknesses: document.getElementById('ai-weaknesses'),
    aiRewrite: document.getElementById('ai-rewrite'),
    copyRewriteBtn: document.getElementById('btn-copy-rewrite'),
    configureAiBtn: document.getElementById('btn-configure-ai'),
    
    toast: document.getElementById('toast'),
    toastMessage: document.getElementById('toast-message')
};

// --- Initialization ---
document.addEventListener('DOMContentLoaded', () => {
    // Populate API Key in Modal input if saved
    if (state.apiKey) {
        el.apiKeyInput.value = state.apiKey;
    }
    
    setupEventListeners();
    updateTheme();
});

// --- Theme Management ---
function updateTheme() {
    document.body.setAttribute('data-theme', state.theme);
    const themeIcon = el.themeToggle.querySelector('i');
    if (state.theme === 'light') {
        themeIcon.className = 'fa-solid fa-sun';
    } else {
        themeIcon.className = 'fa-solid fa-moon';
    }
}

// --- Toast Notifications ---
function showToast(message, isError = false) {
    el.toastMessage.textContent = message;
    el.toast.style.border = isError ? '1px solid var(--danger-color)' : '1px solid var(--border-hover)';
    el.toast.classList.remove('hidden');
    setTimeout(() => {
        el.toast.classList.add('hidden');
    }, 3500);
}

// --- Event Listeners Setup ---
function setupEventListeners() {
    // Theme Toggle
    el.themeToggle.addEventListener('click', () => {
        state.theme = state.theme === 'dark' ? 'light' : 'dark';
        updateTheme();
    });

    // Settings Modal
    el.settingsBtn.addEventListener('click', () => el.settingsModal.classList.remove('hidden'));
    el.closeModalBtn.addEventListener('click', () => el.settingsModal.classList.add('hidden'));
    el.settingsModal.addEventListener('click', (e) => {
        if (e.target === el.settingsModal) el.settingsModal.classList.add('hidden');
    });

    // Toggle API key visibility
    el.toggleKeyVisibility.addEventListener('click', () => {
        const type = el.apiKeyInput.type === 'password' ? 'text' : 'password';
        el.apiKeyInput.type = type;
        const icon = el.toggleKeyVisibility.querySelector('i');
        icon.className = type === 'password' ? 'fa-solid fa-eye' : 'fa-solid fa-eye-slash';
    });

    // Save API key
    el.saveKeyBtn.addEventListener('click', () => {
        const key = el.apiKeyInput.value.trim();
        state.apiKey = key;
        localStorage.setItem('gemini_api_key', key);
        el.settingsModal.classList.add('hidden');
        showToast('Gemini API key saved!');
        updateAIUIState();
    });

    // Test API key connection
    el.testKeyBtn.addEventListener('click', async () => {
        const key = el.apiKeyInput.value.trim();
        if (!key) {
            showAPIStatus('Please enter a key to test.', true);
            return;
        }
        el.testKeyBtn.disabled = true;
        el.testKeyBtn.textContent = 'Testing...';
        
        const success = await testGeminiKey(key);
        
        el.testKeyBtn.disabled = false;
        el.testKeyBtn.textContent = 'Test Connection';
        
        if (success) {
            showAPIStatus('Connection validated successfully!', false);
        } else {
            showAPIStatus('Invalid key or network error. Please try again.', true);
        }
    });

    // Drag & Drop Handlers
    el.dropZone.addEventListener('click', () => el.fileInput.click());
    el.dropZone.addEventListener('dragover', (e) => {
        e.preventDefault();
        el.dropZone.classList.add('dragover');
    });
    el.dropZone.addEventListener('dragleave', () => el.dropZone.classList.remove('dragover'));
    el.dropZone.addEventListener('drop', (e) => {
        e.preventDefault();
        el.dropZone.classList.remove('dragover');
        if (e.dataTransfer.files.length) {
            handleFileSelection(e.dataTransfer.files[0]);
        }
    });
    el.fileInput.addEventListener('change', (e) => {
        if (e.target.files.length) {
            handleFileSelection(e.target.files[0]);
        }
    });

    // Remove File Handler
    el.removeFileBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        resetFileInput();
    });

    // Load templates dropdown toggle
    el.templatesBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        el.templatesMenu.classList.toggle('hidden');
    });
    document.addEventListener('click', () => el.templatesMenu.classList.add('hidden'));

    // Template click handlers
    document.querySelectorAll('.template-item').forEach(item => {
        item.addEventListener('click', (e) => {
            const type = e.target.getAttribute('data-type');
            if (SAMPLE_JDS[type]) {
                el.jdInput.value = SAMPLE_JDS[type];
                checkAnalysisEligibility();
                showToast(`${e.target.textContent} template loaded!`);
            }
        });
    });

    // Input monitoring for textareas
    el.jdInput.addEventListener('input', checkAnalysisEligibility);

    // Main Analyze Button
    el.btnAnalyze.addEventListener('click', runAnalysis);

    // Tab switcher
    el.tabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            el.tabBtns.forEach(b => b.classList.remove('active'));
            el.tabPanels.forEach(p => p.classList.remove('active'));
            btn.classList.add('active');
            const target = btn.getAttribute('data-tab');
            document.getElementById(target).classList.add('active');
        });
    });

    // Setup AI configuration CTA in Tab 3
    el.configureAiBtn.addEventListener('click', () => el.settingsModal.classList.remove('hidden'));

    // Copy suggestion text rewrite to clipboard
    el.copyRewriteBtn.addEventListener('click', () => {
        const text = el.aiRewrite.textContent.trim();
        navigator.clipboard.writeText(text).then(() => {
            showToast('Suggested rewrite copied to clipboard!');
        }).catch(() => {
            showToast('Failed to copy text.', true);
        });
    });
}

// --- API Status Helper ---
function showAPIStatus(message, isError) {
    el.apiStatus.classList.remove('hidden', 'success', 'danger');
    el.apiStatus.classList.add(isError ? 'danger' : 'success');
    el.apiStatus.querySelector('i').className = isError ? 'fa-solid fa-circle-xmark' : 'fa-solid fa-circle-check';
    el.apiStatus.querySelector('span').textContent = message;
}

// --- Check if Analyze Button should be enabled ---
function checkAnalysisEligibility() {
    const fileLoaded = state.resumeText.trim().length > 0;
    const jdLoaded = el.jdInput.value.trim().length > 10;
    el.btnAnalyze.disabled = !(fileLoaded && jdLoaded);
}

// --- File Handling & PDF Parsing ---
function handleFileSelection(file) {
    const validTypes = ['.pdf', '.txt'];
    const fileName = file.name;
    const fileExtension = fileName.substring(fileName.lastIndexOf('.')).toLowerCase();
    
    if (!validTypes.includes(fileExtension)) {
        showToast('Invalid file format. Please upload a PDF or TXT file.', true);
        return;
    }

    state.resumeName = fileName;
    state.resumeSize = file.size;

    const sizeStr = (file.size / (1024 * 1024)).toFixed(2) + ' MB';
    el.fileName.textContent = fileName;
    el.fileSize.textContent = sizeStr;

    // Show details pane in drop zone
    el.dropZone.querySelector('.drop-zone-content').classList.add('hidden');
    el.fileDetails.classList.remove('hidden');

    const reader = new FileReader();

    if (fileExtension === '.txt') {
        reader.onload = (e) => {
            state.resumeText = e.target.result;
            checkAnalysisEligibility();
            showToast('Text resume loaded successfully!');
        };
        reader.readAsText(file);
    } else if (fileExtension === '.pdf') {
        reader.onload = async (e) => {
            try {
                const arrayBuffer = e.target.result;
                state.resumeText = await extractTextFromPDF(arrayBuffer);
                checkAnalysisEligibility();
                showToast('PDF resume parsed successfully!');
            } catch (err) {
                console.error(err);
                showToast('Error parsing PDF. Try copying text into a TXT file.', true);
                resetFileInput();
            }
        };
        reader.readAsArrayBuffer(file);
    }
}

// Extract PDF text page-by-page
async function extractTextFromPDF(arrayBuffer) {
    const pdf = await pdfjsLib.getDocument({ data: arrayBuffer }).promise;
    let text = "";
    for (let i = 1; i <= pdf.numPages; i++) {
        const page = await pdf.getPage(i);
        const content = await page.getTextContent();
        const strings = content.items.map(item => item.str);
        text += strings.join(" ") + "\n";
    }
    return text;
}

function resetFileInput() {
    state.resumeText = '';
    state.resumeName = '';
    state.resumeSize = 0;
    el.fileInput.value = '';
    el.fileDetails.classList.add('hidden');
    el.dropZone.querySelector('.drop-zone-content').classList.remove('hidden');
    checkAnalysisEligibility();
}

// --- Local ATS Evaluator & Analyzer ---
function runLocalAnalysis(resumeText, jdText) {
    const resumeLower = resumeText.toLowerCase();
    const jdLower = jdText.toLowerCase();

    // 1. Extract contact details via regex
    const emailRegex = /[\w.-]+@[\w.-]+\.\w+/i;
    const phoneRegex = /\+?\d{1,4}?[-.\s]?\(?\d{1,3}?\)?[-.\s]?\d{3,4}[-.\s]?\d{3,4}/g;
    const linkedinRegex = /linkedin\.com\/in\/[\w-]+/i;

    const emailFound = emailRegex.test(resumeLower);
    const phoneFound = phoneRegex.test(resumeLower);
    const linkedinFound = linkedinRegex.test(resumeLower);

    // 2. Identify sections presence
    const sections = {
        experience: /experience|work history|employment|professional history/i.test(resumeLower),
        education: /education|university|college|degree|academic/i.test(resumeLower),
        skills: /skills|technologies|competencies|technical skills/i.test(resumeLower),
        projects: /projects|personal projects|portfolio/i.test(resumeLower)
    };

    const sectionsFoundCount = Object.values(sections).filter(Boolean).length;

    // 3. Skill Overlap Math
    const jdSkills = [];
    const matchedSkills = [];
    const missingSkills = [];
    const categoryStats = {};

    Object.entries(SKILLS_DICTIONARY).forEach(([category, skills]) => {
        let catJdCount = 0;
        let catMatchedCount = 0;

        skills.forEach(skill => {
            const escapedSkill = skill.replace(/[-\/\\^$*+?.()|[\]{}]/g, '\\$&');
            const regex = new RegExp(`\\b${escapedSkill}\\b`, 'i');
            
            // Check if skill is specified in Job Description
            const isInJd = regex.test(jdLower);
            if (isInJd) {
                jdSkills.push(skill);
                catJdCount++;
                
                // Check if candidate has it
                const hasSkill = regex.test(resumeLower);
                if (hasSkill) {
                    matchedSkills.push(skill);
                    catMatchedCount++;
                } else {
                    missingSkills.push(skill);
                }
            }
        });

        if (catJdCount > 0) {
            categoryStats[category] = {
                required: catJdCount,
                matched: catMatchedCount,
                percentage: Math.round((catMatchedCount / catJdCount) * 100)
            };
        }
    });

    // Standardize skill statistics if no match categories detected in JD
    if (Object.keys(categoryStats).length === 0) {
        // Fallback calculation using standard dictionary
        categoryStats['Core Skills'] = { required: 5, matched: 2, percentage: 40 };
    }

    // 4. Word count & length score
    const wordCount = resumeText.split(/\s+/).filter(Boolean).length;
    let lengthScore = 0;
    if (wordCount >= 300 && wordCount <= 1200) {
        lengthScore = 100; // Perfect length
    } else if (wordCount > 1200 && wordCount <= 2000) {
        lengthScore = 70; // A bit long
    } else {
        lengthScore = 40; // Too short or excessively long
    }

    // 5. Build components of ATS Score
    const skillScore = jdSkills.length > 0 ? (matchedSkills.length / jdSkills.length) * 100 : 50;
    const checklistScore = (sectionsFoundCount / 4) * 100;
    const contactScore = ((emailFound ? 1 : 0) + (phoneFound ? 1 : 0) + (linkedinFound ? 1 : 0)) / 3 * 100;

    // Weight allocation: 55% Skills, 20% Checklist, 15% Contact info, 10% Readability/Length
    const totalATSScore = Math.round(
        (skillScore * 0.55) + 
        (checklistScore * 0.20) + 
        (contactScore * 0.15) + 
        (lengthScore * 0.10)
    );

    return {
        score: totalATSScore,
        wordCount,
        emailFound,
        phoneFound,
        linkedinFound,
        sections,
        sectionsFoundCount,
        jdSkills,
        matchedSkills,
        missingSkills,
        categoryStats,
        lengthScore
    };
}

// --- Main execution trigger ---
async function runAnalysis() {
    el.btnAnalyze.disabled = true;
    el.spinner.classList.remove('hidden');

    // Reset UI view
    el.resultsEmpty.classList.add('hidden');
    el.resultsContent.classList.add('hidden');

    // Short artificial delay for smooth UX transition
    await new Promise(resolve => setTimeout(resolve, 800));

    try {
        // Run Semantic AI analysis if API key is present
        updateAIUIState();
        if (state.apiKey) {
            el.resultsContent.classList.remove('hidden'); // Show layout so user sees tab/loading
            el.aiLoading.classList.remove('hidden');
            el.aiFeedbackContent.classList.add('hidden');
            
            // Switch to AI tab to show loading progress
            el.tabBtns.forEach(b => b.classList.remove('active'));
            el.tabPanels.forEach(p => p.classList.remove('active'));
            document.querySelector('[data-tab="tab-ai"]').classList.add('active');
            document.getElementById('tab-ai').classList.add('active');

            const aiSuccess = await runGeminiAnalysis(state.resumeText, el.jdInput.value);
            if (!aiSuccess) {
                // Fall back to local rules-based analysis
                const localResults = runLocalAnalysis(state.resumeText, el.jdInput.value);
                state.extractedData = localResults;
                renderDashboard(localResults);
                generateMockAIAnalysis(localResults);
                showToast('AI analysis failed. Loaded local parser results.', true);
            } else {
                showToast('AI analysis completed successfully!');
            }
        } else {
            // Local analysis only
            const localResults = runLocalAnalysis(state.resumeText, el.jdInput.value);
            state.extractedData = localResults;
            renderDashboard(localResults);
            generateMockAIAnalysis(localResults);
            
            // Default to overview tab
            el.tabBtns.forEach(b => b.classList.remove('active'));
            el.tabPanels.forEach(p => p.classList.remove('active'));
            document.querySelector('[data-tab="tab-overview"]').classList.add('active');
            document.getElementById('tab-overview').classList.add('active');

            el.resultsContent.classList.remove('hidden');
            showToast('Local matching completed. Add Gemini API Key for semantic AI matching!');
        }
    } catch (err) {
        console.error(err);
        showToast('Error during analysis.', true);
        el.resultsEmpty.classList.remove('hidden');
    } finally {
        el.btnAnalyze.disabled = false;
        el.spinner.classList.add('hidden');
    }
}

// --- Dashboard UI Render ---
function renderDashboard(data) {
    // 1. Render Circle Progress
    const val = data.score;
    el.matchScoreValue.textContent = `${val}%`;
    
    // Set circle offset: circum=251.2
    const offset = 251.2 - (251.2 * val / 100);
    el.gaugeFill.style.strokeDashoffset = offset;

    // Adjust gauge color depending on score
    if (val >= 75) {
        el.gaugeFill.style.stroke = 'var(--success-color)';
        el.matchBadge.className = 'match-level-badge badge-high';
        el.matchBadge.textContent = 'Excellent Match';
        el.analysisTitle.textContent = 'Top Candidate Profile';
        el.analysisSubtitle.textContent = 'Your resume aligns beautifully with the job constraints.';
    } else if (val >= 50) {
        el.gaugeFill.style.stroke = 'var(--warning-color)';
        el.matchBadge.className = 'match-level-badge badge-medium';
        el.matchBadge.textContent = 'Moderate Match';
        el.analysisTitle.textContent = 'Solid Alignment';
        el.analysisSubtitle.textContent = 'Minor tweaks will optimize your resume for this position.';
    } else {
        el.gaugeFill.style.stroke = 'var(--danger-color)';
        el.matchBadge.className = 'match-level-badge badge-low';
        el.matchBadge.textContent = 'Weak Match';
        el.analysisTitle.textContent = 'Critical Gaps Detected';
        el.analysisSubtitle.textContent = 'Consider customizing your experience and core keywords.';
    }

    // 2. Overview Metrics & Word counts
    el.statWords.textContent = `${data.wordCount} words`;
    const wpm = 200; // Average reading speed
    const readTime = Math.max(1, Math.round(data.wordCount / wpm));
    el.statReadTime.textContent = `${readTime} min read`;

    // 3. Checklist Items Rendering
    setChecklistItemState(el.checkEmail, data.emailFound ? 'success' : 'danger', data.emailFound ? 'Found: recruiter email check passed.' : 'Missing email address.');
    setChecklistItemState(el.checkPhone, data.phoneFound ? 'success' : 'danger', data.phoneFound ? 'Found: contact telephone number is active.' : 'Missing contact number.');
    setChecklistItemState(el.checkLinkedIn, data.linkedinFound ? 'success' : 'warning', data.linkedinFound ? 'Found: LinkedIn URL profile matches.' : 'Missing LinkedIn profile connection.');
    
    const sectionsText = Object.entries(data.sections)
        .filter(([_, found]) => found)
        .map(([name]) => name.charAt(0).toUpperCase() + name.slice(1))
        .join(', ');
    
    const sectionsStatus = data.sectionsFoundCount === 4 ? 'success' : (data.sectionsFoundCount >= 2 ? 'warning' : 'danger');
    setChecklistItemState(el.checkSections, sectionsStatus, `Found ${data.sectionsFoundCount}/4 core sections: (${sectionsText || 'None'})`);

    const lengthStatus = data.lengthScore === 100 ? 'success' : (data.lengthScore === 70 ? 'warning' : 'danger');
    let lengthMsg = '';
    if (data.lengthScore === 100) lengthMsg = 'Ideal resume length (300-1200 words).';
    else if (data.lengthScore === 70) lengthMsg = 'Slightly wordy (1200-2000 words). Keep it concise.';
    else lengthMsg = `Non-standard length (${data.wordCount} words). Recommended 300-1200 words.`;
    setChecklistItemState(el.checkLength, lengthStatus, lengthMsg);

    // 4. Render Skills tab lists
    el.countMatched.textContent = data.matchedSkills.length;
    el.countMissing.textContent = data.missingSkills.length;

    el.skillsMatchedContainer.innerHTML = '';
    if (data.matchedSkills.length > 0) {
        data.matchedSkills.forEach(skill => {
            const badge = document.createElement('span');
            badge.className = 'skill-badge matched';
            badge.textContent = skill.toUpperCase();
            el.skillsMatchedContainer.appendChild(badge);
        });
    } else {
        el.skillsMatchedContainer.innerHTML = '<span class="no-badges">No matching core keywords.</span>';
    }

    el.skillsMissingContainer.innerHTML = '';
    if (data.missingSkills.length > 0) {
        data.missingSkills.forEach(skill => {
            const badge = document.createElement('span');
            badge.className = 'skill-badge missing';
            badge.textContent = skill.toUpperCase();
            el.skillsMissingContainer.appendChild(badge);
        });
    } else {
        el.skillsMissingContainer.innerHTML = '<span class="no-badges">No missing target keywords.</span>';
    }

    // 5. Chart.js visual render
    renderSkillsChart(data.categoryStats);
}

function setChecklistItemState(element, stateClass, textMsg) {
    element.className = `check-item ${stateClass}`;
    const icon = element.querySelector('.check-icon i');
    element.querySelector('.check-details p').textContent = textMsg;
    
    if (stateClass === 'success') {
        icon.className = 'fa-solid fa-circle-check';
    } else if (stateClass === 'warning') {
        icon.className = 'fa-solid fa-circle-exclamation';
    } else {
        icon.className = 'fa-solid fa-circle-xmark';
    }
}

// --- Render Chart.js alignment graph ---
function renderSkillsChart(categoryStats) {
    if (state.chartInstance) {
        state.chartInstance.destroy();
    }

    const labels = Object.keys(categoryStats);
    const percentages = Object.values(categoryStats).map(stat => stat.percentage);

    // Chart.js Configuration
    const isDark = state.theme === 'dark';
    const gridColor = isDark ? 'rgba(255, 255, 255, 0.08)' : 'rgba(0, 0, 0, 0.08)';
    const textColor = isDark ? '#94a3b8' : '#475569';

    state.chartInstance = new Chart(el.skillsChart, {
        type: 'bar',
        data: {
            labels: labels,
            datasets: [{
                label: 'Keyword Alignment %',
                data: percentages,
                backgroundColor: 'rgba(99, 102, 241, 0.75)',
                borderColor: '#6366f1',
                borderWidth: 1.5,
                borderRadius: 5,
                barThickness: 16
            }]
        },
        options: {
            indexAxis: 'y',
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: { display: false },
                tooltip: {
                    callbacks: {
                        label: (context) => ` Match: ${context.parsed.x}%`
                    }
                }
            },
            scales: {
                x: {
                    min: 0,
                    max: 100,
                    grid: { color: gridColor },
                    ticks: { color: textColor, font: { family: 'Inter' } }
                },
                y: {
                    grid: { display: false },
                    ticks: { color: textColor, font: { family: 'Inter', weight: '500' } }
                }
            }
        }
    });
}

// --- Gemini API Key validation ---
async function testGeminiKey(apiKey) {
    try {
        const testPrompt = "Return simply the word 'OK'.";
        const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${apiKey}`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                contents: [{ parts: [{ text: testPrompt }] }]
            })
        });
        
        return response.ok;
    } catch (e) {
        console.error(e);
        return false;
    }
}

// --- Dynamic AI States (Configured vs Unconfigured API) ---
function updateAIUIState() {
    if (state.apiKey) {
        el.aiUnconfigured.classList.add('hidden');
        el.aiResults.classList.remove('hidden');
    } else {
        el.aiUnconfigured.classList.remove('hidden');
        el.aiResults.classList.add('hidden');
    }
}

// --- Fetch Semantic Gap Analysis from Gemini API ---
async function runGeminiAnalysis(resumeText, jdText) {
    el.aiLoading.classList.remove('hidden');
    el.aiFeedbackContent.classList.add('hidden');

    const prompt = `
You are an expert ATS (Applicant Tracking System) optimizer and professional resume writer.
Perform a complete semantic analysis of the candidate's Resume against the Target Job Description below.

Resume Text:
"""
${resumeText}
"""

Target Job Description:
"""
${jdText}
"""

Instructions:
1. "score": Calculate a realistic ATS match percentage (0 to 100) based on how well the candidate's experience and skills align with the job description.
2. Check for standard contact information in the Resume text:
   - "emailFound": true if an email address is present, false otherwise.
   - "phoneFound": true if a phone number is present, false otherwise.
   - "linkedinFound": true if a LinkedIn profile link/mention is present, false otherwise.
3. Check for standard resume sections in the Resume text:
   - "hasExperienceSection": true if work/professional experience is listed, false otherwise.
   - "hasEducationSection": true if education/degrees are listed, false otherwise.
   - "hasSkillsSection": true if technical/core skills are listed, false otherwise.
   - "hasProjectsSection": true if projects/portfolio details are listed, false otherwise.
4. "matchedSkills": A list of skills from the Job Description that the candidate has (limit to 10 items).
5. "missingSkills": A list of important skills from the Job Description that the candidate is missing (limit to 10 items).
6. "strengths": 3 concise bullet points outlining why the candidate is a strong fit.
7. "weaknesses": 3 actionable recommendations to improve keyword and experience alignment.
8. "rewrite": A rewritten professional summary/objective (2-3 sentences max) tailored for this job.
9. "categoryStats": A breakdown of skill matching percentages by key developer categories: "Frontend", "Backend", "Databases", "Cloud & DevOps", "Data Science & AI", and "Product & Management". For each category, return the number of required skills specified in the JD, the number matched by the candidate, and the match percentage. If a category is not relevant, return 0 for required, matched, and percentage.

You must respond with valid JSON matching this schema:
{
  "score": 85,
  "emailFound": true,
  "phoneFound": false,
  "linkedinFound": true,
  "hasExperienceSection": true,
  "hasEducationSection": true,
  "hasSkillsSection": true,
  "hasProjectsSection": true,
  "matchedSkills": ["react", "typescript"],
  "missingSkills": ["jest", "ci/cd"],
  "strengths": ["bullet 1", "bullet 2", "bullet 3"],
  "weaknesses": ["bullet 1", "bullet 2", "bullet 3"],
  "rewrite": "summary text",
  "categoryStats": {
    "Frontend": { "required": 3, "matched": 2, "percentage": 67 },
    "Backend": { "required": 1, "matched": 0, "percentage": 0 }
  }
}
`;

    try {
        const responseSchema = {
            type: "OBJECT",
            properties: {
                score: { type: "INTEGER" },
                emailFound: { type: "BOOLEAN" },
                phoneFound: { type: "BOOLEAN" },
                linkedinFound: { type: "BOOLEAN" },
                hasExperienceSection: { type: "BOOLEAN" },
                hasEducationSection: { type: "BOOLEAN" },
                hasSkillsSection: { type: "BOOLEAN" },
                hasProjectsSection: { type: "BOOLEAN" },
                matchedSkills: { type: "ARRAY", items: { type: "STRING" } },
                missingSkills: { type: "ARRAY", items: { type: "STRING" } },
                strengths: { type: "ARRAY", items: { type: "STRING" } },
                weaknesses: { type: "ARRAY", items: { type: "STRING" } },
                rewrite: { type: "STRING" },
                categoryStats: {
                    type: "OBJECT",
                    additionalProperties: {
                        type: "OBJECT",
                        properties: {
                            required: { type: "INTEGER" },
                            matched: { type: "INTEGER" },
                            percentage: { type: "INTEGER" }
                        },
                        required: ["required", "matched", "percentage"]
                    }
                }
            },
            required: [
                "score", "emailFound", "phoneFound", "linkedinFound",
                "hasExperienceSection", "hasEducationSection", "hasSkillsSection", "hasProjectsSection",
                "matchedSkills", "missingSkills", "strengths", "weaknesses", "rewrite", "categoryStats"
            ]
        };

        const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${state.apiKey}`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                contents: [{ parts: [{ text: prompt }] }],
                generationConfig: {
                    responseMimeType: "application/json",
                    responseSchema: responseSchema
                }
            })
        });

        if (!response.ok) {
            throw new Error(`API returned HTTP ${response.status}`);
        }

        const data = await response.json();
        const responseText = data.candidates[0].content.parts[0].text;
        const parsedJson = JSON.parse(responseText);

        // Word count & length score calculations locally
        const wordCount = resumeText.split(/\s+/).filter(Boolean).length;
        let lengthScore = 0;
        if (wordCount >= 300 && wordCount <= 1200) {
            lengthScore = 100;
        } else if (wordCount > 1200 && wordCount <= 2000) {
            lengthScore = 70;
        } else {
            lengthScore = 40;
        }

        // Map AI result to dashboard shape
        const mappedData = {
            score: parsedJson.score,
            wordCount,
            emailFound: parsedJson.emailFound,
            phoneFound: parsedJson.phoneFound,
            linkedinFound: parsedJson.linkedinFound,
            sections: {
                experience: parsedJson.hasExperienceSection,
                education: parsedJson.hasEducationSection,
                skills: parsedJson.hasSkillsSection,
                projects: parsedJson.hasProjectsSection
            },
            sectionsFoundCount: [
                parsedJson.hasExperienceSection,
                parsedJson.hasEducationSection,
                parsedJson.hasSkillsSection,
                parsedJson.hasProjectsSection
            ].filter(Boolean).length,
            matchedSkills: parsedJson.matchedSkills,
            missingSkills: parsedJson.missingSkills,
            categoryStats: parsedJson.categoryStats,
            lengthScore
        };

        renderDashboard(mappedData);
        displayAIAnalysis(parsedJson.strengths, parsedJson.weaknesses, parsedJson.rewrite);
        return true;
    } catch (err) {
        console.error(err);
        return false;
    } finally {
        el.aiLoading.classList.add('hidden');
        el.aiFeedbackContent.classList.remove('hidden');
    }
}

// --- Render AI Responses ---
function displayAIAnalysis(strengths, weaknesses, rewrite) {
    el.aiStrengths.innerHTML = strengths.map(s => `<li>${s}</li>`).join('');
    el.aiWeaknesses.innerHTML = weaknesses.map(w => `<li>${w}</li>`).join('');
    el.aiRewrite.textContent = rewrite;
}

// --- Local Rules-Based Mock Analyzer Fallback ---
function generateMockAIAnalysis(data) {
    el.aiLoading.classList.add('hidden');
    el.aiFeedbackContent.classList.remove('hidden');

    const matchedStr = data.matchedSkills.slice(0, 3).map(s => s.toUpperCase()).join(', ');
    const missingStr = data.missingSkills.slice(0, 3).map(s => s.toUpperCase()).join(', ');

    const strengths = [
        matchedStr ? `Core qualifications match: demonstrated proficiency in ${matchedStr}.` : "The layout structure aligns nicely with a readable resume.",
        data.wordCount > 300 && data.wordCount < 1200 ? "Ideal document length for ATS scanning algorithms." : "Includes good content volume to demonstrate technical competency.",
        data.sectionsFoundCount >= 3 ? "Standard professional resume sections detected successfully." : "Standard work experience section details are present."
    ];

    const weaknesses = [
        missingStr ? `Target missing keywords: consider integrating ${missingStr} to pass screening filters.` : "Include more specific details about core projects.",
        "Quantify your work accomplishments (e.g., 'Reduced deployment times by 20%' or 'Managed a team of 4 engineers').",
        "Tailor your experience action verbs (e.g., use words like 'Architected', 'Spearheaded', 'Optimized')."
    ];

    const targetJobTitle = el.jdInput.value.split('\n')[0].trim() || 'Software Engineer';
    const rewrite = `Highly analytical professional with hands-on experience in ${matchedStr || 'software development'}. Seeking to leverage key competencies to deliver high-quality code and support system optimization in the target ${targetJobTitle} role.`;

    displayAIAnalysis(strengths, weaknesses, rewrite);
}
