
import React from 'react';

const Testimonials: React.FC = () => {
  return (
    <section className="py-16 sm:py-24 bg-gradient-to-br from-pink-50 via-purple-50 to-blue-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 sm:mb-16">
          <h2 className="text-4xl font-extrabold text-gray-900 sm:text-5xl lg:text-6xl">
            What Our Clients Say
          </h2>
          <p className="mt-4 text-xl text-gray-600 max-w-2xl mx-auto">
            Hear directly from the wonderful people who adore Chic Couture Boutique.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {/* Testimonial Card 1 */}
          <div className="bg-white p-8 rounded-2xl shadow-lg flex flex-col items-center text-center transform hover:scale-105 transition duration-300 ease-in-out">
            <img
              className="w-20 h-20 rounded-full object-cover mb-4 ring-2 ring-pink-300 p-1"
              src="https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&q=80&w=1961&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
              alt="Ava Smith"
            />
            <div className="text-yellow-500 mb-2 text-2xl">
              <span>★</span><span>★</span><span>★</span><span>★</span><span>★</span>
            </div>
            <p className="italic text-gray-700 mb-4 text-lg">
              "Chic Couture Boutique transformed my wardrobe! Every piece feels luxurious and fits perfectly. The attention to detail is unmatched."
            </p>
            <p className="font-bold text-gray-900 text-xl">Ava Smith</p>
            <p className="text-sm text-gray-500">Fashion Enthusiast</p>
          </div>

          {/* Testimonial Card 2 */}
          <div className="bg-white p-8 rounded-2xl shadow-lg flex flex-col items-center text-center transform hover:scale-105 transition duration-300 ease-in-out">
            <img
              className="w-20 h-20 rounded-full object-cover mb-4 ring-2 ring-purple-300 p-1"
              src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=1976&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
              alt="Sophia Lee"
            />
            <div className="text-yellow-500 mb-2 text-2xl">
              <span>★</span><span>★</span><span>★</span><span>★</span><span>☆</span>
            </div>
            <p className="italic text-gray-700 mb-4 text-lg">
              "I always find unique and stunning outfits here. The customer service is excellent, making every shopping experience a delight. Highly recommended!"
            </p>
            <p className="font-bold text-gray-900 text-xl">Sophia Lee</p>
            <p className="text-sm text-gray-500">Marketing Manager</p>
          </div>

          {/* Testimonial Card 3 */}
          <div className="bg-white p-8 rounded-2xl shadow-lg flex flex-col items-center text-center transform hover:scale-105 transition duration-300 ease-in-out">
            <img
              className="w-20 h-20 rounded-full object-cover mb-4 ring-2 ring-blue-300 p-1"
              src="https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&q=80&w=1974&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
              alt="Michael Brown"
            />
            <div className="text-yellow-500 mb-2 text-2xl">
              <span>★</span><span>★</span><span>★</span><span>★</span><span>★</span>
            </div>
            <p className="italic text-gray-700 mb-4 text-lg">
              "Finally, a boutique that understands modern elegance! Their selection is impeccable, and I always feel confident and stylish in their apparel."
            </p>
            <p className="font-bold text-gray-900 text-xl">Michael Brown</p>
            <p className="text-sm text-gray-500">Creative Director</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
