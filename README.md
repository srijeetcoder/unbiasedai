# 🤖 AI Bias Detector

**AI Bias Detector** is a mission-critical tool for ethical AI development. It identifies unfair patterns and potential discrimination in automated decision systems before they are deployed.

![System Status](https://img.shields.io/badge/Status-Active-amber?style=for-the-badge)
![Vercel Ready](https://img.shields.io/badge/Vercel-Ready-black?style=for-the-badge&logo=vercel)

## 🧠 Project Overview
Algorithmic bias can lead to unfair outcomes in hiring, lending, and law enforcement. This system analyzes datasets to:
1. Calculate a **Bias Score** based on data distribution.
2. Flag **Discrimination Risks** in high-stakes environments.
3. Provide **Audit Logs** for compliance and ethical oversight.

## 🏗️ Tech Stack
- **Frontend**: Next.js, Tailwind CSS, Axios.
- **Backend**: Node.js, Express.js.
- **Deployment**: Optimized for Vercel with Multi-Service Configuration.

## 📁 Folder Structure
```text
PRO 4/
├── vercel.json        # Global Vercel Service Config
├── backend/           # Express API
│   ├── server.js      # Vercel-ready Entry Point
│   └── data.js        # In-memory Audit Log
└── frontend/          # Next.js Dashboard
    └── pages/
        └── index.js   # Premium Ethical UI
```

## 🚀 Deployment (Vercel)
This project is **Vercel Ready** out of the box. The `vercel.json` file handles the routing between the frontend and the backend.

### Local Run
1. **Initialize Frontend:**
   ```bash
   cd frontend
   npm install
   npm run dev
   ```
2. **Initialize Backend (Optional if running locally):**
   ```bash
   cd backend
   npm install
   node server.js
   ```

## 🧪 How to Test
1. Open [http://localhost:3003](http://localhost:3003).
2. Input a dataset name like "Mortgage Loans" or "Hiring Algorithm".
3. Click **Scan for Bias**.
4. Notice how financial datasets are automatically flagged with a higher bias score and detailed risk findings!

## ⚖️ License
This project is licensed under the MIT License - see the LICENSE file for details.
