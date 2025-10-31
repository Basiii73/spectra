import React from 'react';
import { HashRouter, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import GalleryPage from './pages/GalleryPage';
import PackagesPage from './pages/PackagesPage';
import BrandGuidelinesPage from './pages/BrandGuidelinesPage';

function App() {
  return (
    <HashRouter>
      <div className="min-h-screen bg-slate-900 text-slate-200 font-sans antialiased">
        <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-slate-900 via-slate-800 to-blue-900/50 opacity-50 z-0"></div>
        <div className="relative z-10">
          <Header />
          <main className="pt-24 pb-12 px-4 md:px-8">
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/gallery" element={<GalleryPage />} />
              <Route path="/packages" element={<PackagesPage />} />
              <Route path="/gallery/logo/:id" element={<BrandGuidelinesPage />} />
            </Routes>
          </main>
          <Footer />
        </div>
      </div>
    </HashRouter>
  );
}

export default App;
