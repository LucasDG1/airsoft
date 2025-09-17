import { motion } from 'motion/react';
import { Button } from './ui/button';
import { Separator } from './ui/separator';
import { 
  Facebook, 
  Twitter, 
  Instagram, 
  Youtube, 
  Mail, 
  Phone, 
  MapPin,
  Target,
  Shield,
  Users,
  Zap
} from 'lucide-react';

const Footer = () => {
  const socialLinks = [
    { icon: Facebook, href: '#', label: 'Facebook', color: 'hover:text-[var(--neon-blue)]' },
    { icon: Twitter, href: '#', label: 'Twitter', color: 'hover:text-[var(--neon-blue)]' },
    { icon: Instagram, href: '#', label: 'Instagram', color: 'hover:text-[var(--neon-red)]' },
    { icon: Youtube, href: '#', label: 'YouTube', color: 'hover:text-[var(--neon-red)]' }
  ];

  const quickLinks = [
    { name: 'About Airsoft', href: '#about' },
    { name: 'Equipment', href: '#equipment' },
    { name: 'Tactics Guide', href: '#tactics' },
    { name: 'Community', href: '#community' },
    { name: 'Beginner Guide', href: '#guide' },
    { name: 'Gallery', href: '#gallery' },
    { name: 'FAQ', href: '#faq' }
  ];

  const resources = [
    { name: 'Safety Manual', href: '#' },
    { name: 'Field Directory', href: '#' },
    { name: 'Event Calendar', href: '#' },
    { name: 'Equipment Reviews', href: '#' },
    { name: 'Training Videos', href: '#' },
    { name: 'Rules & Regulations', href: '#' }
  ];

  const support = [
    { name: 'Contact Support', href: '#' },
    { name: 'Technical Help', href: '#' },
    { name: 'Field Partnerships', href: '#' },
    { name: 'Sponsorship', href: '#' },
    { name: 'Report Issues', href: '#' },
    { name: 'Feedback', href: '#' }
  ];

  return (
    <footer className="bg-gradient-to-b from-gray-900 to-black border-t border-gray-800">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Main Footer Content */}
        <div className="py-16">
          <div className="grid lg:grid-cols-5 gap-12">
            {/* Brand Section */}
            <motion.div
              className="lg:col-span-2"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              {/* Logo & Tagline */}
              <div className="flex items-center space-x-3 mb-6">
                <div className="w-12 h-12 bg-gradient-to-br from-[var(--neon-blue)] to-[var(--neon-green)] rounded-lg neon-glow flex items-center justify-center">
                  <Target className="w-6 h-6 text-black" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold futuristic-heading text-[var(--neon-blue)]">
                    AIRSOFT
                  </h3>
                  <p className="text-sm text-gray-400 futuristic-heading">
                    TACTICAL EXCELLENCE
                  </p>
                </div>
              </div>
              
              <p className="text-gray-300 leading-relaxed mb-8">
                The ultimate destination for airsoft enthusiasts. From beginner guides to advanced tactical training, 
                we provide everything you need to dominate the battlefield with precision and strategy.
              </p>

              {/* Contact Info */}
              <div className="space-y-4">
                <div className="flex items-center text-gray-300 hover:text-[var(--neon-blue)] transition-colors duration-300">
                  <Mail className="w-5 h-5 mr-3 text-[var(--neon-blue)]" />
                  contact@airsofttactical.com
                </div>
                <div className="flex items-center text-gray-300 hover:text-[var(--neon-green)] transition-colors duration-300">
                  <Phone className="w-5 h-5 mr-3 text-[var(--neon-green)]" />
                  +1 (555) 123-4567
                </div>
                <div className="flex items-center text-gray-300 hover:text-[var(--neon-red)] transition-colors duration-300">
                  <MapPin className="w-5 h-5 mr-3 text-[var(--neon-red)]" />
                  Tactical Operations Center, USA
                </div>
              </div>
            </motion.div>

            {/* Quick Links */}
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.1 }}
              viewport={{ once: true }}
            >
              <h4 className="text-xl font-bold mb-6 futuristic-heading text-[var(--neon-green)]">
                QUICK LINKS
              </h4>
              <ul className="space-y-3">
                {quickLinks.map((link, index) => (
                  <motion.li 
                    key={index}
                    whileHover={{ x: 5 }}
                    transition={{ duration: 0.2 }}
                  >
                    <a 
                      href={link.href}
                      className="text-gray-400 hover:text-[var(--neon-green)] transition-colors duration-300 flex items-center group"
                    >
                      <Zap className="w-3 h-3 mr-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                      {link.name}
                    </a>
                  </motion.li>
                ))}
              </ul>
            </motion.div>

            {/* Resources */}
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              viewport={{ once: true }}
            >
              <h4 className="text-xl font-bold mb-6 futuristic-heading text-[var(--neon-red)]">
                RESOURCES
              </h4>
              <ul className="space-y-3">
                {resources.map((link, index) => (
                  <motion.li 
                    key={index}
                    whileHover={{ x: 5 }}
                    transition={{ duration: 0.2 }}
                  >
                    <a 
                      href={link.href}
                      className="text-gray-400 hover:text-[var(--neon-red)] transition-colors duration-300 flex items-center group"
                    >
                      <Shield className="w-3 h-3 mr-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                      {link.name}
                    </a>
                  </motion.li>
                ))}
              </ul>
            </motion.div>

            {/* Support */}
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              viewport={{ once: true }}
            >
              <h4 className="text-xl font-bold mb-6 futuristic-heading text-[var(--neon-purple)]">
                SUPPORT
              </h4>
              <ul className="space-y-3">
                {support.map((link, index) => (
                  <motion.li 
                    key={index}
                    whileHover={{ x: 5 }}
                    transition={{ duration: 0.2 }}
                  >
                    <a 
                      href={link.href}
                      className="text-gray-400 hover:text-[var(--neon-purple)] transition-colors duration-300 flex items-center group"
                    >
                      <Users className="w-3 h-3 mr-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                      {link.name}
                    </a>
                  </motion.li>
                ))}
              </ul>
            </motion.div>
          </div>
        </div>

        <Separator className="bg-gray-800" />

        {/* Newsletter Section */}
        <motion.div
          className="py-12"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <div className="max-w-4xl mx-auto text-center">
            <h3 className="text-3xl font-bold mb-4 futuristic-heading text-[var(--neon-blue)]">
              TACTICAL INTEL BRIEFING
            </h3>
            <p className="text-gray-300 mb-8 max-w-2xl mx-auto">
              Get the latest updates on events, equipment reviews, tactical guides, and exclusive content delivered to your tactical command center.
            </p>
            
            <div className="flex flex-col sm:flex-row max-w-md mx-auto gap-4">
              <input
                type="email"
                placeholder="Enter your email..."
                className="flex-1 px-4 py-3 bg-gray-800/50 border border-gray-700 rounded-lg text-white placeholder-gray-400 focus:border-[var(--neon-blue)] focus:outline-none focus:ring-1 focus:ring-[var(--neon-blue)] transition-colors duration-300"
              />
              <Button className="bg-[var(--neon-blue)] hover:bg-[var(--neon-blue)]/80 text-black font-bold px-6 py-3 futuristic-heading whitespace-nowrap">
                SUBSCRIBE
              </Button>
            </div>
          </div>
        </motion.div>

        <Separator className="bg-gray-800" />

        {/* Bottom Section */}
        <div className="py-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            {/* Copyright */}
            <motion.div
              className="text-gray-400 text-sm mb-4 md:mb-0"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              © 2024 Airsoft Tactical. All rights reserved. Built for the airsoft community.
            </motion.div>

            {/* Social Links */}
            <motion.div
              className="flex items-center space-x-6"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              {socialLinks.map((social, index) => (
                <motion.a
                  key={index}
                  href={social.href}
                  className={`text-gray-400 ${social.color} transition-colors duration-300`}
                  whileHover={{ scale: 1.2, rotate: 5 }}
                  whileTap={{ scale: 0.95 }}
                  aria-label={social.label}
                >
                  <social.icon className="w-6 h-6" />
                </motion.a>
              ))}
            </motion.div>
          </div>

          {/* Legal Links */}
          <motion.div
            className="flex flex-wrap justify-center md:justify-start gap-6 mt-6 pt-6 border-t border-gray-800"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
          >
            {['Privacy Policy', 'Terms of Service', 'Cookie Policy', 'Safety Guidelines'].map((link, index) => (
              <a
                key={index}
                href="#"
                className="text-sm text-gray-400 hover:text-[var(--neon-blue)] transition-colors duration-300"
              >
                {link}
              </a>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Floating particles effect */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {[...Array(10)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-[var(--neon-blue)] rounded-full opacity-30"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [-10, 10],
              opacity: [0.1, 0.5, 0.1],
            }}
            transition={{
              duration: 4 + Math.random() * 2,
              repeat: Infinity,
              delay: Math.random() * 2,
            }}
          />
        ))}
      </div>
    </footer>
  );
};

export default Footer;