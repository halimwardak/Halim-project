import { FileText, Calendar, Clipboard, Clock, Network, Wifi } from 'lucide-react';

export default function InnovativeSolutions() {
  const solutions = [
    {
      icon: FileText,
      title: 'Patient records',
      description: 'Secure digital health records accessible anytime, anywhere for better care coordination'
    },
    {
      icon: Calendar,
      title: 'Easy appointment',
      description: 'Book appointments with specialists instantly through our intuitive scheduling system'
    },
    {
      icon: Clipboard,
      title: 'Personalized plans',
      description: 'Customized treatment and wellness plans tailored to your unique health needs'
    },
    {
      icon: Clock,
      title: '24/7 consultations',
      description: 'Round-the-clock access to medical professionals for urgent health concerns'
    },
    {
      icon: Network,
      title: 'Medical networking',
      description: 'Connected care through our network of specialists and healthcare facilities'
    },
    {
      icon: Wifi,
      title: 'Care network',
      description: 'Integrated healthcare ecosystem for seamless patient experience and outcomes'
    }
  ];

  return (
    <section className="bg-white py-16 md:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Innovative solutions to enhance medical service
          </h2>
          <p className="text-gray-600 max-w-3xl mx-auto">
            Leveraging technology to provide better healthcare experiences and improved patient outcomes
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {solutions.map((solution, index) => (
            <div key={index} className="bg-gradient-to-br from-blue-50 to-white rounded-2xl p-8 hover:shadow-lg transition border border-gray-100">
              <div className="bg-blue-100 w-14 h-14 rounded-full flex items-center justify-center mb-6">
                <solution.icon className="text-blue-600" size={24} />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">{solution.title}</h3>
              <p className="text-gray-600 leading-relaxed">{solution.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
