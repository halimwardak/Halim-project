import { Brain, Heart, UserPlus, ArrowRight } from 'lucide-react';

export default function Specialties() {
  const specialties = [
    {
      icon: Brain,
      title: 'Neurology',
      description: 'Specialized care for neurological conditions and brain health with advanced diagnostic tools'
    },
    {
      icon: Heart,
      title: 'Cardiology',
      description: 'Comprehensive heart care and cardiovascular health management by expert cardiologists'
    },
    {
      icon: UserPlus,
      title: 'General care',
      description: 'Primary healthcare services for routine check-ups, preventive care, and wellness'
    }
  ];

  return (
    <section className="bg-white py-16 md:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-3 gap-8">
          {specialties.map((specialty, index) => (
            <div key={index} className="bg-gradient-to-br from-blue-50 to-purple-50 rounded-2xl p-8 hover:shadow-xl transition">
              <div className="bg-white w-14 h-14 rounded-full flex items-center justify-center mb-6">
                <specialty.icon className="text-blue-600" size={28} />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-3">{specialty.title}</h3>
              <p className="text-gray-600 mb-6 leading-relaxed">{specialty.description}</p>
              <button className="text-blue-600 font-semibold flex items-center gap-2 hover:gap-3 transition-all">
                View Services
                <ArrowRight size={20} />
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
