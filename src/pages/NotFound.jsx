import React from 'react';
import { Link } from 'react-router-dom';
import { ShieldAlert } from 'lucide-react';

const NotFound = () => {
  return (
    <div className="bg-navy min-h-[calc(100vh-80px)] flex flex-col items-center justify-center p-4 text-center">
       <ShieldAlert className="w-24 h-24 text-gold mb-6" />
       <h1 className="text-5xl md:text-7xl font-serif text-white mb-4">404</h1>
       <h2 className="text-2xl md:text-3xl font-serif text-gray-300 mb-8">Page Not Found</h2>
       <p className="text-mid-gray max-w-md mb-8">We couldn't find the page you're looking for. It might have been moved or doesn't exist.</p>
       <Link to="/" className="bg-gold text-navy px-8 py-3 rounded-full font-bold btn-hover shadow-lg shadow-gold/20">Return Home</Link>
    </div>
  );
};
export default NotFound;
