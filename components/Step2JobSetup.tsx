import React, { useState } from 'react';
import { ProductionData } from '../types';
import { FileText, Tag, Play } from 'lucide-react';

interface Props {
  data: ProductionData;
  onStart: (partialData: Partial<ProductionData>) => void;
  isLoading: boolean;
}

const Step2JobSetup: React.FC<Props> = ({ data, onStart, isLoading }) => {
  const [opNumber, setOpNumber] = useState(data.opNumber);
  const [cpNumber, setCpNumber] = useState(data.cpNumber);
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!opNumber.trim() || !cpNumber.trim()) {
      setError('Por favor, preencha a OP e o código do produto.');
      return;
    }
    onStart({ opNumber, cpNumber });
  };

  return (
    <div className="w-full max-w-md bg-white rounded-xl shadow-lg p-8 animate-fade-in">
       <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center gap-2">
        <span className="bg-indigo-100 text-indigo-600 p-2 rounded-lg"><FileText size={24} /></span>
        Dados da Produção
      </h2>

      <div className="mb-6 p-4 bg-gray-50 rounded-lg border border-gray-100 text-sm">
        <p><span className="font-semibold text-gray-600">Operador:</span> {data.operatorName}</p>
        <p><span className="font-semibold text-gray-600">Máquina:</span> {data.machineId}</p>
      </div>
      
      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">OP (Ordem de Produção)</label>
          <div className="relative">
             <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-400">
              <FileText size={18} />
            </div>
            <input
              type="text"
              className="w-full pl-10 px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-colors"
              placeholder="Ex: 102030"
              value={opNumber}
              onChange={(e) => setOpNumber(e.target.value)}
              disabled={isLoading}
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">CP (Código Produto)</label>
          <div className="relative">
             <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-400">
              <Tag size={18} />
            </div>
            <input
              type="text"
              className="w-full pl-10 px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-colors"
              placeholder="Ex: PRD-X99"
              value={cpNumber}
              onChange={(e) => setCpNumber(e.target.value)}
              disabled={isLoading}
            />
          </div>
        </div>

        {error && <p className="text-red-500 text-sm">{error}</p>}

        <button
          type="submit"
          disabled={isLoading}
          className={`w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-4 rounded-lg transition-all transform active:scale-95 shadow-md flex justify-center items-center gap-2 ${isLoading ? 'opacity-70 cursor-not-allowed' : ''}`}
        >
          {isLoading ? (
             <span className="w-6 h-6 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
          ) : (
            <>INICIAR <Play size={20} fill="currentColor" /></>
          )}
        </button>
      </form>
    </div>
  );
};

export default Step2JobSetup;
