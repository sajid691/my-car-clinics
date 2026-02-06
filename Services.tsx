import React from 'react';
import { Wrench, Car, Disc, Droplet, Battery, Cog } from 'lucide-react';
import { ServiceItem } from '../types';

const services: ServiceItem[] = [
  {
    title: 'General Car Servicing',
    icon: Car,
    description: 'Comprehensive maintenance checks, fluid top-ups, and thorough inspections to keep your car running like new.',
  },
  {
    title: 'Engine Repair',
    icon: Cog,
    description: 'Expert diagnosis and repair for all engine issues, from minor noises to major overhauls.',
  },
  {
    title: 'Brake Repair',
    icon: Disc,
    description: 'Safety first. Pad replacements, rotor resurfacing, and full brake system services.',
  },
  {
    title: 'Oil Change',
    icon: Droplet,
    description: 'High-quality oil and filter changes to protect your engine and improve longevity.',
  },
  {
    title: 'Battery & Electrical',
    icon: Battery,
    description: 'Battery testing, replacement, and troubleshooting for all automotive electrical systems.',
  },
  {
    title: 'Suspension & Steering',
    icon: Wrench,
    description: 'Ensure a smooth ride with our expert suspension repairs and wheel alignment services.',
  }
];

const Services: React.FC = () => {
  return (
    <section id="services" className="py-20 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-sm font-bold text-red-600 uppercase tracking-wide mb-2">Our Expertise</h2>
          <h3 className="text-3xl font-bold text-slate-900 mb-4">Complete Auto Repair Services</h3>
          <p className="text-slate-600">
            From routine maintenance to complex repairs, our skilled mechanics have the tools and experience to handle it all.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div 
              key={index} 
              className="bg-white rounded-xl p-8 shadow-sm hover:shadow-md transition-shadow border border-slate-100 group"
            >
              <div className="w-14 h-14 bg-red-50 rounded-lg flex items-center justify-center mb-6 group-hover:bg-red-600 transition-colors">
                <service.icon className="h-7 w-7 text-red-600 group-hover:text-white transition-colors" />
              </div>
              <h4 className="text-xl font-bold text-slate-900 mb-3">{service.title}</h4>
              <p className="text-slate-600 leading-relaxed">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;