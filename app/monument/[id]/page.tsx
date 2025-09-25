'use client';

import { useParams } from 'next/navigation';
import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { ArrowLeft, MapPin, Clock, Camera, Info, Star } from 'lucide-react';
import PanoramaViewer from '@/components/PanoramaViewer';

type MonumentDetail = {
  id: string;
  name: string;
  description: string;
  image: string;
  panorama?: string;
  location: string;
  state: string;
  type: string;
  yearBuilt: string;
  architect: string;
  significance: string;
  visitingHours: string;
  entryFee: string;
  nearbyAttractions: string[];
  facts: string[];
};

export default function MonumentPage() {
  const params = useParams();
  const id = params.id as string;
  const [data, setData] = useState<MonumentDetail | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!id) return;
    
    const loadMonument = async () => {
      setLoading(true);
      try {
        // Simulate API call with static data
        const monumentDetails: Record<string, MonumentDetail> = {
          'taj-mahal': {
            id: 'taj-mahal',
            name: 'Taj Mahal',
            description: 'The Taj Mahal is an ivory-white marble mausoleum on the south bank of the Yamuna river in Agra, Uttar Pradesh, India. It was commissioned in 1632 by the Mughal emperor Shah Jahan to house the tomb of his favourite wife, Mumtaz Mahal; it also houses the tomb of Shah Jahan himself.',
            image: 'https://images.pexels.com/photos/1603650/pexels-photo-1603650.jpeg',
            panorama: 'https://images.pexels.com/photos/1603650/pexels-photo-1603650.jpeg',
            location: 'Agra',
            state: 'Uttar Pradesh',
            type: 'UNESCO World Heritage Site',
            yearBuilt: '1632-1653',
            architect: 'Ustad Ahmad Lahouri',
            significance: 'Symbol of eternal love and one of the Seven Wonders of the World',
            visitingHours: '6:00 AM - 6:30 PM (Closed on Fridays)',
            entryFee: '₹50 for Indians, ₹1100 for foreigners',
            nearbyAttractions: ['Agra Fort', 'Mehtab Bagh', 'Itimad-ud-Daulah'],
            facts: [
              'Takes different hues at different times of the day',
              'Took 22 years and 20,000 workers to complete',
              'The central dome is 35 meters high',
              'Made of white marble from Rajasthan'
            ]
          },
          'qutub-minar': {
            id: 'qutub-minar',
            name: 'Qutub Minar',
            description: 'Qutub Minar is a minaret and "victory tower" that forms part of the Qutb complex, a UNESCO World Heritage Site in the Mehrauli area of South Delhi, India. It is a 73-metre tall tapering tower of five storeys, with a 14.3 metres base diameter, reducing to 2.7 metres at the top.',
            image: 'https://images.pexels.com/photos/3581368/pexels-photo-3581368.jpeg',
            location: 'Mehrauli',
            state: 'Delhi',
            type: 'UNESCO World Heritage Site',
            yearBuilt: '1199-1220',
            architect: 'Qutb-ud-din Aibak',
            significance: 'Tallest brick minaret in the world',
            visitingHours: '7:00 AM - 5:00 PM',
            entryFee: '₹35 for Indians, ₹550 for foreigners',
            nearbyAttractions: ['Iron Pillar', 'Alai Darwaza', 'Tomb of Iltutmish'],
            facts: [
              'Tallest stone tower in India',
              'Has 379 steps to the top',
              'Built using red sandstone and marble',
              'Survived several earthquakes'
            ]
          },
          'gateway-of-india': {
            id: 'gateway-of-india',
            name: 'Gateway of India',
            description: 'The Gateway of India is an arch-monument built in the early 20th century in the city of Mumbai, India. It was erected to commemorate the landing of King George V and Queen Mary at Apollo Bunder on their visit to India in 1911.',
            image: 'https://images.pexels.com/photos/3881104/pexels-photo-3881104.jpeg',
            location: 'Apollo Bunder',
            state: 'Maharashtra',
            type: 'Historic Monument',
            yearBuilt: '1911-1924',
            architect: 'George Wittet',
            significance: 'Symbol of Mumbai and major tourist attraction',
            visitingHours: '24 hours',
            entryFee: 'Free',
            nearbyAttractions: ['Taj Mahal Palace Hotel', 'Elephanta Caves', 'Marine Drive'],
            facts: [
              'Built in Indo-Saracenic architectural style',
              'The last British troops left India through this gateway',
              '85 feet high',
              'Made of yellow basalt and reinforced concrete'
            ]
          }
        };

        const monument = monumentDetails[id];
        if (monument) {
          setData(monument);
        }
      } catch (error) {
        console.error('Error loading monument:', error);
      } finally {
        setLoading(false);
      }
    };

    loadMonument();
  }, [id]);

  if (loading) {
    return (
      <div className="max-w-4xl mx-auto">
        <div className="animate-pulse space-y-8">
          <div className="h-64 bg-slate-200 rounded-lg"></div>
          <div className="space-y-4">
            <div className="h-8 bg-slate-200 rounded w-3/4"></div>
            <div className="h-4 bg-slate-200 rounded"></div>
            <div className="h-4 bg-slate-200 rounded w-5/6"></div>
          </div>
        </div>
      </div>
    );
  }

  if (!data) {
    return (
      <div className="max-w-4xl mx-auto text-center">
        <h1 className="text-2xl font-bold text-slate-900 mb-4">Monument Not Found</h1>
        <p className="text-slate-600 mb-6">The monument you're looking for doesn't exist or has been moved.</p>
        <Link 
          href="/map"
          className="inline-flex items-center bg-heritage-gradient text-white px-6 py-3 rounded-lg font-medium hover:opacity-90 transition-opacity duration-200"
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Map
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto space-y-8">
      {/* Back button */}
      <motion.div
        initial={{ x: -20, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ duration: 0.6 }}
      >
        <Link 
          href="/map"
          className="inline-flex items-center text-slate-600 hover:text-slate-900 transition-colors duration-200 mb-6"
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Map
        </Link>
      </motion.div>

      {/* Hero Image */}
      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6 }}
        className="relative rounded-xl overflow-hidden shadow-xl"
      >
        <img 
          src={data.image} 
          alt={data.name}
          className="w-full h-64 md:h-80 object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
        <div className="absolute bottom-6 left-6 right-6 text-white">
          <div className="flex items-center mb-2">
            <span className="px-3 py-1 bg-white/20 backdrop-blur-sm rounded-full text-sm font-medium">
              {data.type}
            </span>
          </div>
          <h1 className="text-3xl md:text-4xl font-heading font-bold mb-2">{data.name}</h1>
          <div className="flex items-center text-lg">
            <MapPin className="w-5 h-5 mr-2" />
            {data.location}, {data.state}
          </div>
        </div>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Content */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="lg:col-span-2 space-y-8"
        >
          {/* Description */}
          <div className="bg-white rounded-xl p-8 shadow-lg border border-slate-100">
            <div className="flex items-center mb-6">
              <Info className="w-6 h-6 mr-3 text-heritage-pink" />
              <h2 className="text-2xl font-semibold text-slate-900">About This Monument</h2>
            </div>
            <p className="text-slate-700 leading-relaxed text-lg">{data.description}</p>
            
            <div className="mt-6 p-4 bg-heritage-gradient/10 rounded-lg">
              <div className="flex items-center mb-2">
                <Star className="w-5 h-5 mr-2 text-heritage-pink" />
                <span className="font-semibold text-slate-900">Historical Significance</span>
              </div>
              <p className="text-slate-700">{data.significance}</p>
            </div>
          </div>

          {/* 360° Tour */}
          <div className="bg-white rounded-xl p-8 shadow-lg border border-slate-100">
            <div className="flex items-center mb-6">
              <Camera className="w-6 h-6 mr-3 text-heritage-pink" />
              <h2 className="text-2xl font-semibold text-slate-900">360° Virtual Tour</h2>
            </div>
            {data.panorama ? (
              <PanoramaViewer panoramaUrl={data.panorama} title={data.name} />
            ) : (
              <div className="pano-wrapper bg-slate-100 flex items-center justify-center">
                <div className="text-center text-slate-600">
                  <Camera className="w-12 h-12 mx-auto mb-4 text-slate-400" />
                  <p className="text-lg font-medium mb-2">360° Tour Coming Soon</p>
                  <p className="text-sm">We're working on bringing you an immersive experience of {data.name}.</p>
                </div>
              </div>
            )}
          </div>

          {/* Interesting Facts */}
          <div className="bg-white rounded-xl p-8 shadow-lg border border-slate-100">
            <h2 className="text-2xl font-semibold text-slate-900 mb-6">Did You Know?</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {data.facts.map((fact, index) => (
                <motion.div
                  key={index}
                  initial={{ x: -20, opacity: 0 }}
                  whileInView={{ x: 0, opacity: 1 }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="flex items-start p-4 bg-slate-50 rounded-lg"
                >
                  <div className="w-2 h-2 bg-heritage-gradient rounded-full mt-2 mr-3 flex-shrink-0"></div>
                  <p className="text-slate-700">{fact}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Sidebar */}
        <motion.div
          initial={{ x: 20, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="space-y-6"
        >
          {/* Quick Info */}
          <div className="bg-white rounded-xl p-6 shadow-lg border border-slate-100">
            <h3 className="text-xl font-semibold text-slate-900 mb-4">Quick Information</h3>
            <div className="space-y-4">
              <div>
                <dt className="text-sm font-medium text-slate-500">Built</dt>
                <dd className="text-slate-900">{data.yearBuilt}</dd>
              </div>
              <div>
                <dt className="text-sm font-medium text-slate-500">Architect</dt>
                <dd className="text-slate-900">{data.architect}</dd>
              </div>
              <div>
                <dt className="text-sm font-medium text-slate-500">Visiting Hours</dt>
                <dd className="text-slate-900">{data.visitingHours}</dd>
              </div>
              <div>
                <dt className="text-sm font-medium text-slate-500">Entry Fee</dt>
                <dd className="text-slate-900">{data.entryFee}</dd>
              </div>
            </div>
          </div>

          {/* Nearby Attractions */}
          <div className="bg-white rounded-xl p-6 shadow-lg border border-slate-100">
            <h3 className="text-xl font-semibold text-slate-900 mb-4">Nearby Attractions</h3>
            <ul className="space-y-2">
              {data.nearbyAttractions.map((attraction, index) => (
                <li key={index} className="flex items-center text-slate-700">
                  <MapPin className="w-4 h-4 mr-2 text-heritage-pink" />
                  {attraction}
                </li>
              ))}
            </ul>
          </div>

          {/* Visit Planning */}
          <div className="bg-gradient-to-br from-heritage-orange/10 to-heritage-purple/10 rounded-xl p-6 border border-heritage-pink/20">
            <h3 className="text-xl font-semibold text-slate-900 mb-4">Plan Your Visit</h3>
            <div className="space-y-3">
              <div className="flex items-center text-slate-700">
                <Clock className="w-4 h-4 mr-2 text-heritage-pink" />
                Best time: Early morning or evening
              </div>
              <div className="flex items-center text-slate-700">
                <Camera className="w-4 h-4 mr-2 text-heritage-pink" />
                Photography allowed
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}