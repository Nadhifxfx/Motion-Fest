import { Users, Music, Star, Sparkles } from 'lucide-react';

export default function EventInfo() {
  const features = [
    {
      icon: Users,
      title: 'Community Driven',
      description: 'Born from an online community, celebrating together in person',
    },
    {
      icon: Music,
      title: 'Live Performances',
      description: 'Amazing artists, cosplay competitions, and live entertainment',
    },
    {
      icon: Star,
      title: 'Special Guests',
      description: 'Meet your favorite creators, voice actors, and influencers',
    },
    {
      icon: Sparkles,
      title: 'Unique Experience',
      description: 'Interactive booths, exclusive merchandise, and unforgettable moments',
    },
  ];

  return (
    <section id="about" className="relative py-24 bg-[#0D1725]">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-5xl md:text-6xl font-bold mb-6 uppercase tracking-tight">
            About <span className="text-[#C49543]">Motion</span>
            <span className="text-[#830012]">ime</span>
          </h2>
          <div className="w-24 h-1 bg-[#C49543] mx-auto mb-8"></div>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
            Motionime Festival is more than just an event. It's a celebration of passion,
            creativity, and the incredible bonds formed through shared love for anime and
            pop culture. Join thousands of fans for three unforgettable days.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-20">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <div
                key={index}
                className="group bg-gradient-to-br from-[#830012]/20 to-transparent border border-[#830012]/30 rounded-xl p-8 hover:border-[#C49543] transition-all duration-300 transform hover:scale-105 hover:shadow-xl hover:shadow-[#C49543]/20"
              >
                <div className="mb-6 inline-block p-4 bg-[#830012]/30 rounded-lg group-hover:bg-[#C49543]/30 transition-all duration-300">
                  <Icon size={32} className="text-[#C49543]" />
                </div>
                <h3 className="text-xl font-bold mb-3 uppercase tracking-wide">
                  {feature.title}
                </h3>
                <p className="text-gray-400 leading-relaxed">{feature.description}</p>
              </div>
            );
          })}
        </div>

        <div className="bg-gradient-to-r from-[#830012]/30 via-[#C49543]/20 to-[#830012]/30 rounded-2xl p-12 text-center border border-[#830012]/50">
          <h3 className="text-4xl md:text-5xl font-bold mb-6 uppercase">
            Join The Movement
          </h3>
          <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
            Be part of Indonesia's premier anime and pop culture festival. Limited tickets
            available.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-12 text-center">
            <div>
              <div className="text-5xl font-bold text-[#C49543] mb-2">10K+</div>
              <div className="text-gray-400 uppercase tracking-wider">Expected Visitors</div>
            </div>
            <div>
              <div className="text-5xl font-bold text-[#C49543] mb-2">50+</div>
              <div className="text-gray-400 uppercase tracking-wider">Artists & Vendors</div>
            </div>
            <div>
              <div className="text-5xl font-bold text-[#C49543] mb-2">3</div>
              <div className="text-gray-400 uppercase tracking-wider">Days of Fun</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
