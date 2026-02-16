import React from 'react';

interface FooterProps {
    onShowToS: () => void;
}

const Footer: React.FC<FooterProps> = ({ onShowToS }) => {
  return (
    <footer className="w-full max-w-4xl mx-auto px-4 py-4 text-center text-xs text-gray-500">
      <p>&copy; {new Date().getFullYear()} GENOVA by akursk. All rights reserved.</p>
      <button onClick={onShowToS} className="underline hover:text-gray-300 transition-colors">
        Syarat dan Ketentuan
      </button>
    </footer>
  );
};

export default Footer;
