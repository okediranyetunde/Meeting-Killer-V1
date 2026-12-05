import React, { useState, useRef } from 'react';
import { Upload, FileText, Sparkles, Flame, CheckCircle, AlertCircle, Briefcase, FileUp, X } from 'lucide-react';
import { SAMPLE_RESUMES, SampleResume } from '../data/sampleResumes';

interface ResumeInputProps {
  onSubmit: (data: {
    resumeText: string;
    fileData?: { data: string; mimeType: string; name: string };
    targetRole: string;
    spiceLevel: 'mild' | 'medium' | 'savage';
  }) => void;
  isLoading: boolean;
}

export const ResumeInput: React.FC<ResumeInputProps> = ({ onSubmit, isLoading }) => {
  const [activeTab, setActiveTab] = useState<'upload' | 'paste'>('upload');
  const [resumeText, setResumeText] = useState('');
  const [targetRole, setTargetRole] = useState('');
  const [spiceLevel, setSpiceLevel] = useState<'mild' | 'medium' | 'savage'>('medium');
  const [selectedFile, setSelectedFile] = useState<{
    file: File;
    base64: string;
    mimeType: string;
  } | null>(null);
  const [fileError, setFileError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    processSelectedFile(file);
  };

  const processSelectedFile = (file: File) => {
    setFileError(null);
    const validTypes = [
      'application/pdf',
      'text/plain',
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
      'application/msword'
    ];

    if (!validTypes.includes(file.type) && !file.name.match(/\.(pdf|txt|docx|doc)$/i)) {
      setFileError('Please upload a PDF, DOCX, or TXT file.');
      return;
    }

    if (file.size > 15 * 1024 * 1024) {
      setFileError('File size must be under 15MB.');
      return;
    }

    const reader = new FileReader();

    if (file.type === 'text/plain' || file.name.endsWith('.txt')) {
      reader.onload = (event) => {
        const text = event.target?.result as string;
        setResumeText(text);
        setSelectedFile({
          file,
          base64: '',
          mimeType: 'text/plain'
        });
      };
      reader.readAsText(file);
    } else {
      reader.onload = (event) => {
        const result = event.target?.result as string;
        // Strip data:mimeType;base64, prefix
        const base64Data = result.split(',')[1] || '';
        const mime = file.type || 'application/pdf';
        setSelectedFile({
          file,
          base64: base64Data,
          mimeType: mime
        });
      };
      reader.readAsDataURL(file);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    const file = e.dataTransfer.files?.[0];
    if (file) {
      processSelectedFile(file);
    }
  };

  const handleLoadSample = (sample: SampleResume) => {
    setActiveTab('paste');
    setSelectedFile(null);
    setResumeText(sample.resumeText);
    setTargetRole(sample.targetRole);
  };

  const handleClearFile = () => {
    setSelectedFile(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!resumeText.trim() && !selectedFile) {
      return;
    }

    onSubmit({
      resumeText,
      fileData: selectedFile && selectedFile.base64 ? {
        data: selectedFile.base64,
        mimeType: selectedFile.mimeType,
        name: selectedFile.file.name
      } : undefined,
      targetRole,
      spiceLevel
    });
  };

  const isReady = (activeTab === 'paste' ? resumeText.trim().length > 30 : !!selectedFile || resumeText.trim().length > 30);

  return (
    <div className="max-w-4xl mx-auto px-4 py-8 sm:py-12">
      {/* Hero Intro */}
      <div className="text-center mb-10">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-orange-500/10 border border-orange-500/20 text-orange-400 text-xs font-medium mb-4">
          <Flame className="w-3.5 h-3.5 text-orange-400" />
          <span>Brutally Honest Career Coach & ATS Specialist</span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight leading-tight">
          Find out why recruiters <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 via-rose-400 to-amber-300">reject your resume</span>.
        </h1>
        <p className="mt-4 text-base sm:text-lg text-slate-400 max-w-2xl mx-auto">
          Get the unfiltered truth about your CV with wit, humor, ATS audit scores, and high-impact rewrites.
        </p>

        {/* Quick Sample Selector */}
        <div className="mt-6 flex flex-wrap items-center justify-center gap-2 text-xs text-slate-400">
          <span className="font-medium text-slate-300">Don't have a CV handy? Try a sample:</span>
          {SAMPLE_RESUMES.map((sample) => (
            <button
              key={sample.id}
              type="button"
              onClick={() => handleLoadSample(sample)}
              className="px-2.5 py-1 rounded-md bg-slate-800/80 hover:bg-slate-700/80 text-slate-300 hover:text-white border border-slate-700/50 transition-colors cursor-pointer"
            >
              {sample.title.split('–')[1]?.trim() || sample.title}
            </button>
          ))}
        </div>
      </div>

      {/* Main Input Form */}
      <form onSubmit={handleSubmit} className="bg-slate-900/90 border border-slate-800 rounded-2xl p-6 sm:p-8 shadow-2xl relative">
        {/* Step 1: Input method tabs */}
        <div className="flex items-center justify-between border-b border-slate-800 pb-4 mb-6">
          <div className="flex items-center gap-1 p-1 bg-slate-950 rounded-xl border border-slate-800">
            <button
              type="button"
              onClick={() => setActiveTab('upload')}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                activeTab === 'upload'
                  ? 'bg-orange-500 text-white shadow-md shadow-orange-500/20'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <Upload className="w-4 h-4" />
              <span>Upload PDF / Document</span>
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('paste')}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                activeTab === 'paste'
                  ? 'bg-orange-500 text-white shadow-md shadow-orange-500/20'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <FileText className="w-4 h-4" />
              <span>Paste Resume Text</span>
            </button>
          </div>

          <div className="hidden sm:flex items-center gap-1.5 text-xs text-slate-500">
            <span>ATS Formatting & Content Scan</span>
          </div>
        </div>

        {/* Tab 1: File Upload */}
        {activeTab === 'upload' && (
          <div className="mb-6">
            {!selectedFile ? (
              <div
                onDragOver={(e) => e.preventDefault()}
                onDrop={handleDrop}
                onClick={() => fileInputRef.current?.click()}
                className="border-2 border-dashed border-slate-700 hover:border-orange-500/60 rounded-xl p-8 text-center cursor-pointer bg-slate-950/50 hover:bg-slate-950/80 transition-all group"
              >
                <input
                  ref={fileInputRef}
                  type="file"
                  accept=".pdf,.txt,.docx,.doc"
                  onChange={handleFileChange}
                  className="hidden"
                />
                <div className="w-14 h-14 rounded-2xl bg-orange-500/10 text-orange-400 flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                  <FileUp className="w-7 h-7" />
                </div>
                <h3 className="text-base font-semibold text-slate-200">
                  Drop your resume file here, or <span className="text-orange-400 underline underline-offset-4">browse files</span>
                </h3>
                <p className="text-xs text-slate-400 mt-2">
                  Supports PDF, TXT, DOCX (Up to 15MB). Gemini natively examines visual layout & column ATS hazards.
                </p>
              </div>
            ) : (
              <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-orange-500/10 text-orange-400 flex items-center justify-center">
                    <FileText className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-slate-200">{selectedFile.file.name}</p>
                    <p className="text-xs text-slate-500">
                      {(selectedFile.file.size / 1024).toFixed(1)} KB · Ready to roast
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={handleClearFile}
                  className="p-1.5 rounded-lg text-slate-400 hover:text-rose-400 hover:bg-slate-800 transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            )}
            {fileError && (
              <div className="mt-2 text-xs text-rose-400 flex items-center gap-1.5">
                <AlertCircle className="w-4 h-4" />
                <span>{fileError}</span>
              </div>
            )}
          </div>
        )}

        {/* Tab 2: Text Paste */}
        {activeTab === 'paste' && (
          <div className="mb-6">
            <div className="flex items-center justify-between text-xs text-slate-400 mb-2">
              <label htmlFor="resume-textarea" className="font-medium text-slate-300">
                Paste your resume text:
              </label>
              <span>{resumeText.length} characters</span>
            </div>
            <textarea
              id="resume-textarea"
              rows={10}
              value={resumeText}
              onChange={(e) => setResumeText(e.target.value)}
              placeholder="Paste your full resume here including summary, work experience, bullet points, skills, and education..."
              className="w-full bg-slate-950 border border-slate-800 rounded-xl p-4 text-sm text-slate-200 placeholder-slate-600 focus:outline-none focus:border-orange-500 focus:ring-1 focus:ring-orange-500 font-mono leading-relaxed resize-y"
            />
          </div>
        )}

        {/* Step 2: Target Role & Job Description (Optional) */}
        <div className="mb-6 pt-4 border-t border-slate-800">
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-2">
              <Briefcase className="w-4 h-4 text-orange-400" />
              <label htmlFor="target-role-input" className="text-sm font-semibold text-slate-200">
                Target Role or Job Description <span className="text-xs font-normal text-slate-500">(Optional, but unlocks surgical ATS keywords)</span>
              </label>
            </div>
          </div>
          <textarea
            id="target-role-input"
            rows={3}
            value={targetRole}
            onChange={(e) => setTargetRole(e.target.value)}
            placeholder="e.g. Senior Frontend Engineer at Stripe OR paste the requirements from the job posting to see missing ATS keywords..."
            className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3 text-sm text-slate-200 placeholder-slate-600 focus:outline-none focus:border-orange-500 focus:ring-1 focus:ring-orange-500"
          />
        </div>

        {/* Step 3: Spice Level Selection */}
        <div className="mb-8 pt-4 border-t border-slate-800">
          <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-3">
            Select Roast Spice Level 🔥
          </label>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <button
              type="button"
              onClick={() => setSpiceLevel('mild')}
              className={`p-3 rounded-xl border text-left transition-all cursor-pointer ${
                spiceLevel === 'mild'
                  ? 'border-emerald-500/60 bg-emerald-950/20 text-emerald-300 ring-1 ring-emerald-500/40'
                  : 'border-slate-800 bg-slate-950/40 text-slate-400 hover:border-slate-700 hover:text-slate-200'
              }`}
            >
              <div className="flex items-center justify-between font-semibold text-sm mb-1">
                <span>Mild Salsa 🌶️</span>
                {spiceLevel === 'mild' && <CheckCircle className="w-4 h-4 text-emerald-400" />}
              </div>
              <p className="text-xs text-slate-400">
                Constructive, supportive critique with gentle humor and warm guidance.
              </p>
            </button>

            <button
              type="button"
              onClick={() => setSpiceLevel('medium')}
              className={`p-3 rounded-xl border text-left transition-all cursor-pointer ${
                spiceLevel === 'medium'
                  ? 'border-orange-500/60 bg-orange-950/20 text-orange-300 ring-1 ring-orange-500/40'
                  : 'border-slate-800 bg-slate-950/40 text-slate-400 hover:border-slate-700 hover:text-slate-200'
              }`}
            >
              <div className="flex items-center justify-between font-semibold text-sm mb-1">
                <span>Habanero Recruiter 🔥</span>
                {spiceLevel === 'medium' && <CheckCircle className="w-4 h-4 text-orange-400" />}
              </div>
              <p className="text-xs text-slate-400">
                Brutally honest, witty, zero sugarcoating. Tells you why you get ghosted.
              </p>
            </button>

            <button
              type="button"
              onClick={() => setSpiceLevel('savage')}
              className={`p-3 rounded-xl border text-left transition-all cursor-pointer ${
                spiceLevel === 'savage'
                  ? 'border-rose-500/60 bg-rose-950/20 text-rose-300 ring-1 ring-rose-500/40'
                  : 'border-slate-800 bg-slate-950/40 text-slate-400 hover:border-slate-700 hover:text-slate-200'
              }`}
            >
              <div className="flex items-center justify-between font-semibold text-sm mb-1">
                <span>Carolina Reaper 💀</span>
                {spiceLevel === 'savage' && <CheckCircle className="w-4 h-4 text-rose-400" />}
              </div>
              <p className="text-xs text-slate-400">
                Gordon Ramsay of hiring. Ruthless roasts, maximum sarcasm + fixes.
              </p>
            </button>
          </div>
        </div>

        {/* Submit Button */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-slate-500 text-center sm:text-left">
            We evaluate the 10 recruiter criteria · No false metrics invented
          </p>
          <button
            type="submit"
            disabled={!isReady || isLoading}
            className={`w-full sm:w-auto px-8 py-3.5 rounded-xl font-bold text-sm flex items-center justify-center gap-2 transition-all cursor-pointer ${
              isReady && !isLoading
                ? 'bg-gradient-to-r from-orange-500 via-rose-500 to-amber-500 hover:from-orange-600 hover:via-rose-600 hover:to-amber-600 text-white shadow-xl shadow-orange-500/25 active:scale-95'
                : 'bg-slate-800 text-slate-500 cursor-not-allowed'
            }`}
          >
            <Flame className="w-5 h-5 text-white" />
            <span>{isLoading ? 'Roasting in Progress...' : 'Roast My Resume 🔥'}</span>
          </button>
        </div>
      </form>
    </div>
  );
};
