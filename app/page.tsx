'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { MapPin, Camera, Globe, ArrowRight } from 'lucide-react';

export default function Home() {
  const features = [
    {
      icon: <MapPin className="w-6 h-6" />,
      title: 'Pan-India Map',
      description: 'Zoom into cities and discover monuments, markets and festivals across India.'
    },
    {
      icon: <Camera className="w-6 h-6" />,
      title: '360° Tours',
      description: 'Immersive panoramic experiences with interactive hotspots and AI narration.'
    },
    {
      icon: <Globe className="w-6 h-6" />,
      title: '3D Explorer',
      description: 'Walk inside monuments virtually and tap on architectural elements to learn more.'
    }
  ];

  const monuments = [
    {
      name: 'Taj Mahal',
      location: 'Agra, Uttar Pradesh',
      image: 'https://images.pexels.com/photos/1603650/pexels-photo-1603650.jpeg'
    },
    {
      name: 'Red Fort',
      location: 'Delhi',
      image: 'https://images.pexels.com/photos/3581368/pexels-photo-3581368.jpeg'
    },
    {
      name: 'Gateway of India',
      location: 'Mumbai, Maharashtra',
      image: 'https://images.pexels.com/photos/3881104/pexels-photo-3881104.jpeg'
    }
  ];

  return (
    <div className="max-w-6xl mx-auto space-y-16">
      {/* Hero Section */}
      <section className="relative">
        <div className="absolute inset-0 bg-heritage-gradient rounded-xl opacity-90"></div>
        <div className="relative rounded-xl p-12 text-white shadow-2xl">
          <div className="md:flex md:items-center md:justify-between">
            <div className="flex-1">
              <motion.h1 
                initial={{ y: 20, opacity: 0 }} 
                animate={{ y: 0, opacity: 1 }} 
                transition={{ duration: 0.6 }}
                className="text-4xl md:text-6xl font-heading font-bold leading-tight"
              >
                Bharat Darshan 3D
              </motion.h1>
              <motion.p 
                initial={{ y: 20, opacity: 0 }} 
                animate={{ y: 0, opacity: 1 }} 
                transition={{ duration: 0.7, delay: 0.1 }}
                className="mt-6 max-w-2xl text-lg md:text-xl leading-relaxed"
              >
                Explore India's rich heritage, monuments, festivals and local stories through immersive 360° tours and interactive maps. Experience the incredible diversity of our culture like never before.
              </motion.p>
              <motion.div 
                initial={{ y: 20, opacity: 0 }} 
                animate={{ y: 0, opacity: 1 }} 
                transition={{ duration: 0.8, delay: 0.2 }}
                className="mt-8 flex flex-col sm:flex-row gap-4"
              >
                <Link 
                  href="/map" 
                  className="inline-flex items-center justify-center bg-white text-slate-900 px-8 py-4 rounded-lg font-semibold shadow-lg hover:shadow-xl transform hover:-translate-y-1 transition-all duration-300"
                >
                  Start Exploring <ArrowRight className="ml-2 w-5 h-5" />
                </Link>
                <Link 
                  href="/about" 
                  className="inline-flex items-center justify-center border-2 border-white text-white px-8 py-4 rounded-lg font-semibold hover:bg-white hover:text-slate-900 transition-all duration-300"
                >
                  Learn More
                </Link>
              </motion.div>
            </div>
            <motion.div 
              initial={{ x: 20, opacity: 0 }} 
              animate={{ x: 0, opacity: 1 }} 
              transition={{ duration: 0.8, delay: 0.3 }}
              className="mt-8 md:mt-0 md:w-1/2 md:ml-8"
            >
              <div className="w-full h-64 md:h-80 rounded-xl bg-white/10 border border-white/20 backdrop-blur-sm flex items-center justify-center">
                <div className="text-center">
                  <div className="text-3xl font-bold mb-4">Interactive Heritage Tours</div>
                  <div className="text-lg opacity-90">Pan-India cultural experiences brought to life</div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="space-y-12">
        <motion.div 
          initial={{ y: 20, opacity: 0 }} 
          whileInView={{ y: 0, opacity: 1 }} 
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-slate-900 mb-4">
            Discover India Like Never Before
          </h2>
          <p className="text-lg text-slate-600 max-w-3xl mx-auto">
            Our platform combines cutting-edge technology with India's timeless heritage to create immersive cultural experiences.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ y: 20, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="group"
            >
              <div className="h-full p-8 rounded-xl bg-white shadow-lg hover:shadow-xl border border-slate-100 transition-all duration-300 group-hover:-translate-y-2">
                <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-heritage-orange to-heritage-pink flex items-center justify-center text-white mb-6 group-hover:scale-110 transition-transform duration-300">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-semibold text-slate-900 mb-3">{feature.title}</h3>
                <p className="text-slate-600 leading-relaxed">{feature.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Featured Monuments */}
      <section className="space-y-12">
        <motion.div 
          initial={{ y: 20, opacity: 0 }} 
          whileInView={{ y: 0, opacity: 1 }} 
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-slate-900 mb-4">
            Featured Monuments
          </h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            Start your journey with these iconic landmarks that showcase India's architectural marvels.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {monuments.map((monument, index) => (
            <motion.div
              key={monument.name}
              initial={{ y: 20, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="group cursor-pointer"
            >
              <div className="overflow-hidden rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 group-hover:-translate-y-2">
                <div className="relative h-48 overflow-hidden">
                  <img 
                    src={monument.image} 
                    alt={monument.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
                  <div className="absolute bottom-4 left-4 text-white">
                    <h3 className="text-lg font-semibold">{monument.name}</h3>
                    <p className="text-sm opacity-90">{monument.location}</p>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div 
          initial={{ y: 20, opacity: 0 }} 
          whileInView={{ y: 0, opacity: 1 }} 
          transition={{ duration: 0.6, delay: 0.3 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <Link 
            href="/map"
            className="inline-flex items-center justify-center bg-heritage-gradient text-white px-8 py-4 rounded-lg font-semibold shadow-lg hover:shadow-xl transform hover:-translate-y-1 transition-all duration-300"
          >
            Explore All Monuments <ArrowRight className="ml-2 w-5 h-5" />
          </Link>
        </motion.div>
      </section>

      {/* CTA Section */}
      <section className="bg-white rounded-xl p-12 shadow-lg border border-slate-100">
        <motion.div 
          initial={{ y: 20, opacity: 0 }} 
          whileInView={{ y: 0, opacity: 1 }} 
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <h2 className="text-3xl font-heading font-bold text-slate-900 mb-4">
            Ready to Begin Your Journey?
          </h2>
          <p className="text-lg text-slate-600 mb-8 max-w-2xl mx-auto">
            Join thousands of cultural enthusiasts exploring India's heritage through our immersive platform.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link 
              href="/map"
              className="inline-flex items-center justify-center bg-heritage-gradient text-white px-8 py-4 rounded-lg font-semibold shadow-lg hover:shadow-xl transform hover:-translate-y-1 transition-all duration-300"
            >
              Explore Interactive Map <MapPin className="ml-2 w-5 h-5" />
            </Link>
            <Link 
              href="/tours"
              className="inline-flex items-center justify-center border-2 border-slate-300 text-slate-700 px-8 py-4 rounded-lg font-semibold hover:bg-slate-50 transition-all duration-300"
            >
              Start 360° Tour <Camera className="ml-2 w-5 h-5" />
            </Link>
          </div>
        </motion.div>
      </section>
    </div>
  );
}