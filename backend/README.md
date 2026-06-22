# PhishGuard AI Backend

This is the production-ready, enterprise-grade threat intelligence and AI-powered phishing detection backend for **PhishGuard AI**. It handles lexical analyses, WHOIS/RDAP checks, threat feed integrations (VirusTotal, URLScan, PhishTank), Gemini Vision screenshot analysis, PDF report downloads, and security ticket escalations.

---

## Technical Stack & Architecture

- **Runtime**: Node.js (configured for modern ES Modules)
- **Framework**: Express.js
- **Database**: MongoDB (Mongoose schemas with indexes)
- **Authentication**: JWT Authorization & BCrypt password hashing
- **AI Integrations**: Google Gemini API (`@google/genai` SDK for NLP and Vision)
- **Feeds & APIs**: VirusTotal v3 API, URLScan.io Crawling and Screenshots, PhishTank, RDAP client
- **Report Generation**: PDFKit (Vector canvas drawing & custom fonts)
- **Security Shields**: Helmet, CORS, Express-Rate-Limit, Custom Request Sanitizer Middlewares

---

## Folder Structure

```text
backend/
├── server.js                      # Express App server entry point
├── .env.example                   # Environment configuration template
├── package.json                   # Node modules and dependency registry
├── postman_collection.json        # Postman collection for API testing
├── config/
│   └── db.js                      # MongoDB connection helper
├── models/
│   ├── User.js                    # User Schema (hashed credentials)
│   ├── ScanHistory.js             # Detailed threat scan results
│   └── Incident.js                # Escalated security incident tickets
├── middleware/
│   ├── auth.middleware.js         # JWT validation & role authorize guard
│   ├── upload.middleware.js       # Multer configuration for screenshot images
│   ├── validation.middleware.js   # Request body parameter validation
│   └── error.middleware.js        # Global Express exception handler
├── services/
│   ├── gemini.service.js          # RDAP lookup & Gemini NLP lexical scanner
│   ├── vision.service.js          # Gemini Vision screen component classifier
│   ├── virustotal.service.js      # VirusTotal API checker
│   ├── urlscan.service.js         # URLScan submit, poll and screenshot downloader
│   ├── phishtank.service.js       # PhishTank verified list matcher
│   └── report.service.js          # PDFKit incident reporting engine
├── uploads/                       # Directory for uploaded screenshots (auto-created)
└── scratch/
    ├── test_endpoints.js          # Automated end-to-end integration test runner
    └── reports/                   # Output folder for verified PDFs (auto-created)
```

---

## Setup & Configuration

### 1. Prerequisites
- **Node.js** (v18 or higher recommended)
- **MongoDB** running locally on port `27017` (or a cloud MongoDB URI)

### 2. Installation
Navigate to the `backend/` directory and install dependencies:
```bash
cd backend
npm install
```

### 3. Environment Variables
Create a `.env` file in the `backend/` directory and configure your keys:
```bash
cp .env.example .env
```
Edit `.env` values:
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/phishguard
JWT_SECRET=YOUR_SUPER_SECRET_KEY
GEMINI_API_KEY=YOUR_GEMINI_API_KEY
VIRUSTOTAL_API_KEY=YOUR_VIRUSTOTAL_API_KEY
URLSCAN_API_KEY=YOUR_URLSCAN_API_KEY
```

*Note: If specific threat intelligence keys (`GEMINI_API_KEY`, `VIRUSTOTAL_API_KEY`, `URLSCAN_API_KEY`) are left blank, the backend will dynamically fallback to high-fidelity simulated scanners so that evaluation remains functional.*

### 4. Running the Server
Run in development mode with auto-reload:
```bash
npm run dev
```
Or start in production:
```bash
npm start
```

---

## AI Risk Scoring Engine Formula

The aggregate score is calculated out of $100\%$ using a weighted threat matrix:

$$RiskScore = 0.40 \cdot NLPScore + 0.30 \cdot VisionScore + 0.20 \cdot ThreatIntelScore + 0.10 \cdot DomainAgeScore$$

1. **NLP Score (40%)**: Derived from lexical heuristics, character entropy, keyword counts (e.g. login, verify), Punycode/homoglyph markers, and Gemini AI analysis of the URL structure.
2. **Vision Score (30%)**: Derived from Gemini Vision's analysis of the page screenshot. Detects logo positioning, brand color schemes, login layouts, and form inputs.
3. **Threat Intel Score (20%)**: Compiled from normalized results of VirusTotal ($40\%$), URLScan ($30\%$), and PhishTank ($30\%$).
4. **Domain Age Score (10%)**: Extracted from RDAP/WHOIS dates. Domains registered $<30\text{ days}$ ago receive 100% risk weight; $<6\text{ months}$ ago receive 50% risk weight; $>1\text{ year}$ ago receive 0% risk weight.

### Verdict Matrix
- **PHISHING**: Aggregated Score $\ge 75\%$
- **SUSPICIOUS**: Aggregated Score $\ge 35\%$ and $< 75\%$
- **SAFE**: Aggregated Score $< 35\%$

---

## API Endpoints

All base URLs are relative to `http://localhost:5000/api`.

### 1. Authentication
* **`POST /auth/register`** - Register a new security analyst.
  - Body: `{"name": "Analyst Name", "email": "analyst@email.com", "password": "SecurePassword"}`
* **`POST /auth/login`** - Log in and retrieve a JWT Bearer token.
  - Body: `{"email": "analyst@email.com", "password": "SecurePassword"}`
* **`GET /auth/me`** - Retrieve profile details (Protected).

### 2. Threat Scanner (Protected)
* **`POST /scan/url`** - Submits a URL for deep threat correlation.
  - Body: `{"url": "https://secure-login-paypal-alert-billing.cc/signin"}`
  - Response: Detailed JSON scan record containing DNS metadata, indicators of compromise, and remediation templates.
* **`POST /scan/image`** - Uploads a raw webpage screenshot for vision classification.
  - Body: Form-data containing `image` (binary file) and `url` (optional text field)
  - Response: Visual bounding coordinates, target brand identified, and risk score.

### 3. Incident Management & PDF Reports (Protected)
* **`GET /report/incidents`** - Fetch all escalated incidents.
* **`PUT /report/incidents/:id`** - Update ticket status (e.g., investigational, resolved, takedown_sent) and write analyst notes.
  - Body: `{"status": "resolved", "comment": "Takedown completed"}`
* **`POST /report/:scanId/incident`** - Escalate a scan history entry into an active security incident ticket.
* **`GET /report/:scanId/pdf`** - Generate and stream a beautifully styled, download-ready PDF incident report.

---

## Automated Verification

We have created an automated test script that launches requests against a running local server to test the entire user workflow in seconds.

To execute the test:
1. Ensure your MongoDB server is active.
2. In a terminal, start the Express app:
   ```bash
   node server.js
   ```
3. In another terminal, run the verification script:
   ```bash
   node scratch/test_endpoints.js
   ```

The script will register an account, perform a full multi-stage URL scan, generate a styled PDF report in `backend/scratch/reports/`, perform image uploads, escalate/resolve tickets, and print a dashboard overview.
