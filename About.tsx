import React from 'react';
import { BadgeCheck } from 'lucide-react';

const About: React.FC = () => {
  return (
    <section id="about" className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row items-center gap-12">
          
          <div className="lg:w-1/2 relative">
             <div className="absolute -top-4 -left-4 w-24 h-24 bg-slate-100 rounded-full z-0"></div>
             <div className="absolute -bottom-4 -right-4 w-32 h-32 bg-red-50 rounded-full z-0"></div>
            <img 
              src="https://picsum.photos/id/656/800/600" 
              alt="Mechanic working on car" 
              className="relative z-10 rounded-2xl shadow-xl w-full object-cover h-80 lg:h-96"
            />
          </div>

          <div className="lg:w-1/2">
            <h2 className="text-sm font-bold text-red-600 uppercase tracking-wide mb-2">About Us</h2>
            <h3 className="text-3xl font-bold text-slate-900 mb-6">Your Trusted Local Car Garage in Navi Mumbai</h3>
            
            <p className="text-slate-600 text-lg mb-6 leading-relaxed">
              At <span className="font-bold text-slate-900">My Car Clinic</span>, we are dedicated to providing top-quality automotive repair and maintenance services. Located conveniently in Koyana Velhe, we serve the local community with pride, ensuring every vehicle that enters our shop leaves in peak condition.
            </p>
            
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <BadgeCheck className="h-6 w-6 text-red-600 flex-shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-bold text-slate-900">Local Experts</h4>
                  <p className="text-sm text-slate-500">Deeply rooted in the community, understanding local driving conditions.</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <BadgeCheck className="h-6 w-6 text-red-600 flex-shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-bold text-slate-900">Quality Workmanship</h4>
                  <p className="text-sm text-slate-500">We don't cut corners. Every repair is done to the highest standard.</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <BadgeCheck className="h-6 w-6 text-red-600 flex-shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-bold text-slate-900">Trusted Service</h4>
                  <p className="text-sm text-slate-500">Transparent communication and honest recommendations only.</p>
                </div>
              </li>
            </ul>
          </div>

        </div>
      </div>
    </section>
  );
};

export default About;