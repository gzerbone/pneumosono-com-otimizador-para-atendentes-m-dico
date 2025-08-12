import type { DoctorKey } from './types';

export const DOCTOR_INFO = {
  GUSTAVO: {
    name: "Dr. Gustavo Magno Baptista",
    specialties: ["Pneumologista", "Médico do Sono"],
    cv: "Dr. Gustavo Magno Baptista é um renomado especialista com vasta experiência no diagnóstico e tratamento de distúrbios respiratórios e do sono. Sua abordagem é focada no bem-estar integral do paciente, combinando tecnologia de ponta e cuidado humanizado.",
    plans: ["Particular", "Cassi"],
    schedule: "Atendimento em Pneumologia e Medicina do Sono:\nSegundas e Quartas, das 9h às 18h.",
  },
  GLEYTON: {
    name: "Dr. Gleyton Porto",
    specialties: ["Endocrinologista"],
    cv: "Dr. Gleyton Porto é especialista em Endocrinologia e Metabologia, dedicado ao tratamento de desordens hormonais, diabetes e obesidade. Seu compromisso é com a saúde e a qualidade de vida de seus pacientes através de um acompanhamento completo e personalizado.",
    plans: ["Particular"],
    schedule: "Atendimento em Endocrinologia:\nTerças e Quintas, das 8h às 17h.",
  },
};

export const getDoctorBySpecialty = (specialty: string): DoctorKey | undefined => {
  if (specialty === 'Pneumologista' || specialty === 'Médico do Sono') {
    return 'GUSTAVO';
  }
  if (specialty === 'Endocrinologista') {
    return 'GLEYTON';
  }
  return undefined;
};

export const CLINIC_INFO = {
  name: "Pneumosono",
  address: "R. Miguel Calmom, 225 - Centro, Itabuna - BA, 45600-101",
  phone: "557388875388", // Placeholder for WhatsApp - Use o formato internacional sem '+' ou espaços
  schedulingHours: "Segunda a Sexta, das 8h às 16h.",
};

export const MESSAGES = {
  welcome: "Olá! Sou o assistente virtual da Pneumosono. Estou aqui para agilizar seu atendimento. Como posso ajudar?",
  whatsappWelcome: "Olá! Visitei o site da Pneumosono e gostaria de agendar uma consulta.",
  infoPrompt: "Selecione uma das opções abaixo para saber mais sobre nossa clínica.",
  specialistInfoPrompt: (doctorName: string) => `O que você gostaria de saber sobre o ${doctorName}?`,
  appointmentFormPrompt: (type: 'Nova Consulta' | 'Consulta de Retorno') => `Para agilizar o agendamento da sua ${type}, por favor, informe seu nome completo e CPF.`,
  specialtyPrompt: "Agora, por favor, selecione a especialidade desejada para a consulta.",
  symptomPrompt: "Entendido. Para direcionar melhor seu caso, por favor, descreva brevemente o que você está sentindo.",
  transfer: (userName: string, appointmentType: string, specialty: string, symptoms?: string) => {
    let baseMessage = `Obrigado, ${userName}! Suas informações foram recebidas. Você será transferido para uma de nossas secretárias para finalizar o agendamento da sua ${appointmentType} em ${specialty}.`;
    if (symptoms && symptoms.trim()) {
      baseMessage += `\n\nResumo para a secretária:\n*Sintomas:* ${symptoms}`;
    }
    return baseMessage;
  },
  endChat: "Obrigado por seu contato. A Pneumosono agradece!",
  invalidInput: "Desculpe, não entendi. Por favor, selecione uma das opções.",
  goBack: "Retornando ao menu anterior...",
  chooseOption: "Por favor, escolha uma das opções abaixo.",
  cv: (doctorName: string, cv: string) => `**Currículo - ${doctorName}**\n\n${cv}`,
  plans: (doctorName: string, plans: string[]) => `**Planos Aceitos - ${doctorName}**\n\n- ${plans.join('\n- ')}`,
  schedule: (doctorName: string, schedule: string) => `**Horários - ${doctorName}**\n\n${schedule}`,
};