import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import GlassCard from '../components/GlassCard';

const AnimatedTitle = () => {
  const title = "Spectra Creative";
  return (
    <h1 className="text-5xl md:text-7xl lg:text-8xl font-extrabold tracking-tighter text-white mb-4">
      {title.split("").map((char, index) => (
        <span
          key={index}
          className="inline-block transition-all duration-500 ease-out opacity-0 transform translate-y-8"
          style={{ animation: `fadeInUp 0.5s ease-out ${index * 0.05}s forwards` }}
        >
          {char === " " ? "\u00A0" : char}
        </span>
      ))}
      <style>{`
        @keyframes fadeInUp {
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </h1>
  );
};

const HomePage: React.FC = () => {
    const [isMounted, setIsMounted] = useState(false);
    useEffect(() => {
        setIsMounted(true);
    }, []);

  return (
    <div className="container mx-auto space-y-20 md:space-y-32">
      {/* Hero Section */}
      <section className="text-center min-h-[60vh] flex flex-col items-center justify-center">
        <AnimatedTitle />
        <p className={`text-lg md:text-xl text-slate-300 max-w-3xl mx-auto transition-opacity duration-1000 delay-500 ${isMounted ? 'opacity-100' : 'opacity-0'}`}>
          We transform ideas into iconic brands. Fusing strategy with creativity to build unforgettable digital experiences.
        </p>
        <Link 
            to="/gallery" 
            className={`mt-8 px-8 py-3 bg-sky-600 text-white font-bold rounded-lg hover:bg-sky-500 transition-all duration-1000 delay-700 transform ${isMounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
            View Our Work
        </Link>
      </section>

      {/* About Us Section */}
      <section id="about">
         <GlassCard className={`transition-all duration-1000 ${isMounted ? 'opacity-100' : 'opacity-0'}`}>
            <h2 className="text-4xl font-bold text-center text-white mb-6">About Us</h2>
            <p className="text-slate-300 text-lg max-w-4xl mx-auto text-center">
            Spectra Creative is a full-service branding agency dedicated to helping businesses discover their unique voice. We believe that a great brand is a blend of art and science—a strategic foundation brought to life with stunning visuals. Our team of designers, strategists, and storytellers collaborate to create brands that not only look good but also resonate deeply with their intended audience.
            </p>
        </GlassCard>
      </section>

      {/* Our Services Section */}
      <section id="services">
        <h2 className="text-4xl font-bold text-center text-white mb-10">Our Services</h2>
        <div className="grid md:grid-cols-3 gap-8">
            <GlassCard className={`transition-all duration-1000 delay-200 ${isMounted ? 'opacity-100' : 'opacity-0'}`}>
                <h3 className="text-2xl font-bold text-sky-400 mb-3">Brand Strategy</h3>
                <p>Defining your brand's mission, vision, and positioning to create a roadmap for success.</p>
            </GlassCard>
            <GlassCard className={`transition-all duration-1000 delay-400 ${isMounted ? 'opacity-100' : 'opacity-0'}`}>
                <h3 className="text-2xl font-bold text-sky-400 mb-3">Visual Identity</h3>
                <p>Crafting memorable logos, color palettes, and typography that form your brand's visual core.</p>
            </GlassCard>
            <GlassCard className={`transition-all duration-1000 delay-500 ${isMounted ? 'opacity-100' : 'opacity-0'}`}>
                <h3 className="text-2xl font-bold text-sky-400 mb-3">Web & Digital Design</h3>
                <p>Creating beautiful, user-friendly websites and digital assets that captivate and convert.</p>
            </GlassCard>
        </div>
      </section>
    </div>
  );
};

export default HomePage;
