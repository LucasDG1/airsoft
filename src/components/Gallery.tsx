import { motion } from 'motion/react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { Card } from './ui/card';
import { Button } from './ui/button';
import { Play, Image, Video, Award } from 'lucide-react';
import { useState } from 'react';

const Gallery = () => {
  const [activeCategory, setActiveCategory] = useState('all');

  const categories = [
    { id: 'all', name: 'ALL MEDIA', icon: Image },
    { id: 'photos', name: 'PHOTOS', icon: Image },
    { id: 'videos', name: 'VIDEOS', icon: Video },
    { id: 'events', name: 'EVENTS', icon: Award }
  ];

  const galleryItems = [
    {
      type: 'photo',
      category: 'photos',
      title: 'Urban Combat Training',
      description: 'Intense CQB action in urban environment',
      image: 'https://images.unsplash.com/photo-1726804973614-cf66e4882874?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhaXJzb2Z0JTIwdGFjdGljYWwlMjBtaWxpdGFyeSUyMHBsYXllcnMlMjBhY3Rpb258ZW58MXx8fHwxNzU4MTA2NDYzfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      featured: true
    },
    {
      type: 'video',
      category: 'videos',
      title: 'Tactical Movement Drill',
      description: 'Professional team coordination showcase',
      image: 'https://images.unsplash.com/photo-1627317839856-4ed32f2f25e7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtaWxpdGFyeSUyMHRyYWluaW5nJTIwZmllbGQlMjBvdXRkb29yfGVufDF8fHx8MTc1ODEwNjQ3NXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      duration: '3:42',
      featured: false
    },
    {
      type: 'photo',
      category: 'events',
      title: 'Operation Nightfall 2024',
      description: 'Epic night operation with 200+ players',
      image: 'https://images.unsplash.com/photo-1726804973614-cf66e4882874?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhaXJzb2Z0JTIwdGFjdGljYWwlMjBtaWxpdGFyeSUyMHBsYXllcnMlMjBhY3Rpb258ZW58MXx8fHwxNzU4MTA2NDYzfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      featured: true
    },
    {
      type: 'photo',
      category: 'photos',
      title: 'Woodland Tactics',
      description: 'Forest engagement strategies',
      image: 'https://images.unsplash.com/photo-1627317839856-4ed32f2f25e7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtaWxpdGFyeSUyMHRyYWluaW5nJTIwZmllbGQlMjBvdXRkb29yfGVufDF8fHx8MTc1ODEwNjQ3NXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      featured: false
    },
    {
      type: 'video',
      category: 'videos',
      title: 'Sniper Compilation',
      description: 'Long-range precision shots',
      image: 'https://images.unsplash.com/photo-1661577804141-6f0180f82373?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtaWxpdGFyeSUyMHN0cmF0ZWd5JTIwdGFjdGljYWwlMjBtYXB8ZW58MXx8fHwxNzU4MTA2NDcwfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      duration: '5:18',
      featured: false
    },
    {
      type: 'photo',
      category: 'events',
      title: 'MilSim West Event',
      description: 'Authentic military simulation',
      image: 'https://images.unsplash.com/photo-1726804973614-cf66e4882874?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhaXJzb2Z0JTIwdGFjdGljYWwlMjBtaWxpdGFyeSUyMHBsYXllcnMlMjBhY3Rpb258ZW58MXx8fHwxNzU4MTA2NDYzfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      featured: false
    },
    {
      type: 'photo',
      category: 'photos',
      title: 'Equipment Showcase',
      description: 'Latest tactical gear and weapons',
      image: 'https://images.unsplash.com/photo-1641810635290-04b9dbd21a21?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0YWN0aWNhbCUyMGdlYXIlMjBlcXVpcG1lbnQlMjBtaWxpdGFyeXxlbnwxfHx8fDE3NTgxMDY0Njd8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      featured: false
    },
    {
      type: 'video',
      category: 'videos',
      title: 'Team Breach Training',
      description: 'Room clearing techniques',
      image: 'https://images.unsplash.com/photo-1627317839856-4ed32f2f25e7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtaWxpdGFyeSUyMHRyYWluaW5nJTIwZmllbGQlMjBvdXRkb29yfGVufDF8fHx8MTc1ODEwNjQ3NXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      duration: '2:15',
      featured: false
    },
    {
      type: 'photo',
      category: 'events',
      title: 'Championship Finals',
      description: 'Regional tournament highlights',
      image: 'https://images.unsplash.com/photo-1726804973614-cf66e4882874?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhaXJzb2Z0JTIwdGFjdGljYWwlMjBtaWxpdGFyeSUyMHBsYXllcnMlMjBhY3Rpb258ZW58MXx8fHwxNzU4MTA2NDYzfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      featured: true
    }
  ];

  const filteredItems = activeCategory === 'all' 
    ? galleryItems 
    : galleryItems.filter(item => item.category === activeCategory);

  return (
    <section id="gallery" className="py-20 bg-gradient-to-b from-gray-900 to-black">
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
            COMBAT GALLERY
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
            Witness the intensity and precision of airsoft tactical warfare through our curated collection of photos and videos.
          </p>
        </motion.div>

        {/* Category Filter */}
        <motion.div
          className="flex flex-wrap justify-center gap-4 mb-12"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          {categories.map((category) => (
            <motion.button
              key={category.id}
              onClick={() => setActiveCategory(category.id)}
              className={`flex items-center px-6 py-3 rounded-lg font-bold futuristic-heading transition-all duration-300 ${
                activeCategory === category.id
                  ? 'bg-[var(--neon-blue)] text-black neon-glow'
                  : 'glass-effect text-gray-300 hover:text-[var(--neon-blue)] hover:border-[var(--neon-blue)]/50'
              }`}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <category.icon className="w-4 h-4 mr-2" />
              {category.name}
            </motion.button>
          ))}
        </motion.div>

        {/* Gallery Grid */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16"
          layout
        >
          {filteredItems.map((item, index) => (
            <motion.div
              key={`${item.title}-${index}`}
              layout
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className={`relative group cursor-pointer ${
                item.featured ? 'lg:col-span-2 lg:row-span-2' : ''
              }`}
            >
              <Card className="glass-effect border-gray-700 overflow-hidden hover:border-[var(--neon-blue)]/50 transition-all duration-300 h-full">
                <div className={`relative overflow-hidden ${
                  item.featured ? 'h-96' : 'h-64'
                }`}>
                  {/* Image */}
                  <ImageWithFallback
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  
                  {/* Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-60 group-hover:opacity-80 transition-opacity duration-300"></div>
                  
                  {/* Video Play Button */}
                  {item.type === 'video' && (
                    <motion.div
                      className="absolute inset-0 flex items-center justify-center"
                      initial={{ scale: 0.8, opacity: 0.8 }}
                      whileHover={{ scale: 1, opacity: 1 }}
                      transition={{ duration: 0.3 }}
                    >
                      <div className="w-16 h-16 bg-[var(--neon-red)]/80 rounded-full flex items-center justify-center neon-glow">
                        <Play className="w-8 h-8 text-white ml-1" />
                      </div>
                    </motion.div>
                  )}
                  
                  {/* Featured Badge */}
                  {item.featured && (
                    <div className="absolute top-4 left-4 bg-[var(--neon-red)] text-black px-3 py-1 rounded-full text-xs font-bold futuristic-heading">
                      FEATURED
                    </div>
                  )}
                  
                  {/* Video Duration */}
                  {item.duration && (
                    <div className="absolute top-4 right-4 bg-black/80 text-white px-2 py-1 rounded text-xs font-bold">
                      {item.duration}
                    </div>
                  )}
                  
                  {/* Content */}
                  <div className="absolute bottom-0 left-0 right-0 p-6">
                    <h3 className={`font-bold mb-2 futuristic-heading text-white ${
                      item.featured ? 'text-2xl' : 'text-lg'
                    }`}>
                      {item.title}
                    </h3>
                    <p className={`text-gray-300 ${
                      item.featured ? 'text-base' : 'text-sm'
                    }`}>
                      {item.description}
                    </p>
                  </div>
                  
                  {/* Hologram Effect */}
                  <div className="absolute inset-0 hologram-effect opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                </div>
              </Card>
            </motion.div>
          ))}
        </motion.div>

        {/* Load More */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <Button 
            size="lg"
            variant="outline"
            className="border-[var(--neon-blue)] text-[var(--neon-blue)] hover:bg-[var(--neon-blue)]/10 px-8 py-4 futuristic-heading"
          >
            LOAD MORE CONTENT
          </Button>
        </motion.div>

        {/* Statistics */}
        <motion.div
          className="grid grid-cols-2 md:grid-cols-4 gap-8"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          {[
            { number: '500+', label: 'PHOTOS', color: 'var(--neon-blue)' },
            { number: '150+', label: 'VIDEOS', color: 'var(--neon-green)' },
            { number: '50+', label: 'EVENTS', color: 'var(--neon-red)' },
            { number: '1M+', label: 'VIEWS', color: 'var(--neon-purple)' }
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

        {/* Call to Action */}
        <motion.div
          className="text-center mt-16"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <Card className="glass-effect border-gray-700 p-8">
            <h3 className="text-3xl font-bold mb-4 futuristic-heading text-[var(--neon-green)]">
              SUBMIT YOUR CONTENT
            </h3>
            <p className="text-gray-300 mb-6 max-w-2xl mx-auto">
              Share your epic airsoft moments with the community. Send us your best photos and videos for a chance to be featured.
            </p>
            <Button 
              size="lg"
              className="bg-[var(--neon-green)] hover:bg-[var(--neon-green)]/80 text-black font-bold px-8 py-4 futuristic-heading"
            >
              <Image className="mr-2 h-5 w-5" />
              SUBMIT CONTENT
            </Button>
          </Card>
        </motion.div>
      </div>
    </section>
  );
};

export default Gallery;