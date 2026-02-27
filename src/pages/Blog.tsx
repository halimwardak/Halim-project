import { Clock, MessageCircle, ArrowRight } from 'lucide-react';

export default function Blog() {
  const articles = [
    {
      id: 1,
      title: 'The Benefits of Regular Exercise: A Pathway to Better Health',
      excerpt: 'Discover how regular physical activity can transform your life and improve your overall health and wellbeing.',
      image: 'https://images.pexels.com/photos/4386467/pexels-photo-4386467.jpeg?auto=compress&cs=tinysrgb&w=800',
      date: 'Dec 12, 2024',
      comments: 24,
      category: 'Wellness',
      readTime: '5 min read'
    },
    {
      id: 2,
      title: 'Managing Stress for Better Mental and Physical Wellness',
      excerpt: 'Learn effective stress management techniques that can help improve your mental health and reduce anxiety.',
      image: 'https://images.pexels.com/photos/5327580/pexels-photo-5327580.jpeg?auto=compress&cs=tinysrgb&w=800',
      date: 'Dec 10, 2024',
      comments: 18,
      category: 'Mental Health',
      readTime: '6 min read'
    },
    {
      id: 3,
      title: 'The Impact of Sleep on Your Overall Health and Well-being',
      excerpt: 'Understand the importance of quality sleep and how it affects your physical and mental health.',
      image: 'https://images.pexels.com/photos/7579831/pexels-photo-7579831.jpeg?auto=compress&cs=tinysrgb&w=800',
      date: 'Dec 8, 2024',
      comments: 32,
      category: 'Sleep Health',
      readTime: '7 min read'
    },
    {
      id: 4,
      title: 'Nutrition Guide: Building a Balanced Diet for Optimal Health',
      excerpt: 'Explore the fundamentals of nutrition and learn how to create a balanced diet that supports your health goals.',
      image: 'https://images.pexels.com/photos/5537825/pexels-photo-5537825.jpeg?auto=compress&cs=tinysrgb&w=800',
      date: 'Dec 5, 2024',
      comments: 28,
      category: 'Nutrition',
      readTime: '8 min read'
    },
    {
      id: 5,
      title: 'Heart Health: Prevention and Early Detection Strategies',
      excerpt: 'Learn important strategies for maintaining heart health and understanding the signs of cardiovascular issues.',
      image: 'https://images.pexels.com/photos/4021559/pexels-photo-4021559.jpeg?auto=compress&cs=tinysrgb&w=800',
      date: 'Dec 1, 2024',
      comments: 35,
      category: 'Cardiology',
      readTime: '6 min read'
    },
    {
      id: 6,
      title: 'Immune System Boosting: Foods and Habits for Better Health',
      excerpt: 'Discover natural ways to strengthen your immune system through diet, exercise, and healthy habits.',
      image: 'https://images.pexels.com/photos/5475298/pexels-photo-5475298.jpeg?auto=compress&cs=tinysrgb&w=800',
      date: 'Nov 28, 2024',
      comments: 22,
      category: 'Wellness',
      readTime: '5 min read'
    },
    {
      id: 7,
      title: 'Preventive Healthcare: Why Regular Check-ups Matter',
      excerpt: 'Understand the importance of preventive care and how regular health screenings can save lives.',
      image: 'https://images.pexels.com/photos/8376309/pexels-photo-8376309.jpeg?auto=compress&cs=tinysrgb&w=800',
      date: 'Nov 25, 2024',
      comments: 19,
      category: 'Prevention',
      readTime: '7 min read'
    },
    {
      id: 8,
      title: 'Mental Health Awareness: Breaking the Stigma',
      excerpt: 'Learn about mental health, the importance of seeking help, and resources available for support.',
      image: 'https://images.pexels.com/photos/5749066/pexels-photo-5749066.jpeg?auto=compress&cs=tinysrgb&w=800',
      date: 'Nov 22, 2024',
      comments: 41,
      category: 'Mental Health',
      readTime: '8 min read'
    }
  ];

  const categories = ['All', 'Wellness', 'Mental Health', 'Nutrition', 'Cardiology', 'Prevention'];

  return (
    <div className="min-h-screen bg-white">
      <section className="bg-gradient-to-b from-blue-50 to-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
              Health Insights & Tips
            </h1>
            <p className="text-gray-600 text-xl max-w-3xl mx-auto">
              Stay informed with the latest health news, expert advice, and practical tips for a healthier lifestyle
            </p>
          </div>

          <div className="flex flex-wrap justify-center gap-3 mb-12">
            {categories.map((category, index) => (
              <button
                key={index}
                className={`px-6 py-2 rounded-full font-medium transition ${
                  index === 0
                    ? 'bg-blue-600 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {articles.map((article) => (
              <div
                key={article.id}
                className="bg-white rounded-2xl overflow-hidden border border-gray-100 hover:shadow-xl transition-all flex flex-col"
              >
                <div className="aspect-[16/10] bg-gray-200 overflow-hidden">
                  <img
                    src={article.image}
                    alt={article.title}
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <div className="p-6 flex flex-col flex-grow">
                  <div className="flex items-center gap-2 mb-3">
                    <span className="text-xs font-semibold text-blue-600 bg-blue-50 px-3 py-1 rounded-full">
                      {article.category}
                    </span>
                    <span className="text-xs text-gray-500">{article.readTime}</span>
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-3 leading-snug hover:text-blue-600 transition cursor-pointer">
                    {article.title}
                  </h3>
                  <p className="text-gray-600 text-sm mb-4 leading-relaxed flex-grow">
                    {article.excerpt}
                  </p>
                  <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                    <div className="flex items-center gap-4 text-sm text-gray-500">
                      <div className="flex items-center gap-1">
                        <Clock size={16} />
                        <span>{article.date}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <MessageCircle size={16} />
                        <span>{article.comments}</span>
                      </div>
                    </div>
                    <button className="text-blue-600 hover:text-blue-700 transition">
                      <ArrowRight size={20} />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-gradient-to-b from-blue-50 to-white py-20 border-t border-gray-100">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-gradient-to-r from-blue-600 to-blue-700 rounded-3xl p-12 text-white text-center">
            <h2 className="text-4xl font-bold mb-4">Subscribe to Our Newsletter</h2>
            <p className="text-blue-100 mb-8 text-lg">
              Get weekly health tips, wellness advice, and expert insights delivered to your inbox
            </p>
            <div className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-6 py-3 rounded-lg text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-300"
              />
              <button className="bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-blue-50 transition whitespace-nowrap">
                Subscribe
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
