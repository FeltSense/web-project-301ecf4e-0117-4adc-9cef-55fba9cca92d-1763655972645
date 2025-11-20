import { Facebook, Twitter, Instagram, Linkedin } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-gray-950 text-gray-200 py-12">
      <div className="container mx-auto px-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
        {/* Column 1: About Us */}
        <div>
          <h3 className="text-xl font-bold text-blue-400 mb-4">Chic Couture Boutique</h3>
          <p className="text-gray-400 leading-relaxed">
            Your ultimate destination for elegant and modern fashion. Discover timeless pieces that define your style.
          </p>
        </div>

        {/* Column 2: Quick Links */}
        <div>
          <h3 className="text-lg font-semibold text-white mb-4">Quick Links</h3>
          <ul className="space-y-2">
            <li>
              <a href="#" className="text-gray-400 hover:text-blue-400 transition-colors duration-300">Home</a>
            </li>
            <li>
              <a href="#" className="text-gray-400 hover:text-blue-400 transition-colors duration-300">Shop</a>
            </li>
            <li>
              <a href="#" className="text-gray-400 hover:text-blue-400 transition-colors duration-300">About Us</a>
            </li>
            <li>
              <a href="#" className="text-gray-400 hover:text-blue-400 transition-colors duration-300">Contact</a>
            </li>
          </ul>
        </div>

        {/* Column 3: Contact Info */}
        <div>
          <h3 className="text-lg font-semibold text-white mb-4">Contact Us</h3>
          <address className="not-italic space-y-2 text-gray-400">
            <p>123 Fashion Ave, Style City, SC 12345</p>
            <p>Phone: <a href="tel:+1234567890" className="hover:text-blue-400 transition-colors duration-300">+1 (234) 567-890</a></p>
            <p>Email: <a href="mailto:info@chiccouture.com" className="hover:text-blue-400 transition-colors duration-300">info@chiccouture.com</a></p>
          </address>
        </div>

        {/* Column 4: Follow Us */}
        <div>
          <h3 className="text-lg font-semibold text-white mb-4">Follow Us</h3>
          <div className="flex space-x-4">
            <a href="#" aria-label="Facebook" className="text-gray-400 hover:text-blue-400 transition-colors duration-300">
              <Facebook size={24} />
            </a>
            <a href="#" aria-label="Twitter" className="text-gray-400 hover:text-blue-400 transition-colors duration-300">
              <Twitter size={24} />
            </a>
            <a href="#" aria-label="Instagram" className="text-gray-400 hover:text-blue-400 transition-colors duration-300">
              <Instagram size={24} />
            </a>
            <a href="#" aria-label="LinkedIn" className="text-gray-400 hover:text-blue-400 transition-colors duration-300">
              <Linkedin size={24} />
            </a>
          </div>
        </div>
      </div>

      {/* Copyright Section */}
      <div className="border-t border-gray-800 mt-12 pt-8 text-center text-gray-500 text-sm">
        <p>&copy; {new Date().getFullYear()} Chic Couture Boutique. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
