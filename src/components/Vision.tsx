import { Target, TrendingUp, Award } from 'lucide-react';

export default function Vision() {
  return (
    <section className="bg-gradient-to-b from-blue-50 to-white py-16 md:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="relative">
            <div className="bg-gray-200 rounded-3xl overflow-hidden aspect-[4/3]">
              <img
                src="https://images.pexels.com/photos/4386467/pexels-photo-4386467.jpeg?auto=compress&cs=tinysrgb&w=800"
                alt="Healthcare Vision"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          <div>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Vision for a healthier and brighter tomorrow
            </h2>
            <p className="text-gray-600 mb-8 leading-relaxed">
              We're committed to transforming healthcare through innovation, compassion, and excellence in medical services.
            </p>

            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <div className="bg-blue-600 p-2 rounded-lg mt-1">
                  <Target className="text-white" size={20} />
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900 mb-1">Our Mission</h4>
                  <p className="text-gray-600 text-sm">Delivering accessible, high-quality healthcare to communities worldwide</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="bg-blue-600 p-2 rounded-lg mt-1">
                  <TrendingUp className="text-white" size={20} />
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900 mb-1">Our Approach</h4>
                  <p className="text-gray-600 text-sm">Combining cutting-edge technology with personalized patient care</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="bg-blue-600 p-2 rounded-lg mt-1">
                  <Award className="text-white" size={20} />
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900 mb-1">Our Promise</h4>
                  <p className="text-gray-600 text-sm">Maintaining the highest standards of medical excellence and patient satisfaction</p>
                </div>
              </div>
            </div>

            <button className="mt-8 bg-blue-600 text-white px-8 py-3 rounded-lg hover:bg-blue-700 transition">
              Discover More
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
