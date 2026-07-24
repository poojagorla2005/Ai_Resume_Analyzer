# AI Resume Analyzer 🚀

A highly polished, client-side web application designed to evaluate your resume against a job description. It calculates an Applicant Tracking System (ATS) matching score, runs a series of critical checklist evaluations, visualizes skills overlap, and runs a semantic gap analysis using Google's Gemini API.

## Key Features

1. **Local PDF & Text Parsing**: Instantly extracts text from uploaded PDF resumes directly in the browser using PDF.js. Your resume data stays private and never leaves your computer (unless sent to Gemini).
2. **ATS Match Scoring**: Analyzes the overlap between the resume content and the job description, checking for key skills, contact details, standard resume sections, and readability.
3. **Interactive Visualizations**: View your skillset vs. the job description requirements in a beautifully animated chart powered by Chart.js.
4. **Direct Gemini AI Integration**:
   - Save your Gemini API key securely in `localStorage` via the settings panel.
   - Run advanced AI analysis using `gemini-2.5-flash` directly from the browser.
   - Get detailed strengths, weaknesses, and a rewritten professional summary tailored to the job description.
5. **Premium Dark Glassmorphism Design**: Experience a modern, glowing dark mode interface with micro-interactions and smooth animations.

## How to Run

Since the application is built entirely using standard web technologies (HTML, CSS, JS) and CDNs:

### Method 1: Just Double-Click (Easiest)
1. Open the project folder: `C:\Users\pooja\.gemini\antigravity\scratch\ai-resume-analyzer`.
2. Double-click [index.html](file:///C:/Users/pooja/.gemini/antigravity/scratch/ai-resume-analyzer/index.html) to open it in your browser.

### Method 2: Run a Local Dev Server (Recommended for full feature reliability)
If you want to run a local web server:
1. Open a terminal in the folder and run:
   ```bash
   npx serve .
   ```
   *or*
   ```bash
   python -m http.server 8000
   ```
2. Open the URL shown (e.g., `http://localhost:3000` or `http://localhost:8000`) in your browser.

## Getting a Gemini API Key
To unlock the "Advanced AI Analysis":
1. Visit the [Google AI Studio](https://aistudio.google.com/).
2. Create or obtain your free API Key.
3. Paste it into the Settings gear icon in the top-right corner of the app.
4. The key will be stored securely in your browser's local storage and used only to query the Gemini API directly from your browser.
