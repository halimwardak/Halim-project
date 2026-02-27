import { Star } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-gradient-to-br from-blue-600 to-blue-700 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid md:grid-cols-2 gap-12 items-center mb-12">
          <div>
            <h3 className="text-3xl md:text-4xl font-bold mb-4">
              Contact us for more information
            </h3>
            <p className="text-blue-100 mb-6">
              Stay updated with the latest health tips and news from VitalFlow
            </p>
            <div className="flex gap-1 mb-2">
              {[1, 2, 3, 4, 5].map((i) => (
                <Star key={i} size={20} fill="white" className="text-white" />
              ))}
            </div>
            <p className="text-sm text-blue-100">Trusted by 200,000+ users worldwide</p>
          </div>

          <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6">
            <div className="flex gap-3">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-4 py-3 rounded-lg bg-white/20 backdrop-blur-sm border border-white/30 text-white placeholder-blue-200 focus:outline-none focus:ring-2 focus:ring-white/50"
              />
              <button className="bg-white text-blue-600 px-6 py-3 rounded-lg font-semibold hover:bg-blue-50 transition whitespace-nowrap">
                Subscribe
              </button>
            </div>
          </div>
        </div>

        <div className="border-t border-white/20 pt-12">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-12">
            <div>
              <h4 className="font-semibold mb-4">Company</h4>
              <ul className="space-y-2 text-blue-100">
                <li><a href="#about" className="hover:text-white transition">About Us</a></li>
                <li><a href="#careers" className="hover:text-white transition">Careers</a></li>
                <li><a href="#press" className="hover:text-white transition">Press</a></li>
                <li><a href="#blog" className="hover:text-white transition">Blog</a></li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold mb-4">Help and Support</h4>
              <ul className="space-y-2 text-blue-100">
                <li><a href="#contact" className="hover:text-white transition">Contact Us</a></li>
                <li><a href="#faq" className="hover:text-white transition">FAQs</a></li>
                <li><a href="#support" className="hover:text-white transition">Support Center</a></li>
                <li><a href="#feedback" className="hover:text-white transition">Feedback</a></li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold mb-4">Services</h4>
              <ul className="space-y-2 text-blue-100">
                <li><a href="#consultation" className="hover:text-white transition">Consultation</a></li>
                <li><a href="#specialists" className="hover:text-white transition">Specialists</a></li>
                <li><a href="#wellness" className="hover:text-white transition">Wellness</a></li>
                <li><a href="#preventive" className="hover:text-white transition">Preventive Care</a></li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold mb-4">Legal</h4>
              <ul className="space-y-2 text-blue-100">
                <li><a href="#privacy" className="hover:text-white transition">Privacy Policy</a></li>
                <li><a href="#terms" className="hover:text-white transition">Terms of Service</a></li>
                <li><a href="#cookies" className="hover:text-white transition">Cookie Policy</a></li>
                <li><a href="#disclaimer" className="hover:text-white transition">Disclaimer</a></li>
              </ul>
            </div>
          </div>

          <div className="border-t border-white/20 pt-8">
            <div className="flex flex-col md:flex-row justify-between items-center gap-4">
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-white rounded-full"></div>
                <span className="text-xl font-semibold">VitalFlow</span>
              </div>
              <p className="text-blue-100 text-sm">
                © 2024 VitalFlow. All rights reserved.
              </p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
