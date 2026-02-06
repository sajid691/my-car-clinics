import React from 'react';
import { Car } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-900 text-slate-400 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          
          <div className="flex items-center gap-2">
            <div className="bg-slate-800 p-2 rounded-lg">
              <Car className="h-6 w-6 text-white" />
            </div>
            <span className="font-bold text-xl tracking-tight text-white">
              My Car Clinic
            </span>
          </div>

          <div className="text-center md:text-right">
            <p className="mb-2">Koyana Velhe, Maharashtra 410208</p>
            <p>
              <a href="tel:07868877177" className="hover:text-white transition-colors">
                078688 77177
              </a>
            </p>
          </div>

        </div>
        
        <div className="border-t border-slate-800 mt-8 pt-8 text-center text-sm">
          <p>&copy; {new Date().getFullYear()} My Car Clinic. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;