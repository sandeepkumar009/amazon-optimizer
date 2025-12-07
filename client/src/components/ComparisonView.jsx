import React from 'react';

const ComparisonView = ({ result }) => {
  if (!result) return null;

  return (
    <div className="grid md:grid-cols-2 gap-6 animate-fade-in">
      {/* Original Column */}
      <div className="bg-white p-6 rounded-lg shadow border-t-4 border-gray-400">
        <h2 className="text-xl font-bold mb-4 text-gray-700">Original Listing</h2>
        <div className="space-y-4">
          <div>
            <h3 className="font-semibold text-sm text-gray-500 uppercase">Title</h3>
            <p className="text-sm">{result.original.title}</p>
          </div>
          <div>
            <h3 className="font-semibold text-sm text-gray-500 uppercase">Description</h3>
            <p className="text-sm text-gray-600 line-clamp-6 hover:line-clamp-none transition-all">
              {result.original.description || "No description found."}
            </p>
          </div>
          <div>
            <h3 className="font-semibold text-sm text-gray-500 uppercase">Bullet Points</h3>
            <ul className="list-disc pl-5 text-sm space-y-1 text-gray-700">
              {result.original.bullets.map((b, i) => (
                <li key={i}>{b}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Optimized Column */}
      <div className="bg-white p-6 rounded-lg shadow border-t-4 border-green-500">
        <h2 className="text-xl font-bold mb-4 text-green-700">AI Optimized Listing</h2>
        <div className="space-y-4">
          <div>
            <h3 className="font-semibold text-sm text-gray-500 uppercase">Optimized Title</h3>
            <p className="text-sm font-medium text-gray-900">{result.optimized.optimizedTitle}</p>
          </div>
          <div>
            <h3 className="font-semibold text-sm text-gray-500 uppercase">Enhanced Description</h3>
            <p className="text-sm text-gray-600">
              {result.optimized.optimizedDescription}
            </p>
          </div>
          <div>
            <h3 className="font-semibold text-sm text-gray-500 uppercase">Rewritten Bullets</h3>
            <ul className="list-disc pl-5 text-sm space-y-1 text-gray-700">
              {result.optimized.optimizedBullets.map((b, i) => (
                <li key={i}>{b}</li>
              ))}
            </ul>
          </div>

          {/* Keywords Section */}
          <div className="bg-green-50 p-3 rounded border border-green-100">
            <h3 className="font-semibold text-sm text-green-800 mb-2">SEO Keywords</h3>
            <div className="flex flex-wrap gap-2">
              {result.optimized.keywords.map((k, i) => (
                <span key={i} className="bg-green-200 text-green-800 text-xs px-2 py-1 rounded-full font-medium">
                  {k}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ComparisonView;
