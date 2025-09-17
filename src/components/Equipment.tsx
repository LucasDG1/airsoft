import { motion } from 'motion/react';
import { Card, CardContent } from './ui/card';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { Star, ShoppingCart, Zap } from 'lucide-react';

const Equipment = () => {
  const categories = [
    {
      title: 'PRIMARY WEAPONS',
      items: [
        {
          name: 'AEG Assault Rifle',
          price: '$299',
          rating: 4.8,
          features: ['Electric Blowback', '450 FPS', 'Metal Gearbox'],
          image: 'https://images.unsplash.com/photo-1641810635290-04b9dbd21a21?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0YWN0aWNhbCUyMGdlYXIlMjBlcXVpcG1lbnQlMjBtaWxpdGFyeXxlbnwxfHx8fDE3NTgxMDY0Njd8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
          popular: true
        },
        {
          name: 'Gas Sniper Rifle',
          price: '$599',
          rating: 4.9,
          features: ['Bolt Action', '500 FPS', 'Adjustable Hop-up'],
          image: 'https://images.unsplash.com/photo-1641810635290-04b9dbd21a21?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0YWN0aWNhbCUyMGdlYXIlMjBlcXVpcG1lbnQlMjBtaWxpdGFyeXxlbnwxfHx8fDE3NTgxMDY0Njd8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
          popular: false
        },
        {
          name: 'Compact SMG',
          price: '$199',
          rating: 4.6,
          features: ['High ROF', '380 FPS', 'Lightweight'],
          image: 'https://images.unsplash.com/photo-1641810635290-04b9dbd21a21?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0YWN0aWNhbCUyMGdlYXIlMjBlcXVpcG1lbnQlMjBtaWxpdGFyeXxlbnwxfHx8fDE3NTgxMDY0Njd8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
          popular: false
        }
      ]
    },
    {
      title: 'PROTECTIVE GEAR',
      items: [
        {
          name: 'Tactical Vest',
          price: '$89',
          rating: 4.7,
          features: ['MOLLE System', 'Adjustable', 'Multiple Pouches'],
          image: 'https://images.unsplash.com/photo-1641810635290-04b9dbd21a21?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0YWN0aWNhbCUyMGdlYXIlMjBlcXVpcG1lbnQlMjBtaWxpdGFyeXxlbnwxfHx8fDE3NTgxMDY0Njd8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
          popular: true
        },
        {
          name: 'Full Face Mask',
          price: '$45',
          rating: 4.9,
          features: ['Anti-Fog', 'Full Protection', 'Comfortable Fit'],
          image: 'https://images.unsplash.com/photo-1641810635290-04b9dbd21a21?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0YWN0aWNhbCUyMGdlYXIlMjBlcXVpcG1lbnQlMjBtaWxpdGFyeXxlbnwxfHx8fDE3NTgxMDY0Njd8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
          popular: false
        },
        {
          name: 'Tactical Helmet',
          price: '$129',
          rating: 4.5,
          features: ['NVG Mount', 'Rail System', 'Lightweight'],
          image: 'https://images.unsplash.com/photo-1641810635290-04b9dbd21a21?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0YWN0aWNhbCUyMGdlYXIlMjBlcXVpcG1lbnQlMjBtaWxpdGFyeXxlbnwxfHx8fDE3NTgxMDY0Njd8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
          popular: false
        }
      ]
    }
  ];

  return (
    <section id="equipment" className="py-20 bg-gradient-to-b from-gray-900 to-black">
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
            GEAR SHOWCASE
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
            Discover cutting-edge airsoft equipment designed for tactical superiority and maximum performance on the battlefield.
          </p>
        </motion.div>

        {/* Equipment Categories */}
        {categories.map((category, categoryIndex) => (
          <motion.div
            key={categoryIndex}
            className="mb-16"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: categoryIndex * 0.2 }}
            viewport={{ once: true }}
          >
            <h3 className="text-3xl font-bold mb-8 futuristic-heading text-[var(--neon-blue)]">
              {category.title}
            </h3>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {category.items.map((item, itemIndex) => (
                <motion.div
                  key={itemIndex}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: itemIndex * 0.1 }}
                  viewport={{ once: true }}
                  whileHover={{ y: -5 }}
                >
                  <Card className="glass-effect border-gray-700 overflow-hidden group hover:border-[var(--neon-blue)]/50 transition-all duration-300 h-full">
                    <div className="relative overflow-hidden">
                      {item.popular && (
                        <Badge className="absolute top-4 left-4 z-10 bg-[var(--neon-red)] text-black font-bold">
                          <Zap className="w-3 h-3 mr-1" />
                          POPULAR
                        </Badge>
                      )}
                      
                      <div className="relative h-48 overflow-hidden">
                        <ImageWithFallback
                          src={item.image}
                          alt={item.name}
                          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                      </div>

                      {/* Hologram effect overlay */}
                      <div className="absolute inset-0 hologram-effect opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                    </div>
                    
                    <CardContent className="p-6">
                      <div className="flex justify-between items-start mb-4">
                        <h4 className="text-xl font-bold futuristic-heading text-white">
                          {item.name}
                        </h4>
                        <span className="text-2xl font-bold text-[var(--neon-green)] futuristic-heading">
                          {item.price}
                        </span>
                      </div>
                      
                      <div className="flex items-center mb-4">
                        <div className="flex items-center space-x-1">
                          {[...Array(5)].map((_, i) => (
                            <Star
                              key={i}
                              className={`w-4 h-4 ${
                                i < Math.floor(item.rating) 
                                  ? 'text-[var(--neon-green)] fill-current' 
                                  : 'text-gray-600'
                              }`}
                            />
                          ))}
                        </div>
                        <span className="ml-2 text-sm text-gray-400">
                          {item.rating}
                        </span>
                      </div>
                      
                      <div className="space-y-2 mb-6">
                        {item.features.map((feature, featureIndex) => (
                          <div
                            key={featureIndex}
                            className="flex items-center text-sm text-gray-300"
                          >
                            <div className="w-2 h-2 bg-[var(--neon-blue)] rounded-full mr-3 neon-glow"></div>
                            {feature}
                          </div>
                        ))}
                      </div>
                      
                      <Button 
                        className="w-full bg-[var(--neon-blue)] hover:bg-[var(--neon-blue)]/80 text-black font-bold futuristic-heading group"
                      >
                        <ShoppingCart className="mr-2 h-4 w-4" />
                        ADD TO LOADOUT
                        <motion.div
                          className="ml-2"
                          animate={{ x: [0, 3, 0] }}
                          transition={{ duration: 1.5, repeat: Infinity }}
                        >
                          →
                        </motion.div>
                      </Button>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </motion.div>
        ))}

        {/* Call to Action */}
        <motion.div
          className="text-center mt-16"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <div className="glass-effect p-8 rounded-lg border border-gray-700">
            <h3 className="text-3xl font-bold mb-4 futuristic-heading text-[var(--neon-green)]">
              NEED CUSTOM LOADOUT?
            </h3>
            <p className="text-gray-300 mb-6 max-w-2xl mx-auto">
              Our tactical specialists can help you build the perfect loadout for your playstyle and budget.
            </p>
            <Button 
              size="lg"
              className="bg-[var(--neon-green)] hover:bg-[var(--neon-green)]/80 text-black font-bold px-8 py-4 futuristic-heading"
            >
              CONTACT SPECIALIST
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Equipment;