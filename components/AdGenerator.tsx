'use client';

import { useState } from 'react';

interface Ad {
  id: number;
  headline: string;
  body: string;
  cta: string;
  imageType: string;
  imageUrl?: string;
  imagePlaceholder: string;
}

interface ProtocolData {
  extractedInfo: {
    studyTitle: string;
    compensation: string;
    duration: string;
    eligibility: string[];
    location: string;
  };
  ads: Ad[];
}

interface AdGeneratorProps {
  protocolData: ProtocolData;
  onReset: () => void;
}

export default function AdGenerator({ protocolData, onReset }: AdGeneratorProps) {
  const [selectedAd, setSelectedAd] = useState<Ad | null>(null);

  const handleExport = (ad: Ad) => {
    const exportData = {
      headline: ad.headline,
      body: ad.body,
      cta: ad.cta,
      imageType: ad.imageType,
    };

    const blob = new Blob([JSON.stringify(exportData, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `trial-ad-${ad.id}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleExportAll = () => {
    const exportData = protocolData.ads.map(ad => ({
      headline: ad.headline,
      body: ad.body,
      cta: ad.cta,
      imageType: ad.imageType,
    }));

    const blob = new Blob([JSON.stringify(exportData, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'trial-ads-all.json';
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleCopyText = (ad: Ad) => {
    const text = `${ad.headline}\n\n${ad.body}\n\n${ad.cta}`;
    navigator.clipboard.writeText(text);
    alert('Ad copy copied to clipboard!');
  };

  return (
    <div className="max-w-7xl mx-auto">
      {/* Header */}
      <div className="glass-card p-8 mb-8">
        <div className="flex items-center justify-between flex-wrap gap-4">
          <div>
            <h2 className="text-3xl font-bold mb-2">Your Ads Are Ready!</h2>
            <p className="text-gray-400">
              Generated {protocolData.ads.length} IRB-compliant ad variations
            </p>
          </div>
          <div className="flex gap-4">
            <button
              onClick={handleExportAll}
              className="glass-button px-6 py-3 flex items-center gap-2"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
              </svg>
              Export All
            </button>
            <button
              onClick={onReset}
              className="border border-gray-700 hover:border-gray-600 px-6 py-3 rounded-xl transition-all"
            >
              New Upload
            </button>
          </div>
        </div>

        {/* Extracted Info Summary */}
        <div className="mt-6 grid md:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-white/5 rounded-lg p-4">
            <div className="text-xs text-gray-500 mb-1">Study</div>
            <div className="font-semibold text-sm">{protocolData.extractedInfo.studyTitle}</div>
          </div>
          <div className="bg-white/5 rounded-lg p-4">
            <div className="text-xs text-gray-500 mb-1">Compensation</div>
            <div className="font-semibold text-sm">{protocolData.extractedInfo.compensation}</div>
          </div>
          <div className="bg-white/5 rounded-lg p-4">
            <div className="text-xs text-gray-500 mb-1">Duration</div>
            <div className="font-semibold text-sm">{protocolData.extractedInfo.duration}</div>
          </div>
          <div className="bg-white/5 rounded-lg p-4">
            <div className="text-xs text-gray-500 mb-1">Location</div>
            <div className="font-semibold text-sm">{protocolData.extractedInfo.location}</div>
          </div>
        </div>
      </div>

      {/* Ad Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {protocolData.ads.map((ad) => (
          <div
            key={ad.id}
            className="glass-card overflow-hidden cursor-pointer"
            onClick={() => setSelectedAd(ad)}
          >
            {/* Ad Image Placeholder */}
            <div className="h-48 bg-gradient-to-br from-primary/30 via-secondary/30 to-accent/30 flex items-center justify-center relative overflow-hidden">
              <div className="absolute inset-0 bg-black/20"></div>
              <div className="relative z-10 text-center p-6">
                <div className="text-sm font-semibold mb-2 opacity-80">{ad.imagePlaceholder}</div>
                <div className="text-xs bg-black/40 px-3 py-1 rounded-full inline-block">
                  {ad.imageType}
                </div>
              </div>
            </div>

            {/* Ad Content */}
            <div className="p-6">
              <h3 className="font-bold text-lg mb-3 line-clamp-2">{ad.headline}</h3>
              <p className="text-sm text-gray-400 mb-4 line-clamp-3">{ad.body}</p>

              <div className="flex items-center justify-between pt-4 border-t border-gray-700">
                <span className="text-xs font-semibold text-primary">{ad.cta}</span>
                <div className="flex gap-2">
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      handleCopyText(ad);
                    }}
                    className="p-2 hover:bg-white/10 rounded-lg transition-all"
                    title="Copy text"
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                    </svg>
                  </button>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      handleExport(ad);
                    }}
                    className="p-2 hover:bg-white/10 rounded-lg transition-all"
                    title="Export"
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                    </svg>
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Ad Detail Modal */}
      {selectedAd && (
        <div
          className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4"
          onClick={() => setSelectedAd(null)}
        >
          <div
            className="glass-card max-w-2xl w-full max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="p-8">
              <div className="flex items-start justify-between mb-6">
                <h2 className="text-2xl font-bold">Ad Preview</h2>
                <button
                  onClick={() => setSelectedAd(null)}
                  className="p-2 hover:bg-white/10 rounded-lg transition-all"
                >
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>

              {/* Full Ad Preview */}
              <div className="mb-6">
                <div className="h-64 bg-gradient-to-br from-primary/30 via-secondary/30 to-accent/30 rounded-xl flex items-center justify-center mb-6">
                  <div className="text-center p-8">
                    <div className="text-lg font-semibold mb-2 opacity-80">{selectedAd.imagePlaceholder}</div>
                    <div className="text-sm bg-black/40 px-4 py-2 rounded-full inline-block">
                      {selectedAd.imageType}
                    </div>
                  </div>
                </div>

                <div className="space-y-4">
                  <div>
                    <div className="text-xs text-gray-500 mb-2">HEADLINE</div>
                    <div className="text-xl font-bold">{selectedAd.headline}</div>
                  </div>

                  <div>
                    <div className="text-xs text-gray-500 mb-2">BODY TEXT</div>
                    <div className="text-gray-300 leading-relaxed">{selectedAd.body}</div>
                  </div>

                  <div>
                    <div className="text-xs text-gray-500 mb-2">CALL TO ACTION</div>
                    <div className="inline-block bg-primary px-6 py-2 rounded-lg font-semibold">
                      {selectedAd.cta}
                    </div>
                  </div>
                </div>
              </div>

              {/* Actions */}
              <div className="flex gap-4">
                <button
                  onClick={() => handleCopyText(selectedAd)}
                  className="flex-1 glass-button py-3 flex items-center justify-center gap-2"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                  </svg>
                  Copy Text
                </button>
                <button
                  onClick={() => handleExport(selectedAd)}
                  className="flex-1 border border-gray-700 hover:border-gray-600 py-3 rounded-xl transition-all flex items-center justify-center gap-2"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                  </svg>
                  Export
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
