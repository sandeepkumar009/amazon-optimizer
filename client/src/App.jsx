import React, { useState, useEffect } from 'react';
import axios from 'axios';
import Header from './components/Header';
import InputForm from './components/InputForm';
import ComparisonView from './components/ComparisonView';
import HistoryTable from './components/HistoryTable';

function App() {
  const [asin, setAsin] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [result, setResult] = useState(null);
  const [history, setHistory] = useState([]);
  const [activeTab, setActiveTab] = useState('new'); // 'new' or 'history'

  // Fetch history on load
  useEffect(() => {
    fetchHistory();
  }, []);

  const fetchHistory = async () => {
    try {
      const res = await axios.get('http://localhost:5000/api/history');
      setHistory(res.data);
    } catch (err) {
      console.error("Failed to load history");
    }
  };

  const handleOptimize = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setResult(null);

    try {
      const response = await axios.post('http://localhost:5000/api/optimize', { asin });
      setResult(response.data);
      fetchHistory(); // Refresh history list after new optimization
    } catch (err) {
      setError(err.response?.data?.error || "Something went wrong. Please check the ASIN.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen p-8 max-w-7xl mx-auto font-sans">
      <Header />

      {/* Tabs Navigation */}
      <div className="flex justify-center mb-6">
        <button
          onClick={() => setActiveTab('new')}
          className={`px-6 py-2 rounded-l-lg border border-r-0 border-blue-600 transition-colors ${activeTab === 'new'
              ? 'bg-blue-600 text-white'
              : 'bg-white text-blue-600 hover:bg-blue-50'
            }`}
        >
          New Optimization
        </button>
        <button
          onClick={() => setActiveTab('history')}
          className={`px-6 py-2 rounded-r-lg border border-l-0 border-blue-600 transition-colors ${activeTab === 'history'
              ? 'bg-blue-600 text-white'
              : 'bg-white text-blue-600 hover:bg-blue-50'
            }`}
        >
          History
        </button>
      </div>

      {/* Main Content Area */}
      <main>
        {activeTab === 'new' ? (
          <div className="space-y-6">
            <InputForm
              asin={asin}
              setAsin={setAsin}
              handleOptimize={handleOptimize}
              loading={loading}
              error={error}
            />
            <ComparisonView result={result} />
          </div>
        ) : (
          <HistoryTable history={history} />
        )}
      </main>
    </div>
  );
}

export default App;
