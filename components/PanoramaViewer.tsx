'use client';

import { useEffect, useRef, useState } from 'react';
import { Loader2, AlertCircle } from 'lucide-react';

interface PanoramaViewerProps {
  panoramaUrl: string;
  title: string;
}

export default function PanoramaViewer({ panoramaUrl, title }: PanoramaViewerProps) {
  const viewerRef = useRef<HTMLDivElement>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [pannellum, setPannellum] = useState<any>(null);

  useEffect(() => {
    // Check if pannellum is available
    const checkPannellum = () => {
      if ((window as any).pannellum) {
        setPannellum((window as any).pannellum);
        return true;
      }
      return false;
    };

    // If pannellum is not immediately available, wait for it to load
    if (!checkPannellum()) {
      const timer = setInterval(() => {
        if (checkPannellum()) {
          clearInterval(timer);
        }
      }, 100);

      // Timeout after 10 seconds
      setTimeout(() => {
        clearInterval(timer);
        if (!pannellum) {
          setError('Failed to load 360° viewer. Please refresh the page.');
          setIsLoading(false);
        }
      }, 10000);
    }
  }, [pannellum]);

  useEffect(() => {
    if (!pannellum || !viewerRef.current || !panoramaUrl) return;

    setIsLoading(true);
    setError(null);

    try {
      // Initialize pannellum viewer
      const viewer = pannellum.viewer(viewerRef.current, {
        type: 'equirectangular',
        panorama: panoramaUrl,
        autoLoad: true,
        autoRotate: -2,
        compass: true,
        showZoomCtrl: true,
        showFullscreenCtrl: true,
        keyboardZoom: true,
        mouseZoom: true,
        draggable: true,
        onLoad: () => {
          setIsLoading(false);
        },
        onError: (error: any) => {
          console.error('Pannellum error:', error);
          setError('Failed to load 360° panorama. The image may be unavailable.');
          setIsLoading(false);
        }
      });

      // Cleanup function
      return () => {
        try {
          viewer.destroy();
        } catch (e) {
          console.warn('Error destroying pannellum viewer:', e);
        }
      };
    } catch (error) {
      console.error('Error initializing pannellum:', error);
      setError('Error initializing 360° viewer.');
      setIsLoading(false);
    }
  }, [pannellum, panoramaUrl]);

  if (error) {
    return (
      <div className="pano-wrapper bg-slate-100 flex items-center justify-center">
        <div className="text-center text-slate-600">
          <AlertCircle className="w-12 h-12 mx-auto mb-4 text-slate-400" />
          <p className="text-lg font-medium mb-2">360° Tour Unavailable</p>
          <p className="text-sm">{error}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="relative">
      {isLoading && (
        <div className="absolute inset-0 pano-wrapper bg-slate-100 flex items-center justify-center z-10">
          <div className="text-center text-slate-600">
            <Loader2 className="w-8 h-8 animate-spin mx-auto mb-4" />
            <p className="text-lg font-medium mb-2">Loading 360° Experience</p>
            <p className="text-sm">Preparing immersive view of {title}...</p>
          </div>
        </div>
      )}
      <div 
        ref={viewerRef}
        className="pano-wrapper"
        style={{ width: '100%', height: '420px' }}
      />
    </div>
  );
}