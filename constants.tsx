
import { PlanetData } from './types';

export const PLANETS: PlanetData[] = [
  { id: 'sun', name: 'Sun', color: 'bg-yellow-400', distance: 0, duration: '0s', description: 'The heart of our system. Its evolution dictates our survival.' },
  { id: 'mercury', name: 'Mercury', color: 'bg-gray-400', distance: 50, duration: '8s', description: 'Future hub for solar energy harvesting.' },
  { id: 'venus', name: 'Venus', color: 'bg-orange-300', distance: 80, duration: '12s', description: 'Potential candidate for atmospheric terraforming.' },
  { id: 'earth', name: 'Earth', color: 'bg-blue-500', distance: 110, duration: '16s', description: 'The cradle of humanity, facing climate and population shifts.' },
  { id: 'mars', name: 'Mars', color: 'bg-red-500', distance: 140, duration: '20s', description: 'The first frontier for multi-planetary life.' },
  { id: 'jupiter', name: 'Jupiter', color: 'bg-orange-500', distance: 180, duration: '30s', description: 'Gas giant providing resources from its many moons.' },
  { id: 'saturn', name: 'Saturn', color: 'bg-yellow-200', distance: 220, duration: '40s', description: 'Ringed beauty, base for outer system exploration.' },
  { id: 'uranus', name: 'Uranus', color: 'bg-blue-300', distance: 260, duration: '50s', description: 'Icy giant, source of exotic volatiles.' },
  { id: 'neptune', name: 'Neptune', color: 'bg-blue-700', distance: 300, duration: '60s', description: 'The distant sentinel of the solar system.' },
];
