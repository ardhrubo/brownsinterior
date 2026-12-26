import React, { useEffect, useRef } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { MapPin, Navigation } from 'lucide-react';
import { STUDIO_ADDRESS, STUDIO_COORDS, STUDIO_MAPS_URL } from '../data/siteData';
import { useLanguage } from '../context/LanguageContext';
import './StudioMap.css';

export default function StudioMap() {
  const mapRef = useRef(null);
  const { isBn } = useLanguage();

  useEffect(() => {
    if (!mapRef.current) return undefined;

    const map = L.map(mapRef.current, {
      center: STUDIO_COORDS,
      zoom: 16,
      scrollWheelZoom: false,
      zoomControl: true,
    });

    map.attributionControl.setPrefix(false);

    L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
      maxZoom: 19,
      attribution: '&copy; OpenStreetMap',
    }).addTo(map);

    const studioIcon = L.divIcon({
      className: 'studio-pin-marker',
      html: '<div class="studio-pin-wrap"><span class="studio-pin-pulse"></span><div class="studio-pin-head"></div></div>',
      iconSize: [44, 44],
      iconAnchor: [22, 42],
      popupAnchor: [0, -40],
    });

    L.marker(STUDIO_COORDS, { icon: studioIcon })
      .addTo(map)
      .bindPopup(
        '<div class="studio-popup"><strong>Brown&rsquo;s Interiors</strong><span>Plot 30, Road 3/B, Block D, Uttara</span></div>'
      );

    const timer = setTimeout(() => {
      map.invalidateSize();
    }, 150);

    return () => {
      clearTimeout(timer);
      map.remove();
    };
  }, []);

  return (
    <div className="studio-map-card">
      <div
        ref={mapRef}
        className="studio-map-canvas"
        role="region"
        aria-label="Interactive map of Brown's Interiors Uttara studio"
      />

      <div className="studio-map-footer">
        <div className="studio-map-info">
          <div className="studio-map-pin-badge" aria-hidden="true">
            <MapPin size={18} />
          </div>
          <div>
            <h2 id="studio-map-heading" className="studio-map-title">
              {isBn ? 'উত্তরা ডিজাইন স্টুডিও' : 'Uttara Design Studio'}
            </h2>
            <p className="studio-map-addr">{STUDIO_ADDRESS}</p>
          </div>
        </div>

        <a
          href={STUDIO_MAPS_URL}
          target="_blank"
          rel="noreferrer"
          className="pill-btn studio-map-btn"
        >
          <Navigation size={15} />{' '}
          {isBn ? 'গুগল ম্যাপে খুলুন' : 'Open in Google Maps'}
        </a>
      </div>
    </div>
  );
}
