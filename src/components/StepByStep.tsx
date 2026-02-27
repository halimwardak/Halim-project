export default function StepByStep() {
  const steps = [
    {
      number: 1,
      title: 'Create your profile',
      description: 'Sign up and complete your medical history for personalized care recommendations',
      image: 'https://images.pexels.com/photos/7579831/pexels-photo-7579831.jpeg?auto=compress&cs=tinysrgb&w=800'
    },
    {
      number: 2,
      title: 'Choose a specialist',
      description: 'Browse our network of qualified healthcare professionals and select your preferred doctor',
      image: 'https://images.pexels.com/photos/4386467/pexels-photo-4386467.jpeg?auto=compress&cs=tinysrgb&w=800'
    },
    {
      number: 3,
      title: 'Schedule your session',
      description: 'Pick a convenient time slot and receive instant confirmation for your appointment',
      image: 'https://images.pexels.com/photos/5327580/pexels-photo-5327580.jpeg?auto=compress&cs=tinysrgb&w=800'
    }
  ];

  return (
    <section className="bg-gradient-to-b from-blue-50 to-white py-16 md:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Step-by-step process for seamless user experience
          </h2>
          <p className="text-gray-600 max-w-3xl mx-auto">
            Getting started with VitalFlow is simple and straightforward
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {steps.map((step) => (
            <div key={step.number} className="bg-white rounded-2xl overflow-hidden hover:shadow-xl transition">
              <div className="relative">
                <div className="bg-gradient-to-br from-blue-600 to-purple-600 text-white w-12 h-12 rounded-full flex items-center justify-center font-bold text-xl absolute top-4 left-4 z-10">
                  {step.number}
                </div>
                <div className="aspect-[16/10] bg-gray-200">
                  <img
                    src={step.image}
                    alt={step.title}
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-semibold text-gray-900 mb-3">{step.title}</h3>
                <p className="text-gray-600">{step.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
