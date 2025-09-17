import { motion } from 'motion/react';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from './ui/accordion';
import { Card, CardContent } from './ui/card';
import { Button } from './ui/button';
import { MessageCircle, Search } from 'lucide-react';
import { useState } from 'react';

const FAQ = () => {
  const [searchTerm, setSearchTerm] = useState('');

  const faqCategories = [
    {
      title: 'GETTING STARTED',
      color: 'var(--neon-blue)',
      faqs: [
        {
          question: 'What is airsoft and how does it differ from paintball?',
          answer: 'Airsoft is a tactical shooting sport where participants eliminate opponents by hitting each other with spherical plastic projectiles launched via replica air weapons. Unlike paintball, airsoft uses smaller 6mm plastic BBs, offers more realistic weapon replicas, and relies on an honor system where players call their own hits.'
        },
        {
          question: 'What equipment do I need to start playing airsoft?',
          answer: 'Essential starter equipment includes ANSI Z87.1+ rated eye protection, an airsoft gun (AEG recommended for beginners), magazines, quality BBs (0.25g or heavier), and appropriate clothing. Optional but recommended items include tactical vests, gloves, and knee pads.'
        },
        {
          question: 'How much does it cost to get started in airsoft?',
          answer: 'A basic starter setup costs around $200-400, including a decent AEG rifle ($150-250), eye protection ($25-60), magazines ($15-25 each), and BBs ($15-20). Additional gear like vests and accessories can add $100-300 to your initial investment.'
        },
        {
          question: 'Are there age restrictions for airsoft?',
          answer: 'Age restrictions vary by location and field. Most fields require players to be at least 12-14 years old, with parental consent and supervision required for minors. Some fields have separate games for younger players. Always check local laws and field rules.'
        }
      ]
    },
    {
      title: 'SAFETY & RULES',
      color: 'var(--neon-red)',
      faqs: [
        {
          question: 'What are the basic safety rules in airsoft?',
          answer: 'Core safety rules include: always wear proper eye protection, treat all airsoft guns as real firearms, never remove eye protection during games, call your hits immediately and fairly, follow FPS limits and engagement distances, and always keep weapons pointed downrange when not in use.'
        },
        {
          question: 'What does FPS mean and why does it matter?',
          answer: 'FPS (Feet Per Second) measures the velocity of your BBs. Different game types have FPS limits: typically 400 FPS for assault rifles, 450 FPS for DMRs, and 500+ FPS for sniper rifles. Higher FPS requires longer minimum engagement distances to ensure player safety.'
        },
        {
          question: 'What happens if I don\'t call my hits?',
          answer: 'Not calling hits violates the honor system that airsoft relies on. Most fields have referees who can call players out for not calling hits. Repeat offenders may face warnings, temporary removal from games, or permanent bans from fields.'
        },
        {
          question: 'Can airsoft guns cause serious injury?',
          answer: 'When proper safety equipment is used and rules are followed, serious injuries are rare. The most common injuries are minor welts or bruises. Eye injuries are the primary concern, which is why proper eye protection is absolutely mandatory at all times during play.'
        }
      ]
    },
    {
      title: 'EQUIPMENT & GEAR',
      color: 'var(--neon-green)',
      faqs: [
        {
          question: 'What type of airsoft gun should I buy first?',
          answer: 'For beginners, an AEG (Automatic Electric Gun) assault rifle is recommended. They\'re reliable, easy to maintain, provide good performance, and have readily available parts. Popular starter models include the G&G Combat Machine series and Classic Army Skirmish Line.'
        },
        {
          question: 'What weight BBs should I use?',
          answer: 'Heavier BBs provide better accuracy and range. For indoor CQB, 0.20-0.25g BBs work well. For outdoor games, use 0.25-0.28g BBs. Sniper rifles and DMRs perform best with 0.30g or heavier BBs. Never use biodegradable BBs below 0.20g weight.'
        },
        {
          question: 'How do I maintain my airsoft gun?',
          answer: 'Regular maintenance includes cleaning the barrel after each game day, checking hop-up adjustment, lubricating moving parts, checking battery connections (for AEGs), and storing the gun properly. Clean BBs and proper storage prevent most issues.'
        },
        {
          question: 'What\'s the difference between spring, gas, and electric airsoft guns?',
          answer: 'Spring guns are manual action, reliable but slow firing. Gas guns (CO2/Green Gas) offer realistic recoil and function but are affected by temperature. Electric guns (AEGs) provide consistent performance, full-auto capability, and are easiest for beginners to maintain.'
        }
      ]
    },
    {
      title: 'GAMEPLAY & EVENTS',
      color: 'var(--neon-purple)',
      faqs: [
        {
          question: 'What are the different types of airsoft games?',
          answer: 'Common game types include Team Deathmatch (eliminate all opponents), Capture the Flag, Domination (control multiple points), King of the Hill, and MilSim operations. Each has different objectives, duration, and complexity levels suitable for various skill levels.'
        },
        {
          question: 'What is MilSim and is it for beginners?',
          answer: 'MilSim (Military Simulation) events focus on realistic military scenarios with authentic gear requirements, chain of command, and extended gameplay (4-48+ hours). While some welcome beginners, most MilSim events are better suited for experienced players with proper gear.'
        },
        {
          question: 'How do I find airsoft fields and events near me?',
          answer: 'Use online resources like AirsoftC3, Facebook groups, and Google searches for "airsoft fields near me." Many fields have websites with event calendars. Start with local indoor CQB fields or outdoor fields that offer rental equipment and beginner-friendly games.'
        },
        {
          question: 'What should I expect at my first airsoft game?',
          answer: 'Arrive early for safety briefing and chronograph testing. Expect a mix of experienced and new players. Games typically last 15-45 minutes with breaks between. Most fields offer equipment rentals. Don\'t worry about tactical knowledge initially - focus on safety and having fun.'
        }
      ]
    }
  ];

  const filteredFAQs = faqCategories.map(category => ({
    ...category,
    faqs: category.faqs.filter(faq => 
      faq.question.toLowerCase().includes(searchTerm.toLowerCase()) ||
      faq.answer.toLowerCase().includes(searchTerm.toLowerCase())
    )
  })).filter(category => category.faqs.length > 0);

  return (
    <section id="faq" className="py-20 bg-gradient-to-b from-black to-gray-900">
      <div className="max-w-4xl mx-auto px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="text-5xl md:text-6xl font-bold mb-6 futuristic-heading text-[var(--neon-blue)] neon-glow">
            INTEL BRIEFING
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
            Get answers to the most frequently asked questions about airsoft tactics, equipment, and gameplay.
          </p>
        </motion.div>

        {/* Search */}
        <motion.div
          className="mb-12"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <div className="relative">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input
              type="text"
              placeholder="Search questions..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-12 pr-4 py-4 bg-gray-800/50 border border-gray-700 rounded-lg text-white placeholder-gray-400 focus:border-[var(--neon-blue)] focus:outline-none focus:ring-1 focus:ring-[var(--neon-blue)] transition-colors duration-300"
            />
          </div>
        </motion.div>

        {/* FAQ Categories */}
        <div className="space-y-12">
          {filteredFAQs.map((category, categoryIndex) => (
            <motion.div
              key={categoryIndex}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: categoryIndex * 0.2 }}
              viewport={{ once: true }}
            >
              <h3 
                className="text-3xl font-bold mb-8 futuristic-heading text-center"
                style={{ color: category.color }}
              >
                {category.title}
              </h3>
              
              <Card className="glass-effect border-gray-700">
                <CardContent className="p-6">
                  <Accordion type="single" collapsible className="space-y-4">
                    {category.faqs.map((faq, faqIndex) => (
                      <AccordionItem 
                        key={faqIndex} 
                        value={`${categoryIndex}-${faqIndex}`}
                        className="border-gray-700"
                      >
                        <AccordionTrigger 
                          className="text-left hover:text-[var(--neon-blue)] transition-colors duration-300 futuristic-heading"
                        >
                          <motion.div
                            whileHover={{ x: 5 }}
                            transition={{ duration: 0.2 }}
                          >
                            {faq.question}
                          </motion.div>
                        </AccordionTrigger>
                        <AccordionContent className="text-gray-300 leading-relaxed pt-4">
                          <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ duration: 0.3 }}
                          >
                            {faq.answer}
                          </motion.div>
                        </AccordionContent>
                      </AccordionItem>
                    ))}
                  </Accordion>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* No Results */}
        {searchTerm && filteredFAQs.length === 0 && (
          <motion.div
            className="text-center py-12"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
          >
            <div className="text-gray-400 mb-4">
              No questions found matching "{searchTerm}"
            </div>
            <Button 
              onClick={() => setSearchTerm('')}
              variant="outline"
              className="border-[var(--neon-blue)] text-[var(--neon-blue)] hover:bg-[var(--neon-blue)]/10"
            >
              Clear Search
            </Button>
          </motion.div>
        )}

        {/* Contact Support */}
        <motion.div
          className="mt-16 text-center"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <Card className="glass-effect border-gray-700 p-8">
            <h3 className="text-3xl font-bold mb-4 futuristic-heading text-[var(--neon-green)]">
              NEED MORE INTEL?
            </h3>
            <p className="text-gray-300 mb-6 max-w-2xl mx-auto">
              Can't find the answer you're looking for? Our tactical support team is standing by to assist with any questions about airsoft equipment, gameplay, or events.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button 
                size="lg"
                className="bg-[var(--neon-green)] hover:bg-[var(--neon-green)]/80 text-black font-bold px-8 py-4 futuristic-heading"
              >
                <MessageCircle className="mr-2 h-5 w-5" />
                CONTACT SUPPORT
              </Button>
              <Button 
                variant="outline"
                size="lg"
                className="border-[var(--neon-blue)] text-[var(--neon-blue)] hover:bg-[var(--neon-blue)]/10 px-8 py-4 futuristic-heading"
              >
                JOIN COMMUNITY
              </Button>
            </div>
          </Card>
        </motion.div>

        {/* Quick Stats */}
        <motion.div
          className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-16"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          {[
            { number: '50+', label: 'QUESTIONS', color: 'var(--neon-blue)' },
            { number: '24/7', label: 'SUPPORT', color: 'var(--neon-green)' },
            { number: '1000+', label: 'PLAYERS HELPED', color: 'var(--neon-red)' },
            { number: '4.9', label: 'SATISFACTION', color: 'var(--neon-purple)' }
          ].map((stat, index) => (
            <motion.div
              key={index}
              className="text-center glass-effect p-4 rounded-lg"
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.3 }}
            >
              <div 
                className="text-2xl md:text-3xl font-bold mb-1 futuristic-heading neon-glow"
                style={{ color: stat.color }}
              >
                {stat.number}
              </div>
              <div className="text-gray-400 futuristic-heading text-xs">
                {stat.label}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default FAQ;