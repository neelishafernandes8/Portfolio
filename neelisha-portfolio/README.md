# Neelisha Fernandes — Personal Developer Portfolio

A responsive dark-themed personal developer portfolio built with semantic HTML5, modular CSS, and vanilla JavaScript.

## Structure

```text
neelisha-portfolio/
├── index.html                  # Main portfolio page (10 ordered sections)
├── server.js                   # Zero-dependency local Node.js static server
├── css/
│   ├── variables.css           # Dark navy/charcoal & blue/teal/violet tokens
│   ├── base.css                # Typography, accessibility & section base
│   ├── layout.css              # Sticky header, mobile drawer, grids & footer
│   ├── components.css          # Cards, timeline, badges, modals & forms
│   └── animations.css          # Subtle float & reveal animations
├── js/
│   ├── portfolio-data.js       # Portfolio data sourced from workbook
│   ├── components.js           # Reusable UI card & modal renderers
│   └── main.js                 # Scrollspy, filters, modals & form validation
└── assets/
    ├── images/                 # Profile photo & project overview visuals
    ├── certificates/           # Attached certificate PDFs
    └── resume/                 # Drop Neelisha-Fernandes-Resume.pdf here
```

## Remaining Optional Placeholders

Open `js/portfolio-data.js` when ready to attach:
- `profile.resumeUrl` — export and place `Neelisha-Fernandes-Resume.pdf` inside `assets/resume/`
- Project screenshot captures (`cakegenie-home.png`, `cakegenie-chatbot.png`, `cakegenie-admin.png`, `hostel-*.png`, `powerbi-dashboard.png`) and optional live demo / Power BI links
- Certificate files/links for **IBM SkillsBuild – Digital Marketing** and **Red Hat Academy (AD141 – RHA)**

## Running Locally

```powershell
cd c:\Users\Neelisha\Downloads\neelisha-portfolio
node server.js
```

Open `http://127.0.0.1:4173/`.
