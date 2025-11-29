'use client';

import { useState, useCallback } from 'react';

interface UploadSectionProps {
  onUploadComplete: (data: any) => void;
  isProcessing: boolean;
  setIsProcessing: (processing: boolean) => void;
}

export default function UploadSection({ onUploadComplete, isProcessing, setIsProcessing }: UploadSectionProps) {
  const [file, setFile] = useState<File | null>(null);
  const [dragActive, setDragActive] = useState(false);
  const [settings, setSettings] = useState({
    sentiment: 'professional',
    imageType: 'mixed',
    aiProvider: 'openai',
  });

  const handleDrag = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  }, []);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);

    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      const droppedFile = e.dataTransfer.files[0];
      if (droppedFile.type === 'application/pdf' ||
          droppedFile.type === 'application/vnd.openxmlformats-officedocument.wordprocessingml.document' ||
          droppedFile.type === 'application/msword') {
        setFile(droppedFile);
      } else {
        alert('Please upload a PDF or Word document');
      }
    }
  }, []);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setFile(e.target.files[0]);
    }
  };

  const handleSubmit = async () => {
    if (!file) return;

    setIsProcessing(true);

    try {
      const formData = new FormData();
      formData.append('file', file);
      formData.append('sentiment', settings.sentiment);
      formData.append('imageType', settings.imageType);
      formData.append('aiProvider', settings.aiProvider);

      const response = await fetch('/api/process-protocol', {
        method: 'POST',
        body: formData,
      });

      if (!response.ok) throw new Error('Processing failed');

      const data = await response.json();
      onUploadComplete(data);
    } catch (error) {
      console.error('Error processing protocol:', error);
      alert('Failed to process protocol. Please check your API keys in .env.local');
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto">
      {/* Upload Area */}
      <div className="glass-card p-12 mb-8">
        <div
          className={`border-2 border-dashed rounded-2xl p-12 text-center transition-all ${
            dragActive
              ? 'border-primary bg-primary/10'
              : 'border-gray-600 hover:border-gray-500'
          }`}
          onDragEnter={handleDrag}
          onDragLeave={handleDrag}
          onDragOver={handleDrag}
          onDrop={handleDrop}
        >
          <input
            type="file"
            id="file-upload"
            className="hidden"
            accept=".pdf,.doc,.docx"
            onChange={handleFileChange}
          />

          {!file ? (
            <>
              <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center">
                <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
                </svg>
              </div>

              <h3 className="text-2xl font-bold mb-2">Upload Protocol or ICF</h3>
              <p className="text-gray-400 mb-6">
                Drag and drop your file here or click to browse
              </p>

              <label htmlFor="file-upload">
                <div className="glass-button inline-block px-8 py-3 cursor-pointer">
                  Choose File
                </div>
              </label>

              <p className="text-sm text-gray-500 mt-4">
                Supports PDF, DOC, and DOCX files up to 50MB
              </p>
            </>
          ) : (
            <>
              <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-green-500/20 flex items-center justify-center">
                <svg className="w-10 h-10 text-green-400" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                </svg>
              </div>

              <h3 className="text-xl font-bold mb-2">{file.name}</h3>
              <p className="text-gray-400 mb-4">
                {(file.size / 1024 / 1024).toFixed(2)} MB
              </p>

              <button
                onClick={() => setFile(null)}
                className="text-red-400 hover:text-red-300 text-sm"
              >
                Remove file
              </button>
            </>
          )}
        </div>
      </div>

      {/* Settings */}
      {file && (
        <div className="glass-card p-8 mb-8 animate-fadeIn">
          <h3 className="text-2xl font-bold mb-6">Customize Your Ads</h3>

          <div className="space-y-6">
            {/* Sentiment */}
            <div>
              <label className="block text-sm font-semibold mb-3">Ad Tone & Sentiment</label>
              <div className="grid grid-cols-3 gap-4">
                {['professional', 'friendly', 'urgent'].map((sentiment) => (
                  <button
                    key={sentiment}
                    onClick={() => setSettings({ ...settings, sentiment })}
                    className={`p-4 rounded-xl border-2 transition-all ${
                      settings.sentiment === sentiment
                        ? 'border-primary bg-primary/20'
                        : 'border-gray-700 hover:border-gray-600'
                    }`}
                  >
                    <div className="font-semibold capitalize">{sentiment}</div>
                    <div className="text-xs text-gray-400 mt-1">
                      {sentiment === 'professional' && 'Formal & trustworthy'}
                      {sentiment === 'friendly' && 'Warm & approachable'}
                      {sentiment === 'urgent' && 'Compelling & timely'}
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Image Type */}
            <div>
              <label className="block text-sm font-semibold mb-3">Image Style</label>
              <div className="grid grid-cols-2 gap-4">
                {[
                  { value: 'template', label: 'Template Graphics', desc: 'Clean text-based designs' },
                  { value: 'stock', label: 'Stock Photos', desc: 'Real people & scenarios' },
                  { value: 'ai-generated', label: 'AI Generated', desc: 'Unique custom images' },
                  { value: 'mixed', label: 'Mixed Variety', desc: 'Best of all styles' },
                ].map((type) => (
                  <button
                    key={type.value}
                    onClick={() => setSettings({ ...settings, imageType: type.value })}
                    className={`p-4 rounded-xl border-2 transition-all text-left ${
                      settings.imageType === type.value
                        ? 'border-secondary bg-secondary/20'
                        : 'border-gray-700 hover:border-gray-600'
                    }`}
                  >
                    <div className="font-semibold">{type.label}</div>
                    <div className="text-xs text-gray-400 mt-1">{type.desc}</div>
                  </button>
                ))}
              </div>
            </div>

            {/* AI Provider */}
            <div>
              <label className="block text-sm font-semibold mb-3">AI Provider</label>
              <div className="grid grid-cols-2 gap-4">
                {[
                  { value: 'openai', label: 'OpenAI GPT-4', desc: 'Versatile & creative' },
                  { value: 'anthropic', label: 'Claude', desc: 'Precise & compliant' },
                ].map((provider) => (
                  <button
                    key={provider.value}
                    onClick={() => setSettings({ ...settings, aiProvider: provider.value })}
                    className={`p-4 rounded-xl border-2 transition-all text-left ${
                      settings.aiProvider === provider.value
                        ? 'border-accent bg-accent/20'
                        : 'border-gray-700 hover:border-gray-600'
                    }`}
                  >
                    <div className="font-semibold">{provider.label}</div>
                    <div className="text-xs text-gray-400 mt-1">{provider.desc}</div>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Generate Button */}
      {file && (
        <div className="text-center">
          <button
            onClick={handleSubmit}
            disabled={isProcessing}
            className="glass-button px-12 py-4 text-lg disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isProcessing ? (
              <span className="flex items-center gap-3">
                <svg className="animate-spin h-5 w-5" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                Processing Protocol...
              </span>
            ) : (
              'Generate 10 Ads'
            )}
          </button>

          <p className="text-sm text-gray-500 mt-4">
            This usually takes 30-60 seconds
          </p>
        </div>
      )}
    </div>
  );
}
