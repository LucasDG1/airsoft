import { motion } from 'motion/react';
import { Shield, Clock, Users, Target } from 'lucide-react';
import { Card, CardContent } from './ui/card';

const Introduction = () => {
  const features = [
    {
      icon: Shield,
      title: 'SAFETY FIRST',
      description: 'Comprehensive safety protocols and protective gear requirements ensure every player returns home safe.',
      color: 'var(--neon-blue)'
    },
    {
      icon: Clock,
      title: 'RICH HISTORY',
      description: 'Born in Japan in the 1970s, airsoft has evolved into a global phenomenon with millions of participants.',
      color: 'var(--neon-green)'
    },
    {
      icon: Users,
      title: 'TEAM SPORT',
      description: 'Build lasting friendships through tactical teamwork, communication, and shared adrenaline-fueled experiences.',
      color: 'var(--neon-red)'
    },
    {
      icon: Target,
      title: 'SKILL DEVELOPMENT',
      description: 'Develop marksmanship, strategy, leadership, and tactical thinking in a competitive environment.',
      color: 'var(--neon-purple)'
    }
  ];

  const rules = [
    'Always wear proper eye protection - no exceptions',
    'Call your hits immediately and fairly',
    'Check FPS limits before each game',
    'Keep weapons pointed downrange',
    'Respect all players and field staff',
    'Follow field-specific rules and regulations'
  ];

  return (
    <section id="about" className="py-20 bg-gradient-to-b from-black to-gray-900">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="text-5xl md:text-6xl font-bold mb-6 futuristic-heading text-[var(--neon-blue)] neon-glow">
            WHAT IS AIRSOFT?
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
            Airsoft is a competitive team shooting sport where players eliminate opponents by hitting each other with spherical plastic projectiles launched via replica air weapons called airsoft guns.
          </p>
        </motion.div>

        {/* Main Content Grid */}
        <div className="grid lg:grid-cols-2 gap-16 mb-20">
          {/* Left Column - Features */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h3 className="text-3xl font-bold mb-8 futuristic-heading text-[var(--neon-green)]">
              CORE PRINCIPLES
            </h3>
            <div className="space-y-6">
              {features.map((feature, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  viewport={{ once: true }}
                >
                  <Card className="glass-effect border-gray-700 hover:border-[var(--neon-blue)]/50 transition-all duration-300">
                    <CardContent className="p-6">
                      <div className="flex items-start space-x-4">
                        <div 
                          className="p-3 rounded-lg neon-glow"
                          style={{ backgroundColor: `${feature.color}20`, color: feature.color }}
                        >
                          <feature.icon className="h-6 w-6" />
                        </div>
                        <div>
                          <h4 className="text-lg font-bold mb-2 futuristic-heading" style={{ color: feature.color }}>
                            {feature.title}
                          </h4>
                          <p className="text-gray-300 leading-relaxed">
                            {feature.description}
                          </p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Right Column - Rules */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h3 className="text-3xl font-bold mb-8 futuristic-heading text-[var(--neon-red)]">
              ESSENTIAL RULES
            </h3>
            <div className="space-y-4">
              {rules.map((rule, index) => (
                <motion.div
                  key={index}
                  className="flex items-start space-x-4 p-4 glass-effect rounded-lg border border-gray-700"
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  whileHover={{ scale: 1.02, borderColor: 'var(--neon-red)' }}
                >
                  <div className="flex-shrink-0 w-8 h-8 bg-[var(--neon-red)]/20 rounded-full flex items-center justify-center">
                    <span className="text-[var(--neon-red)] font-bold futuristic-heading text-sm">
                      {index + 1}
                    </span>
                  </div>
                  <p className="text-gray-300 leading-relaxed">
                    {rule}
                  </p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Bottom Stats */}
        <motion.div
          className="grid grid-cols-2 md:grid-cols-4 gap-8"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          {[
            { number: '6mm', label: 'BB SIZE', color: 'var(--neon-blue)' },
            { number: '300-450', label: 'FPS RANGE', color: 'var(--neon-green)' },
            { number: '15-50', label: 'PLAYERS/GAME', color: 'var(--neon-red)' },
            { number: '1-8', label: 'HOUR GAMES', color: 'var(--neon-purple)' }
          ].map((stat, index) => (
            <motion.div
              key={index}
              className="text-center glass-effect p-6 rounded-lg"
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.3 }}
            >
              <div 
                className="text-3xl md:text-4xl font-bold mb-2 futuristic-heading neon-glow"
                style={{ color: stat.color }}
              >
                {stat.number}
              </div>
              <div className="text-gray-400 futuristic-heading text-sm">
                {stat.label}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Introduction;