import React from 'react';

interface ToSAgreementProps {
  onAgree: () => void;
}

const ToSAgreement: React.FC<ToSAgreementProps> = ({ onAgree }) => {
  return (
    <div
      className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center z-50 p-4"
      aria-modal="true"
      role="dialog"
    >
      <div className="relative w-full max-w-md bg-gray-800 border border-gray-700 rounded-xl p-8 shadow-2xl text-center">
        <h2 className="text-2xl font-bold text-white mb-4">Syarat Penggunaan</h2>
        <div className="text-gray-300 space-y-4 text-base mb-6">
          <p>
            Aplikasi ini adalah milik eksklusif dari <strong>akursk</strong>.
          </p>
          <p className="font-semibold text-amber-400">
            Anda dilarang keras untuk mempublikasikan ulang, menjual, menduplikasi, atau mendistribusikan aplikasi ini tanpa izin.
          </p>
        </div>
        <button
            onClick={onAgree}
            className="w-full px-6 py-3 text-base font-bold rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-800 focus:ring-indigo-500"
        >
            Saya Mengerti dan Setuju
        </button>
      </div>
    </div>
  );
};

export default ToSAgreement;
