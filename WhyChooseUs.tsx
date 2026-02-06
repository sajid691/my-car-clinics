import React from 'react';
import { UserCheck, Banknote, Star, Clock } from 'lucide-react';
import { FeatureItem } from '../types';

const features: FeatureItem[] = [
  {
    title: 'Experienced Mechanics',
    description: 'Our team has years of hands-on experience with various car makes and models.',
    icon: UserCheck
  },
  {
    title: 'Honest Pricing',
    description: 'No hidden fees or surprise charges. We provide fair estimates before starting work.',
    icon: Banknote
  },
  {
    title: 'High Customer Rating',
    description: 'Rated 4.9/5 by our community. We prioritize customer satisfaction above all.',
    icon: Star
  },
  {
    title: 'Fast Service',
    description: 'We value your time. We work efficiently to get you back on the road quickly.',
    icon: Clock
  }
];

const WhyChooseUs: React.FC = () => {
  return (
    <section id="why-us" className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-slate-900 rounded-3xl p-8 md:p-12 lg:p-16 text-white relative overflow-hidden">
          
          <div className="relative z-10 grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold mb-6">Why Drivers Choose <br/><span className="text-red-500">My Car Clinic</span></h2>
              <p className="text-slate-300 text-lg mb-8">
                We combine technical expertise with a customer-first approach. When you bring your car to us, you're getting peace of mind knowing it's in capable hands.
              </p>
              <a 
                href="#contact" 
                className="inline-block bg-red-600 hover:bg-red-700 text-white font-bold py-3 px-8 rounded-lg transition-colors"
              >
                Schedule Visit
              </a>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {features.map((feature, index) => (
                <div key={index} className="bg-slate-800 p-6 rounded-xl border border-slate-700 hover:border-red-500/50 transition-colors">
                  <feature.icon className="h-8 w-8 text-red-500 mb-4" />
                  <h4 className="text-lg font-bold mb-2">{feature.title}</h4>
                  <p className="text-slate-400 text-sm">
                    {feature.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;