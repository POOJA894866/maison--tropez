'use client';

import { useEffect, useRef, useState } from 'react';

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

    // Helper to load Leaflet script
    const loadScript = () => {
      const existingScript = document.getElementById('leaflet-script');
      if (existingScript) {
        if (window.L) {
          resolve(window.L);
        } else {
          existingScript.addEventListener('load', () => resolve(window.L));
          existingScript.addEventListener('error', reject);
        }
        return;
      }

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
    };

    // Load Leaflet CSS first and wait for it to load
    const cssUrl = 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.css';
    let link = document.querySelector(`link[href="${cssUrl}"]`);
    if (!link) {
      link = document.createElement('link');
      link.rel = 'stylesheet';
      link.href = cssUrl;
      link.crossOrigin = '';
      
      link.onload = () => {
        loadScript();
      };
      
      link.onerror = () => {
        reject(new Error('Failed to load Leaflet CSS'));
      };
      
      document.head.appendChild(link);
    } else {
      // CSS is already loaded/injected, proceed to JS script load
      loadScript();
    }
  });
};

// Elegant Custom SVG Pin Styles
const getInactivePinSvg = () => `
  <div class="custom-pin-inactive" style="
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    cursor: pointer;
    filter: drop-shadow(0 2px 4px rgba(0,0,0,0.15));
  ">
    <svg width="30" height="38" viewBox="0 0 32 42" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M16 0C7.16344 0 0 7.16344 0 16C0 26.25 14.5 40.5 15.3 41.3C15.7 41.7 16.3 41.7 16.7 41.3C17.5 40.5 32 26.25 32 16C32 7.16344 24.8366 0 16 0Z" fill="#5D765D" stroke="#FFFFFF" stroke-width="2.5"/>
      <circle cx="16" cy="16" r="6" fill="#FFFFFF"/>
    </svg>
  </div>
`;

const getActivePinSvg = () => `
  <div class="custom-pin-active" style="
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    cursor: pointer;
    transform: scale(1.15);
    transform-origin: bottom center;
    filter: drop-shadow(0px 4px 8px rgba(0,0,0,0.3));
  ">
    <svg width="34" height="42" viewBox="0 0 32 42" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M16 0C7.16344 0 0 7.16344 0 16C0 26.25 14.5 40.5 15.3 41.3C15.7 41.7 16.3 41.7 16.7 41.3C17.5 40.5 32 26.25 32 16C32 7.16344 24.8366 0 16 0Z" fill="#1A1A1A" stroke="#FFFFFF" stroke-width="2.5"/>
      <circle cx="16" cy="16" r="6" fill="#DAE4D6"/>
    </svg>
  </div>
`;

export default function RestaurantMap({ restaurants, activeId, onSelectRestaurant }) {
  const mapRef = useRef(null);
  const activeMapInstanceRef = useRef(null);
  const markersRef = useRef({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Initialize Map
  useEffect(() => {
    loadLeaflet()
      .then((L) => {
        if (!mapRef.current) return;

        // Clean up double-rendering instance
        if (activeMapInstanceRef.current) {
          try {
            activeMapInstanceRef.current.remove();
          } catch (e) {
            console.warn('Map cleanup error:', e);
          }
          activeMapInstanceRef.current = null;
        }

        mapRef.current.innerHTML = '';
        if (mapRef.current._leaflet_id) {
          delete mapRef.current._leaflet_id;
        }

        // Center map around Saint-Tropez / Ramatuelle region
        const map = L.map(mapRef.current, {
          center: [43.235, 6.64],
          zoom: 12,
          zoomControl: true,
          attributionControl: false,
          scrollWheelZoom: false,
        });

        activeMapInstanceRef.current = map;

        // Clean Voyager tiles layer
        L.tileLayer('https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png', {
          maxZoom: 19,
        }).addTo(map);

        // Ensure tiles are drawn correctly after container settles in layout
        setTimeout(() => {
          if (activeMapInstanceRef.current) {
            activeMapInstanceRef.current.invalidateSize();
          }
        }, 150);

        // Place markers
        markersRef.current = {};
        restaurants.forEach((restaurant) => {
          const isSelected = restaurant.id === activeId;
          const customIcon = L.divIcon({
            html: isSelected ? getActivePinSvg() : getInactivePinSvg(),
            className: 'custom-restaurant-pin',
            iconSize: [32, 42],
            iconAnchor: [16, 42],
            popupAnchor: [0, -42],
          });

          const marker = L.marker([restaurant.latitude, restaurant.longitude], { icon: customIcon })
            .addTo(map)
            .bindPopup(`
              <div style="font-family: 'Noto Sans', sans-serif; font-size: 13px; color: #1a1a1a; padding: 2px;">
                <strong style="font-size: 14px; display: block; margin-bottom: 4px;">${restaurant.title}</strong>
                <span style="color: #666; display: block; margin-bottom: 2px;">${restaurant.address}</span>
                <span style="color: #5D765D; font-weight: 600;">${restaurant.phone}</span>
              </div>
            `)
            .on('click', () => {
              onSelectRestaurant(restaurant.id);
            });

          markersRef.current[restaurant.id] = marker;
          
          if (isSelected) {
            marker.openPopup();
            map.setView([restaurant.latitude, restaurant.longitude], 13);
          }
        });

        setLoading(false);
      })
      .catch((err) => {
        console.error('Leaflet loading failed:', err);
        setError(err);
        setLoading(false);
      });

    return () => {
      if (activeMapInstanceRef.current) {
        try {
          activeMapInstanceRef.current.remove();
        } catch (e) {
          console.warn('Map unmount cleanup error:', e);
        }
        activeMapInstanceRef.current = null;
      }
    };
  }, [restaurants]); // Re-run if restaurant list changes

  // Update active markers and pan to active selection
  useEffect(() => {
    if (!activeMapInstanceRef.current || !window.L) return;
    const L = window.L;

    Object.entries(markersRef.current).forEach(([id, marker]) => {
      const isSelected = id === activeId;
      const customIcon = L.divIcon({
        html: isSelected ? getActivePinSvg() : getInactivePinSvg(),
        className: 'custom-restaurant-pin',
        iconSize: [32, 42],
        iconAnchor: [16, 42],
        popupAnchor: [0, -42],
      });

      marker.setIcon(customIcon);

      if (isSelected) {
        marker.openPopup();
        // Fly/pan to the selected marker position smoothly
        activeMapInstanceRef.current.setView(marker.getLatLng(), 14, {
          animate: true,
          duration: 1.0,
        });
      }
    });
  }, [activeId]);

  if (error) {
    return (
      <div style={{ 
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
      }}>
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
          backgroundColor: '#e8ede6',
        }} 
      />
      {loading && (
        <div style={{ 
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
        }}>
          Loading map...
        </div>
      )}
    </div>
  );
}
