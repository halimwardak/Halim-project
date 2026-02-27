import { Heart, Activity, Stethoscope, Brain, Eye, Pill, MessageCircle } from 'lucide-react';

export default function Services() {
  const services = [
    {
      icon: Heart,
      title: 'Cardiology',
      description: 'Comprehensive heart and cardiovascular health management with advanced diagnostic tools and expert care.'
    },
    {
      icon: Brain,
      title: 'Neurology',
      description: 'Specialized care for neurological conditions including migraines, epilepsy, and neurological disorders.'
    },
    {
      icon: Eye,
      title: 'Ophthalmology',
      description: 'Complete eye care services including vision correction, cataract surgery, and eye disease treatment.'
    },
    {
      icon: Activity,
      title: 'Fitness & Wellness',
      description: 'Personalized fitness programs and wellness coaching to help you achieve your health goals.'
    },
    {
      icon: Pill,
      title: 'Pharmacy',
      description: 'Easy prescription management and medication delivery right to your doorstep.'
    },
    {
      icon: Stethoscope,
      title: 'General Practice',
      description: 'Primary healthcare services for routine check-ups, preventive care, and treatment of common conditions.'
    },
    {
      icon: MessageCircle,
      title: 'Mental Health',
      description: 'Confidential counseling and therapy services for mental health support and emotional wellness.'
    },
    {
      icon: Heart,
      title: 'Dermatology',
      description: 'Specialized skin care treatments and solutions for various dermatological conditions.'
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      <section className="bg-gradient-to-b from-blue-50 to-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
              Our Healthcare Services
            </h1>
            <p className="text-gray-600 text-xl max-w-3xl mx-auto">
              Comprehensive medical services designed to meet all your healthcare needs in one convenient platform
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map((service, index) => (
              <div
                key={index}
                className="bg-gradient-to-br from-blue-50 to-white rounded-2xl p-6 border border-gray-100 hover:shadow-xl hover:-translate-y-1 transition-all"
              >
                <div className="bg-blue-100 w-14 h-14 rounded-full flex items-center justify-center mb-4">
                  <service.icon className="text-blue-600" size={28} />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">{service.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{service.description}</p>
                <button className="mt-4 text-blue-600 font-semibold text-sm hover:text-blue-700 transition">
                  Learn More →
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-20 border-t border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-gradient-to-r from-blue-600 to-blue-700 rounded-3xl p-12 text-white text-center">
            <h2 className="text-4xl font-bold mb-4">Need Help Choosing a Service?</h2>
            <p className="text-blue-100 mb-8 text-lg max-w-2xl mx-auto">
              Our healthcare advisors are here to help you find the perfect service for your needs
            </p>
            <button className="bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-blue-50 transition">
              Book Free Consultation
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
