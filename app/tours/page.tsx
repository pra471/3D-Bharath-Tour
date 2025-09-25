'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Search, Filter, Camera, Clock, Star } from 'lucide-react';
import MonumentCard from '@/components/MonumentCard';

export default function ToursPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedType, setSelectedType] = useState('all');

  const monuments = [
    {
      id: 'taj-mahal',
      name: 'Taj Mahal',
      location: 'Agra, Uttar Pradesh',
      image: 'https://images.pexels.com/photos/1603650/pexels-photo-1603650.jpeg',
      type: 'UNESCO World Heritage',
      description: 'Experience the eternal symbol of love through our immersive 360° tour. Walk through the gardens, explore the main mausoleum, and witness the changing colors of this marble masterpiece.'
    },
    {
      id: 'qutub-minar',
      name: 'Qutub Minar',
      location: 'Delhi',
      image: 'https://images.pexels.com/photos/3581368/pexels-photo-3581368.jpeg',
      type: 'UNESCO World Heritage',
      description: 'Discover the tallest brick minaret in the world. Our virtual tour takes you through the complex, showcasing intricate Islamic architecture and historical inscriptions.'
    },
    {
      id: 'gateway-of-india',
      name: 'Gateway of India',
      location: 'Mumbai, Maharashtra',
      image: 'https://images.pexels.com/photos/3881104/pexels-photo-3881104.jpeg',
      type: 'Historic Monument',
      description: 'Stand at the symbolic gateway that welcomed visitors to India. Explore the Indo-Saracenic architecture and learn about its historical significance through our interactive tour.'
    },
    {
      id: 'hampi-virupaksha',
      name: 'Virupaksha Temple',
      location: 'Hampi, Karnataka',
      image: 'https://images.pexels.com/photos/3217911/pexels-photo-3217911.jpeg',
      type: 'UNESCO World Heritage',
      description: 'Journey through the ruins of the Vijayanagara Empire. Our 360° tour reveals the grandeur of this ancient temple complex and its surrounding archaeological wonders.'
    },
    {
      id: 'khajuraho',
      name: 'Khajuraho Temples',
      location: 'Madhya Pradesh',
      image: 'https://images.pexels.com/photos/3498354/pexels-photo-3498354.jpeg',
      type: 'UNESCO World Heritage',
      description: 'Explore the exquisite temple sculptures that showcase medieval Indian art. Our virtual tour provides detailed views of the intricate carvings and architectural brilliance.'
    },
    {
      id: 'red-fort',
      name: 'Red Fort',
      location: 'Delhi',
      image: 'https://images.pexels.com/photos/789750/pexels-photo-789750.jpeg',
      type: 'UNESCO World Heritage',
      description: 'Walk through the corridors of Mughal power. Experience the grandeur of the Red Fort with our immersive tour featuring the Diwan-i-Aam, Diwan-i-Khas, and royal gardens.'
    }
  ];

  const monumentTypes = ['all', 'UNESCO World Heritage', 'Historic Monument', 'Religious Site', 'Archaeological Site'];

  const filteredMonuments = monuments.filter(monument => {
    const matchesSearch = monument.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         monument.location.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesType = selectedType === 'all' || monument.type === selectedType;
    return matchesSearch && matchesType;
  });

  return (
    <div className="max-w-6xl mx-auto space-y-8">
      {/* Header */}
      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6 }}
        className="text-center"
      >
        <h1 className="text-4xl md:text-5xl font-heading font-bold text-slate-900 mb-4">
          Immersive 360° Tours
        </h1>
        <p className="text-lg text-slate-600 max-w-3xl mx-auto">
          Step inside India's most magnificent monuments and heritage sites from the comfort of your home. Our virtual tours offer detailed exploration with interactive hotspots and rich historical context.
        </p>
      </motion.div>

      {/* Stats */}
      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.1 }}
        className="grid grid-cols-1 md:grid-cols-3 gap-6"
      >
        <div className="text-center p-6 bg-white rounded-xl shadow-lg border border-slate-100">
          <div className="w-12 h-12 bg-heritage-gradient rounded-full flex items-center justify-center mx-auto mb-3">
            <Camera className="w-6 h-6 text-white" />
          </div>
          <div className="text-2xl font-bold text-slate-900 mb-1">{monuments.length}+</div>
          <div className="text-slate-600">Virtual Tours</div>
        </div>
        <div className="text-center p-6 bg-white rounded-xl shadow-lg border border-slate-100">
          <div className="w-12 h-12 bg-heritage-gradient rounded-full flex items-center justify-center mx-auto mb-3">
            <Clock className="w-6 h-6 text-white" />
          </div>
          <div className="text-2xl font-bold text-slate-900 mb-1">5-10</div>
          <div className="text-slate-600">Minutes Each</div>
        </div>
        <div className="text-center p-6 bg-white rounded-xl shadow-lg border border-slate-100">
          <div className="w-12 h-12 bg-heritage-gradient rounded-full flex items-center justify-center mx-auto mb-3">
            <Star className="w-6 h-6 text-white" />
          </div>
          <div className="text-2xl font-bold text-slate-900 mb-1">4.8</div>
          <div className="text-slate-600">Average Rating</div>
        </div>
      </motion.div>

      {/* Filters */}
      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.2 }}
        className="bg-white rounded-xl p-6 shadow-lg border border-slate-100"
      >
        <div className="flex flex-col md:flex-row gap-4">
          {/* Search */}
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 w-5 h-5" />
            <input
              type="text"
              placeholder="Search virtual tours..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-3 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-heritage-pink/20 focus:border-heritage-pink transition-colors duration-200"
            />
          </div>

          {/* Filter by Type */}
          <div className="relative">
            <Filter className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 w-5 h-5" />
            <select
              value={selectedType}
              onChange={(e) => setSelectedType(e.target.value)}
              className="pl-10 pr-8 py-3 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-heritage-pink/20 focus:border-heritage-pink transition-colors duration-200 bg-white appearance-none cursor-pointer min-w-[200px]"
            >
              {monumentTypes.map(type => (
                <option key={type} value={type}>
                  {type === 'all' ? 'All Types' : type}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Results count */}
        <div className="mt-4 flex items-center justify-between text-sm text-slate-600">
          <div className="flex items-center">
            <Camera className="w-4 h-4 mr-2" />
            {filteredMonuments.length} tours available
          </div>
          {(searchTerm || selectedType !== 'all') && (
            <button
              onClick={() => {
                setSearchTerm('');
                setSelectedType('all');
              }}
              className="text-heritage-pink hover:text-heritage-purple transition-colors duration-200"
            >
              Clear filters
            </button>
          )}
        </div>
      </motion.div>

      {/* Tours Grid */}
      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.3 }}
      >
        {filteredMonuments.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredMonuments.map((monument, index) => (
              <MonumentCard key={monument.id} monument={monument} index={index} />
            ))}
          </div>
        ) : (
          <div className="text-center py-12 bg-white rounded-xl shadow-lg border border-slate-100">
            <Camera className="w-16 h-16 mx-auto mb-4 text-slate-300" />
            <h3 className="text-xl font-semibold text-slate-900 mb-2">No tours found</h3>
            <p className="text-slate-600">Try adjusting your search or filter criteria.</p>
          </div>
        )}
      </motion.div>

      {/* CTA Section */}
      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.4 }}
        className="bg-heritage-gradient rounded-xl p-8 md:p-12 text-white text-center"
      >
        <h2 className="text-3xl font-heading font-bold mb-4">
          Experience India's Heritage Like Never Before
        </h2>
        <p className="text-lg mb-6 opacity-90 max-w-2xl mx-auto">
          Our virtual tours use cutting-edge technology to bring you closer to India's architectural marvels and cultural treasures.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button className="bg-white text-slate-900 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors duration-200">
            Start Free Trial
          </button>
          <button className="border-2 border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-slate-900 transition-colors duration-200">
            Learn More
          </button>
        </div>
      </motion.div>
    </div>
  );
}