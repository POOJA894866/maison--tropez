'use client';

import { useEffect, useRef, useState } from 'react';
import mapData from './content.json';

// Helper to dynamically load Leaflet from CDN
const loadLeaflet = () => {
  return new Promise((resolve, reject) => {
    if (typeof window === 'undefined') {
      reject(new Error('Window is not defined'));
      return;
    }

    if (window.L) {
      resolve(window.L);
      return;
    }

    // Check if script is already loading
    const existingScript = document.getElementById('leaflet-script');
    if (existingScript) {
      const handleLoad = () => resolve(window.L);
      existingScript.addEventListener('load', handleLoad);
      existingScript.addEventListener('error', reject);
      return;
    }

    // Load Leaflet CSS
    const cssUrl = 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.css';
    let link = document.querySelector(`link[href="${cssUrl}"]`);
    if (!link) {
      link = document.createElement('link');
      link.rel = 'stylesheet';
      link.href = cssUrl;
      link.crossOrigin = '';
      document.head.appendChild(link);
    }

    // Load Leaflet JS
    const script = document.createElement('script');
    script.id = 'leaflet-script';
    script.src = 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.js';
    script.crossOrigin = '';
    script.async = true;

    script.onload = () => {
      resolve(window.L);
    };

    script.onerror = (err) => {
      reject(err);
    };

    document.body.appendChild(script);
  });
};

export default function CustomMap() {
  const mapRef = useRef(null);
  const activeMapInstanceRef = useRef(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    loadLeaflet()
      .then((L) => {
        if (!mapRef.current) {
          console.warn('Map container ref not available during initialization.');
          return;
        }

        // Clean up any existing map instance and clear container DOM to prevent React Strict Mode duplicates
        if (activeMapInstanceRef.current) {
          try {
            activeMapInstanceRef.current.remove();
          } catch (e) {
            console.warn('Error removing existing map instance:', e);
          }
          activeMapInstanceRef.current = null;
        }

        // Hard reset container element DOM & attributes
        if (mapRef.current) {
          mapRef.current.innerHTML = '';
          if (mapRef.current._leaflet_id) {
            delete mapRef.current._leaflet_id;
          }
        }

        // Load settings dynamically from content.json
        const lat = mapData.property.location.latitude;
        const lng = mapData.property.location.longitude;
        const mapConfig = mapData.property.mapConfig;
        const zoom = mapConfig.zoom;
        const tileLayerUrl = mapConfig.tileLayerUrl;
        const markerSize = mapConfig.marker.size;
        const markerBg = mapConfig.marker.backgroundColor;
        const markerBorderColor = mapConfig.marker.borderColor;
        const markerBorderWidth = mapConfig.marker.borderWidth;
        const markerIconSvg = mapConfig.marker.iconSvg;

        // Initialize Leaflet map
        const map = L.map(mapRef.current, {
          center: [lat, lng],
          zoom: zoom,
          zoomControl: false,
          attributionControl: false,
          scrollWheelZoom: false, // Prevent accidental scrolling when browsing
        });

        // Store active map instance in ref for cleanup
        activeMapInstanceRef.current = map;

        // Add tile layer
        L.tileLayer(tileLayerUrl, {
          maxZoom: 19,
        }).addTo(map);

        // Custom Marker style from content.json
        const customHomeIcon = L.divIcon({
          html: `
            <div style="
              background-color: ${markerBg};
              width: ${markerSize}px;
              height: ${markerSize}px;
              border-radius: 50%;
              display: flex;
              align-items: center;
              justify-content: center;
              border: ${markerBorderWidth} solid ${markerBorderColor};
              box-shadow: 0 4px 12px rgba(0, 0, 0, 0.25);
              cursor: pointer;
            ">
              ${markerIconSvg}
            </div>
          `,
          className: 'custom-home-pin-marker',
          iconSize: [markerSize, markerSize],
          iconAnchor: [markerSize / 2, markerSize / 2],
        });

        // Add Marker
        L.marker([lat, lng], { icon: customHomeIcon }).addTo(map);

        // Map initialized successfully
        setLoading(false);
      })
      .catch((err) => {
        console.error('Failed to load Leaflet:', err);
        setError(err);
        setLoading(false);
      });

    return () => {
      if (activeMapInstanceRef.current) {
        try {
          activeMapInstanceRef.current.remove();
        } catch (e) {
          console.warn('Error during map unmount cleanup:', e);
        }
        activeMapInstanceRef.current = null;
      }
    };
  }, []);

  if (error) {
    return (
      <div 
        style={{ 
          width: '100%', 
          height: '100%', 
          display: 'flex', 
          alignItems: 'center', 
          justifyContent: 'center',
          backgroundColor: '#f8d7da',
          fontFamily: '"Noto Sans", sans-serif',
          color: '#721c24',
          padding: '20px',
          textAlign: 'center'
        }}
      >
        Failed to load map. Please check your internet connection.
      </div>
    );
  }

  return (
    <div style={{ width: '100%', height: '100%', position: 'relative' }}>
      <div 
        ref={mapRef} 
        style={{ 
          width: '100%', 
          height: '100%', 
          position: 'relative',
          backgroundColor: '#e8ede6', // placeholder color
        }} 
      />
      {loading && (
        <div 
          style={{ 
            position: 'absolute',
            top: 0,
            left: 0,
            width: '100%', 
            height: '100%', 
            display: 'flex', 
            alignItems: 'center', 
            justifyContent: 'center',
            backgroundColor: '#e8ede6',
            fontFamily: '"Noto Sans", sans-serif',
            color: '#555',
            zIndex: 1000,
          }}
        >
          Loading map...
        </div>
      )}
    </div>
  );
}
