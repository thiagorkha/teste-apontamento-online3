import React, { useState } from 'react';
import { AppStep, ProductionData } from './types';
import * as api from './services/sheetsApi';
import { IS_MOCK_MODE } from './constants';
import Step1Operator from './components/Step1Operator';
import Step2JobSetup from './components/Step2JobSetup';
import Step3Timer from './components/Step3Timer';
import Step4Summary from './components/Step4Summary';
import { CheckCircle, AlertTriangle } from 'lucide-react';

const INITIAL_DATA: ProductionData = {
  rowId: null,
  operatorName: '',
  machineId: '',
  opNumber: '',
  cpNumber: '',
  startTime: null,
  endTime: null,
  durationSeconds: 0,
  quantity: '',
  observations: ''
};

const App: React.FC = () => {
  const [step, setStep] = useState<AppStep>(AppStep.OPERATOR_INFO);
  const [data, setData] = useState<ProductionData>(INITIAL_DATA);
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  // Step 1 -> 2: Save Operator
  const handleOperatorNext = async (partialData: Partial<ProductionData>) => {
    setIsLoading(true);
    setErrorMessage('');
    
    // Optimistic update
    const newData = { ...data, ...partialData };
    setData(newData);

    const response = await api.logOperatorInfo({ 
      operatorName: newData.operatorName, 
      machineId: newData.machineId 
    });

    setIsLoading(false);

    if (response.success && response.rowId) {
      setData(prev => ({ ...prev, rowId: response.rowId! }));
      setStep(AppStep.JOB_SETUP);
    } else {
      setErrorMessage(response.message || 'Falha ao conectar com o servidor.');
    }
  };

  // Step 2 -> 3: Start Job
  const handleStartJob = async (partialData: Partial<ProductionData>) => {
    if (!data.rowId) {
      setErrorMessage("Erro crítico: ID da linha perdido. Reinicie.");
      return;
    }

    setIsLoading(true);
    setErrorMessage('');

    const newData = { ...data, ...partialData };
    setData(newData);

    const response = await api.startJob(data.rowId, {
      opNumber: newData.opNumber,
      cpNumber: newData.cpNumber
    });

    setIsLoading(false);

    if (response.success) {
      // Use server timestamp if available, otherwise local
      const startTime = response.timestamp || new Date().toISOString();
      setData(prev => ({ ...prev, startTime }));
      setStep(AppStep.PRODUCTION_TIMER);
    } else {
      setErrorMessage(response.message);
    }
  };

  // Step 3 -> 4: Stop Timer
  const handleFinishTimer = (durationSeconds: number) => {
    setData(prev => ({
      ...prev,
      durationSeconds,
      endTime: new Date().toISOString()
    }));
    setStep(AppStep.SUMMARY_AND_SAVE);
  };

  // Step 4 -> 5: Save Final Data
  const handleSaveFinal = async (partialData: Partial<ProductionData>) => {
    if (!data.rowId) return;

    setIsLoading(true);
    setErrorMessage('');

    const newData = { ...data, ...partialData };
    setData(newData);

    const response = await api.finishJob(data.rowId, {
      quantity: newData.quantity,
      observations: newData.observations,
      durationSeconds: newData.durationSeconds
    });

    setIsLoading(false);

    if (response.success) {
      setStep(AppStep.SUCCESS);
    } else {
      setErrorMessage(response.message);
    }
  };

  const handleReset = () => {
    setData(INITIAL_DATA);
    setStep(AppStep.OPERATOR_INFO);
    setErrorMessage('');
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-4 bg-gray-100 relative overflow-hidden">
      
      {/* Background Decor */}
      <div className="absolute top-0 left-0 w-full h-64 bg-gradient-to-br from-blue-700 to-indigo-800 rounded-b-[50px] shadow-xl z-0"></div>
      
      <div className="z-10 w-full max-w-md mb-6 flex justify-between items-center text-white px-2">
        <h1 className="text-xl font-bold tracking-tight">ProdTrack</h1>
        <div className="text-xs font-mono bg-white/20 px-2 py-1 rounded">
          {IS_MOCK_MODE ? 'MOCK MODE' : 'ONLINE'}
        </div>
      </div>

      <div className="z-10 w-full max-w-md flex flex-col items-center">
        {errorMessage && (
           <div className="w-full mb-4 p-4 bg-red-100 text-red-700 border border-red-200 rounded-lg flex items-center gap-2 animate-bounce">
             <AlertTriangle size={20} />
             {errorMessage}
           </div>
        )}

        {step === AppStep.OPERATOR_INFO && (
          <Step1Operator data={data} onNext={handleOperatorNext} isLoading={isLoading} />
        )}
        
        {step === AppStep.JOB_SETUP && (
          <Step2JobSetup data={data} onStart={handleStartJob} isLoading={isLoading} />
        )}

        {step === AppStep.PRODUCTION_TIMER && (
          <Step3Timer startTime={data.startTime} onFinish={handleFinishTimer} />
        )}

        {step === AppStep.SUMMARY_AND_SAVE && (
          <Step4Summary data={data} onSave={handleSaveFinal} isLoading={isLoading} />
        )}

        {step === AppStep.SUCCESS && (
          <div className="bg-white rounded-xl shadow-lg p-8 text-center w-full animate-fade-in">
            <div className="flex justify-center mb-4">
              <CheckCircle size={64} className="text-green-500" />
            </div>
            <h2 className="text-2xl font-bold text-gray-800 mb-2">Sucesso!</h2>
            <p className="text-gray-600 mb-8">Os dados da produção foram salvos na planilha.</p>
            <button
              onClick={handleReset}
              className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 rounded-lg transition-colors shadow-md"
            >
              Nova Produção
            </button>
          </div>
        )}

        {/* Step Indicators */}
        {step !== AppStep.SUCCESS && (
           <div className="flex gap-2 mt-8">
             {[1, 2, 3, 4].map((s) => (
               <div 
                 key={s} 
                 className={`h-2 rounded-full transition-all duration-300 ${s === step ? 'w-8 bg-blue-600' : s < step ? 'w-2 bg-blue-400' : 'w-2 bg-gray-300'}`} 
               />
             ))}
           </div>
        )}
      </div>
    </div>
  );
};

export default App;
