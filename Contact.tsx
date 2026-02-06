import React from 'react';
import { Phone, MapPin, Clock } from 'lucide-react';

const Contact: React.FC = () => {
  // Encoded address for Google Maps query
  const addressQuery = "Shop No 01, 02, near Koyana Vile Kamani Next Village Dhaba, Ghotkamp Koyana Vele, Taloja, Navi Mumbai, Koyana Velhe, Maharashtra 410208";
  const mapSrc = `https://maps.google.com/maps?q=${encodeURIComponent(addressQuery)}&t=&z=14&ie=UTF8&iwloc=&output=embed`;

  return (
    <section id="contact" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12">
          
          <div>
            <h2 className="text-sm font-bold text-red-600 uppercase tracking-wide mb-2">Contact Us</h2>
            <h3 className="text-3xl font-bold text-slate-900 mb-8">Visit Us Today</h3>
            
            <div className="space-y-8">
              <div className="flex items-start gap-4">
                <div className="bg-red-50 p-3 rounded-lg flex-shrink-0">
                  <MapPin className="h-6 w-6 text-red-600" />
                </div>
                <div>
                  <h4 className="font-bold text-lg text-slate-900 mb-1">Our Location</h4>
                  <p className="text-slate-600 leading-relaxed max-w-xs">
                    Shop No 01, 02, near Koyana Vile Kamani Next Village Dhaba, 
                    Ghotkamp Koyana Vele, Taloja, Navi Mumbai, 
                    Koyana Velhe, Maharashtra 410208
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                 <div className="bg-red-50 p-3 rounded-lg flex-shrink-0">
                  <Phone className="h-6 w-6 text-red-600" />
                </div>
                <div>
                  <h4 className="font-bold text-lg text-slate-900 mb-1">Phone Number</h4>
                  <p className="text-slate-600 mb-2">For appointments and inquiries:</p>
                  <a href="tel:07868877177" className="text-xl font-bold text-red-600 hover:underline">
                    078688 77177
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                 <div className="bg-red-50 p-3 rounded-lg flex-shrink-0">
                  <Clock className="h-6 w-6 text-red-600" />
                </div>
                <div>
                  <h4 className="font-bold text-lg text-slate-900 mb-1">Business Hours</h4>
                  <p className="text-slate-600">Open Daily</p>
                  <p className="text-slate-600 font-medium">Closes 10:00 PM</p>
                </div>
              </div>
            </div>
          </div>

          <div className="h-96 lg:h-auto rounded-2xl overflow-hidden shadow-lg border border-slate-200">
            <iframe 
              width="100%" 
              height="100%" 
              frameBorder="0" 
              scrolling="no" 
              marginHeight={0} 
              marginWidth={0} 
              src={mapSrc}
              title="My Car Clinic Location"
              className="w-full h-full"
            ></iframe>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Contact;