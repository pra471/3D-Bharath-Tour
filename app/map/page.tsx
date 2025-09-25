'use client';

import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import Map, { Monument } from '@/components/Map';
import { Search, Filter, MapPin, Loader2 } from 'lucide-react';

export default function MapPage() {
  const [monuments, setMonuments] = useState<Monument[]>([]);
  const [filteredMonuments, setFilteredMonuments] = useState<Monument[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedType, setSelectedType] = useState('all');
  const [isLoading, setIsLoading] = useState(true);

  const monumentTypes = ['all', 'UNESCO World Heritage', 'Historic Monument', 'Religious Site', 'Archaeological Site'];

  useEffect(() => {
    const fetchMonuments = async () => {
      try {
        // Simulate API call with static data
        const monumentData: Monument[] = [
          { id: 'taj-mahal', name: 'Taj Mahal', lat: 27.1751, lng: 78.0421, state: 'Uttar Pradesh', type: 'UNESCO World Heritage' },
          { id: 'qutub-minar', name: 'Qutub Minar', lat: 28.5245, lng: 77.1855, state: 'Delhi', type: 'UNESCO World Heritage' },
          { id: 'gateway-of-india', name: 'Gateway of India', lat: 18.9219, lng: 72.8347, state: 'Maharashtra', type: 'Historic Monument' },
          { id: 'hampi-virupaksha', name: 'Virupaksha Temple', lat: 15.3350, lng: 76.4600, state: 'Karnataka', type: 'UNESCO World Heritage' },
          { id: 'khajuraho', name: 'Khajuraho Temples', lat: 24.8318, lng: 79.9199, state: 'Madhya Pradesh', type: 'UNESCO World Heritage' },
          { id: 'ajanta-caves', name: 'Ajanta Caves', lat: 20.5519, lng: 75.7033, state: 'Maharashtra', type: 'UNESCO World Heritage' },
          { id: 'ellora-caves', name: 'Ellora Caves', lat: 20.0269, lng: 75.1777, state: 'Maharashtra', type: 'UNESCO World Heritage' },
          { id: 'red-fort', name: 'Red Fort', lat: 28.6562, lng: 77.2410, state: 'Delhi', type: 'UNESCO World Heritage' },
          { id: 'fatehpur-sikri', name: 'Fatehpur Sikri', lat: 27.0937, lng: 77.6615, state: 'Uttar Pradesh', type: 'UNESCO World Heritage' },
          { id: 'konark-temple', name: 'Sun Temple, Konark', lat: 19.8876, lng: 86.0943, state: 'Odisha', type: 'UNESCO World Heritage' }
        ];

        setMonuments(monumentData);
        setFilteredMonuments(monumentData);
        setIsLoading(false);
      } catch (error) {
        console.error('Error fetching monuments:', error);
        setIsLoading(false);
      }
    };

    fetchMonuments();
  }, []);

  useEffect(() => {
    let filtered = monuments;

    // Filter by search term
    if (searchTerm) {
      filtered = filtered.filter(monument =>
        monument.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        monument.state.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    // Filter by type
    if (selectedType !== 'all') {
      filtered = filtered.filter(monument => monument.type === selectedType);
    }

    setFilteredMonuments(filtered);
  }, [monuments, searchTerm, selectedType]);

  return (
    <div className="max-w-6xl mx-auto space-y-8">
      {/* Header */}
      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6 }}
        className="text-center"
      >
        <h1 className="text-4xl font-heading font-bold text-slate-900 mb-4">
          Explore India's Heritage Map
        </h1>
        <p className="text-lg text-slate-600 max-w-3xl mx-auto">
          Discover India's incredible cultural heritage through our interactive map. Click on any monument to explore detailed information and immersive 360° tours.
        </p>
      </motion.div>

      {/* Filters */}
      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.1 }}
        className="bg-white rounded-xl p-6 shadow-lg border border-slate-100"
      >
        <div className="flex flex-col md:flex-row gap-4">
          {/* Search */}
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 w-5 h-5" />
            <input
              type="text"
              placeholder="Search monuments or states..."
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
            <MapPin className="w-4 h-4 mr-2" />
            Showing {filteredMonuments.length} of {monuments.length} monuments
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

      {/* Map */}
      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.2 }}
      >
        {isLoading ? (
          <div className="w-full h-[70vh] rounded-lg bg-slate-100 flex items-center justify-center">
            <div className="text-center">
              <Loader2 className="w-8 h-8 animate-spin mx-auto mb-4 text-slate-500" />
              <p className="text-slate-600">Loading heritage sites...</p>
            </div>
          </div>
        ) : (
          <Map monuments={filteredMonuments} />
        )}
      </motion.div>

      {/* Monument List */}
      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.3 }}
        className="bg-white rounded-xl p-6 shadow-lg border border-slate-100"
      >
        <h2 className="text-2xl font-semibold text-slate-900 mb-6">Featured Monuments</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredMonuments.slice(0, 6).map((monument) => (
            <div key={monument.id} className="p-4 border border-slate-100 rounded-lg hover:bg-slate-50 transition-colors duration-200">
              <h3 className="font-semibold text-slate-900">{monument.name}</h3>
              <p className="text-sm text-slate-600 mt-1">{monument.state}</p>
              <div className="mt-2">
                <span className="inline-block px-2 py-1 bg-heritage-gradient text-white text-xs rounded-full">
                  {monument.type}
                </span>
              </div>
            </div>
          ))}
        </div>
        {filteredMonuments.length > 6 && (
          <div className="mt-6 text-center">
            <p className="text-slate-600">
              and {filteredMonuments.length - 6} more monuments...
            </p>
          </div>
        )}
      </motion.div>
    </div>
  );
}