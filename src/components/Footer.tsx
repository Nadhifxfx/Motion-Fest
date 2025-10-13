import { Instagram, Twitter, Facebook, Youtube, Mail } from 'lucide-react';

export default function Footer() {
  const socialLinks = [
    { icon: Instagram, href: '#', label: 'Instagram' },
    { icon: Twitter, href: '#', label: 'Twitter' },
    { icon: Facebook, href: '#', label: 'Facebook' },
    { icon: Youtube, href: '#', label: 'Youtube' },
  ];

  const footerLinks = [
    { title: 'About Us', href: '#about' },
    { title: 'Tickets', href: '#tickets' },
    { title: 'Gallery', href: '#gallery' },
    { title: 'Contact', href: '#contact' },
    { title: 'FAQ', href: '#faq' },
    { title: 'Terms', href: '#terms' },
  ];

  return (
    <footer className="relative bg-[#0D1725] border-t border-[#830012]/30">
      <div className="container mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          <div>
            <h3 className="text-3xl font-bold mb-4">
              <span className="text-[#C49543]">MOTION</span>
              <span className="text-[#830012]">IME</span>
              <span className="text-white"> FEST</span>
            </h3>
            <p className="text-gray-400 leading-relaxed mb-6">
              Indonesia's premier anime and pop culture festival. Join us for three days of
              unforgettable experiences, community, and celebration.
            </p>
            <div className="flex items-center gap-4">
              <Mail size={20} className="text-[#C49543]" />
              <a
                href="mailto:info@motionimefest.id"
                className="text-gray-400 hover:text-[#C49543] transition-colors duration-300"
              >
                info@motionimefest.id
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-xl font-bold mb-6 uppercase tracking-wider">Quick Links</h4>
            <div className="grid grid-cols-2 gap-3">
              {footerLinks.map((link) => (
                <a
                  key={link.title}
                  href={link.href}
                  className="text-gray-400 hover:text-[#C49543] transition-colors duration-300 text-sm"
                >
                  {link.title}
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-xl font-bold mb-6 uppercase tracking-wider">
              Stay Connected
            </h4>
            <p className="text-gray-400 mb-6 text-sm">
              Follow us on social media for the latest updates, announcements, and exclusive
              content.
            </p>
            <div className="flex gap-4">
              {socialLinks.map((social) => {
                const Icon = social.icon;
                return (
                  <a
                    key={social.label}
                    href={social.href}
                    aria-label={social.label}
                    className="bg-[#830012]/30 hover:bg-[#C49543] p-3 rounded-full transition-all duration-300 transform hover:scale-110 border border-[#830012]/50 hover:border-[#C49543]"
                  >
                    <Icon size={20} />
                  </a>
                );
              })}
            </div>
          </div>
        </div>

        <div className="border-t border-[#830012]/30 pt-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-gray-500 text-sm">
              © 2025 Motionime Festival. All rights reserved.
            </p>
            <p className="text-gray-500 text-sm">
              Designed with passion for the community
            </p>
          </div>
        </div>
      </div>

      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#C49543] to-transparent opacity-50"></div>
    </footer>
  );
}
