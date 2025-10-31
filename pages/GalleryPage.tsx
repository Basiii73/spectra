import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { GALLERY_ITEMS } from '../constants';
import { GalleryItem } from '../types';

type Category = 'logo' | 'flyer' | 'poster';

// Fix: Moved TabButton outside of the GalleryPage component to prevent re-instantiation on render and fix props-related type errors.
const TabButton = ({ category, children, activeTab, onClick }: { category: Category; children: React.ReactNode; activeTab: Category; onClick: (category: Category) => void; }) => (
  <button
    onClick={() => onClick(category)}
    className={`px-6 py-2 text-lg font-semibold rounded-full transition-colors duration-300 ${
      activeTab === category ? 'bg-sky-600 text-white' : 'bg-slate-700/50 text-slate-300 hover:bg-slate-600/50'
    }`}
  >
    {children}
  </button>
);

// Fix: Moved GalleryGridItem outside of the GalleryPage component to prevent re-instantiation on render and fix the type error with the `key` prop.
const GalleryGridItem = ({ item }: { item: GalleryItem }) => {
  const content = (
    <>
      <img src={item.imageUrl} alt={item.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
      <div className="absolute inset-0 bg-black/60 group-hover:bg-black/30 transition-colors duration-300"></div>
      <h3 className="absolute bottom-4 left-4 text-white text-xl font-bold">{item.title}</h3>
    </>
  );

  return (
    <div className="relative overflow-hidden rounded-lg shadow-lg group">
      {item.category === 'logo' ? (
        <Link to={`/gallery/logo/${item.id}`}>{content}</Link>
      ) : (
        <div>{content}</div>
      )}
    </div>
  );
};

const GalleryPage: React.FC = () => {
  const [activeTab, setActiveTab] = useState<Category>('logo');

  const filteredItems = useMemo(() => {
    return GALLERY_ITEMS.filter(item => item.category === activeTab);
  }, [activeTab]);

  return (
    <div className="container mx-auto">
      <h1 className="text-5xl font-extrabold text-center text-white mb-6">Our Work</h1>
      <p className="text-lg text-slate-300 max-w-2xl mx-auto text-center mb-12">
        A glimpse into the brands we've helped build and the stories we've told through design.
      </p>

      <div className="flex justify-center space-x-2 md:space-x-4 mb-12">
        {/* Fix: Passing required props to the refactored TabButton component. */}
        <TabButton category="logo" activeTab={activeTab} onClick={setActiveTab}>Logos</TabButton>
        <TabButton category="flyer" activeTab={activeTab} onClick={setActiveTab}>Flyers</TabButton>
        <TabButton category="poster" activeTab={activeTab} onClick={setActiveTab}>Posters</TabButton>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {/* Fix: The `key` prop is now correctly interpreted for the stable GalleryGridItem component. */}
        {filteredItems.map(item => (
          <GalleryGridItem key={item.id} item={item} />
        ))}
      </div>
    </div>
  );
};

export default GalleryPage;
