import React, { useState } from 'react';
import { ProductionData } from '../types';
import { Save, ClipboardList, Clock, Package } from 'lucide-react';

interface Props {
  data: ProductionData;
  onSave: (partialData: Partial<ProductionData>) => void;
  isLoading: boolean;
}

const Step4Summary: React.FC<Props> = ({ data, onSave, isLoading }) => {
  const [quantity, setQuantity] = useState('');
  const [observations, setObservations] = useState('');
  const [error, setError] = useState('');

  const formatTime = (seconds: number) => {
    const hrs = Math.floor(seconds / 3600);
    const mins = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;
    return `${hrs}h ${mins}m ${secs}s`;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!quantity.trim()) {
      setError('Informe a quantidade produzida.');
      return;
    }
    onSave({ quantity, observations });
  };

  return (
    <div className="w-full max-w-md bg-white rounded-xl shadow-lg p-8 animate-fade-in">
      <h2 className="text-2xl font-bold text-gray-800 mb-4 flex items-center gap-2">
        <span className="bg-green-100 text-green-600 p-2 rounded-lg"><ClipboardList size={24} /></span>
        Resumo e Finalização
      </h2>

      <div className="bg-gray-50 rounded-lg p-4 mb-6 border border-gray-200 text-sm space-y-2">
        <div className="grid grid-cols-2 gap-2">
           <div>
              <span className="text-gray-500 text-xs block">OP</span>
              <span className="font-semibold text-gray-800">{data.opNumber}</span>
           </div>
           <div>
              <span className="text-gray-500 text-xs block">CP</span>
              <span className="font-semibold text-gray-800">{data.cpNumber}</span>
           </div>
           <div>
              <span className="text-gray-500 text-xs block">Operador</span>
              <span className="font-semibold text-gray-800">{data.operatorName}</span>
           </div>
           <div>
              <span className="text-gray-500 text-xs block">Máquina</span>
              <span className="font-semibold text-gray-800">{data.machineId}</span>
           </div>
        </div>
        <div className="pt-2 mt-2 border-t border-gray-200 flex items-center gap-2 text-blue-700">
           <Clock size={16} />
           <span className="font-bold">Tempo Total: {formatTime(data.durationSeconds)}</span>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Quantidade Produzida</label>
           <div className="relative">
             <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-400">
              <Package size={18} />
            </div>
            <input
              type="number"
              className="w-full pl-10 px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-green-500 focus:border-green-500 transition-colors text-lg font-semibold"
              placeholder="0"
              value={quantity}
              onChange={(e) => setQuantity(e.target.value)}
              disabled={isLoading}
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Observações (Opcional)</label>
          <textarea
            className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-green-500 focus:border-green-500 transition-colors h-24 resize-none"
            placeholder="Alguma parada ou problema?"
            value={observations}
            onChange={(e) => setObservations(e.target.value)}
            disabled={isLoading}
          />
        </div>

        {error && <p className="text-red-500 text-sm">{error}</p>}

        <button
          type="submit"
          disabled={isLoading}
          className={`w-full bg-green-600 hover:bg-green-700 text-white font-bold py-4 rounded-lg transition-all transform active:scale-95 shadow-md flex justify-center items-center gap-2 ${isLoading ? 'opacity-70 cursor-not-allowed' : ''}`}
        >
          {isLoading ? (
             <span className="w-6 h-6 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
          ) : (
            <>SALVAR DADOS <Save size={20} /></>
          )}
        </button>
      </form>
    </div>
  );
};

export default Step4Summary;
