import { Star, MapPin, Phone } from 'lucide-react';

export default function Doctors() {
  const doctors = [
    {
      name: 'Dr. Sarah Johnson',
      specialty: 'Cardiologist',
      experience: '12 years',
      rating: 5,
      reviews: 342,
      image: 'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=200',
      location: 'New York, NY',
      bio: 'Specialist in preventive cardiology and heart disease management'
    },
    {
      name: 'Dr. Michael Chen',
      specialty: 'Neurologist',
      experience: '15 years',
      rating: 5,
      reviews: 289,
      image: 'https://images.pexels.com/photos/91227/pexels-photo-91227.jpeg?auto=compress&cs=tinysrgb&w=200',
      location: 'San Francisco, CA',
      bio: 'Expert in neurological disorders and treatment'
    },
    {
      name: 'Dr. Emily Rodriguez',
      specialty: 'General Practitioner',
      experience: '10 years',
      rating: 5,
      reviews: 421,
      image: 'https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg?auto=compress&cs=tinysrgb&w=200',
      location: 'Los Angeles, CA',
      bio: 'Comprehensive primary care and wellness management'
    },
    {
      name: 'Dr. James Patterson',
      specialty: 'Orthopedic Surgeon',
      experience: '14 years',
      rating: 4.9,
      reviews: 356,
      image: 'https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=200',
      location: 'Chicago, IL',
      bio: 'Specializing in joint replacement and sports medicine'
    },
    {
      name: 'Dr. Lisa Anderson',
      specialty: 'Dermatologist',
      experience: '11 years',
      rating: 5,
      reviews: 298,
      image: 'https://images.pexels.com/photos/1181690/pexels-photo-1181690.jpeg?auto=compress&cs=tinysrgb&w=200',
      location: 'Boston, MA',
      bio: 'Expert in skin conditions and aesthetic treatments'
    },
    {
      name: 'Dr. Robert Kumar',
      specialty: 'Psychiatrist',
      experience: '13 years',
      rating: 4.95,
      reviews: 267,
      image: 'https://images.pexels.com/photos/1043474/pexels-photo-1043474.jpeg?auto=compress&cs=tinysrgb&w=200',
      location: 'Miami, FL',
      bio: 'Mental health specialist and behavioral medicine expert'
    },
    {
      name: 'Dr. Jennifer Lee',
      specialty: 'Pediatrician',
      experience: '9 years',
      rating: 5,
      reviews: 384,
      image: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=200',
      location: 'Seattle, WA',
      bio: 'Specializing in child health and development'
    },
    {
      name: 'Dr. David Williams',
      specialty: 'Gastroenterologist',
      experience: '16 years',
      rating: 4.9,
      reviews: 312,
      image: 'https://images.pexels.com/photos/1212984/pexels-photo-1212984.jpeg?auto=compress&cs=tinysrgb&w=200',
      location: 'Houston, TX',
      bio: 'Expert in digestive health and GI disorders'
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      <section className="bg-gradient-to-b from-blue-50 to-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
              Meet Our Doctors
            </h1>
            <p className="text-gray-600 text-xl max-w-3xl mx-auto">
              Experienced, certified healthcare professionals dedicated to your wellbeing
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {doctors.map((doctor, index) => (
              <div
                key={index}
                className="bg-white rounded-2xl overflow-hidden border border-gray-100 hover:shadow-xl transition-all"
              >
                <div className="aspect-square bg-gray-200">
                  <img
                    src={doctor.image}
                    alt={doctor.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-1">{doctor.name}</h3>
                  <p className="text-blue-600 font-medium text-sm mb-2">{doctor.specialty}</p>
                  <p className="text-gray-600 text-sm mb-4">{doctor.bio}</p>

                  <div className="mb-4 space-y-2">
                    <div className="flex items-center gap-2 text-sm text-gray-600">
                      <MapPin size={16} />
                      <span>{doctor.location}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-gray-600">
                      <Phone size={16} />
                      <span>{doctor.experience} experience</span>
                    </div>
                  </div>

                  <div className="mb-4 flex items-center gap-2">
                    <div className="flex gap-1">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} size={14} fill="#FFA500" className="text-orange-500" />
                      ))}
                    </div>
                    <span className="text-sm text-gray-600">({doctor.reviews})</span>
                  </div>

                  <button className="w-full bg-blue-600 text-white py-2 rounded-lg font-semibold hover:bg-blue-700 transition">
                    Book Appointment
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-gradient-to-b from-white to-blue-50 py-20 border-t border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Can't Find Your Doctor?</h2>
          <p className="text-gray-600 text-lg mb-8 max-w-2xl mx-auto">
            Browse our full directory or let us help you find the perfect specialist for your needs
          </p>
          <button className="bg-blue-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-700 transition">
            View Full Directory
          </button>
        </div>
      </section>
    </div>
  );
}
