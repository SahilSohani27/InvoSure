# InvoSure — A smart GST Invoice Validator 🧾⚡

InvoSure is an intelligent document validation system that automates invoice verification using OCR, LLM-powered field extraction, and GST portal integration. Designed for reliability, speed, and real-world compliance needs, Invosure streamlines the verification of vendors and tax-related fields from scanned invoices.

## 🚀 Features

- 🔍 **OCR-based Text Extraction**: Extracts structured and unstructured text from scanned invoice images and PDFs.  
- 🧠 **Named Entity Recognition via Groq LLM**: Identifies key fields like GSTIN, vendor name, invoice number, and amount from noisy OCR output.  
- 🌐 **GST Portal Automation**: Uses Playwright and 2Captcha to query and validate GSTIN from the official government portal.  
- 🖥️ **Frontend**: Built with React for a responsive and user-friendly interface.  
- 🛠️ **Backend**: FastAPI server with Redis queue and MongoDB + SQL for event and log tracking.  
- 🐳 **Dockerized**: Easily containerized for local or cloud deployment.  
- 🔐 **Privacy-first**: Can run fully offline, making it ideal for secure or air-gapped environments.

## 🧱 Tech Stack

- **Frontend**: React.js  
- **Backend**: FastAPI, Redis, MongoDB, SQL (MySQL/PostgreSQL)  
- **OCR**: Tesseract  
- **LLM Integration**: Groq API (for structured field extraction)  
- **Web Scraping**: Playwright  
- **Captcha Solving**: 2Captcha API  
- **Containerization**: Docker  

git clone https://github.com/your-username/invosure.git
cd invosure
