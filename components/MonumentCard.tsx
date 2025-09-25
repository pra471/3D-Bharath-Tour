'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { MapPin, Camera, Clock } from 'lucide-react';

interface Monument {
  id: string;
  name: string;
  location: string;
  image: string;
  type: string;
  description: string;
}

interface MonumentCardProps {
  monument: Monument;
  index: number;
}

export default function MonumentCard({ monument, index }: MonumentCardProps) {
  return (
    <motion.div
      initial={{ y: 20, opacity: 0 }}
      whileInView={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      viewport={{ once: true }}
      className="group h-full"
    >
      <Link href={`/monument/${monument.id}`}>
        <div className="h-full bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-xl border border-slate-100 transition-all duration-300 group-hover:-translate-y-2">
          <div className="relative h-48 overflow-hidden">
            <img 
              src={monument.image} 
              alt={monument.name}
              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
            <div className="absolute top-4 right-4">
              <span className="px-3 py-1 bg-white/90 backdrop-blur-sm text-slate-700 text-xs font-medium rounded-full">
                {monument.type}
              </span>
            </div>
            <div className="absolute bottom-4 left-4 right-4">
              <h3 className="text-xl font-semibold text-white mb-1">{monument.name}</h3>
              <div className="flex items-center text-white/90 text-sm">
                <MapPin className="w-4 h-4 mr-1" />
                {monument.location}
              </div>
            </div>
          </div>
          <div className="p-6">
            <p className="text-slate-600 text-sm leading-relaxed mb-4 line-clamp-3">
              {monument.description}
            </p>
            <div className="flex items-center justify-between">
              <div className="flex items-center text-slate-500 text-sm">
                <Camera className="w-4 h-4 mr-1" />
                360° Tour Available
              </div>
              <div className="flex items-center text-slate-500 text-sm">
                <Clock className="w-4 h-4 mr-1" />
                5-10 min
              </div>
            </div>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}