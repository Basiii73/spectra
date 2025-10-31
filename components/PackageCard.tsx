import React from 'react';
import { Package } from '../types';
import GlassCard from './GlassCard';

interface PackageCardProps {
  packageInfo: Package;
  currency: string;
}

const PackageCard: React.FC<PackageCardProps> = ({ packageInfo, currency }) => {
  const { tier, name, price, features } = packageInfo;
  const tierColors: { [key: string]: string } = {
    Golden: 'border-amber-400 text-amber-400',
    Platinum: 'border-slate-300 text-slate-300',
    Premium: 'border-sky-400 text-sky-400',
  };

  return (
    <GlassCard className={`flex flex-col h-full border-t-4 ${tierColors[tier]} transform hover:scale-105 transition-transform duration-300`}>
      <div className="flex-grow">
        <h3 className={`text-2xl font-bold ${tierColors[tier]}`}>{tier}</h3>
        <p className="text-slate-400 mb-6">{name}</p>
        <div className="mb-6">
          <span className="text-5xl font-extrabold text-white">{currency}{price}</span>
          <span className="text-slate-400">/project</span>
        </div>
        <ul className="space-y-3 text-slate-300">
          {features.map((feature, index) => (
            <li key={index} className="flex items-center">
              <svg className="w-5 h-5 text-green-400 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
              </svg>
              {feature}
            </li>
          ))}
        </ul>
      </div>
      <button className="mt-8 w-full bg-sky-600 text-white font-bold py-3 rounded-lg hover:bg-sky-500 transition-colors duration-300">
        Get Started
      </button>
    </GlassCard>
  );
};

export default PackageCard;
