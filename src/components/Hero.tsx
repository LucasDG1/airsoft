import { motion } from 'motion/react';
import { ChevronDown, Play } from 'lucide-react';
import { Button } from './ui/button';
import { ImageWithFallback } from './figma/ImageWithFallback';

const Hero = () => {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <ImageWithFallback
          src="https://images.unsplash.com/photo-1726804973614-cf66e4882874?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhaXJzb2Z0JTIwdGFjdGljYWwlMjBtaWxpdGFyeSUyMHBsYXllcnMlMjBhY3Rpb258ZW58MXx8fHwxNzU4MTA2NDYzfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
          alt="Airsoft players in action"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/60 to-black/80"></div>
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black/60"></div>
      </div>

      {/* Floating particles effect */}
      <div className="absolute inset-0 z-10">
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-[var(--neon-blue)] rounded-full opacity-60"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [-20, 20],
              opacity: [0.3, 1, 0.3],
            }}
            transition={{
              duration: 3 + Math.random() * 2,
              repeat: Infinity,
              delay: Math.random() * 2,
            }}
          />
        ))}
      </div>

      {/* Content */}
      <div className="relative z-20 max-w-7xl mx-auto px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.5 }}
        >
          {/* Main heading */}
          <motion.h1 
            className="text-6xl md:text-8xl lg:text-9xl font-bold mb-6 futuristic-heading"
            style={{ 
              background: `linear-gradient(45deg, var(--neon-blue), var(--neon-green), var(--neon-blue))`,
              backgroundSize: '200% 200%',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text'
            }}
            animate={{
              backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'],
            }}
            transition={{
              duration: 3,
              repeat: Infinity,
              ease: "linear"
            }}
          >
            AIRSOFT
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            className="text-xl md:text-2xl lg:text-3xl text-gray-300 mb-8 max-w-4xl mx-auto"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 1 }}
          >
            Enter the tactical battlefield where precision meets strategy
          </motion.p>

          {/* Action buttons */}
          <motion.div
            className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 1.5 }}
          >
            <Button 
              size="lg" 
              className="bg-[var(--neon-blue)] hover:bg-[var(--neon-blue)]/80 text-black font-bold px-8 py-4 text-lg neon-glow futuristic-heading group"
            >
              GET STARTED
              <motion.div
                className="ml-2"
                animate={{ x: [0, 5, 0] }}
                transition={{ duration: 1.5, repeat: Infinity }}
              >
                →
              </motion.div>
            </Button>
            
            <Button 
              variant="outline" 
              size="lg"
              className="border-[var(--neon-green)] text-[var(--neon-green)] hover:bg-[var(--neon-green)]/10 px-8 py-4 text-lg neon-border futuristic-heading"
            >
              <Play className="mr-2 h-5 w-5" />
              WATCH INTRO
            </Button>
          </motion.div>

          {/* Stats */}
          <motion.div
            className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 2 }}
          >
            {[
              { number: '1M+', label: 'ACTIVE PLAYERS' },
              { number: '50K+', label: 'EVENTS YEARLY' },
              { number: '2K+', label: 'FIELDS WORLDWIDE' }
            ].map((stat, index) => (
              <motion.div
                key={index}
                className="text-center glass-effect p-6 rounded-lg"
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 0.3 }}
              >
                <div className={`text-3xl md:text-4xl font-bold mb-2 futuristic-heading ${
                  index === 0 ? 'text-[var(--neon-blue)]' : 
                  index === 1 ? 'text-[var(--neon-green)]' : 
                  'text-[var(--neon-red)]'
                } neon-glow`}>
                  {stat.number}
                </div>
                <div className="text-gray-400 futuristic-heading text-sm">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-20"
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <ChevronDown className="text-[var(--neon-blue)] h-8 w-8 neon-glow" />
      </motion.div>
    </section>
  );
};

export default Hero;