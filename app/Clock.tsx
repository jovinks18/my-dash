'use client';

import { useState, useEffect } from 'react';

export default function Clock() {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="space-y-1">
      <p className="text-[10px] font-mono text-indigo-500 uppercase tracking-widest font-bold">Chronos_Module</p>
      <h2 className="text-6xl font-black tracking-tighter text-white tabular-nums">
        {time.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false })}
      </h2>
    </div>
  );
}