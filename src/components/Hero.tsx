import { useState, useEffect } from 'react';
import { Calendar, MapPin, Clock } from 'lucide-react';

export default function Hero() {
  const targetDate = new Date('2025-12-12T00:00:00').getTime();
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  useEffect(() => {
    const calculateTimeLeft = () => {
      const now = new Date().getTime();
      const difference = targetDate - now;

      if (difference > 0) {
        setTimeLeft({
          days: Math.floor(difference / (1000 * 60 * 60 * 24)),
          hours: Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
          minutes: Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60)),
          seconds: Math.floor((difference % (1000 * 60)) / 1000),
        });
      }
    };

    calculateTimeLeft();
    const timer = setInterval(calculateTimeLeft, 1000);

    return () => clearInterval(timer);
  }, [targetDate]);

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-[#830012] via-[#0D1725] to-[#0D1725]"></div>

      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 left-10 w-72 h-72 bg-[#C49543] rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-[#830012] rounded-full blur-3xl"></div>
      </div>

      <div className="relative z-10 container mx-auto px-6 py-32 text-center">
        <div className="mb-8">
          <h1 className="text-6xl md:text-8xl font-bold mb-4 tracking-tight">
            <span className="text-[#C49543]">MOTION</span>
            <span className="text-[#830012]">IME</span>
          </h1>
          <h2 className="text-4xl md:text-6xl font-bold mb-6 tracking-wider">
            FESTIVAL 2025
          </h2>
          <div className="w-24 h-1 bg-[#C49543] mx-auto mb-8"></div>
          <p className="text-xl md:text-2xl text-gray-300 max-w-2xl mx-auto leading-relaxed">
            Experience the ultimate celebration of anime, pop culture, and community
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-8 mb-12 text-sm md:text-base">
          <div className="flex items-center gap-2">
            <Calendar className="text-[#C49543]" size={20} />
            <span className="font-semibold">12-14 DECEMBER 2025</span>
          </div>
          <div className="flex items-center gap-2">
            <MapPin className="text-[#C49543]" size={20} />
            <span className="font-semibold">JAKARTA, INDONESIA</span>
          </div>
          <div className="flex items-center gap-2">
            <Clock className="text-[#C49543]" size={20} />
            <span className="font-semibold">3 DAYS EVENT</span>
          </div>
        </div>

        <div className="mb-12">
          <h3 className="text-2xl md:text-3xl font-bold mb-8 uppercase tracking-widest">
            Event Starts In
          </h3>
          <div className="grid grid-cols-4 gap-4 md:gap-8 max-w-3xl mx-auto">
            {[
              { value: timeLeft.days, label: 'Days' },
              { value: timeLeft.hours, label: 'Hours' },
              { value: timeLeft.minutes, label: 'Minutes' },
              { value: timeLeft.seconds, label: 'Seconds' },
            ].map((item) => (
              <div
                key={item.label}
                className="bg-[#0D1725]/50 backdrop-blur-sm border-2 border-[#830012] rounded-lg p-4 md:p-6 transform hover:scale-105 transition-all duration-300"
              >
                <div className="text-4xl md:text-6xl font-bold text-[#C49543] mb-2">
                  {item.value.toString().padStart(2, '0')}
                </div>
                <div className="text-xs md:text-sm uppercase tracking-wider text-gray-400">
                  {item.label}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <button className="bg-[#830012] hover:bg-[#C49543] px-8 py-4 rounded-full font-bold uppercase text-lg transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-[#C49543]/50">
            Get Your Tickets
          </button>
          <button className="border-2 border-[#C49543] hover:bg-[#C49543]/20 px-8 py-4 rounded-full font-bold uppercase text-lg transition-all duration-300 transform hover:scale-105">
            Learn More
          </button>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[#0D1725] to-transparent"></div>
    </section>
  );
}
