import React from 'react';
import { 
  Code2, 
  Cpu, 
  Terminal, 
  Layout, 
  GitBranch, 
  Brain, 
  Server, 
  Globe, 
  Sparkles,
  Database
} from 'lucide-react';

export default function SkillIcon({ iconName, name }) {
  const normalized = (iconName || name || '').toLowerCase();

  if (normalized.includes('python')) {
    return (
      <div className="w-8 h-8 rounded-lg bg-blue-950/80 border border-blue-500/30 flex items-center justify-center p-1.5 shadow-sm">
        <svg viewBox="0 0 128 128" className="w-full h-full">
          <path fill="#387EB8" d="M63.5 0C46.6 0 48 .7 41.6 3.5c-6.1 2.6-10.4 7.6-11.6 13.5-.9 4.3-.9 11.2-.9 28.5v6.5h23.7v3.2H23.5c-7.3 0-13.4 1.2-17.7 3.6-6.2 3.5-9.6 9.4-9.6 16.7 0 7.8 4.2 14.8 11.4 18.7 4.1 2.3 9.4 3.4 16.6 3.4h7.5v-10.8c0-8.2 7-15.3 15.3-15.3h23.7c6.7 0 12.2-5.5 12.2-12.2V32.3c0-6.7-5.5-12.2-12.2-12.2H47.1V12.9c0-7.1 5.8-12.9 12.9-12.9h12.9c7.1 0 12.9 5.8 12.9 12.9v7.2h6.5c17.3 0 24.2 0 28.5.9 5.9 1.2 10.9 5.5 13.5 11.6 2.8 6.4 3.5 7.8 3.5 24.7 0 16.9-.7 18.3-3.5 24.7-2.6 6.1-7.6 10.4-13.5 11.6-4.3.9-11.2.9-28.5.9h-6.5V86h-23.7v-3.2h29.3c7.3 0 13.4-1.2 17.7-3.6 6.2-3.5 9.6-9.4 9.6-16.7 0-7.8-4.2-14.8-11.4-18.7-4.1-2.3-9.4-3.4-16.6-3.4h-7.5v10.8c0 8.2-7 15.3-15.3 15.3H63.6c-6.7 0-12.2 5.5-12.2 12.2v36.4c0 6.7 5.5 12.2 12.2 12.2h23.6v7.2c0 7.1-5.8 12.9-12.9 12.9H61.4c-7.1 0-12.9-5.8-12.9-12.9v-7.2h-6.5c-17.3 0-24.2 0-28.5-.9-5.9-1.2-10.9-5.5-13.5-11.6-2.8-6.4-3.5-7.8-3.5-24.7 0-8.5.2-14.8.4-16.8"/>
          <path fill="#FFE052" d="M64.5 128c16.9 0 15.5-.7 21.9-3.5 6.1-2.6 10.4-7.6 11.6-13.5.9-4.3.9-11.2.9-28.5v-6.5H75.2v-3.2h29.3c7.3 0 13.4-1.2 17.7-3.6 6.2-3.5 9.6-9.4 9.6-16.7 0-7.8-4.2-14.8-11.4-18.7-4.1-2.3-9.4-3.4-16.6-3.4h-7.5v10.8c0 8.2-7 15.3-15.3 15.3H77.3c-6.7 0-12.2 5.5-12.2 12.2v36.4c0 6.7 5.5 12.2 12.2 12.2h23.6v7.2c0 7.1-5.8 12.9-12.9 12.9H75.1c-7.1 0-12.9-5.8-12.9-12.9v-7.2h-6.5c-17.3 0-24.2 0-28.5-.9-5.9-1.2-10.9-5.5-13.5-11.6-2.8-6.4-3.5-7.8-3.5-24.7 0-16.9.7-18.3 3.5-24.7 2.6-6.1 7.6-10.4 13.5-11.6 4.3-.9 11.2-.9 28.5-.9h6.5v10.8h23.7v3.2H47.1c-7.3 0-13.4 1.2-17.7 3.6-6.2 3.5-9.6 9.4-9.6 16.7 0 7.8 4.2 14.8 11.4 18.7 4.1 2.3 9.4 3.4 16.6 3.4h7.5V86c0-8.2 7-15.3 15.3-15.3h23.7c6.7 0 12.2-5.5 12.2-12.2V22.1c0-6.7-5.5-12.2-12.2-12.2H61.4V2.7c0-1.5-.3-2.7-.9-2.7z"/>
          <circle cx="43" cy="13" r="4" fill="#fff"/>
          <circle cx="85" cy="115" r="4" fill="#fff"/>
        </svg>
      </div>
    );
  }

  if (normalized.includes('react')) {
    return (
      <div className="w-8 h-8 rounded-lg bg-cyan-950/70 border border-cyan-500/30 flex items-center justify-center p-1.5 shadow-sm text-cyan-400">
        <svg viewBox="-11.5 -10.23174 23 20.46348" className="w-full h-full animate-[spin_12s_linear_infinite]">
          <circle cx="0" cy="0" r="2.05" fill="#38bdf8"/>
          <g stroke="#38bdf8" strokeWidth="1" fill="none">
            <ellipse rx="11" ry="4.2"/>
            <ellipse rx="11" ry="4.2" transform="rotate(60)"/>
            <ellipse rx="11" ry="4.2" transform="rotate(120)"/>
          </g>
        </svg>
      </div>
    );
  }

  if (normalized.includes('c++') || normalized.includes('cpp')) {
    return (
      <div className="w-8 h-8 rounded-lg bg-indigo-950/80 border border-indigo-500/30 flex items-center justify-center p-1 text-blue-400 shadow-sm font-black text-xs font-mono">
        <span className="bg-gradient-to-r from-blue-400 to-indigo-300 bg-clip-text text-transparent">C++</span>
      </div>
    );
  }

  if (normalized.includes('tailwind')) {
    return (
      <div className="w-8 h-8 rounded-lg bg-teal-950/80 border border-teal-500/30 flex items-center justify-center p-1.5 shadow-sm text-teal-400">
        <svg viewBox="0 0 24 24" fill="currentColor" className="w-full h-full">
          <path d="M12.001,4.8c-3.2,0-5.2,1.6-6,4.8c1.2-1.6,2.6-2.2,4.2-1.8c0.913,0.228,1.565,0.89,2.288,1.624 C13.666,10.618,15.027,12,18.001,12c3.2,0,5.2-1.6,6-4.8c-1.2,1.6-2.6,2.2-4.2,1.8c-0.913-0.228-1.565-0.89-2.288-1.624 C16.337,6.182,14.976,4.8,12.001,4.8z M6.001,12c-3.2,0-5.2,1.6-6,4.8c1.2-1.6,2.6-2.2,4.2-1.8c0.913,0.228,1.565,0.89,2.288,1.624 c1.177,1.194,2.538,2.576,5.512,2.576c3.2,0,5.2-1.6,6-4.8c-1.2,1.6-2.6,2.2-4.2,1.8c-0.913-0.228-1.565-0.89-2.288-1.624 C9.537,13.382,8.176,12,6.001,12z"/>
        </svg>
      </div>
    );
  }

  if (normalized.includes('github') || normalized.includes('git')) {
    return (
      <div className="w-8 h-8 rounded-lg bg-orange-950/70 border border-orange-500/30 flex items-center justify-center p-1.5 shadow-sm text-orange-400">
        <GitBranch className="w-5 h-5 text-orange-400" />
      </div>
    );
  }

  if (normalized.includes('problem') || normalized.includes('solving')) {
    return (
      <div className="w-8 h-8 rounded-lg bg-purple-950/70 border border-purple-500/30 flex items-center justify-center p-1.5 shadow-sm text-purple-400">
        <Brain className="w-5 h-5 text-purple-400" />
      </div>
    );
  }

  if (normalized.includes('django')) {
    return (
      <div className="w-8 h-8 rounded-lg bg-emerald-950/70 border border-emerald-500/30 flex items-center justify-center p-1 text-emerald-400 font-bold text-xs">
        DJ
      </div>
    );
  }

  // Default fallback
  return (
    <div className="w-8 h-8 rounded-lg bg-blue-950/60 border border-blue-500/20 flex items-center justify-center p-1.5 text-blue-400">
      <Sparkles className="w-4 h-4" />
    </div>
  );
}
