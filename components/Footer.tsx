
import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer id="contact" className="bg-brand-dark text-brand-secondary/80 pt-16 pb-8">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* About Section */}
          <div className="md:col-span-2">
            <h3 className="text-2xl font-serif font-bold text-white mb-4">Restaurant</h3>
            <p className="max-w-md">
              A culinary haven where passion for food and exceptional service come together to create a memorable dining experience.
            </p>
          </div>

          {/* Quick Links Section */}
          <div>
            <h4 className="font-bold text-white mb-4 text-lg">Quick Links</h4>
            <ul className="space-y-2">
              <li><a href="#menu" className="hover:text-brand-primary transition-colors">Menu</a></li>
              <li><a href="#about" className="hover:text-brand-primary transition-colors">About</a></li>
              <li><a href="#gallery" className="hover:text-brand-primary transition-colors">Gallery</a></li>
            </ul>
          </div>

          {/* Contact Section */}
          <div>
            <h4 className="font-bold text-white mb-4 text-lg">Contact Us</h4>
            <ul className="space-y-2">
              <li>456 Culinary Rd, Suite 200</li>
              <li>Foodie Town, 12345</li>
              <li>Email: contact@restaurant.com</li>
              <li>Phone: +91 (555) 987-6543</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-700 mt-8 pt-8 flex flex-col sm:flex-row justify-between items-center text-center">
          <p className="text-sm">&copy; {new Date().getFullYear()} Restaurant. All rights reserved.</p>
          <div className="flex space-x-4 mt-4 sm:mt-0">
            {/* Social media icons would go here */}
            <a href="#" aria-label="Facebook" className="hover:text-brand-primary transition-colors">FB</a>
            <a href="#" aria-label="Instagram" className="hover:text-brand-primary transition-colors">IG</a>
            <a href="#" aria-label="Twitter" className="hover:text-brand-primary transition-colors">TW</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
