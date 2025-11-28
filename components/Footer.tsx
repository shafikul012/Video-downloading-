import React from 'react';

const Footer: React.FC = () => {
    return (
        <footer className="w-full py-8 text-center text-slate-600 text-xs mt-auto">
            <p className="mb-2">Powered by Google Gemini 2.5 Flash</p>
            <p>© {new Date().getFullYear()} StreamSaver Analysis Tool. Strictly for educational & analysis purposes.</p>
        </footer>
    );
};
export default Footer;