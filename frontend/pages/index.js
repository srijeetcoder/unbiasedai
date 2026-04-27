import { useState, useEffect } from 'react';
import axios from 'axios';
import Head from 'next/head';

// Relative URL for Vercel deployment (proxied via /_/backend)
const API_URL = '/_/backend/api/reports';

export default function Home() {
  const [reports, setReports] = useState([]);
  const [datasetName, setDatasetName] = useState('');
  const [targetVariable, setTargetVariable] = useState('');
  const [analyzing, setAnalyzing] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchReports();
  }, []);

  const fetchReports = async () => {
    try {
      const res = await axios.get(API_URL);
      setReports(res.data);
      setLoading(false);
    } catch (err) {
      console.error("Error fetching bias reports:", err);
      setLoading(false);
    }
  };

  const startAnalysis = async (e) => {
    e.preventDefault();
    setAnalyzing(true);
    try {
      // Mocking a delay for "AI Analysis"
      setTimeout(async () => {
        await axios.post(API_URL, { datasetName, targetVariable });
        setDatasetName('');
        setTargetVariable('');
        fetchReports();
        setAnalyzing(false);
      }, 1500);
    } catch (err) {
      alert("Analysis failed. Ensure backend is running.");
      setAnalyzing(false);
    }
  };

  return (
    <div className="min-h-screen p-8 max-w-5xl mx-auto font-sans">
      <Head>
        <title>AI Bias Detector | Ethical AI Dashboard</title>
      </Head>

      <header className="mb-16 flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-zinc-800 pb-10">
        <div>
          <h1 className="text-5xl font-black tracking-tighter text-white mb-3">
            AI BIAS <span className="text-amber-500">DETECTOR</span>
          </h1>
          <p className="text-zinc-400 text-lg max-w-xl">
            Identify and mitigate algorithmic discrimination in automated decision systems before deployment.
          </p>
        </div>
        <div className="flex gap-4">
          <div className="bg-zinc-900 border border-zinc-800 rounded-2xl px-6 py-3 text-center">
            <p className="text-xs font-bold text-zinc-500 uppercase">Analyses</p>
            <p className="text-2xl font-mono text-white">{reports.length}</p>
          </div>
          <div className="bg-zinc-900 border border-zinc-800 rounded-2xl px-6 py-3 text-center">
            <p className="text-xs font-bold text-zinc-500 uppercase">Safe Rating</p>
            <p className="text-2xl font-mono text-emerald-500">A+</p>
          </div>
        </div>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        {/* LEFT: Analysis Form */}
        <aside className="lg:col-span-4">
          <div className="bg-gradient-to-br from-zinc-900 to-black border border-zinc-800 p-8 rounded-3xl shadow-2xl sticky top-8">
            <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
              <svg className="w-5 h-5 text-amber-500" fill="currentColor" viewBox="0 0 20 20"><path d="M10 12a2 2 0 100-4 2 2 0 000 4z"/><path fillRule="evenodd" d="M.458 10C1.732 5.943 5.522 3 10 3s8.268 2.943 9.542 7c-1.274 4.057-5.064 7-9.542 7S1.732 14.057.458 10zM14 10a4 4 0 11-8 0 4 4 0 018 0z" clipRule="evenodd"/></svg>
              Run New Scan
            </h2>
            <form onSubmit={startAnalysis} className="space-y-5">
              <div>
                <label className="block text-xs font-bold text-zinc-500 uppercase mb-2 ml-1">Dataset Name</label>
                <input
                  type="text"
                  placeholder="e.g. Hiring_2024_Q1"
                  value={datasetName}
                  onChange={(e) => setDatasetName(e.target.value)}
                  className="w-full bg-zinc-800/50 border border-zinc-700 rounded-xl px-4 py-3 focus:border-amber-500 focus:ring-1 focus:ring-amber-500 outline-none transition-all"
                  required
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-zinc-500 uppercase mb-2 ml-1">Target Variable</label>
                <input
                  type="text"
                  placeholder="e.g. Salary_Approval"
                  value={targetVariable}
                  onChange={(e) => setTargetVariable(e.target.value)}
                  className="w-full bg-zinc-800/50 border border-zinc-700 rounded-xl px-4 py-3 focus:border-amber-500 focus:ring-1 focus:ring-amber-500 outline-none transition-all"
                  required
                />
              </div>
              <button 
                disabled={analyzing}
                className="w-full bg-amber-600 hover:bg-amber-500 disabled:opacity-50 text-black font-black py-4 rounded-xl transition-all active:scale-95 shadow-xl shadow-amber-600/10 flex items-center justify-center gap-2"
              >
                {analyzing ? 'Processing...' : 'Scan for Bias'}
                {!analyzing && <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z"/></svg>}
              </button>
            </form>
          </div>
        </aside>

        {/* RIGHT: Audit Log */}
        <section className="lg:col-span-8">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-2xl font-bold">Audit History</h2>
            <span className="text-xs font-mono text-zinc-500">LAST SYNC: {new Date().toLocaleTimeString()}</span>
          </div>

          {loading ? (
            <div className="space-y-4">
              {[1, 2, 3].map(i => <div key={i} className="h-40 bg-zinc-900 border border-zinc-800 rounded-3xl animate-pulse" />)}
            </div>
          ) : reports.length > 0 ? (
            <div className="space-y-6">
              {reports.map((report) => (
                <div key={report.id} className="bg-zinc-900/50 border border-zinc-800 p-8 rounded-3xl hover:border-zinc-700 transition-all group shadow-xl">
                  <div className="flex flex-col md:flex-row justify-between gap-4 mb-6">
                    <div>
                      <h3 className="text-xl font-bold text-white group-hover:text-amber-500 transition-colors">{report.datasetName}</h3>
                      <p className="text-sm text-zinc-500">Targeting: <span className="text-zinc-300">{report.targetVariable}</span></p>
                    </div>
                    <div className="flex items-center gap-4">
                       <div className="text-right">
                          <p className="text-xs font-bold text-zinc-500 uppercase">Bias Score</p>
                          <p className={`text-2xl font-mono ${report.biasScore > 50 ? 'text-red-500' : 'text-emerald-500'}`}>{report.biasScore}%</p>
                       </div>
                       <div className={`w-2 h-12 rounded-full ${report.biasScore > 50 ? 'bg-red-500' : 'bg-emerald-500'}`} />
                    </div>
                  </div>

                  <div className="bg-black/40 border border-zinc-800/50 p-4 rounded-2xl mb-4">
                    <p className={`text-xs font-black uppercase mb-2 ${report.biasScore > 50 ? 'text-red-400' : 'text-emerald-400'}`}>
                      {report.biasScore > 50 ? '⚠️ Critical Alert' : '✅ Integrity Verified'}
                    </p>
                    <p className="text-zinc-400 text-sm leading-relaxed">{report.findings}</p>
                  </div>

                  <div className="flex items-center justify-between pt-4 border-t border-zinc-800/50">
                    <span className="text-xs text-zinc-600 uppercase font-bold tracking-widest">{new Date(report.timestamp).toLocaleString()}</span>
                    <button className="text-amber-500 text-xs font-bold hover:underline">View Detailed Audit &rarr;</button>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="py-20 text-center bg-zinc-900/20 border border-dashed border-zinc-800 rounded-3xl">
              <p className="text-zinc-600 text-lg italic">No audit logs available. Start a new scan to detect bias.</p>
            </div>
          )}
        </section>
      </div>

      <footer className="mt-20 py-10 border-t border-zinc-900 text-center">
        <p className="text-zinc-600 text-xs font-bold tracking-widest uppercase italic">
          AI Bias Detector &bull; Ethical Engineering Systems &bull; 2026
        </p>
      </footer>

      <style jsx global>{`
        body { background-color: #09090b; }
      `}</style>
    </div>
  );
}
