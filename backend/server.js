const express = require('express');
const cors = require('cors');
const data = require('./data');

const app = express();
const PORT = 5003; // Unique port for PRO 4

app.use(cors());
app.use(express.json());

// 🟢 GET: All bias reports
app.get('/api/reports', (req, res) => {
  res.json(data.getAll());
});

// 🟢 POST: Add a new analysis
app.post('/api/reports', (req, res) => {
  const { datasetName, targetVariable } = req.body;
  
  if (!datasetName || !targetVariable) {
    return res.status(400).json({ error: "Dataset name and target variable are required" });
  }

  // Simple Mock AI Bias Detection Logic
  // If dataset contains 'Loan' or 'Mortgage', we mock a higher bias score
  const isFinancial = datasetName.toLowerCase().includes('loan') || datasetName.toLowerCase().includes('mortgage');
  const biasScore = isFinancial ? Math.floor(Math.random() * 40) + 60 : Math.floor(Math.random() * 30) + 10;
  
  const status = biasScore > 50 ? "High Bias Detected" : "Low Bias - Safe";
  const findings = biasScore > 50 
    ? "Identified proxy variables strongly correlated with protected attributes." 
    : "Distributions across protected classes appear equitable.";

  const newReport = data.add({
    datasetName,
    targetVariable,
    biasScore,
    status,
    findings
  });

  res.status(201).json(newReport);
});

// Health Check
app.get('/api/health', (req, res) => res.send('AI Bias Detector API is active'));

// Export for Vercel
if (process.env.NODE_ENV !== 'production') {
  app.listen(PORT, () => {
    console.log(`🚀 AI Bias Detector Backend: http://localhost:${PORT}`);
  });
}

module.exports = app;
