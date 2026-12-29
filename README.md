# CyberShield – Cybersecurity Risk Assessment Framework for Small Businesses

**BCA Cybersecurity Minor Project 1**

CyberShield is an educational front-end prototype that helps demonstrate a simple process for identifying and prioritising common cybersecurity risks in small and medium-sized businesses.

## Features
- Business and asset details for a risk assessment
- Common cybersecurity threat categories
- Likelihood (1–5) × impact (1–5) risk scoring
- Project-defined Low, Medium, High and Critical bands
- Dashboard summary and risk register
- Search, filter, delete and CSV export
- Mitigation guidance
- Browser-local storage; no backend or account required

## Project structure

```text
CyberShield/
├── index.html
├── css/
│   └── style.css
├── js/
│   └── script.js
├── documentation/
│   └── PROJECT_NOTES.md
├── presentation/
│   └── CyberShield-Minor-Project-Presentation.pptx
├── README.md
└── .gitignore
```

## Run the project
1. Download or clone this repository.
2. Open the `CyberShield` project folder in Visual Studio Code.
3. Open `index.html` in a modern browser, or use the Live Server extension.
4. Select **New assessment**, enter a fictional or authorised business scenario, and save it.
5. View saved records in **Risk register** and use **Export CSV** to download them.

No npm installation or server setup is required.

## Risk scoring method

**Risk Score = Likelihood × Impact**

Both inputs are rated from 1 to 5.

| Score | Project risk level |
|---|---|
| 1–4 | Low |
| 5–9 | Medium |
| 10–16 | High |
| 17–25 | Critical |

These thresholds are an illustrative scoring scale defined for this project. They are not an official NIST scale. The score is a prioritisation aid, not a prediction or certified audit result.

## Data and privacy
Records are stored in the browser's `localStorage` on the device being used. They are not transmitted to a server. Do not enter real passwords, sensitive personal information, or confidential business data. Clearing browser storage may erase saved records.

## Scope and limitations
This is a front-end educational prototype. It does not scan networks, detect malware, verify vulnerabilities, authenticate users, or provide a professional security audit. Case studies and sample data should be labelled as illustrative unless collected with permission.

## Framework reference
The project uses the NIST Cybersecurity Framework 2.0 functions as a reference for organising security discussion: Govern, Identify, Protect, Detect, Respond and Recover.

- https://www.nist.gov/cyberframework
- https://www.cisa.gov/secure-our-world
- https://www.cisa.gov/stopransomware

## Team
Group E:
- Saloni Mehta
- Dave Tulsi M
- Samarth Ajay Ganjekar
- Adheena Antony

Please add each member's actual contribution before final submission. The role suggestions in `documentation/PROJECT_NOTES.md` should be checked and updated by the team.

## Included presentation
The `presentation/` folder contains the 13-slide CyberShield Minor Project 1 PowerPoint. Add screenshots of the actual running application to the presentation if your academic evaluator requires a live-demo evidence slide.
