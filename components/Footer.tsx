import React from 'react';
import Logo from './Logo';

const MailIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
    </svg>
);

const InstagramIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <rect width="20" height="20" x="2" y="2" rx="5" ry="5" strokeWidth={2}></rect>
        <path d="M16 11.37A4 4 0 1112.63 8 4 4 0 0116 11.37zm1.5-4.87h.01" strokeWidth={2}></path>
    </svg>
);

const PhoneIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
    </svg>
);

const Footer: React.FC = () => {
    return (
        <footer className="bg-slate-900/60 border-t border-slate-700/50">
            <div className="container mx-auto py-8 px-4 sm:px-6 lg:px-8 text-center text-slate-400">
                <div className="flex justify-center items-center gap-3 mb-4">
                    <Logo className="w-8 h-8 text-sky-500"/>
                    <h3 className="text-xl font-bold text-white">Spectra Creative</h3>
                </div>
                <p className="mb-6 max-w-lg mx-auto">Crafting compelling brands for the digital age. Let's build something amazing together.</p>
                <div className="flex justify-center space-x-6 mb-6">
                    <a href="mailto:contact@spectracreative.com" className="text-slate-400 hover:text-sky-400 transition-colors duration-300 flex items-center gap-2">
                        <MailIcon />
                        <span>Email Us</span>
                    </a>
                    <a href="https://instagram.com/spectracreative" target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-sky-400 transition-colors duration-300 flex items-center gap-2">
                        <InstagramIcon />
                        <span>Instagram</span>
                    </a>
                    <a href="tel:+1234567890" className="text-slate-400 hover:text-sky-400 transition-colors duration-300 flex items-center gap-2">
                        <PhoneIcon />
                        <span>Call Us</span>
                    </a>
                </div>
                <div className="text-sm">
                    &copy; {new Date().getFullYear()} Spectra Creative. All Rights Reserved.
                </div>
            </div>
        </footer>
    );
};

export default Footer;
