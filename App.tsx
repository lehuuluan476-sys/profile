
import React, { useState, useEffect } from 'react';
import { Database } from './types';
import { storageService } from './services/storageService';
import GuestProfile from './components/GuestProfile';

const App: React.FC = () => {
  const [db, setDb] = useState<Database | null>(null);

  useEffect(() => {
    setDb(storageService.getDB());
  }, []);

  if (!db) return (
    <div className="min-h-screen flex items-center justify-center bg-[#0f172a]">
      <div className="text-orange-500 font-black animate-pulse tracking-[0.5em] uppercase">Initializing Identity...</div>
    </div>
  );

  return (
    <main className="relative">
      <GuestProfile db={db} />
      
      {/* Decorative background branding */}
      <div className="fixed bottom-10 left-10 opacity-10 pointer-events-none select-none z-50">
        <h2 className="font-oswald text-4xl text-white">LHL.MMVII</h2>
      </div>
    </main>
  );
};

export default App;
