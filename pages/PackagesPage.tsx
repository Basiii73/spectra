import React, { useState, useEffect } from 'react';
import { PACKAGES } from '../constants';
import PackageCard from '../components/PackageCard';

const PackagesPage: React.FC = () => {
  const [currency, setCurrency] = useState<string>('$');
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if ("geolocation" in navigator) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const { latitude, longitude } = position.coords;

          // Simplified region-to-currency mapping
          if (latitude > 24 && latitude < 50 && longitude < -66 && longitude > -125) { // North America
            setCurrency('$');
          } else if (latitude > 36 && latitude < 70 && longitude > -10 && longitude < 40) { // Europe
            setCurrency('€');
          } else if (latitude > 50 && latitude < 60 && longitude > -8 && longitude < 2) { // UK
            setCurrency('£');
          } else if (latitude > 30 && latitude < 45 && longitude > 129 && longitude < 146) { // Japan
            setCurrency('¥');
          } else {
            setCurrency('$'); // Default
          }
          setLoading(false);
        },
        (error) => {
          setError(`Geolocation error: ${error.message}. Defaulting to USD.`);
          setCurrency('$');
          setLoading(false);
        }
      );
    } else {
      setError("Geolocation is not supported by this browser. Defaulting to USD.");
      setCurrency('$');
      setLoading(false);
    }
  }, []);

  return (
    <div className="container mx-auto text-center">
      <h1 className="text-5xl font-extrabold text-white mb-6">Our Packages</h1>
      <p className="text-lg text-slate-300 max-w-2xl mx-auto mb-4">
        Choose a package that best fits your needs. Prices are tailored to your region.
      </p>
      {loading && <p className="text-sky-400">Detecting your location for local pricing...</p>}
      {error && <p className="text-amber-400 text-sm mb-12">{error}</p>}
      
      {!loading && (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mt-12 max-w-6xl mx-auto">
          {PACKAGES.map((pkg) => (
            <PackageCard key={pkg.tier} packageInfo={pkg} currency={currency} />
          ))}
        </div>
      )}
    </div>
  );
};

export default PackagesPage;
