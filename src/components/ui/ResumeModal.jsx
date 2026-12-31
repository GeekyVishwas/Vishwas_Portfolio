// components/ui/ResumeModal.jsx — Dark #0C0C0C modal serving public/resume_updated.pdf
import { useEffect, useState } from 'react';
import { X, Download, FileText, Check, AlertCircle } from 'lucide-react';
import { ContactButton } from './ActionButtons';
import { trackAnalyticsEvent } from '../../hooks/useVisitorAnalytics';

const RESUME_PATH = `${import.meta.env.BASE_URL}resume_updated.pdf`;

export function ResumeModal({ isOpen, onClose }) {
  const [dlState, setDlState] = useState('idle');

  useEffect(() => {
    if (isOpen) {
      trackAnalyticsEvent('Resume PDF Opened', 'resume_updated.pdf');
    }
    const handleKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) document.addEventListener('keydown', handleKey);
    return () => document.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  useEffect(() => {
    document.body.style.overflow = isOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  const handleDownload = async () => {
    setDlState('loading');
    try {
      const res = await fetch(RESUME_PATH);
      if (!res.ok) throw new Error('Failed');
      const blob = await res.blob();
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'Vishwas_Gupta_Resume.pdf';
      document.body.appendChild(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(url);
      setDlState('success');
      trackAnalyticsEvent('Resume PDF Downloaded', 'Vishwas_Gupta_Resume.pdf');
      setTimeout(() => setDlState('idle'), 2500);
    } catch {
      setDlState('error');
      setTimeout(() => setDlState('idle'), 3000);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
      <div
        onClick={onClose}
        className="absolute inset-0 bg-black/80 backdrop-blur-sm"
        aria-hidden="true"
      />

      <div
        className="relative z-10 w-full max-w-5xl h-[88vh] flex flex-col rounded-[28px] overflow-hidden bg-[#0C0C0C] border-2 border-[#D7E2EA]"
        role="dialog"
        aria-modal="true"
        aria-label="Resume Viewer"
      >
        <div className="flex-shrink-0 flex items-center justify-between px-5 sm:px-8 py-4 border-b border-[#D7E2EA]/20">
          <div className="flex items-center gap-3">
            <FileText size={18} className="text-[#BBCCD7]" />
            <div>
              <p className="text-[#D7E2EA] font-medium uppercase tracking-wider text-sm">
                Vishwas Gupta — Resume
              </p>
              <p className="text-[#646973] text-xs uppercase tracking-wider">
                Updated PDF
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <ContactButton
              onClick={handleDownload}
              disabled={dlState === 'loading'}
              className="!px-5 !py-2 !text-xs"
              ariaLabel="Download resume PDF"
            >
              {dlState === 'loading' && (
                <>
                  <span className="pill-spinner" /> Downloading
                </>
              )}
              {dlState === 'success' && (
                <>
                  <Check size={14} /> Downloaded
                </>
              )}
              {dlState === 'error' && (
                <>
                  <AlertCircle size={14} /> Failed
                </>
              )}
              {dlState === 'idle' && (
                <>
                  <Download size={14} /> Download
                </>
              )}
            </ContactButton>

            <button
              type="button"
              onClick={onClose}
              className="w-10 h-10 rounded-full border border-[#D7E2EA]/40 flex items-center justify-center text-[#D7E2EA] hover:bg-[#D7E2EA]/10 transition-colors"
              aria-label="Close resume viewer"
            >
              <X size={18} />
            </button>
          </div>
        </div>

        <div className="flex-1 overflow-hidden bg-[#141416]">
          <iframe
            src={`${RESUME_PATH}#toolbar=0&navpanes=0&scrollbar=1`}
            title="Vishwas Gupta Updated Resume"
            className="w-full h-full border-0"
          />
        </div>
      </div>
    </div>
  );
}
