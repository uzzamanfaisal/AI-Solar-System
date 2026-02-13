
import React from 'react';
import { PredictionResponse } from '../types';
import { Rocket, Cpu, ShieldAlert, Zap, Globe } from 'lucide-react';

interface AIInsightsProps {
  data: PredictionResponse | null;
  loading: boolean;
}

const AIInsights: React.FC<AIInsightsProps> = ({ data, loading }) => {
  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center p-12 space-y-6 bg-slate-900/50 rounded-2xl border border-slate-800 animate-pulse">
        <div className="w-16 h-16 border-4 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
        <div className="text-center space-y-2">
          <p className="text-xl font-orbitron text-blue-400">Consulting the Cosmic Oracle...</p>
          <p className="text-slate-400">Processing trillion-year variables and quantum possibilities.</p>
        </div>
      </div>
    );
  }

  if (!data) return null;

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="bg-gradient-to-br from-slate-900 to-slate-950 p-8 rounded-2xl border border-slate-800 shadow-xl">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-3xl font-orbitron text-white">Year {data.year}</h2>
          <div className="px-4 py-1 bg-blue-500/10 border border-blue-500/50 text-blue-400 rounded-full text-sm font-orbitron">
            AI PREDICTION
          </div>
        </div>

        <p className="text-lg italic text-slate-300 leading-relaxed border-l-4 border-blue-500 pl-6 mb-10">
          "{data.summary}"
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <section className="space-y-4">
            <div className="flex items-center gap-2 text-blue-400">
              <Globe className="w-5 h-5" />
              <h3 className="font-orbitron uppercase tracking-wider text-sm">Solar System State</h3>
            </div>
            <p className="text-slate-300 leading-relaxed text-sm bg-slate-800/30 p-4 rounded-lg">
              {data.solarSystemState}
            </p>
          </section>

          <section className="space-y-4">
            <div className="flex items-center gap-2 text-emerald-400">
              <Rocket className="w-5 h-5" />
              <h3 className="font-orbitron uppercase tracking-wider text-sm">Human Status</h3>
            </div>
            <p className="text-slate-300 leading-relaxed text-sm bg-slate-800/30 p-4 rounded-lg">
              {data.humanStatus}
            </p>
          </section>

          <section className="space-y-4">
            <div className="flex items-center gap-2 text-amber-400">
              <Cpu className="w-5 h-5" />
              <h3 className="font-orbitron uppercase tracking-wider text-sm">Technological Milestones</h3>
            </div>
            <ul className="space-y-2">
              {data.technologicalMilestones.map((item, idx) => (
                <li key={idx} className="flex items-start gap-2 text-sm text-slate-400 bg-slate-800/20 p-2 rounded">
                  <Zap className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
                  {item}
                </li>
              ))}
            </ul>
          </section>

          <section className="space-y-4">
            <div className="flex items-center gap-2 text-rose-400">
              <ShieldAlert className="w-5 h-5" />
              <h3 className="font-orbitron uppercase tracking-wider text-sm">Cosmic Threats</h3>
            </div>
            <ul className="space-y-2">
              {data.cosmicThreats.map((item, idx) => (
                <li key={idx} className="flex items-start gap-2 text-sm text-slate-400 bg-slate-800/20 p-2 rounded">
                  <div className="w-1.5 h-1.5 bg-rose-500 rounded-full shrink-0 mt-2" />
                  {item}
                </li>
              ))}
            </ul>
          </section>
        </div>
      </div>
    </div>
  );
};

export default AIInsights;
