
import React from 'react';
import StarIcon from './icons/StarIcon';

interface RoomCardProps {
  name: string;
  description: string;
  price: number;
  imageUrl: string;
  rating: number;
}

const RoomCard: React.FC<RoomCardProps> = ({ name, description, price, imageUrl, rating }) => {
  return (
    <div className="bg-brand-light rounded-2xl shadow-lg overflow-hidden flex flex-col group transform hover:-translate-y-2 transition-transform duration-300">
      <div className="relative">
        <img src={imageUrl} alt={name} className="w-full h-56 object-cover" />
        <div className="absolute top-0 right-0 bg-brand-primary text-brand-light p-2 rounded-bl-2xl text-sm font-bold">
          ₹{price}
        </div>
      </div>
      <div className="p-6 flex flex-col flex-grow">
        <h3 className="text-xl font-bold font-serif mb-2 text-brand-dark">{name}</h3>
        <div className="flex items-center mb-3">
          {Array.from({ length: 5 }).map((_, index) => (
            <StarIcon key={index} className={`w-5 h-5 ${index < rating ? 'text-yellow-400' : 'text-gray-300'}`} />
          ))}
        </div>
        <p className="text-gray-600 text-sm mb-6 flex-grow">{description}</p>
        <button className="mt-auto w-full bg-brand-light border-2 border-brand-primary text-brand-primary font-bold py-3 px-6 rounded-full group-hover:bg-brand-primary group-hover:text-brand-light transition-all duration-300">
          View Details
        </button>
      </div>
    </div>
  );
};

export default RoomCard;