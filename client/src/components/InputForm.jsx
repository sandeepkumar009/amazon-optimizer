import React from 'react';

const InputForm = ({ asin, setAsin, handleOptimize, loading, error }) => {
  return (
    <div className="bg-white p-6 rounded-lg shadow-md max-w-xl mx-auto mb-6">
      <form onSubmit={handleOptimize} className="flex gap-2">
        <input
          type="text"
          placeholder="Enter Amazon ASIN (e.g., B08N5KWB9H)"
          className="flex-1 border p-2 rounded outline-none focus:ring-2 focus:ring-blue-500"
          value={asin}
          onChange={(e) => setAsin(e.target.value)}
          required
        />
        <button
          type="submit"
          disabled={loading}
          className="bg-orange-500 text-white px-6 py-2 rounded hover:bg-orange-600 disabled:opacity-50 font-bold transition-colors"
        >
          {loading ? 'Processing...' : 'Optimize'}
        </button>
      </form>
      {error && <p className="text-red-500 mt-2 text-sm text-center">{error}</p>}
    </div>
  );
};

export default InputForm;
