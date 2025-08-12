export type Sender = 'user' | 'bot';

export interface Message {
  id: number;
  sender: Sender;
  content: React.ReactNode;
}

export type FlowStep = 
  | 'INITIAL'
  | 'INFO_MENU'
  | 'SHOW_ADDRESS'
  | 'SHOW_SCHEDULING_HOURS'
  | 'SPECIALIST_INFO_MENU'
  | 'SHOW_CV'
  | 'SHOW_PLANS'
  | 'SHOW_SPECIALIST_SCHEDULE'
  | 'APPOINTMENT_FORM'
  | 'SPECIALTY_SELECTION'
  | 'SYMPTOM_DESCRIPTION'
  | 'TRANSFER_TO_SECRETARY'
  | 'END_CHAT';

export type SpecialistKey = 'GUSTAVO_PNEUMO' | 'GUSTAVO_SONO' | 'GLEYTON_ENDOCRINO';
export type DoctorKey = 'GUSTAVO' | 'GLEYTON';
export type AppointmentType = 'Nova Consulta' | 'Consulta de Retorno' | null;

export interface UserData {
  name: string;
  cpf: string;
}

export interface FlowContext {
  appointmentType: AppointmentType;
  selectedDoctor?: DoctorKey;
  selectedSpecialty?: string;
  userData?: UserData;
  symptoms?: string;
}
