import React from 'react';
import { Star } from 'lucide-react';
import { ReviewItem } from '../types';

const reviews: ReviewItem[] = [
  {
    name: 'Rahul Patil',
    rating: 5,
    text: "Excellent service! The mechanics found the issue quickly and fixed it at a very reasonable price. My car runs smoother than ever.",
  },
  {
    name: 'Amit Sharma',
    rating: 5,
    text: "Very professional team. They explained everything clearly and delivered my car on time. Highly recommend My Car Clinic for any repairs.",
  },
  {
    name: 'Priya Deshmukh',
    rating: 5,
    text: "Trustworthy and reliable. I've been coming here for routine servicing for a year now, and they always do a fantastic job.",
  }
];

const Reviews: React.FC = () => {
  return (
    <section id="reviews" className="py-20 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-yellow-100 px-4 py-2 rounded-full mb-4">
            <Star className="h-5 w-5 text-yellow-500 fill-current" />
            <span className="font-bold text-yellow-800">4.9 / 5.0 Rating</span>
            <span className="text-yellow-700 text-sm">(55 Reviews)</span>
          </div>
          <h2 className="text-3xl font-bold text-slate-900">What Our Customers Say</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {reviews.map((review, index) => (
            <div key={index} className="bg-white p-8 rounded-xl shadow-sm border border-slate-100">
              <div className="flex gap-1 mb-4">
                {[...Array(review.rating)].map((_, i) => (
                  <Star key={i} className="h-5 w-5 text-yellow-400 fill-current" />
                ))}
              </div>
              <p className="text-slate-600 mb-6 italic">"{review.text}"</p>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-slate-200 rounded-full flex items-center justify-center font-bold text-slate-600">
                  {review.name.charAt(0)}
                </div>
                <div>
                  <h5 className="font-bold text-slate-900">{review.name}</h5>
                  <p className="text-xs text-slate-500">Verified Customer</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Reviews;