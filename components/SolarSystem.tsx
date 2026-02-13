
import React from 'react';
import { PLANETS } from '../constants';
import { PlanetData } from '../types';

interface SolarSystemProps {
  onPlanetSelect: (planet: PlanetData) => void;
  selectedPlanetId: string | null;
}

const SolarSystem: React.FC<SolarSystemProps> = ({ onPlanetSelect, selectedPlanetId }) => {
  return (
    <div className="relative w-full h-[500px] flex items-center justify-center overflow-hidden bg-slate-950 rounded-2xl border border-slate-800 shadow-2xl">
      <div className="absolute inset-0 star-bg opacity-30 pointer-events-none"></div>
      
      {/* Sun */}
      <button 
        onClick={() => onPlanetSelect(PLANETS[0])}
        className={`z-10 w-20 h-20 rounded-full bg-yellow-400 shadow-[0_0_60px_rgba(250,204,21,0.6)] transition-all hover:scale-110 ${selectedPlanetId === 'sun' ? 'ring-4 ring-white' : ''}`}
      />

      {/* Orbits and Planets */}
      {PLANETS.slice(1).map((planet) => (
        <div 
          key={planet.id}
          className="absolute rounded-full border border-slate-800 pointer-events-none"
          style={{ 
            width: `${planet.distance * 2}px`, 
            height: `${planet.distance * 2}px` 
          }}
        >
          <div 
            className="orbiting absolute top-1/2 left-1/2 -mt-2 -ml-2"
            style={{ 
              '--distance': `${planet.distance}px`, 
              '--duration': planet.duration 
            } as any}
          >
            <button 
              onClick={(e) => {
                e.stopPropagation();
                onPlanetSelect(planet);
              }}
              className={`pointer-events-auto w-4 h-4 rounded-full ${planet.color} planet-glow transition-all hover:scale-150 hover:ring-2 hover:ring-white ${selectedPlanetId === planet.id ? 'ring-2 ring-white scale-150' : ''}`}
              title={planet.name}
            />
          </div>
        </div>
      ))}

      <div className="absolute bottom-4 right-4 text-xs text-slate-500 font-orbitron">
        *Distances and speeds not to scale
      </div>
    </div>
  );
};

export default SolarSystem;
