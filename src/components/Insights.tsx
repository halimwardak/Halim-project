import { Clock, MessageCircle } from 'lucide-react';

export default function Insights() {
  const articles = [
    {
      image: 'https://images.pexels.com/photos/4386467/pexels-photo-4386467.jpeg?auto=compress&cs=tinysrgb&w=800',
      title: 'The Benefits of Regular Exercise: A Pathway to Better Health',
      date: 'Dec 12, 2024',
      comments: 24
    },
    {
      image: 'https://images.pexels.com/photos/5327580/pexels-photo-5327580.jpeg?auto=compress&cs=tinysrgb&w=800',
      title: 'Managing Stress for Better Mental and Physical Wellness',
      date: 'Dec 10, 2024',
      comments: 18
    },
    {
      image: 'https://images.pexels.com/photos/7579831/pexels-photo-7579831.jpeg?auto=compress&cs=tinysrgb&w=800',
      title: 'The Impact of Sleep on Your Overall Health and Well-being',
      date: 'Dec 8, 2024',
      comments: 32
    }
  ];

  return (
    <section className="bg-gradient-to-b from-blue-50 to-white py-16 md:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Insights and tips for better healthcare decisions
          </h2>
          <p className="text-gray-600 max-w-3xl mx-auto">
            Stay informed with the latest health news, tips, and expert advice from our medical professionals
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {articles.map((article, index) => (
            <div key={index} className="bg-white rounded-2xl overflow-hidden hover:shadow-xl transition">
              <div className="aspect-[16/10] bg-gray-200">
                <img
                  src={article.image}
                  alt={article.title}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-6">
                <h3 className="text-xl font-semibold text-gray-900 mb-4 leading-snug hover:text-blue-600 transition cursor-pointer">
                  {article.title}
                </h3>
                <div className="flex items-center gap-4 text-sm text-gray-600">
                  <div className="flex items-center gap-1">
                    <Clock size={16} />
                    <span>{article.date}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <MessageCircle size={16} />
                    <span>{article.comments} Comments</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
