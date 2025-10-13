import { useState } from 'react';

export default function Gallery() {
  const [activeCategory, setActiveCategory] = useState('all');

  const categories = ['all', 'cosplay', 'performances', 'community', 'venue'];

  const images = [
    {
      category: 'cosplay',
      gradient: 'from-[#830012] to-[#C49543]',
      title: 'Amazing Cosplays',
    },
    {
      category: 'performances',
      gradient: 'from-[#C49543] to-[#830012]',
      title: 'Live Performances',
    },
    {
      category: 'community',
      gradient: 'from-[#0D1725] to-[#830012]',
      title: 'Community Vibes',
    },
    {
      category: 'venue',
      gradient: 'from-[#830012] to-[#0D1725]',
      title: 'Epic Venue',
    },
    {
      category: 'cosplay',
      gradient: 'from-[#C49543] to-[#0D1725]',
      title: 'Character Parade',
    },
    {
      category: 'performances',
      gradient: 'from-[#0D1725] to-[#C49543]',
      title: 'Stage Shows',
    },
  ];

  const filteredImages =
    activeCategory === 'all'
      ? images
      : images.filter((img) => img.category === activeCategory);

  return (
    <section id="gallery" className="relative py-24 bg-gradient-to-b from-[#0D1725] to-[#0D1725]/95">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-5xl md:text-6xl font-bold mb-6 uppercase tracking-tight">
            Event <span className="text-[#C49543]">Gallery</span>
          </h2>
          <div className="w-24 h-1 bg-[#C49543] mx-auto mb-8"></div>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
            Relive the magic of previous events and get excited for what's coming
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`px-6 py-3 rounded-full font-semibold uppercase text-sm tracking-wider transition-all duration-300 transform hover:scale-105 ${
                activeCategory === category
                  ? 'bg-[#830012] text-white shadow-lg shadow-[#830012]/50'
                  : 'bg-[#0D1725] border border-[#830012]/50 text-gray-400 hover:border-[#C49543] hover:text-white'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredImages.map((image, index) => (
            <div
              key={index}
              className="group relative aspect-square rounded-xl overflow-hidden cursor-pointer transform transition-all duration-500 hover:scale-105 hover:shadow-2xl hover:shadow-[#C49543]/30"
            >
              <div
                className={`absolute inset-0 bg-gradient-to-br ${image.gradient} opacity-80 group-hover:opacity-90 transition-opacity duration-300`}
              ></div>

              <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGRlZnM+PHBhdHRlcm4gaWQ9ImdyaWQiIHdpZHRoPSI2MCIgaGVpZ2h0PSI2MCIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHBhdGggZD0iTSAwIDEwIEwgNjAgMTAgTSAxMCAwIEwgMTAgNjAiIGZpbGw9Im5vbmUiIHN0cm9rZT0id2hpdGUiIHN0cm9rZS13aWR0aD0iMC41IiBvcGFjaXR5PSIwLjEiLz48L3BhdHRlcm4+PC9kZWZzPjxyZWN0IHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiIGZpbGw9InVybCgjZ3JpZCkiLz48L3N2Zz4=')] opacity-20"></div>

              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center p-6 transform group-hover:scale-110 transition-transform duration-300">
                  <h3 className="text-3xl font-bold uppercase tracking-wider mb-2">
                    {image.title}
                  </h3>
                  <div className="w-16 h-1 bg-white mx-auto opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                </div>
              </div>

              <div className="absolute inset-0 border-2 border-transparent group-hover:border-[#C49543] rounded-xl transition-all duration-300"></div>
            </div>
          ))}
        </div>

        <div className="text-center mt-16">
          <button className="bg-[#830012] hover:bg-[#C49543] px-8 py-4 rounded-full font-bold uppercase text-lg transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-[#C49543]/50">
            View Full Gallery
          </button>
        </div>
      </div>
    </section>
  );
}
