import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { ResumeInput } from './components/ResumeInput';
import { RoastLoading } from './components/RoastLoading';
import { RoastReport } from './components/RoastReport';
import { RoastResult } from './types/roast';
import { AlertCircle, Flame, Shield, Sparkles } from 'lucide-react';

export default function App() {
  const [result, setResult] = useState<RoastResult | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [rawResumeText, setRawResumeText] = useState<string>('');

  const handleRoast = async (data: {
    resumeText: string;
    fileData?: { data: string; mimeType: string; name: string };
    targetRole: string;
    spiceLevel: 'mild' | 'medium' | 'savage';
  }) => {
    setIsLoading(true);
    setErrorMessage(null);
    setRawResumeText(data.resumeText || (data.fileData ? `Uploaded file: ${data.fileData.name}` : ''));

    try {
      const response = await fetch('/api/roast', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(data),
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => null);
        throw new Error(errorData?.error || `Server responded with status ${response.status}`);
      }

      const jsonResult: RoastResult = await response.json();
      setResult(jsonResult);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } catch (err: any) {
      console.error('Failed to roast resume:', err);
      setErrorMessage(
        err.message || 'Something went wrong while roasting your resume. Please check your text or file and try again.'
      );
    } finally {
      setIsLoading(false);
    }
  };

  const handleReset = () => {
    setResult(null);
    setErrorMessage(null);
    setRawResumeText('');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col selection:bg-orange-500 selection:text-white font-sans antialiased">
      {/* Top Navbar */}
      <Navbar onReset={handleReset} hasResult={!!result} />

      {/* Main Content Area */}
      <main className="flex-1 pb-16">
        {errorMessage && (
          <div className="max-w-4xl mx-auto px-4 mt-6">
            <div className="p-4 rounded-xl bg-rose-950/40 border border-rose-800 text-rose-300 flex items-start gap-3">
              <AlertCircle className="w-5 h-5 text-rose-400 shrink-0 mt-0.5" />
              <div className="flex-1 text-sm">
                <strong className="block font-semibold mb-1">Roasting Error:</strong>
                <p>{errorMessage}</p>
                <button
                  onClick={() => setErrorMessage(null)}
                  className="mt-2 text-xs font-semibold text-rose-300 underline underline-offset-2 hover:text-white"
                >
                  Dismiss
                </button>
              </div>
            </div>
          </div>
        )}

        {isLoading ? (
          <RoastLoading />
        ) : result ? (
          <RoastReport result={result} rawResumeText={rawResumeText} />
        ) : (
          <ResumeInput onSubmit={handleRoast} isLoading={isLoading} />
        )}
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-900 bg-slate-950 py-8 px-4 text-center text-xs text-slate-500">
        <div className="max-w-4xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2 text-slate-400">
            <Flame className="w-4 h-4 text-orange-500" />
            <span className="font-semibold text-slate-300">The Resume Roaster</span>
            <span>·</span>
            <span>Ethical, unvarnished CV intelligence</span>
          </div>

          <div className="flex items-center gap-4 text-slate-500">
            <span>Never fabricates false qualifications</span>
            <span>·</span>
            <span>Constructive feedback</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
