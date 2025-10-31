import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { GALLERY_ITEMS } from '../constants';
import GlassCard from '../components/GlassCard';

const BrandGuidelinesPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const item = GALLERY_ITEMS.find(i => i.id === id && i.category === 'logo');

  if (!item) {
    return (
      <div className="text-center">
        <h2 className="text-3xl font-bold text-white">Project Not Found</h2>
        <p className="text-slate-400 mt-4">The brand you're looking for doesn't exist.</p>
        <Link to="/gallery" className="mt-8 inline-block px-6 py-2 bg-sky-600 text-white font-bold rounded-lg hover:bg-sky-500 transition-colors">
          Back to Gallery
        </Link>
      </div>
    );
  }

  const guidelines = item.brandGuidelines;

  return (
    <div className="container mx-auto">
      <Link to="/gallery" className="text-sky-400 hover:text-sky-300 mb-8 inline-block">&larr; Back to Gallery</Link>
      <div className="grid lg:grid-cols-2 gap-12 items-start">
        <GlassCard className="sticky top-24">
          <h1 className="text-4xl font-extrabold text-white mb-4">{item.title}</h1>
          <img src={item.imageUrl} alt={item.title} className="w-full rounded-lg shadow-2xl"/>
        </GlassCard>

        {guidelines ? (
          <div className="space-y-8">
            <GlassCard>
              <h2 className="text-2xl font-bold text-sky-400 mb-4">Color Palette</h2>
              <div className="flex flex-wrap gap-4">
                {guidelines.colors.map(color => (
                  <div key={color.hex} className="text-center">
                    <div className="w-20 h-20 rounded-full border-2 border-slate-600" style={{ backgroundColor: color.hex }}></div>
                    <p className="mt-2 text-white font-semibold">{color.name}</p>
                    <p className="text-slate-400 text-sm">{color.hex}</p>
                  </div>
                ))}
              </div>
            </GlassCard>
            <GlassCard>
              <h2 className="text-2xl font-bold text-sky-400 mb-4">Typography</h2>
              <h3 className="text-xl font-semibold text-white">{guidelines.typography.fontFamily}</h3>
              <p className="text-slate-300 mt-2">{guidelines.typography.description}</p>
            </GlassCard>
            <GlassCard>
              <h2 className="text-2xl font-bold text-sky-400 mb-4">Logo Usage</h2>
              <p className="text-slate-300">{guidelines.logoUsage}</p>
            </GlassCard>
          </div>
        ) : (
          <GlassCard>
            <h2 className="text-2xl font-bold text-white">No Guidelines Available</h2>
            <p className="text-slate-400 mt-2">Brand guidelines for this project are not yet published.</p>
          </GlassCard>
        )}
      </div>
    </div>
  );
};

export default BrandGuidelinesPage;
