import React from 'react';

const Pricing = () => {
  return (
    <section className="min-h-screen flex items-center justify-center p-4 bg-gradient-to-br from-purple-50 to-pink-50 via-indigo-50">
      <div className="relative p-1 bg-gradient-to-r from-pink-500 via-purple-500 to-indigo-500 rounded-3xl shadow-2xl transform hover:scale-105 transition-transform duration-300 ease-in-out">
        <div className="bg-white/95 backdrop-blur-lg p-8 md:p-10 rounded-3xl space-y-6 text-center max-w-md mx-auto relative z-10">
          <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 leading-tight">
            Professional Plan
          </h2>
          <p className="text-gray-600 text-lg md:text-xl -mt-2">
            Unlock the full Chic Couture experience.
          </p>

          <div className="my-6">
            <span className="text-7xl md:text-8xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-pink-600 to-purple-700">
              $29
            </span>
            <span className="text-4xl md:text-5xl font-semibold text-gray-500">
              /month
            </span>
          </div>

          <ul className="text-left space-y-4 my-8">
            <li className="flex items-center text-lg text-gray-800">
              <svg className="w-6 h-6 mr-3 text-green-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
              </svg>
              Unlimited Access to Premium Collections
            </li>
            <li className="flex items-center text-lg text-gray-800">
              <svg className="w-6 h-6 mr-3 text-green-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
              </svg>
              Exclusive Member-Only Discounts (up to 30% off)
            </li>
            <li className="flex items-center text-lg text-gray-800">
              <svg className="w-6 h-6 mr-3 text-green-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
              </svg>
              Personalized Style Consultations
            </li>
            <li className="flex items-center text-lg text-gray-800">
              <svg className="w-6 h-6 mr-3 text-green-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
              </svg>
              Priority Customer Support (24/7)
            </li>
            <li className="flex items-center text-lg text-gray-800">
              <svg className="w-6 h-6 mr-3 text-green-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
              </svg>
              Early Access to New Arrivals & Sales
            </li>
          </ul>

          <a
            href="https://buy.stripe.com/test_00g5lq0OG2lG2pq144"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block w-full py-4 px-8 rounded-full text-2xl font-bold text-white bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 transform transition-all duration-300 ease-in-out hover:-translate-y-1 hover:shadow-lg focus:outline-none focus:ring-4 focus:ring-pink-300 focus:ring-opacity-75"
          >
            Get Started Now
          </a>
        </div>
      </div>
    </section>
  );
};

export default Pricing;
