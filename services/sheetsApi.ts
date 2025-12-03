import { GOOGLE_SCRIPT_URL, IS_MOCK_MODE } from '../constants';
import { ProductionData, ApiResponse } from '../types';

/**
 * Helper to simulate network delay in Mock Mode
 */
const mockDelay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

/**
 * STAGE 1: Log Operator and Machine
 * Creates a new row in the sheet and returns the row ID.
 */
export const logOperatorInfo = async (data: Pick<ProductionData, 'operatorName' | 'machineId'>): Promise<ApiResponse> => {
  if (IS_MOCK_MODE) {
    await mockDelay(800);
    console.log('[MOCK API] Saved Operator:', data);
    return { success: true, message: 'Operator saved', rowId: Math.floor(Math.random() * 1000) };
  }

  try {
    const formData = new FormData();
    formData.append('action', 'INIT');
    formData.append('operatorName', data.operatorName);
    formData.append('machineId', data.machineId);

    const response = await fetch(GOOGLE_SCRIPT_URL, { method: 'POST', body: formData });
    return await response.json();
  } catch (error) {
    console.error("API Error", error);
    return { success: false, message: 'Erro de conexão com a planilha.' };
  }
};

/**
 * STAGE 2: Start Job
 * Updates the existing row with OP, CP and Start Time.
 */
export const startJob = async (rowId: number, data: Pick<ProductionData, 'opNumber' | 'cpNumber'>): Promise<ApiResponse> => {
  if (IS_MOCK_MODE) {
    await mockDelay(800);
    console.log('[MOCK API] Job Started:', data, 'Row:', rowId);
    return { success: true, message: 'Job started', timestamp: new Date().toISOString() };
  }

  try {
    const formData = new FormData();
    formData.append('action', 'START');
    formData.append('rowId', rowId.toString());
    formData.append('opNumber', data.opNumber);
    formData.append('cpNumber', data.cpNumber);

    const response = await fetch(GOOGLE_SCRIPT_URL, { method: 'POST', body: formData });
    return await response.json();
  } catch (error) {
    console.error("API Error", error);
    return { success: false, message: 'Erro ao iniciar trabalho.' };
  }
};

/**
 * STAGE 3: Finish Job
 * Updates the existing row with End Time, Quantity, and Obs.
 */
export const finishJob = async (rowId: number, data: Pick<ProductionData, 'quantity' | 'observations' | 'durationSeconds'>): Promise<ApiResponse> => {
  if (IS_MOCK_MODE) {
    await mockDelay(1000);
    console.log('[MOCK API] Job Finished:', data, 'Row:', rowId);
    return { success: true, message: 'Job finished successfully' };
  }

  try {
    const formData = new FormData();
    formData.append('action', 'FINISH');
    formData.append('rowId', rowId.toString());
    formData.append('quantity', data.quantity);
    formData.append('observations', data.observations);
    formData.append('duration', data.durationSeconds.toString());

    const response = await fetch(GOOGLE_SCRIPT_URL, { method: 'POST', body: formData });
    return await response.json();
  } catch (error) {
    console.error("API Error", error);
    return { success: false, message: 'Erro ao finalizar trabalho.' };
  }
};
