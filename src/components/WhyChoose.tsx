import { Check, Clock, Shield, Users } from 'lucide-react';

export default function WhyChoose() {
  return (
    <section className="bg-white py-16 md:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Why choose VitalFlow for your healthcare?
            </h2>
            <p className="text-gray-600 mb-8 leading-relaxed">
              Experience healthcare that puts you first with our comprehensive approach to wellness and personalized care solutions.
            </p>

            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <div className="bg-blue-100 p-1 rounded">
                  <Check className="text-blue-600" size={20} />
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900 mb-1">Experienced Professionals</h4>
                  <p className="text-gray-600 text-sm">Our team consists of highly qualified and experienced healthcare providers</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="bg-blue-100 p-1 rounded">
                  <Check className="text-blue-600" size={20} />
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900 mb-1">Comprehensive Care</h4>
                  <p className="text-gray-600 text-sm">From prevention to treatment, we cover all aspects of your health needs</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="bg-blue-100 p-1 rounded">
                  <Check className="text-blue-600" size={20} />
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900 mb-1">Patient-Centered Approach</h4>
                  <p className="text-gray-600 text-sm">Your health goals and preferences guide our treatment plans</p>
                </div>
              </div>
            </div>

            <button className="mt-8 bg-blue-600 text-white px-8 py-3 rounded-lg hover:bg-blue-700 transition">
              Learn More
            </button>
          </div>

          <div className="relative">
            <div className="bg-gray-200 rounded-3xl overflow-hidden aspect-[4/5]">
              <img
                src="https://images.pexels.com/photos/5327921/pexels-photo-5327921.jpeg?auto=compress&cs=tinysrgb&w=800"
                alt="Healthcare Professional"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="absolute top-8 -right-4 bg-white rounded-2xl p-4 shadow-lg max-w-[200px]">
              <div className="flex items-center gap-3 mb-3">
                <Clock className="text-blue-600" size={24} />
                <span className="font-semibold text-sm">Quick Response</span>
              </div>
              <div className="flex items-center gap-3 mb-3">
                <Users className="text-blue-600" size={24} />
                <span className="font-semibold text-sm">Expert Team</span>
              </div>
              <div className="flex items-center gap-3">
                <Shield className="text-blue-600" size={24} />
                <span className="font-semibold text-sm">Secure Platform</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
