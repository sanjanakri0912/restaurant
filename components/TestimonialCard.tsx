
import React from 'react';

interface TestimonialCardProps {
  quote: string;
  name: string;
  imageUrl: string;
}

const TestimonialCard: React.FC<TestimonialCardProps> = ({ quote, name, imageUrl }) => {
  return (
    <div className="bg-white p-8 rounded-2xl shadow-lg border border-gray-100 flex flex-col items-center text-center transform hover:-translate-y-2 transition-transform duration-300">
      <img src={imageUrl} alt={name} className="w-20 h-20 rounded-full mb-4 object-cover border-4 border-brand-secondary" />
      <p className="text-gray-600 mb-4 italic">"{quote}"</p>
      <h4 className="font-bold text-brand-dark font-serif text-lg">{name}</h4>
    </div>
  );
};

export default TestimonialCard;
