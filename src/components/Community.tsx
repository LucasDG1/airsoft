import { motion } from 'motion/react';
import { Card, CardContent } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { MapPin, Calendar, Users, Trophy, Clock, Star, Target } from 'lucide-react';

const Community = () => {
  const events = [
    {
      name: 'OPERATION NIGHTFALL',
      date: 'Dec 15, 2024',
      location: 'Tactical Fields West',
      type: 'Night Operation',
      players: 120,
      duration: '8 hours',
      difficulty: 'Advanced',
      price: '$75',
      image: 'https://images.unsplash.com/photo-1726804973614-cf66e4882874?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhaXJzb2Z0JTIwdGFjdGljYWwlMjBtaWxpdGFyeSUyMHBsYXllcnMlMjBhY3Rpb258ZW58MXx8fHwxNzU4MTA2NDYzfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      featured: true
    },
    {
      name: 'URBAN WARFARE SERIES',
      date: 'Dec 22, 2024',
      location: 'CQB Arena Downtown',
      type: 'Tournament',
      players: 64,
      duration: '6 hours',
      difficulty: 'Intermediate',
      price: '$45',
      image: 'https://images.unsplash.com/photo-1627317839856-4ed32f2f25e7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtaWxpdGFyeSUyMHRyYWluaW5nJTIwZmllbGQlMjBvdXRkb29yfGVufDF8fHx8MTc1ODEwNjQ3NXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      featured: false
    },
    {
      name: 'WINTER MILSIM 2024',
      date: 'Jan 5-7, 2025',
      location: 'Mountain Base Alpha',
      type: 'MilSim',
      players: 300,
      duration: '48 hours',
      difficulty: 'Expert',
      price: '$150',
      image: 'https://images.unsplash.com/photo-1726804973614-cf66e4882874?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhaXJzb2Z0JTIwdGFjdGljYWwlMjBtaWxpdGFyeSUyMHBsYXllcnMlMjBhY3Rpb258ZW58MXx8fHwxNzU4MTA2NDYzfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      featured: true
    }
  ];

  const fields = [
    {
      name: 'Thunder Ridge Tactical',
      location: 'Colorado Springs, CO',
      rating: 4.9,
      features: ['60 Acres', 'Multiple Terrain', 'Night Vision Compatible'],
      distance: '15 miles',
      image: 'https://images.unsplash.com/photo-1627317839856-4ed32f2f25e7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtaWxpdGFyeSUyMHRyYWluaW5nJTIwZmllbGQlMjBvdXRkb29yfGVufDF8fHx8MTc1ODEwNjQ3NXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral'
    },
    {
      name: 'Urban Combat Zone',
      location: 'Phoenix, AZ',
      rating: 4.7,
      features: ['CQB Focused', 'Multi-Level', 'Indoor/Outdoor'],
      distance: '8 miles',
      image: 'https://images.unsplash.com/photo-1627317839856-4ed32f2f25e7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtaWxpdGFyeSUyMHRyYWluaW5nJTIwZmllbGQlMjBvdXRkb29yfGVufDF8fHx8MTc1ODEwNjQ3NXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral'
    },
    {
      name: 'Woodland Warriors',
      location: 'Seattle, WA',
      rating: 4.8,
      features: ['Forest Setting', 'Natural Obstacles', 'Vehicle Support'],
      distance: '22 miles',
      image: 'https://images.unsplash.com/photo-1627317839856-4ed32f2f25e7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtaWxpdGFyeSUyMHRyYWluaW5nJTIwZmllbGQlMjBvdXRkb29yfGVufDF8fHx8MTc1ODEwNjQ3NXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral'
    }
  ];

  const achievements = [
    { title: 'First Kill', icon: Target, color: 'var(--neon-blue)' },
    { title: 'Team Player', icon: Users, color: 'var(--neon-green)' },
    { title: 'Sharpshooter', icon: Star, color: 'var(--neon-red)' },
    { title: 'Mission Complete', icon: Trophy, color: 'var(--neon-purple)' }
  ];

  return (
    <section id="community" className="py-20 bg-gradient-to-b from-gray-900 to-black">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="text-5xl md:text-6xl font-bold mb-6 futuristic-heading text-[var(--neon-purple)] neon-glow">
            COMMUNITY HUB
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
            Connect with fellow operators, join epic events, and discover battlefields near you.
          </p>
        </motion.div>

        {/* Featured Events */}
        <div className="mb-20">
          <motion.div
            className="flex items-center justify-between mb-12"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h3 className="text-4xl font-bold futuristic-heading text-[var(--neon-blue)]">
              UPCOMING EVENTS
            </h3>
            <Button variant="outline" className="border-[var(--neon-blue)] text-[var(--neon-blue)] hover:bg-[var(--neon-blue)]/10 futuristic-heading">
              VIEW ALL EVENTS
            </Button>
          </motion.div>

          <div className="grid lg:grid-cols-3 gap-8">
            {events.map((event, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                viewport={{ once: true }}
                className="relative"
              >
                <Card className="glass-effect border-gray-700 overflow-hidden hover:border-[var(--neon-blue)]/50 transition-all duration-300 h-full group">
                  {event.featured && (
                    <Badge className="absolute top-4 left-4 z-10 bg-[var(--neon-red)] text-black font-bold">
                      <Star className="w-3 h-3 mr-1" />
                      FEATURED
                    </Badge>
                  )}
                  
                  <div className="relative h-48 overflow-hidden">
                    <ImageWithFallback
                      src={event.image}
                      alt={event.name}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent"></div>
                  </div>
                  
                  <CardContent className="p-6">
                    <h4 className="text-xl font-bold mb-3 futuristic-heading text-white">
                      {event.name}
                    </h4>
                    
                    <div className="space-y-3 mb-6">
                      <div className="flex items-center text-gray-300">
                        <Calendar className="w-4 h-4 mr-3 text-[var(--neon-blue)]" />
                        {event.date}
                      </div>
                      <div className="flex items-center text-gray-300">
                        <MapPin className="w-4 h-4 mr-3 text-[var(--neon-green)]" />
                        {event.location}
                      </div>
                      <div className="flex items-center text-gray-300">
                        <Users className="w-4 h-4 mr-3 text-[var(--neon-red)]" />
                        {event.players} Players
                      </div>
                      <div className="flex items-center text-gray-300">
                        <Clock className="w-4 h-4 mr-3 text-[var(--neon-purple)]" />
                        {event.duration}
                      </div>
                    </div>
                    
                    <div className="flex justify-between items-center mb-4">
                      <Badge variant="outline" className={`${
                        event.difficulty === 'Beginner' ? 'border-[var(--neon-blue)] text-[var(--neon-blue)]' :
                        event.difficulty === 'Intermediate' ? 'border-[var(--neon-green)] text-[var(--neon-green)]' :
                        event.difficulty === 'Advanced' ? 'border-[var(--neon-red)] text-[var(--neon-red)]' :
                        'border-[var(--neon-purple)] text-[var(--neon-purple)]'
                      }`}>
                        {event.difficulty}
                      </Badge>
                      <span className="text-2xl font-bold text-[var(--neon-green)] futuristic-heading">
                        {event.price}
                      </span>
                    </div>
                    
                    <Button className="w-full bg-[var(--neon-blue)] hover:bg-[var(--neon-blue)]/80 text-black font-bold futuristic-heading">
                      REGISTER NOW
                    </Button>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Local Fields */}
        <div className="mb-20">
          <motion.div
            className="flex items-center justify-between mb-12"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h3 className="text-4xl font-bold futuristic-heading text-[var(--neon-green)]">
              NEARBY FIELDS
            </h3>
            <Button variant="outline" className="border-[var(--neon-green)] text-[var(--neon-green)] hover:bg-[var(--neon-green)]/10 futuristic-heading">
              <MapPin className="mr-2 h-4 w-4" />
              FIND MORE
            </Button>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {fields.map((field, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                viewport={{ once: true }}
              >
                <Card className="glass-effect border-gray-700 overflow-hidden hover:border-[var(--neon-green)]/50 transition-all duration-300 h-full group">
                  <div className="relative h-32 overflow-hidden">
                    <ImageWithFallback
                      src={field.image}
                      alt={field.name}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                  </div>
                  
                  <CardContent className="p-6">
                    <div className="flex justify-between items-start mb-3">
                      <h4 className="text-lg font-bold futuristic-heading text-white">
                        {field.name}
                      </h4>
                      <div className="flex items-center">
                        <Star className="w-4 h-4 text-[var(--neon-green)] fill-current mr-1" />
                        <span className="text-sm text-gray-300">{field.rating}</span>
                      </div>
                    </div>
                    
                    <p className="text-gray-400 text-sm mb-4 flex items-center">
                      <MapPin className="w-3 h-3 mr-2" />
                      {field.location} • {field.distance}
                    </p>
                    
                    <div className="space-y-2">
                      {field.features.map((feature, featureIndex) => (
                        <div key={featureIndex} className="flex items-center text-sm text-gray-300">
                          <div className="w-2 h-2 bg-[var(--neon-green)] rounded-full mr-3 neon-glow"></div>
                          {feature}
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Achievement System */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <div className="text-center mb-12">
            <h3 className="text-4xl font-bold futuristic-heading text-[var(--neon-red)] mb-4">
              ACHIEVEMENT SYSTEM
            </h3>
            <p className="text-gray-300 max-w-2xl mx-auto">
              Unlock achievements, climb leaderboards, and earn recognition in the airsoft community.
            </p>
          </div>
          
          <Card className="glass-effect border-gray-700 p-8">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {achievements.map((achievement, index) => (
                <motion.div
                  key={index}
                  className="text-center group cursor-pointer"
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  whileHover={{ scale: 1.05 }}
                >
                  <div 
                    className="w-16 h-16 mx-auto mb-4 rounded-full flex items-center justify-center neon-glow group-hover:scale-110 transition-transform duration-300"
                    style={{ backgroundColor: `${achievement.color}20`, color: achievement.color }}
                  >
                    <achievement.icon className="w-8 h-8" />
                  </div>
                  <h4 className="font-bold futuristic-heading text-sm" style={{ color: achievement.color }}>
                    {achievement.title}
                  </h4>
                </motion.div>
              ))}
            </div>
            
            <div className="text-center mt-8">
              <Button 
                size="lg"
                className="bg-[var(--neon-red)] hover:bg-[var(--neon-red)]/80 text-black font-bold px-8 py-4 futuristic-heading"
              >
                <Trophy className="mr-2 h-5 w-5" />
                VIEW LEADERBOARD
              </Button>
            </div>
          </Card>
        </motion.div>
      </div>
    </section>
  );
};

export default Community;