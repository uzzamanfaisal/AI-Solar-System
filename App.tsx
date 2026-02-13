
import React, { useState, useEffect, useCallback } from 'react';
import { TimelineEra, PredictionState, PlanetData } from './types';
import { PLANETS } from './constants';
import { getPrediction } from './services/geminiService';
import SolarSystem from './components/SolarSystem';
import AIInsights from './components/AIInsights';
import { Sparkles, Calendar, Search, ArrowRight, Info } from 'lucide-react';

const App: React.FC = () => {
  const [selectedEra, setSelectedEra] = useState<TimelineEra>(TimelineEra.NEAR_FUTURE);
  const [selectedPlanet, setSelectedPlanet] = useState<PlanetData | null>(null);
  const [prediction, setPrediction] = useState<PredictionState>({
    loading: false,
    data: null,
    error: null,
  });

  const handleFetchPrediction = useCallback(async () => {
    setPrediction(prev => ({ ...prev, loading: true, error: null }));
    
    // Parse year from Era string
    const years = selectedEra.split(" - ");
    const targetYear = years[years.length - 1].replace("+", "");

    try {
      const result = await getPrediction(targetYear, selectedPlanet?.name);
      setPrediction({ loading: false, data: result, error: null });
    } catch (err: any) {
      setPrediction({ loading: false, data: null, error: err.message });
    }
  }, [selectedEra, selectedPlanet]);

  // Initial fetch on mount or era change
  useEffect(() => {
    handleFetchPrediction();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedEra]);

  return (
    <div className="min-h-screen pb-20 selection:bg-blue-500/30">
      {/* Background Effect */}
      <div className="fixed inset-0 pointer-events-none opacity-20">
        <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-blue-600/30 rounded-full blur-[120px]" />
        <div className="absolute bottom-0 right-1/4 w-[600px] h-[600px] bg-purple-600/30 rounded-full blur-[150px]" />
      </div>

      {/* Header */}
      <header className="relative z-10 border-b border-slate-800 bg-slate-950/80 backdrop-blur-md sticky top-0">
        <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center shadow-lg shadow-blue-600/20">
              <Sparkles className="text-white w-6 h-6" />
            </div>
            <h1 className="font-orbitron text-xl font-bold tracking-tighter text-white">CHRONOS</h1>
          </div>
          <div className="hidden md:flex items-center gap-6 text-sm text-slate-400 font-medium">
            <a href="#" className="hover:text-blue-400 transition-colors">Predictions</a>
            <a href="#" className="hover:text-blue-400 transition-colors">Stellar Map</a>
            <a href="#" className="hover:text-blue-400 transition-colors">Future Logs</a>
          </div>
          <button className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-white rounded-lg text-sm transition-all border border-slate-700">
            Export Logs
          </button>
        </div>
      </header>

      <main className="relative z-10 max-w-7xl mx-auto px-4 pt-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* Left Column: Controls & Map */}
          <div className="lg:col-span-5 space-y-8">
            <div className="space-y-4">
              <h2 className="text-4xl font-orbitron font-bold text-white leading-tight">
                Peer into the <span className="text-blue-500">Stellar Unknown</span>.
              </h2>
              <p className="text-slate-400 text-lg">
                Select a cosmic era and focus body to generate a future-forecast powered by Gemini AI.
              </p>
            </div>

            {/* Era Selection */}
            <div className="space-y-3">
              <label className="text-xs font-orbitron text-slate-500 uppercase tracking-[0.2em] flex items-center gap-2">
                <Calendar className="w-4 h-4" /> Cosmic Era
              </label>
              <div className="grid grid-cols-2 gap-2">
                {Object.values(TimelineEra).map((era) => (
                  <button
                    key={era}
                    onClick={() => setSelectedEra(era)}
                    className={`p-4 rounded-xl text-left border transition-all ${
                      selectedEra === era 
                        ? 'bg-blue-600 border-blue-400 text-white shadow-lg shadow-blue-600/20' 
                        : 'bg-slate-900/50 border-slate-800 text-slate-400 hover:bg-slate-800 hover:border-slate-700'
                    }`}
                  >
                    <div className="text-xs opacity-60 font-orbitron mb-1">
                      {era === TimelineEra.NEAR_FUTURE ? 'Foundation' : era === TimelineEra.COLONIZATION ? 'Expansion' : 'Ascendance'}
                    </div>
                    <div className="font-semibold">{era}</div>
                  </button>
                ))}
              </div>
            </div>

            {/* Interactive Map */}
            <div className="space-y-3">
              <label className="text-xs font-orbitron text-slate-500 uppercase tracking-[0.2em] flex items-center gap-2">
                <Search className="w-4 h-4" /> Celestial Body Focus
              </label>
              <SolarSystem 
                onPlanetSelect={setSelectedPlanet} 
                selectedPlanetId={selectedPlanet?.id || 'none'} 
              />
              {selectedPlanet && (
                <div className="bg-slate-900 border border-slate-800 p-4 rounded-xl animate-in slide-in-from-top-2 duration-300">
                  <div className="flex items-start justify-between">
                    <div>
                      <h3 className="font-orbitron text-lg text-white">{selectedPlanet.name}</h3>
                      <p className="text-slate-400 text-sm mt-1">{selectedPlanet.description}</p>
                    </div>
                    <button 
                      onClick={() => setSelectedPlanet(null)}
                      className="text-slate-500 hover:text-white text-xs font-orbitron"
                    >
                      Clear
                    </button>
                  </div>
                </div>
              )}
            </div>

            <button
              onClick={handleFetchPrediction}
              disabled={prediction.loading}
              className="w-full py-4 bg-white text-black font-orbitron font-bold rounded-xl flex items-center justify-center gap-3 hover:bg-blue-500 hover:text-white transition-all disabled:opacity-50 group"
            >
              {prediction.loading ? 'INITIATING SCAN...' : 'LAUNCH PREDICTION'}
              <ArrowRight className={`w-5 h-5 group-hover:translate-x-1 transition-transform`} />
            </button>
          </div>

          {/* Right Column: AI Predictions */}
          <div className="lg:col-span-7">
            {prediction.error ? (
              <div className="bg-rose-500/10 border border-rose-500/50 p-8 rounded-2xl flex flex-col items-center text-center space-y-4">
                <div className="w-12 h-12 bg-rose-500 rounded-full flex items-center justify-center">
                  <Info className="text-white w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-xl font-orbitron text-rose-400">Quantum Interference</h3>
                  <p className="text-slate-400 mt-2">{prediction.error}</p>
                </div>
                <button onClick={handleFetchPrediction} className="text-rose-400 underline font-medium">Retry Signal</button>
              </div>
            ) : (
              <AIInsights data={prediction.data} loading={prediction.loading} />
            )}

            {!prediction.data && !prediction.loading && !prediction.error && (
              <div className="h-full min-h-[400px] border-2 border-dashed border-slate-800 rounded-2xl flex flex-col items-center justify-center text-slate-600 p-12 text-center">
                <div className="w-20 h-20 mb-6 bg-slate-900 rounded-full flex items-center justify-center">
                  <Sparkles className="w-10 h-10 opacity-20" />
                </div>
                <h3 className="text-2xl font-orbitron opacity-40">Ready for Analysis</h3>
                <p className="max-w-sm mt-2 opacity-40">
                  Click 'Launch Prediction' to trigger a deep-time analysis of our stellar future.
                </p>
              </div>
            )}
          </div>
        </div>
      </main>

      {/* Floating Footer Quote */}
      <footer className="fixed bottom-6 left-0 right-0 z-50 px-4">
        <div className="max-w-2xl mx-auto bg-slate-950/80 backdrop-blur-xl border border-slate-800 px-6 py-3 rounded-full flex items-center justify-between shadow-2xl">
          <div className="flex items-center gap-3">
            <div className="w-2 h-2 bg-blue-500 rounded-full animate-pulse" />
            <span className="text-xs font-orbitron text-slate-400 uppercase tracking-widest">Reality Index: High Probability</span>
          </div>
          <p className="text-[10px] text-slate-500 font-medium italic">
            "The future belongs to those who observe the stars."
          </p>
        </div>
      </footer>
    </div>
  );
};

export default App;
