// In-memory data storage for bias analysis reports
let reports = [
  {
    id: 1,
    datasetName: "Mortgage Approval Data",
    targetVariable: "Approval Status",
    biasScore: 78,
    status: "High Bias Detected",
    findings: "Unfair distribution of approvals based on postal codes.",
    timestamp: new Date().toISOString()
  }
];

module.exports = {
  getAll: () => reports,
  add: (report) => {
    const entry = { id: reports.length + 1, ...report, timestamp: new Date().toISOString() };
    reports.push(entry);
    return entry;
  }
};
