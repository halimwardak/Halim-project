import { Plus } from 'lucide-react';
import { useState } from 'react';

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const faqs = [
    {
      question: 'What services do you offer?',
      answer: 'We offer comprehensive healthcare services including virtual consultations, specialist appointments, preventive care, wellness programs, and 24/7 medical support.'
    },
    {
      question: 'How can I book an appointment?',
      answer: 'You can easily book an appointment through our platform by creating a profile, selecting a specialist, and choosing your preferred time slot. You will receive instant confirmation.'
    },
    {
      question: 'Are your doctors licensed?',
      answer: 'Yes, all our healthcare professionals are fully licensed, certified, and have extensive experience in their respective specialties.'
    },
    {
      question: 'Do you accept insurance?',
      answer: 'We accept most major insurance plans. Please contact our support team to verify if your specific insurance is accepted.'
    },
    {
      question: 'What makes your service different?',
      answer: 'We combine cutting-edge technology with personalized patient care, offering 24/7 access to healthcare professionals, secure digital health records, and a comprehensive network of specialists.'
    }
  ];

  return (
    <section className="bg-white py-16 md:py-24">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Frequently asked questions for quick answers
          </h2>
          <p className="text-gray-600">
            Find answers to common questions about our services and platform
          </p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="bg-gradient-to-br from-blue-50 to-white rounded-2xl border border-gray-100 overflow-hidden"
            >
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full flex items-center justify-between p-6 text-left hover:bg-white transition"
              >
                <span className="font-semibold text-gray-900 pr-4">{faq.question}</span>
                <div className={`bg-blue-600 rounded-full p-1 transition-transform ${openIndex === index ? 'rotate-45' : ''}`}>
                  <Plus className="text-white" size={20} />
                </div>
              </button>
              {openIndex === index && (
                <div className="px-6 pb-6">
                  <p className="text-gray-600 leading-relaxed">{faq.answer}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
