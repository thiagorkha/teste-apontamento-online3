import React, { useState, useEffect } from 'react';
import { ProductionData } from '../types';
import { StopCircle, Clock, Activity } from 'lucide-react';

interface Props {
  onFinish: (durationSeconds: number) => void;
  startTime: string | null;
}

const Step3Timer: React.FC<Props> = ({ onFinish, startTime }) => {
  const [elapsed, setElapsed] = useState(0);

  useEffect(() => {
    // Calculate initial elapsed time in case of re-render, though startTime should be fresh
    const start = startTime ? new Date(startTime).getTime() : Date.now();
    
    const interval = setInterval(() => {
      const now = Date.now();
      const diffInSeconds = Math.floor((now - start) / 1000);
      setElapsed(diffInSeconds >= 0 ? diffInSeconds : 0);
    }, 1000);

    return () => clearInterval(interval);
  }, [startTime]);

  const formatTime = (seconds: number) => {
    const hrs = Math.floor(seconds / 3600);
    const mins = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;
    return `${hrs.toString().padStart(2, '0')}:${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="w-full max-w-md bg-white rounded-xl shadow-lg p-8 animate-fade-in text-center">
      
      <div className="mb-8 relative">
        <div className="absolute top-0 left-0 w-full h-full flex items-center justify-center opacity-10">
           <Activity size={200} className="text-green-500 animate-pulse" />
        </div>
        
        <h2 className="text-xl font-semibold text-gray-500 mb-2 flex items-center justify-center gap-2">
          <Clock size={20} /> Tempo Decorrido
        </h2>
        <div className="text-6xl font-mono font-bold text-gray-800 tracking-wider">
          {formatTime(elapsed)}
        </div>
        <p className="text-sm text-green-600 font-medium mt-2 animate-pulse">Produção em andamento...</p>
      </div>

      <button
        onClick={() => onFinish(elapsed)}
        className="w-full bg-red-500 hover:bg-red-600 text-white font-bold py-5 rounded-lg transition-all transform active:scale-95 shadow-lg flex justify-center items-center gap-3 text-xl"
      >
        <StopCircle size={32} />
        FINALIZAR
      </button>
    </div>
  );
};

export default Step3Timer;
