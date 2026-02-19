'use client'; // Keeping it simple: treating the page as a client component to ensure the hover/glow works perfectly with your setup

import React, { useState, useEffect } from 'react';
import Clock from './Clock'; 

export default function Home() {
  const [user, setUser] = useState<any>(null);
  const [repos, setRepos] = useState<any[]>([]);

  // Fetching data on the client side to prevent any async/await layout shifts
  useEffect(() => {
    const username = 'jovin'; // Change to your GitHub username
    fetch(`https://api.github.com/users/${username}`)
      .then(res => res.json())
      .then(data => setUser(data));
    
    fetch(`https://api.github.com/users/${username}/repos?sort=pushed&per_page=4`)
      .then(res => res.json())
      .then(data => setRepos(data));
  }, []);

  const systemLogs = [
    "Initializing neural_link...",
    "GitHub_API connection: STABLE",
    "Fetching repository data...",
    "Chronos_Module: ACTIVE",
    "User_Auth: VERIFIED",
  ];

  if (!user) return <div className="min-h-screen bg-[#020202] flex items-center justify-center text-indigo-500 font-mono animate-pulse uppercase tracking-[0.5em]">Initializing_System...</div>;

  return (
    <main className="min-h-screen bg-[#020202] text-slate-300 p-4 md:p-10 font-sans selection:bg-indigo-500/30">
      <div className="max-w-7xl mx-auto space-y-6">
        
        {/* HEADER BAR */}
        <div className="flex justify-between items-center bg-[#0a0a0a]/50 border border-white/5 p-4 rounded-2xl backdrop-blur-xl shadow-2xl">
          <div className="flex items-center gap-4">
            <div className="h-2 w-2 rounded-full bg-indigo-500 animate-pulse shadow-[0_0_10px_#6366f1]" />
            <span className="font-mono text-[9px] tracking-[0.4em] uppercase text-white font-bold">
                {new Date().getHours() < 12 ? "Systems Prime / Morning Protocols" : "Peak Performance / Active Sync"}
            </span>
          </div>
          <div className="flex gap-8 font-mono text-[9px] text-slate-600 tracking-widest uppercase">
            <span>Lat: 37.8715° N</span>
            <span>Lon: 122.2730° W</span>
          </div>
        </div>

        {/* BENTO GRID */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
          
          {/* USER IDENTITY */}
          <div className="md:col-span-8 bg-[#080808] border border-white/5 p-10 rounded-[3rem] relative overflow-hidden group shadow-2xl transition-all duration-500 hover:border-indigo-500/20">
            <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-indigo-600/5 blur-[120px] -z-10 group-hover:bg-indigo-600/10 transition-all duration-700" />
            <div className="flex flex-col md:flex-row items-center gap-10 relative z-10">
              <div className="relative p-2 bg-gradient-to-tr from-indigo-500 to-purple-500 rounded-[2.5rem] rotate-3 group-hover:rotate-0 transition-transform duration-500 shadow-2xl">
                <img src={user?.avatar_url} className="w-40 h-40 rounded-[2rem] object-cover grayscale group-hover:grayscale-0 transition-all duration-700" alt="Avatar" />
              </div>
              <div className="space-y-4 text-center md:text-left">
                <h1 className="text-7xl font-black tracking-tighter text-white uppercase italic leading-none">{user?.login}</h1>
                <p className="text-indigo-400 font-mono text-xs tracking-[0.5em] uppercase font-bold">Root_Level_Access</p>
                <div className="flex gap-8 pt-6 border-t border-white/5">
                  <div><p className="text-white text-3xl font-black tabular-nums">{user?.public_repos}</p><p className="text-[9px] text-slate-600 uppercase tracking-widest">Modules</p></div>
                  <div><p className="text-white text-3xl font-black tabular-nums">{user?.followers}</p><p className="text-[9px] text-slate-600 uppercase tracking-widest">Nodes</p></div>
                </div>
              </div>
            </div>
          </div>

          {/* CHRONOS MODULE */}
          <div className="md:col-span-4 bg-[#080808] border border-white/5 p-10 rounded-[3rem] flex flex-col justify-between shadow-2xl group transition-all duration-500 hover:border-indigo-500/20">
            <Clock />
            <div className="pt-6 border-t border-white/5">
               <p className="text-slate-500 font-mono text-[9px] uppercase tracking-[0.3em]">System_Uptime: 99.99%</p>
               <div className="w-full bg-white/5 h-1 mt-3 rounded-full overflow-hidden">
                  <div className="bg-indigo-600 h-full w-[85%] animate-pulse" />
               </div>
            </div>
          </div>

          {/* SYSTEM LOGS */}
          <div className="md:col-span-4 bg-[#080808] border border-white/5 p-8 rounded-[2.5rem] shadow-2xl relative transition-all duration-500 hover:border-indigo-500/20">
            <div className="flex justify-between items-center mb-6">
              <p className="text-[10px] font-mono text-indigo-500 uppercase tracking-widest font-bold">System_Logs</p>
              <div className="flex gap-1.5">
                <div className="w-2 h-2 rounded-full bg-emerald-500/20 border border-emerald-500/40 animate-pulse" />
              </div>
            </div>
            <div className="font-mono text-[10px] space-y-3 italic">
              {systemLogs.map((log, i) => (
                <p key={i} className="text-slate-500 flex gap-3">
                  <span className="text-indigo-500/40 font-bold">[{i}]</span> 
                  <span>{log}</span>
                </p>
              ))}
              <p className="text-indigo-400 animate-pulse font-bold mt-4 tracking-tighter italic">{`> SYSTEM_READY_FOR_INPUT_`}</p>
            </div>
          </div>

          {/* REPOSITORY GRID (GLOW VERSION) */}
          <div className="md:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-6">
            {repos.map((repo: any) => (
              <a key={repo.id} href={repo.html_url} target="_blank" className="bg-[#080808] border border-white/5 p-8 rounded-[2.5rem] transition-all duration-500 group relative overflow-hidden shadow-xl hover:border-indigo-500/50 hover:shadow-[0_0_30px_rgba(99,102,241,0.15)]">
                <div className="absolute inset-0 bg-gradient-to-br from-indigo-600/0 to-indigo-600/0 group-hover:from-indigo-600/[0.03] group-hover:to-transparent transition-all duration-500" />
                <div className="relative z-10 flex flex-col h-full">
                  <div className="flex justify-between items-start mb-8">
                     <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center text-xl group-hover:scale-110 group-hover:bg-indigo-500/10 group-hover:text-indigo-400 transition-all duration-500 italic text-slate-500">/</div>
                     <span className="text-indigo-500 font-mono text-[10px] uppercase font-black tracking-widest bg-indigo-500/5 px-2 py-1 rounded-md border border-indigo-500/10">{repo.language || 'OSS'}</span>
                  </div>
                  <h4 className="text-2xl font-bold text-white tracking-tighter group-hover:text-indigo-400 transition-colors duration-300 truncate">{repo.name}</h4>
                  <p className="text-slate-600 text-xs mt-2 line-clamp-1 italic group-hover:text-slate-400 transition-colors flex-grow">{repo.description || "Experimental architecture."}</p>
                  <div className="mt-8 flex justify-between items-center text-[10px] font-mono text-slate-700 font-bold uppercase tracking-widest">
                     <div className="flex gap-4"><span>★ {repo.stargazers_count}</span><span>⑂ {repo.forks_count}</span></div>
                     <span className="opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all duration-300 text-indigo-400 font-black tracking-tighter">VIEW_SOURCE ↗</span>
                  </div>
                </div>
              </a>
            ))}
          </div>

        </div>

        {/* FOOTER TICKER */}
        <div className="bg-[#0a0a0a] border border-white/5 p-4 rounded-2xl overflow-hidden shadow-2xl relative">
          <div className="flex items-center gap-12 font-mono text-[9px] text-slate-700 uppercase tracking-[0.5em] whitespace-nowrap animate-pulse justify-center">
            <span>Core v3.0.4 stable</span>
            <span>//</span>
            <span>User: {user?.login}</span>
            <span>//</span>
            <span>Memory: 16gb_unified</span>
            <span>//</span>
            <span>Network: gigabit_link</span>
          </div>
        </div>

      </div>
    </main>
  );
}