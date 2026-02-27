import { Star } from 'lucide-react';

export default function VirtualConsultation() {
  return (
    <section className="bg-white py-16 md:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-br from-blue-50 to-purple-50 rounded-3xl p-8 md:p-12">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-8 mb-8">
            <div>
              <div className="flex items-center gap-2 mb-3">
                <h3 className="text-2xl font-bold text-gray-900">Virtual Consultation</h3>
                <div className="flex items-center gap-1">
                  {[1, 2, 3, 4, 5].map((i) => (
                    <Star key={i} size={16} fill="#FFA500" className="text-orange-500" />
                  ))}
                  <span className="text-sm text-gray-600 ml-1">5.0 (3,500 Reviews)</span>
                </div>
              </div>
              <p className="text-gray-600">Connect with healthcare professionals from the comfort of your home</p>
            </div>
            <button className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition whitespace-nowrap">
              Book Appointment
            </button>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white rounded-2xl p-6">
              <h4 className="font-semibold text-gray-900 mb-2">200K+</h4>
              <p className="text-gray-600 text-sm">Active users trust our platform</p>
            </div>
            <div className="bg-white rounded-2xl p-6">
              <h4 className="font-semibold text-gray-900 mb-2">Expert Doctors</h4>
              <p className="text-gray-600 text-sm">Certified healthcare professionals</p>
            </div>
            <div className="bg-white rounded-2xl p-6">
              <h4 className="font-semibold text-gray-900 mb-2">24/7 Support</h4>
              <p className="text-gray-600 text-sm">Always here when you need us</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
