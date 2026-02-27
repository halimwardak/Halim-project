import { Star } from 'lucide-react';

export default function Testimonials() {
  const testimonials = [
    {
      name: 'Emily Johnson',
      role: 'Patient',
      content: 'VitalFlow has transformed how I manage my health. The virtual consultations are convenient and the doctors are incredibly professional.',
      rating: 5,
      avatar: 'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=200'
    },
    {
      name: 'Michael Brown',
      role: 'Patient',
      content: 'I appreciate the personalized care and attention I receive. The platform is easy to use and scheduling appointments is a breeze.',
      rating: 5,
      avatar: 'https://images.pexels.com/photos/91227/pexels-photo-91227.jpeg?auto=compress&cs=tinysrgb&w=200'
    },
    {
      name: 'Sarah Martinez',
      role: 'Patient',
      content: 'Excellent service! The medical team is knowledgeable and caring. I feel confident about my healthcare decisions with VitalFlow.',
      rating: 5,
      avatar: 'https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg?auto=compress&cs=tinysrgb&w=200'
    },
    {
      name: 'David Lee',
      role: 'Patient',
      content: 'The 24/7 availability is a game-changer for me. I can get medical advice whenever I need it, which gives me peace of mind.',
      rating: 5,
      avatar: 'https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=200'
    },
    {
      name: 'James Wilson',
      role: 'Patient',
      content: 'Professional, efficient, and caring. VitalFlow has exceeded my expectations in every way. Highly recommend to everyone.',
      rating: 5,
      avatar: 'https://images.pexels.com/photos/1043474/pexels-photo-1043474.jpeg?auto=compress&cs=tinysrgb&w=200'
    },
    {
      name: 'Sophia Thompson',
      role: 'Patient',
      content: 'The comprehensive care approach and easy access to specialists make VitalFlow my go-to healthcare solution.',
      rating: 5,
      avatar: 'https://images.pexels.com/photos/1181690/pexels-photo-1181690.jpeg?auto=compress&cs=tinysrgb&w=200'
    }
  ];

  return (
    <section className="bg-white py-16 md:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            What our satisfied and happy clients have to say
          </h2>
          <p className="text-gray-600 max-w-3xl mx-auto">
            Real experiences from real patients who trust VitalFlow for their healthcare needs
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div key={index} className="bg-gradient-to-br from-blue-50 to-white rounded-2xl p-6 border border-gray-100 hover:shadow-lg transition">
              <div className="flex items-center gap-4 mb-4">
                <div className="w-12 h-12 rounded-full bg-gray-200 overflow-hidden">
                  <img
                    src={testimonial.avatar}
                    alt={testimonial.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900">{testimonial.name}</h4>
                  <p className="text-sm text-gray-600">{testimonial.role}</p>
                </div>
              </div>
              <p className="text-gray-600 mb-4 leading-relaxed">{testimonial.content}</p>
              <div className="flex gap-1">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} size={16} fill="#FFA500" className="text-orange-500" />
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
