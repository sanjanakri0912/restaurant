
import React from 'react';

const CtaSection: React.FC = () => {
  return (
    <section className="py-20 lg:py-28">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-brand-light rounded-3xl p-8 lg:p-16 shadow-xl overflow-hidden relative flex items-center">
            <div className="lg:w-1/2">
                <h2 className="text-4xl md:text-5xl font-serif font-bold text-brand-dark mb-6 leading-tight">
                    Ready for an <br/>Unforgettable Meal?
                </h2>
                 <p className="text-lg text-gray-600 mb-8 max-w-md">
                    Book your table today and let us treat you to a symphony of flavors that will delight your senses.
                </p>
                <a href="#" className="bg-brand-primary text-brand-light font-bold py-4 px-8 rounded-full hover:bg-opacity-90 transition-all duration-300 transform hover:scale-105 inline-block">
                    Reserve a Table
                </a>
            </div>
             <div className="hidden lg:block absolute -right-20 -bottom-20 w-96 h-96">
                <img src="https://picsum.photos/500/500?random=107" alt="Gourmet dish" className="rounded-full w-full h-full object-cover border-8 border-brand-secondary"/>
             </div>
        </div>
      </div>
    </section>
  );
};

export default CtaSection;