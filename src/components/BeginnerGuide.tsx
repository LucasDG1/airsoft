import { motion } from 'motion/react';
import { Card, CardContent } from './ui/card';
import { Button } from './ui/button';
import { Progress } from './ui/progress';
import { CheckCircle, Circle, ArrowRight, Download } from 'lucide-react';
import { useState } from 'react';

const BeginnerGuide = () => {
  const [completedSteps, setCompletedSteps] = useState<number[]>([]);

  const toggleStep = (stepIndex: number) => {
    setCompletedSteps(prev => 
      prev.includes(stepIndex) 
        ? prev.filter(i => i !== stepIndex)
        : [...prev, stepIndex]
    );
  };

  const steps = [
    {
      title: 'UNDERSTAND THE BASICS',
      description: 'Learn airsoft fundamentals, safety rules, and game objectives.',
      details: [
        'Study the honor system and fair play principles',
        'Learn different game modes and objectives',
        'Understand FPS limits and engagement distances',
        'Familiarize yourself with field commands and signals'
      ],
      color: 'var(--neon-blue)'
    },
    {
      title: 'CHOOSE YOUR GEAR',
      description: 'Select essential equipment for your first games.',
      details: [
        'Full-seal eye protection (ANSI Z87.1+ rated)',
        'Entry-level AEG (300-400 FPS)',
        'High-capacity magazines and quality BBs',
        'Basic tactical vest or chest rig'
      ],
      color: 'var(--neon-green)'
    },
    {
      title: 'SAFETY FIRST',
      description: 'Master safety protocols before stepping on the field.',
      details: [
        'Always treat airsoft guns as real firearms',
        'Never remove eye protection during games',
        'Learn proper weapon handling and muzzle discipline',
        'Understand chronograph procedures and limits'
      ],
      color: 'var(--neon-red)'
    },
    {
      title: 'FIND YOUR FIELD',
      description: 'Locate beginner-friendly fields and communities.',
      details: [
        'Research local airsoft fields and their rules',
        'Look for beginner-friendly events and training',
        'Connect with local airsoft communities online',
        'Attend walk-on games to meet other players'
      ],
      color: 'var(--neon-purple)'
    },
    {
      title: 'LEARN TACTICS',
      description: 'Develop basic tactical skills and teamwork.',
      details: [
        'Practice basic movement and positioning',
        'Learn to communicate effectively with your team',
        'Understand cover vs concealment principles',
        'Study common tactics and formations'
      ],
      color: 'var(--neon-blue)'
    },
    {
      title: 'JOIN THE COMMUNITY',
      description: 'Connect with other players and continue learning.',
      details: [
        'Join online forums and social media groups',
        'Attend events and build relationships',
        'Consider joining a team or squad',
        'Share experiences and learn from others'
      ],
      color: 'var(--neon-green)'
    }
  ];

  const progressPercentage = (completedSteps.length / steps.length) * 100;

  const essentialGear = [
    { item: 'Eye Protection', price: '$25-60', priority: 'Critical' },
    { item: 'AEG Rifle', price: '$150-300', priority: 'Essential' },
    { item: 'Magazines', price: '$15-25 each', priority: 'Essential' },
    { item: 'BBs (0.25g)', price: '$15-20', priority: 'Essential' },
    { item: 'Tactical Vest', price: '$40-80', priority: 'Important' },
    { item: 'Boots', price: '$60-120', priority: 'Important' },
    { item: 'Gloves', price: '$15-30', priority: 'Recommended' },
    { item: 'Knee Pads', price: '$20-40', priority: 'Recommended' }
  ];

  return (
    <section id="guide" className="py-20 bg-gradient-to-b from-black to-gray-900">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="text-5xl md:text-6xl font-bold mb-6 futuristic-heading text-[var(--neon-green)] neon-glow">
            ROOKIE PROTOCOL
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
            Your step-by-step guide to entering the world of airsoft tactical combat.
          </p>
        </motion.div>

        {/* Progress Overview */}
        <motion.div
          className="mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <Card className="glass-effect border-gray-700 p-8">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-2xl font-bold futuristic-heading text-[var(--neon-blue)]">
                TRAINING PROGRESS
              </h3>
              <span className="text-3xl font-bold futuristic-heading text-[var(--neon-green)]">
                {completedSteps.length}/{steps.length}
              </span>
            </div>
            <Progress 
              value={progressPercentage} 
              className="h-3 mb-4" 
            />
            <p className="text-gray-300 text-center">
              Complete all steps to earn your Operator Certificate
            </p>
          </Card>
        </motion.div>

        {/* Step-by-Step Guide */}
        <div className="mb-20">
          <motion.h3
            className="text-4xl font-bold futuristic-heading text-[var(--neon-blue)] mb-12 text-center"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            TRAINING MODULES
          </motion.h3>

          <div className="space-y-8">
            {steps.map((step, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <Card className={`glass-effect border-gray-700 overflow-hidden transition-all duration-300 ${
                  completedSteps.includes(index) 
                    ? 'border-[var(--neon-green)]/50 bg-[var(--neon-green)]/5' 
                    : 'hover:border-gray-600'
                }`}>
                  <CardContent className="p-8">
                    <div className="flex items-start justify-between">
                      <div className="flex items-start space-x-6 flex-1">
                        {/* Step Number & Status */}
                        <div className="flex flex-col items-center">
                          <div 
                            className="w-12 h-12 rounded-full flex items-center justify-center font-bold text-lg futuristic-heading mb-4"
                            style={{ 
                              backgroundColor: `${step.color}20`,
                              color: step.color,
                              border: `2px solid ${step.color}`
                            }}
                          >
                            {index + 1}
                          </div>
                          <motion.button
                            onClick={() => toggleStep(index)}
                            className="flex items-center justify-center"
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.95 }}
                          >
                            {completedSteps.includes(index) ? (
                              <CheckCircle className="w-8 h-8 text-[var(--neon-green)]" />
                            ) : (
                              <Circle className="w-8 h-8 text-gray-500" />
                            )}
                          </motion.button>
                        </div>

                        {/* Content */}
                        <div className="flex-1">
                          <h4 
                            className="text-2xl font-bold mb-3 futuristic-heading"
                            style={{ color: step.color }}
                          >
                            {step.title}
                          </h4>
                          <p className="text-gray-300 mb-6 text-lg">
                            {step.description}
                          </p>
                          
                          <ul className="space-y-3">
                            {step.details.map((detail, detailIndex) => (
                              <motion.li
                                key={detailIndex}
                                className="flex items-start text-gray-400"
                                initial={{ opacity: 0, x: -20 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                transition={{ duration: 0.3, delay: detailIndex * 0.1 }}
                                viewport={{ once: true }}
                              >
                                <ArrowRight 
                                  className="w-4 h-4 mr-3 mt-0.5 flex-shrink-0" 
                                  style={{ color: step.color }}
                                />
                                {detail}
                              </motion.li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Essential Gear Checklist */}
        <motion.div
          className="mb-16"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h3 className="text-4xl font-bold futuristic-heading text-[var(--neon-red)] mb-12 text-center">
            ESSENTIAL LOADOUT
          </h3>
          
          <div className="grid md:grid-cols-2 gap-6">
            {essentialGear.map((gear, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <Card className="glass-effect border-gray-700 hover:border-[var(--neon-red)]/50 transition-all duration-300">
                  <CardContent className="p-6">
                    <div className="flex justify-between items-center">
                      <div>
                        <h4 className="text-lg font-bold text-white mb-1">
                          {gear.item}
                        </h4>
                        <p className="text-[var(--neon-green)] font-bold futuristic-heading">
                          {gear.price}
                        </p>
                      </div>
                      <span className={`px-3 py-1 rounded-full text-xs font-bold futuristic-heading ${
                        gear.priority === 'Critical' ? 'bg-[var(--neon-red)]/20 text-[var(--neon-red)]' :
                        gear.priority === 'Essential' ? 'bg-[var(--neon-blue)]/20 text-[var(--neon-blue)]' :
                        gear.priority === 'Important' ? 'bg-[var(--neon-green)]/20 text-[var(--neon-green)]' :
                        'bg-gray-700 text-gray-300'
                      }`}>
                        {gear.priority}
                      </span>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Call to Action */}
        <motion.div
          className="text-center"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <Card className="glass-effect border-gray-700 p-8">
            <h3 className="text-3xl font-bold mb-4 futuristic-heading text-[var(--neon-green)]">
              READY FOR DEPLOYMENT?
            </h3>
            <p className="text-gray-300 mb-8 max-w-2xl mx-auto">
              Download our complete beginner's handbook and safety checklist to start your airsoft journey with confidence.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button 
                size="lg"
                className="bg-[var(--neon-green)] hover:bg-[var(--neon-green)]/80 text-black font-bold px-8 py-4 futuristic-heading"
              >
                <Download className="mr-2 h-5 w-5" />
                DOWNLOAD HANDBOOK
              </Button>
              <Button 
                variant="outline"
                size="lg"
                className="border-[var(--neon-blue)] text-[var(--neon-blue)] hover:bg-[var(--neon-blue)]/10 px-8 py-4 futuristic-heading"
              >
                FIND LOCAL FIELD
              </Button>
            </div>
          </Card>
        </motion.div>
      </div>
    </section>
  );
};

export default BeginnerGuide;