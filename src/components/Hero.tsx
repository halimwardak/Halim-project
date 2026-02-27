import { Apple, Play } from 'lucide-react';

export default function Hero() {
  return (
    <section className="bg-gradient-to-b from-blue-50 to-white py-16 md:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h1 className="text-5xl md:text-6xl font-bold text-gray-900 leading-tight mb-6">
              Partner in health and wellness
            </h1>
            <p className="text-gray-600 text-lg mb-8 leading-relaxed">
              Providing exceptional healthcare services with compassion and expertise.
              Your well-being is our priority, every step of the way.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 mb-8">
              <button className="bg-blue-600 text-white px-8 py-3 rounded-lg hover:bg-blue-700 transition flex items-center justify-center gap-2">
                <Play size={20} fill="white" />
                Get Started
              </button>
              <button className="border border-gray-300 text-gray-700 px-8 py-3 rounded-lg hover:bg-gray-50 transition flex items-center justify-center gap-2">
                <Apple size={20} />
                Learn More
              </button>
            </div>
            <div className="flex items-center gap-2 text-sm text-gray-600">
              <div className="flex -space-x-2">
                <div className="w-8 h-8 rounded-full bg-blue-200 border-2 border-white"></div>
                <div className="w-8 h-8 rounded-full bg-purple-200 border-2 border-white"></div>
                <div className="w-8 h-8 rounded-full bg-pink-200 border-2 border-white"></div>
              </div>
              <span>200k+ users</span>
            </div>
          </div>

          <div className="relative">
            <div className="bg-gray-200 rounded-3xl overflow-hidden aspect-[4/5]">
              <img
                src="https://images.pexels.com/photos/5327585/pexels-photo-5327585.jpeg?auto=compress&cs=tinysrgb&w=800"
                alt="Healthcare Professional"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="absolute -bottom-4 -right-4 bg-white rounded-full p-3 shadow-lg hidden md:block">
              <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center text-white">
                <span className="text-xl">👍</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
