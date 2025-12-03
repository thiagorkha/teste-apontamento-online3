import React, { useState } from 'react';
import { ProductionData } from '../types';
import { User, Settings } from 'lucide-react';

interface Props {
  data: ProductionData;
  onNext: (partialData: Partial<ProductionData>) => void;
  isLoading: boolean;
}

const Step1Operator: React.FC<Props> = ({ data, onNext, isLoading }) => {
  const [operatorName, setOperatorName] = useState(data.operatorName);
  const [machineId, setMachineId] = useState(data.machineId);
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!operatorName.trim() || !machineId.trim()) {
      setError('Por favor, preencha todos os campos.');
      return;
    }
    setError('');
    onNext({ operatorName, machineId });
  };

  return (
    <div className="w-full max-w-md bg-white rounded-xl shadow-lg p-8 animate-fade-in">
      <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center gap-2">
        <span className="bg-blue-100 text-blue-600 p-2 rounded-lg"><User size={24} /></span>
        Identificação
      </h2>
      
      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Nome do Operador</label>
          <input
            type="text"
            className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
            placeholder="Ex: João Silva"
            value={operatorName}
            onChange={(e) => setOperatorName(e.target.value)}
            disabled={isLoading}
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Máquina</label>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-400">
              <Settings size={18} />
            </div>
            <input
              type="text"
              className="w-full pl-10 px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
              placeholder="Ex: MAQ-05"
              value={machineId}
              onChange={(e) => setMachineId(e.target.value)}
              disabled={isLoading}
            />
          </div>
        </div>

        {error && <p className="text-red-500 text-sm">{error}</p>}

        <button
          type="submit"
          disabled={isLoading}
          className={`w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 rounded-lg transition-all transform active:scale-95 shadow-md flex justify-center items-center ${isLoading ? 'opacity-70 cursor-not-allowed' : ''}`}
        >
          {isLoading ? (
            <span className="w-6 h-6 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
          ) : (
            'Próximo'
          )}
        </button>
      </form>
    </div>
  );
};

export default Step1Operator;
