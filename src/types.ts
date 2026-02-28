export interface StudentData {
  hoursStudied: number;
  attendanceRate: number;
  assignmentsCompleted: number;
  sleepHours: number;
  previousGpa: number;
}

export interface PredictionResult {
  predictedGrade: string;
  probabilityOfPassing: number;
  riskLevel: 'Low' | 'Medium' | 'High';
  keyFactors: string[];
  explanation: string;
}
