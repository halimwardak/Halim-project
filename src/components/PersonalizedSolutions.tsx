import { Heart, Activity, Stethoscope } from 'lucide-react';

export default function PersonalizedSolutions() {
  return (
    <section className="bg-gradient-to-b from-blue-50 to-white py-16 md:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Personalized solutions for better oral health
          </h2>
          <p className="text-gray-600 max-w-3xl mx-auto">
            Comprehensive healthcare services tailored to your individual needs and wellness goals
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-12">
          <div className="bg-white rounded-2xl p-8 text-center hover:shadow-xl transition">
            <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
              <Heart className="text-blue-600" size={32} />
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-3">Preventive Care</h3>
            <p className="text-gray-600 mb-4">
              Regular check-ups and screenings to keep you healthy and detect issues early
            </p>
          </div>

          <div className="bg-white rounded-2xl p-8 text-center hover:shadow-xl transition">
            <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
              <Activity className="text-blue-600" size={32} />
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-3">Wellness Programs</h3>
            <p className="text-gray-600 mb-4">
              Customized programs designed to help you achieve your health and fitness goals
            </p>
          </div>

          <div className="bg-white rounded-2xl p-8 text-center hover:shadow-xl transition">
            <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
              <Stethoscope className="text-blue-600" size={32} />
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-3">Expert Consultation</h3>
            <p className="text-gray-600 mb-4">
              Access to specialists who provide personalized care and treatment plans
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
