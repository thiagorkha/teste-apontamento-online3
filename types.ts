export enum AppStep {
  OPERATOR_INFO = 1,
  JOB_SETUP = 2,
  PRODUCTION_TIMER = 3,
  SUMMARY_AND_SAVE = 4,
  SUCCESS = 5
}

export interface ProductionData {
  rowId: number | null; // Returned from Google Sheets to identify the row to update
  operatorName: string;
  machineId: string;
  opNumber: string; // Ordem de Produção
  cpNumber: string; // Código Produto
  startTime: string | null;
  endTime: string | null;
  durationSeconds: number;
  quantity: string;
  observations: string;
}

export interface ApiResponse {
  success: boolean;
  message: string;
  rowId?: number;
  timestamp?: string;
}
