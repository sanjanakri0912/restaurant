
import React from 'react';
import TestimonialCard from './TestimonialCard';

const testimonials = [
  {
    quote: "The atmosphere is amazing. The food is clean, and the staff are incredibly friendly. They know what they're doing, and you can tell they enjoy it. A truly 5-star dining experience!",
    name: "Samantha Nguyen",
    imageUrl: "https://picsum.photos/100/100?random=8",
  },
  {
    quote: "The best dining experience I've ever had. The attention to detail was impeccable, from the menu to the service. I can't wait to come back and try another dish.",
    name: "David Smith",
    imageUrl: "https://picsum.photos/100/100?random=9",
  },
  {
    quote: "I hosted a birthday dinner here, and everything was flawless. The staff were professional, the private dining area was perfect, and my guests were very impressed. Highly recommended.",
    name: "Jessica Williams",
    imageUrl: "https://picsum.photos/100/100?random=10",
  },
];

const Testimonials: React.FC = () => {
  return (
    <section className="py-20 lg:py-28 bg-brand-light">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-brand-dark mb-4">What Our Diners Say</h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            We take pride in our service. Here's what our valued diners have to say about their experience at Restaurant.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <TestimonialCard key={index} {...testimonial} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;