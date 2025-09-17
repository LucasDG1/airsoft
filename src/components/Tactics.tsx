import { motion } from 'motion/react';
import { Card, CardContent } from './ui/card';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { Users, Target, Eye, Shield, Zap, Map } from 'lucide-react';

const Tactics = () => {
  const strategies = [
    {
      icon: Users,
      title: 'TEAM COORDINATION',
      description: 'Effective communication and synchronized movements are crucial for mission success.',
      details: [
        'Establish clear communication protocols',
        'Assign specific roles to team members',
        'Practice formation movements',
        'Use hand signals for silent operations'
      ],
      color: 'var(--neon-blue)'
    },
    {
      icon: Target,
      title: 'FLANKING MANEUVERS',
      description: 'Outmaneuver opponents by attacking from unexpected angles and positions.',
      details: [
        'Scout enemy positions thoroughly',
        'Coordinate timing with main assault',
        'Use terrain for concealment',
        'Maintain element of surprise'
      ],
      color: 'var(--neon-green)'
    },
    {
      icon: Eye,
      title: 'RECONNAISSANCE',
      description: 'Gather intelligence about enemy positions, movements, and capabilities.',
      details: [
        'Deploy scouts ahead of main force',
        'Monitor enemy communication',
        'Map out defensive positions',
        'Report findings to command'
      ],
      color: 'var(--neon-red)'
    },
    {
      icon: Shield,
      title: 'DEFENSIVE POSITIONS',
      description: 'Establish strong defensive lines and fortifications to hold territory.',
      details: [
        'Choose high ground when possible',
        'Create overlapping fields of fire',
        'Prepare fallback positions',
        'Set up early warning systems'
      ],
      color: 'var(--neon-purple)'
    }
  ];

  const gameTypes = [
    {
      name: 'TEAM DEATHMATCH',
      objective: 'Eliminate all opposing team members',
      duration: '15-30 minutes',
      players: '6v6 to 20v20',
      difficulty: 'Beginner'
    },
    {
      name: 'CAPTURE THE FLAG',
      objective: 'Retrieve enemy flag and return to base',
      duration: '30-45 minutes',
      players: '8v8 to 15v15',
      difficulty: 'Intermediate'
    },
    {
      name: 'DOMINATION',
      objective: 'Control multiple strategic points',
      duration: '45-60 minutes',
      players: '10v10 to 25v25',
      difficulty: 'Advanced'
    },
    {
      name: 'MILSIM OPERATIONS',
      objective: 'Complete complex multi-stage missions',
      duration: '4-24 hours',
      players: '50v50 to 200v200',
      difficulty: 'Expert'
    }
  ];

  return (
    <section id="tactics" className="py-20 bg-gradient-to-b from-black to-gray-900">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="text-5xl md:text-6xl font-bold mb-6 futuristic-heading text-[var(--neon-red)] neon-glow">
            TACTICAL WARFARE
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
            Master the art of tactical combat with proven strategies and advanced battlefield techniques.
          </p>
        </motion.div>

        {/* Strategy Grid */}
        <div className="grid lg:grid-cols-2 gap-8 mb-20">
          {strategies.map((strategy, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              viewport={{ once: true }}
            >
              <Card className="glass-effect border-gray-700 hover:border-opacity-50 transition-all duration-300 h-full group">
                <CardContent className="p-8">
                  <div className="flex items-center mb-6">
                    <div 
                      className="p-4 rounded-lg mr-4 neon-glow"
                      style={{ backgroundColor: `${strategy.color}20`, color: strategy.color }}
                    >
                      <strategy.icon className="h-8 w-8" />
                    </div>
                    <h3 className="text-2xl font-bold futuristic-heading" style={{ color: strategy.color }}>
                      {strategy.title}
                    </h3>
                  </div>
                  
                  <p className="text-gray-300 mb-6 leading-relaxed">
                    {strategy.description}
                  </p>
                  
                  <ul className="space-y-3">
                    {strategy.details.map((detail, detailIndex) => (
                      <motion.li
                        key={detailIndex}
                        className="flex items-start text-gray-400"
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.3, delay: detailIndex * 0.1 }}
                        viewport={{ once: true }}
                      >
                        <Zap 
                          className="h-4 w-4 mr-3 mt-0.5 flex-shrink-0" 
                          style={{ color: strategy.color }}
                        />
                        {detail}
                      </motion.li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Tactical Map Visualization */}
        <motion.div
          className="mb-20"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <div className="text-center mb-12">
            <h3 className="text-4xl font-bold futuristic-heading text-[var(--neon-blue)] mb-4">
              BATTLEFIELD ANALYSIS
            </h3>
            <p className="text-gray-300 max-w-2xl mx-auto">
              Study terrain features and strategic positions to gain tactical advantage.
            </p>
          </div>
          
          <Card className="glass-effect border-gray-700 overflow-hidden">
            <div className="relative h-96">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1661577804141-6f0180f82373?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtaWxpdGFyeSUyMHN0cmF0ZWd5JTIwdGFjdGljYWwlMjBtYXB8ZW58MXx8fHwxNzU4MTA2NDcwfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                alt="Tactical map"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent"></div>
              
              {/* Tactical Markers */}
              {[
                { x: '20%', y: '30%', label: 'ALPHA', color: 'var(--neon-blue)' },
                { x: '70%', y: '25%', label: 'BRAVO', color: 'var(--neon-green)' },
                { x: '45%', y: '60%', label: 'CHARLIE', color: 'var(--neon-red)' },
                { x: '80%', y: '70%', label: 'DELTA', color: 'var(--neon-purple)' }
              ].map((marker, index) => (
                <motion.div
                  key={index}
                  className="absolute transform -translate-x-1/2 -translate-y-1/2"
                  style={{ left: marker.x, top: marker.y }}
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  transition={{ duration: 0.5, delay: index * 0.2 }}
                  viewport={{ once: true }}
                >
                  <div 
                    className="w-8 h-8 rounded-full flex items-center justify-center font-bold text-xs futuristic-heading border-2 neon-glow pulse-glow"
                    style={{ 
                      backgroundColor: `${marker.color}20`,
                      borderColor: marker.color,
                      color: marker.color
                    }}
                  >
                    {marker.label.charAt(0)}
                  </div>
                </motion.div>
              ))}
            </div>
          </Card>
        </motion.div>

        {/* Game Types */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <div className="text-center mb-12">
            <h3 className="text-4xl font-bold futuristic-heading text-[var(--neon-green)] mb-4">
              GAME MODES
            </h3>
            <p className="text-gray-300 max-w-2xl mx-auto">
              Experience diverse tactical scenarios from quick skirmishes to massive military simulations.
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 gap-6">
            {gameTypes.map((game, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <Card className="glass-effect border-gray-700 hover:border-[var(--neon-green)]/50 transition-all duration-300">
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between mb-4">
                      <h4 className="text-xl font-bold futuristic-heading text-[var(--neon-green)]">
                        {game.name}
                      </h4>
                      <span className={`px-3 py-1 rounded-full text-xs font-bold futuristic-heading ${
                        game.difficulty === 'Beginner' ? 'bg-[var(--neon-blue)]/20 text-[var(--neon-blue)]' :
                        game.difficulty === 'Intermediate' ? 'bg-[var(--neon-green)]/20 text-[var(--neon-green)]' :
                        game.difficulty === 'Advanced' ? 'bg-[var(--neon-red)]/20 text-[var(--neon-red)]' :
                        'bg-[var(--neon-purple)]/20 text-[var(--neon-purple)]'
                      }`}>
                        {game.difficulty}
                      </span>
                    </div>
                    
                    <p className="text-gray-300 mb-4">{game.objective}</p>
                    
                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div>
                        <span className="text-gray-400">Duration:</span>
                        <p className="text-white font-bold">{game.duration}</p>
                      </div>
                      <div>
                        <span className="text-gray-400">Players:</span>
                        <p className="text-white font-bold">{game.players}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Tactics;