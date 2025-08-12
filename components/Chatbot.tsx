import React, { useState, useEffect, useRef } from 'react';
import type { Message, FlowStep, AppointmentType, FlowContext, DoctorKey, UserData } from '../types';
import { DOCTOR_INFO, CLINIC_INFO, MESSAGES } from '../constants';
import ChatMessage from './ChatMessage';
import OptionButton from './OptionButton';
import UserInfoForm from './UserInfoForm';
import SymptomForm from './SymptomForm';

const Chatbot: React.FC = () => {
  const [messages, setMessages] = useState<Message[]>([]);
  const [flowStep, setFlowStep] = useState<FlowStep>('INITIAL');
  const [context, setContext] = useState<FlowContext>({ appointmentType: null });
  const [isBotTyping, setIsBotTyping] = useState(false);
  const chatEndRef = useRef<HTMLDivElement>(null);

  const addMessage = (sender: 'user' | 'bot', content: React.ReactNode) => {
    setMessages(prev => [...prev, { id: Date.now() + Math.random(), sender, content }]);
  };

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isBotTyping]);

  useEffect(() => {
    const isInitialStep = flowStep === 'INITIAL';
    // Prevent re-triggering welcome message if messages already exist
    if (messages.length > 0 && isInitialStep) {
        return;
    }

    setIsBotTyping(true);
    setTimeout(() => {
        let botMessage: React.ReactNode = MESSAGES.chooseOption;

        switch (flowStep) {
          case 'INFO_MENU':
            botMessage = MESSAGES.infoPrompt;
            break;
          case 'SHOW_ADDRESS':
            botMessage = `Nosso endereço é: ${CLINIC_INFO.address}`;
            break;
          case 'SHOW_SCHEDULING_HOURS':
            botMessage = `Nosso horário para agendamento é: ${CLINIC_INFO.schedulingHours}`;
            break;
          case 'SPECIALIST_INFO_MENU':
            const doctorName = context.selectedDoctor ? DOCTOR_INFO[context.selectedDoctor].name : '';
            botMessage = MESSAGES.specialistInfoPrompt(doctorName);
            break;
          case 'SHOW_CV':
            const cvDoctor = context.selectedDoctor ? DOCTOR_INFO[context.selectedDoctor] : null;
            botMessage = cvDoctor ? MESSAGES.cv(cvDoctor.name, cvDoctor.cv) : '';
            break;
          case 'SHOW_PLANS':
            const plansDoctor = context.selectedDoctor ? DOCTOR_INFO[context.selectedDoctor] : null;
            botMessage = plansDoctor ? MESSAGES.plans(plansDoctor.name, plansDoctor.plans) : '';
            break;
          case 'SHOW_SPECIALIST_SCHEDULE':
            const scheduleDoctor = context.selectedDoctor ? DOCTOR_INFO[context.selectedDoctor] : null;
            botMessage = scheduleDoctor ? MESSAGES.schedule(scheduleDoctor.name, scheduleDoctor.schedule) : '';
            break;
          case 'APPOINTMENT_FORM':
            if (context.appointmentType) {
                botMessage = MESSAGES.appointmentFormPrompt(context.appointmentType);
            }
            break;
          case 'SPECIALTY_SELECTION':
              botMessage = MESSAGES.specialtyPrompt;
              break;
          case 'SYMPTOM_DESCRIPTION':
              botMessage = MESSAGES.symptomPrompt;
              break;
          case 'TRANSFER_TO_SECRETARY':
              if(context.userData && context.appointmentType && context.selectedSpecialty) {
                  botMessage = MESSAGES.transfer(context.userData.name.split(' ')[0], context.appointmentType, context.selectedSpecialty, context.symptoms);
              }
              break;
          case 'END_CHAT':
            botMessage = MESSAGES.endChat;
            break;
          case 'INITIAL':
            botMessage = MESSAGES.welcome;
            break;
        }
        addMessage('bot', botMessage);
        setIsBotTyping(false);
    }, isInitialStep ? 1000 : 700);
  }, [flowStep]);
  
  const changeFlowStep = (nextStep: FlowStep, userMessage?: string) => {
    if (userMessage) {
      addMessage('user', userMessage);
    }
    setFlowStep(nextStep);
  };

  const handleAppointmentTypeSelect = (type: AppointmentType) => {
    setContext(prev => ({ ...prev, appointmentType: type }));
    changeFlowStep('APPOINTMENT_FORM', type);
  }
  
  const handleFormSubmit = (data: UserData) => {
    setContext(prev => ({ ...prev, userData: data }));
    const userMessage = `**Dados do Paciente**\nNome: ${data.name}\nCPF: ${data.cpf.slice(0, 7)}...`;
    changeFlowStep('SPECIALTY_SELECTION', userMessage);
  }

  const handleSpecialtySelect = (specialtyValue: string, specialtyLabel: string) => {
    setContext(prev => ({ ...prev, selectedSpecialty: specialtyValue }));
    changeFlowStep('SYMPTOM_DESCRIPTION', specialtyLabel);
  }

  const handleSymptomSubmit = (symptoms: string) => {
      setContext(prev => ({ ...prev, symptoms }));
      const userMessage = `Sintomas: ${symptoms.length > 60 ? symptoms.substring(0, 57) + '...' : symptoms}`;
      changeFlowStep('TRANSFER_TO_SECRETARY', userMessage);
  }
  
  const handleSpecialistInfoSelect = (doctorKey: DoctorKey) => {
    setContext(prev => ({ ...prev, selectedDoctor: doctorKey }));
    changeFlowStep('SPECIALIST_INFO_MENU', `Sobre ${DOCTOR_INFO[doctorKey].name}`);
  }
  
  const handleBackTo = (targetStep: FlowStep) => {
    changeFlowStep(targetStep, 'Voltar');
  }

  const renderActions = () => {
    if (isBotTyping || flowStep === 'TRANSFER_TO_SECRETARY' || flowStep === 'END_CHAT') {
      return null;
    }

    const actionContainerClasses = "p-4 bg-white/80 backdrop-blur-sm border-t border-gray-200/80";

    switch (flowStep) {
      case 'INITIAL':
        return (
          <div className={actionContainerClasses}>
            <div className="grid grid-cols-2 gap-2">
              <OptionButton label="Nova Consulta" onClick={() => handleAppointmentTypeSelect('Nova Consulta')} />
              <OptionButton label="Consulta de Retorno" onClick={() => handleAppointmentTypeSelect('Consulta de Retorno')} />
              <OptionButton label="Informações" onClick={() => changeFlowStep('INFO_MENU', "Informações")} variant="secondary" />
              <OptionButton label="Sair" onClick={() => changeFlowStep('END_CHAT', "Sair")} variant="secondary" />
            </div>
          </div>
        );
      case 'INFO_MENU':
         return (
          <div className={actionContainerClasses + " space-y-2"}>
            <div className="grid grid-cols-2 gap-2">
              <OptionButton label={`${DOCTOR_INFO.GUSTAVO.name}`} onClick={() => handleSpecialistInfoSelect('GUSTAVO')} variant="secondary" />
              <OptionButton label={`${DOCTOR_INFO.GLEYTON.name}`} onClick={() => handleSpecialistInfoSelect('GLEYTON')} variant="secondary" />
              <OptionButton label="Horários" onClick={() => changeFlowStep('SHOW_SCHEDULING_HOURS', 'Horário de Agendamento')} variant="secondary" />
              <OptionButton label="Endereço" onClick={() => changeFlowStep('SHOW_ADDRESS', 'Endereço')} variant="secondary" />
            </div>
            <OptionButton label="Voltar" onClick={() => handleBackTo('INITIAL')} />
          </div>
         );
      case 'SHOW_ADDRESS':
      case 'SHOW_SCHEDULING_HOURS':
          return (
              <div className={actionContainerClasses}>
                  <OptionButton label="Voltar para Informações" onClick={() => handleBackTo('INFO_MENU')} />
              </div>
          );
      case 'SPECIALIST_INFO_MENU':
          return (
              <div className={actionContainerClasses + " space-y-2"}>
                <div className="grid grid-cols-2 gap-2">
                  <OptionButton label="Currículo" onClick={() => changeFlowStep('SHOW_CV', "Ver Currículo")} variant="secondary"/>
                  <OptionButton label="Planos Aceitos" onClick={() => changeFlowStep('SHOW_PLANS', 'Planos Aceitos')} variant="secondary"/>
                  <OptionButton label="Horários" onClick={() => changeFlowStep('SHOW_SPECIALIST_SCHEDULE', 'Horários')} variant="secondary"/>
                  <OptionButton label="Agendar" onClick={() => handleAppointmentTypeSelect('Nova Consulta')} />
                </div>
                <OptionButton label="Ver outro especialista" onClick={() => handleBackTo('INFO_MENU')} variant="secondary"/>
              </div>
          );
      case 'SHOW_CV':
      case 'SHOW_PLANS':
      case 'SHOW_SPECIALIST_SCHEDULE':
          return (
            <div className={actionContainerClasses}>
              <OptionButton label="Voltar" onClick={() => handleBackTo('SPECIALIST_INFO_MENU')} />
            </div>
          );
      case 'APPOINTMENT_FORM':
          return <div className={actionContainerClasses}><UserInfoForm onSubmit={handleFormSubmit} onBack={() => handleBackTo('INITIAL')} /></div>;
      case 'SPECIALTY_SELECTION':
          return (
              <div className={actionContainerClasses + " space-y-2"}>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-2">
                    <OptionButton label="Pneumologista" onClick={() => handleSpecialtySelect('Pneumologia', 'Pneumologista')} variant="secondary"/>
                    <OptionButton label="Médico do Sono" onClick={() => handleSpecialtySelect('Medicina do Sono', 'Médico do Sono')} variant="secondary"/>
                    <OptionButton label="Endocrinologista" onClick={() => handleSpecialtySelect('Endocrinologia', 'Endocrinologista')} variant="secondary"/>
                  </div>
                  <OptionButton label="Voltar ao Início" onClick={() => handleBackTo('INITIAL')} />
              </div>
          );
      case 'SYMPTOM_DESCRIPTION':
        return <div className={actionContainerClasses}><SymptomForm onSubmit={handleSymptomSubmit} onBack={() => handleBackTo('SPECIALTY_SELECTION')} /></div>;
      default:
        return null;
    }
  };

  return (
    <div className="w-full h-full flex flex-col bg-gray-50 rounded-2xl shadow-2xl overflow-hidden border-2 border-white font-sans">
      <header className="bg-white text-secondary p-4 text-center shadow-sm z-10 rounded-t-xl border-b border-gray-200 flex items-center justify-center space-x-3">
        <img src="/logo-icon.png" alt="Pneumosono Logo" className="h-8 w-8"/>
        <div>
            <h1 className="text-lg font-bold">{CLINIC_INFO.name}</h1>
            <p className="text-xs text-gray-500 -mt-1">Assistente Virtual</p>
        </div>
      </header>
      <main className="flex-1 overflow-y-auto p-2 space-y-2 bg-dots">
        {messages.map((msg) => <ChatMessage key={msg.id} message={msg} />)}
        {isBotTyping && (
          <div className="flex items-start gap-3 py-2 px-4">
             <div className="w-8 h-8 rounded-full bg-white border border-gray-200 flex items-center justify-center text-white font-bold text-sm flex-shrink-0 shadow-sm">
                <img src="/logo-icon.png" alt="Pneumosono Bot" className="w-6 h-6"/>
             </div>
             <div className="rounded-xl rounded-bl-none p-3 max-w-md shadow-sm bg-white text-gray-800 flex items-center space-x-2">
                <div className="w-2 h-2 bg-gray-400 rounded-full animate-pulse" style={{ animationDelay: '0s' }}></div>
                <div className="w-2 h-2 bg-gray-400 rounded-full animate-pulse" style={{ animationDelay: '0.2s' }}></div>
                <div className="w-2 h-2 bg-gray-400 rounded-full animate-pulse" style={{ animationDelay: '0.4s' }}></div>
             </div>
          </div>
        )}
        <div ref={chatEndRef} />
      </main>
      <footer className="shrink-0">{renderActions()}</footer>
    </div>
  );
};

export default Chatbot;
