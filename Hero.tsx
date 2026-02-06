import React from 'react';
import { Phone, MapPin, ChevronRight } from 'lucide-react';

const Hero: React.FC = () => {
  return (
    <section id="hero" className="relative bg-slate-900 text-white py-20 lg:py-32 overflow-hidden">
      {/* Background Image Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://picsum.photos/id/1070/1920/1080" 
          alt="Car Mechanic Workshop" 
          className="w-full h-full object-cover opacity-20"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900 to-transparent"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center lg:text-left">
        <div className="lg:w-2/3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-900/50 border border-red-500/30 text-red-200 text-sm font-medium mb-6">
            <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse"></span>
            Top Rated in Koyana Velhe
          </div>
          
          <h1 className="text-4xl lg:text-6xl font-extrabold tracking-tight leading-tight mb-6">
            Professional & Reliable <br/>
            <span className="text-red-500">Auto Care</span> You Can Trust
          </h1>
          
          <p className="text-lg lg:text-xl text-slate-300 mb-10 max-w-2xl mx-auto lg:mx-0">
            Expert diagnostics, quality repairs, and honest pricing. We keep your vehicle running safely and smoothly.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
            <a 
              href="tel:07868877177" 
              className="flex items-center justify-center gap-2 bg-red-600 hover:bg-red-700 text-white px-8 py-4 rounded-lg font-bold text-lg transition-all transform hover:scale-105"
            >
              <Phone className="h-5 w-5" />
              Call Now
            </a>
            <a 
              href="#contact" 
              className="flex items-center justify-center gap-2 bg-white text-slate-900 hover:bg-slate-100 px-8 py-4 rounded-lg font-bold text-lg transition-all"
            >
              <MapPin className="h-5 w-5 text-red-600" />
              Get Directions
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;