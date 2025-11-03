import React, { useState, useEffect, useRef } from 'react';
import RoomCard from './RoomCard';

const dishes = [
  {
    name: 'Paneer Tikka Masala',
    description: 'Creamy and rich tomato-based curry with succulent pieces of paneer.',
    price: 450,
    imageUrl: 'https://images.unsplash.com/photo-1588166524941-3bf61a9c41db?w=800&q=80',
    rating: 5,
    images: [
      'https://images.unsplash.com/photo-1588166524941-3bf61a9c41db?w=800&q=80',
      'https://images.unsplash.com/photo-1596797038530-2c107229654b?w=800&q=80'
    ],
  },
  {
    name: 'Hyderabadi Biryani',
    description: 'Aromatic basmati rice cooked with tender meat and a blend of exotic spices.',
    price: 650,
    imageUrl: 'https://images.unsplash.com/photo-1626804475177-8968295b314d?w=800&q=80',
    rating: 5,
    images: [
      'https://images.unsplash.com/photo-1626804475177-8968295b314d?w=800&q=80',
      'https://images.unsplash.com/photo-1631515243349-ae50231775b8?w=800&q=80'
    ],
  },
  {
    name: 'Dal Makhani',
    description: 'A classic Punjabi dish made with black lentils, butter, and cream.',
    price: 380,
    imageUrl: 'https://picsum.photos/400/300?random=4',
    rating: 4,
  },
  {
    name: 'Chocolate Lava Cake',
    description: 'Decadent chocolate cake with a gooey, molten center, served with vanilla ice cream.',
    price: 300,
    imageUrl: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=800&q=80',
    rating: 5,
    images: [
      'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=800&q=80',
      'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=800&q=80'
    ],
  },
  {
    name: 'Butter Chicken',
    description: 'Tender chicken cooked in a mildly spiced tomato sauce, cream, and butter.',
    price: 550,
    imageUrl: 'https://picsum.photos/400/300?random=17',
    rating: 5,
  },
  {
    name: 'Masala Dosa',
    description: 'A crisp and savory South Indian pancake, filled with a spiced potato mixture.',
    price: 250,
    imageUrl: 'https://picsum.photos/400/300?random=18',
    rating: 4,
  },
  {
    name: 'Samosa Chaat',
    description: 'Crushed samosas topped with yogurt, tamarind chutney, and various spices.',
    price: 180,
    imageUrl: 'https://picsum.photos/400/300?random=19',
    rating: 4,
  },
  {
    name: 'Gulab Jamun',
    description: 'Soft, melt-in-your-mouth milk-solid-based sweets soaked in a light sugary syrup.',
    price: 200,
    imageUrl: 'https://picsum.photos/400/300?random=20',
    rating: 5,
  },
];

const ChevronLeftIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={3} stroke="currentColor" {...props}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5 8.25 12l7.5-7.5" />
    </svg>
);
  
const ChevronRightIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={3} stroke="currentColor" {...props}>
      <path strokeLinecap="round" strokeLinejoin="round" d="m8.25 4.5 7.5 7.5-7.5 7.5" />
    </svg>
);


const FeaturedRooms: React.FC = () => {
    // We add clones to the start and end to create a seamless infinite loop effect
    const clonedDishes = [dishes[dishes.length - 1], ...dishes, dishes[0]];
    const [currentIndex, setCurrentIndex] = useState(1);
    const [isTransitioning, setIsTransitioning] = useState(true);
    const [isHovered, setIsHovered] = useState(false);
    const timeoutRef = useRef<number | null>(null);

    const cardWidth = 320; // w-80
    const cardGap = 32; // gap-8 = 2rem
    const step = cardWidth + cardGap;

    const resetAutoPlay = () => {
        if (timeoutRef.current) {
            window.clearTimeout(timeoutRef.current);
        }
    };

    useEffect(() => {
        if (!isHovered && isTransitioning) {
            timeoutRef.current = window.setTimeout(() => {
                handleNext();
            }, 3000);
        }
        return () => resetAutoPlay();
    }, [currentIndex, isHovered, isTransitioning]);
    
    const handleTransitionEnd = () => {
        if (currentIndex === 0) {
            setIsTransitioning(false);
            setCurrentIndex(dishes.length);
        } else if (currentIndex === dishes.length + 1) {
            setIsTransitioning(false);
            setCurrentIndex(1);
        }
    };

    useEffect(() => {
        if (!isTransitioning) {
            // A quick timeout to allow the state to update and re-enable transitions after the jump
            const timer = setTimeout(() => setIsTransitioning(true), 50);
            return () => clearTimeout(timer);
        }
    }, [isTransitioning]);

    const handlePrev = () => {
        if (!isTransitioning) return;
        setCurrentIndex(prevIndex => prevIndex - 1);
    };

    const handleNext = () => {
        if (!isTransitioning) return;
        setCurrentIndex(prevIndex => prevIndex + 1);
    };


  return (
    <section id="menu" className="py-20 lg:py-28">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-brand-dark mb-4">Our Signature Dishes</h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Crafted with passion by our master chefs, these dishes represent the pinnacle of our culinary art.
          </p>
        </div>
        
        <div 
            className="relative"
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
        >
            <div className="w-full overflow-hidden">
                <div 
                    className="flex"
                    style={{
                        transform: `translateX(calc(-${currentIndex * step}px - ${cardWidth / 2}px + 50%))`,
                        transition: isTransitioning ? 'transform 500ms ease-in-out' : 'none',
                    }}
                    onTransitionEnd={handleTransitionEnd}
                >
                    {clonedDishes.map((dish, index) => (
                        <div key={index} className="w-80 flex-shrink-0 mx-4">
                            <RoomCard {...dish} />
                        </div>
                    ))}
                </div>
            </div>

             <button
                onClick={handlePrev}
                className="absolute top-1/2 -left-2 md:-left-4 transform -translate-y-1/2 bg-brand-light/80 hover:bg-brand-light text-brand-dark rounded-full p-3 shadow-lg z-10 transition-all duration-300"
                aria-label="Previous dish"
            >
                <ChevronLeftIcon className="w-6 h-6"/>
            </button>
            <button
                onClick={handleNext}
                className="absolute top-1/2 -right-2 md:-right-4 transform -translate-y-1/2 bg-brand-light/80 hover:bg-brand-light text-brand-dark rounded-full p-3 shadow-lg z-10 transition-all duration-300"
                aria-label="Next dish"
            >
                <ChevronRightIcon className="w-6 h-6"/>
            </button>
        </div>
      </div>
    </section>
  );
};

export default FeaturedRooms;