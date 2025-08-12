import React, { useState, MouseEvent } from 'react';
import { DOCTOR_INFO, CLINIC_INFO, MESSAGES } from './constants';
import Chatbot from './components/Chatbot';

const LungsIcon = () => (
    <img src="/logo-icon.png" alt="Pneumologia Icon" className="h-12 w-12 mx-auto"/>
);

const MoonIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 mx-auto text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M21.752 15.002A9.72 9.72 0 0118 15.75c-5.385 0-9.75-4.365-9.75-9.75 0-1.33.266-2.597.748-3.752A9.753 9.753 0 003 11.25C3 16.635 7.365 21 12.75 21a9.753 9.753 0 009.002-5.998z" />
  </svg>
);

const BeakerIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 mx-auto text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M9.75 3.104v5.714a2.25 2.25 0 01-.659 1.591L5 14.5M9.75 3.104c-.251.023-.501.05-.75.082m.75-.082a24.301 24.301 0 014.5 0m0 0v5.714c0 .597.237 1.17.659 1.591L19 14.5M12 14.5v5.25a2.25 2.25 0 01-2.25 2.25H7.5a2.25 2.25 0 01-2.25-2.25v-5.25M12 14.5h.008v.008H12v-.008z" />
    </svg>
);

const ChatIcon = ({ className = "w-6 h-6" }) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 20.25c4.97 0 9-3.694 9-8.25s-4.03-8.25-9-8.25S3 7.444 3 12c0 2.104.859 4.023 2.273 5.48.432.447.74 1.04.586 1.641a4.483 4.483 0 0 1-.923 1.785A5.969 5.969 0 0 0 6 21c1.282 0 2.47-.402 3.445-1.087.81.22 1.668.337 2.555.337Z" />
    </svg>
);

const WhatsAppIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-7 h-7">
        <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.894 11.892-1.99 0-3.903-.52-5.613-1.476l-6.235 1.728zM7.412 19.56c1.606.971 3.462 1.488 5.423 1.488 5.484 0 9.92-4.436 9.922-9.92.001-5.485-4.436-9.92-9.919-9.92-5.485 0-9.92 4.436-9.92 9.92.001 2.021.597 3.931 1.696 5.667l-1.127 4.112 4.211-1.16z" />
    </svg>
);

const App: React.FC = () => {
    const [isChatOpen, setIsChatOpen] = useState(false);

    const openChat = () => setIsChatOpen(true);
    const closeChat = () => setIsChatOpen(false);

    const handleNavClick = (event: MouseEvent<HTMLAnchorElement>) => {
        event.preventDefault();
        const targetId = event.currentTarget.getAttribute('href')?.slice(1);
        if (targetId) {
            const targetElement = document.getElementById(targetId);
            if (targetElement) {
                const headerOffset = document.querySelector('header')?.offsetHeight || 80; // 80 as a fallback
                const elementPosition = targetElement.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
                
                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
            }
        }
    };

    const whatsappUrl = `https://wa.me/${CLINIC_INFO.phone}?text=${encodeURIComponent(MESSAGES.whatsappWelcome)}`;

    return (
        <div className="bg-background">
            <header className="bg-white/80 backdrop-blur-md sticky top-0 z-40 shadow-sm">
                <nav className="container mx-auto px-6 py-3 flex justify-between items-center">
                    <a href="#inicio" onClick={handleNavClick} className="flex items-center">
                       <img src="/logo.png" alt="Pneumosono Logo" className="h-12 mr-3"/>
                    </a>
                    <div className="hidden md:flex items-center space-x-6 text-text-secondary font-medium">
                        <a href="#sobre" onClick={handleNavClick} className="hover:text-primary transition-colors duration-300">Sobre Nós</a>
                        <a href="#especialidades" onClick={handleNavClick} className="hover:text-primary transition-colors duration-300">Especialidades</a>
                        <a href="#contato" onClick={handleNavClick} className="hover:text-primary transition-colors duration-300">Contato</a>
                    </div>
                    <button onClick={openChat} className="hidden md:flex items-center gap-2 btn btn-primary">
                        <ChatIcon className="w-5 h-5" />
                        Agendar Consulta
                    </button>
                </nav>
            </header>

            <main>
                <section id="inicio" className="py-24 md:py-40 bg-white">
                    <div className="container mx-auto px-6 text-center">
                        <h1 className="text-4xl md:text-6xl font-bold mb-4 text-secondary leading-tight">Cuidando da sua <span className="text-primary">respiração</span> e do seu <span className="text-primary">sono</span>.</h1>
                        <p className="max-w-3xl mx-auto text-lg md:text-xl text-text-secondary mb-10">Atendimento especializado em Pneumologia, Medicina do Sono e Endocrinologia com foco total no seu bem-estar.</p>
                        <button onClick={openChat} className="btn btn-primary text-lg inline-flex items-center gap-3">
                            <ChatIcon className="w-6 h-6" />
                            Fale com nosso Assistente Virtual
                        </button>
                    </div>
                </section>

                <section id="sobre" className="py-24">
                    <div className="container mx-auto px-6">
                        <div className="text-center mb-16">
                            <h2 className="text-4xl font-bold text-secondary">Nossos Especialistas</h2>
                            <p className="text-lg mt-2 text-text-secondary">Conheça a equipe dedicada ao seu cuidado.</p>
                        </div>
                        <div className="grid md:grid-cols-2 gap-10 max-w-5xl mx-auto">
                            {[DOCTOR_INFO.GUSTAVO, DOCTOR_INFO.GLEYTON].map(doc => (
                                <div key={doc.name} className="bg-surface rounded-xl shadow-md p-8 flex flex-col transition-all duration-300 hover:shadow-lg hover:-translate-y-2">
                                    <div className="text-center flex-grow">
                                        <h3 className="text-2xl font-bold text-secondary">{doc.name}</h3>
                                        <div className="flex justify-center gap-2 my-3">
                                            {doc.specialties.map(spec => (
                                                <span key={spec} className="bg-primary-light text-primary text-xs font-semibold px-3 py-1 rounded-full">{spec}</span>
                                            ))}
                                        </div>
                                        <p className="text-text-secondary leading-relaxed mt-4">{doc.cv}</p>
                                    </div>
                                    <div className="mt-6 pt-4 border-t border-gray-200/70 text-center">
                                         <h4 className="text-sm font-semibold text-gray-500 mb-3">Convênios Aceitos</h4>
                                         <div className="flex justify-center flex-wrap gap-2">
                                            {doc.plans.map(plan => (
                                                <span key={plan} className="bg-gray-100 text-gray-700 text-xs font-medium px-3 py-1.5 rounded-md border border-gray-200">{plan}</span>
                                            ))}
                                         </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                <section id="especialidades" className="py-24 bg-white">
                    <div className="container mx-auto px-6">
                        <div className="text-center mb-16">
                            <h2 className="text-4xl font-bold text-secondary">Nossas Especialidades</h2>
                            <p className="text-lg mt-2 text-text-secondary">Soluções completas para a sua saúde.</p>
                        </div>
                        <div className="grid md:grid-cols-3 gap-8">
                            {[
                                { icon: <LungsIcon />, title: "Pneumologia", desc: "Tratamento de doenças pulmonares como asma, DPOC, e infecções respiratórias." },
                                { icon: <MoonIcon />, title: "Medicina do Sono", desc: "Diagnóstico e tratamento de distúrbios como apneia do sono, insônia e ronco." },
                                { icon: <BeakerIcon />, title: "Endocrinologia", desc: "Cuidado com desordens hormonais, diabetes, tireoide e obesidade." }
                            ].map(spec => (
                                <div key={spec.title} className="bg-surface p-8 rounded-xl shadow-md text-center transition-all duration-300 hover:shadow-lg hover:-translate-y-2">
                                    {spec.icon}
                                    <h3 className="text-2xl font-bold my-4 text-secondary">{spec.title}</h3>
                                    <p className="text-text-secondary">{spec.desc}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>
                
                <section id="contato" className="py-24 bg-primary-light">
                    <div className="container mx-auto px-6 text-center">
                         <h2 className="text-4xl font-bold mb-8 text-secondary">Entre em Contato</h2>
                         <div className="max-w-2xl mx-auto text-text-secondary text-lg space-y-4">
                            <p>{CLINIC_INFO.address}</p>
                            <p>WhatsApp: {CLINIC_INFO.phone}</p>
                            <p>Horário para Agendamento: {CLINIC_INFO.schedulingHours}</p>
                         </div>
                         <div className="mt-10">
                            <a href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(CLINIC_INFO.address)}`} target="_blank" rel="noopener noreferrer" className="btn btn-secondary">
                                Ver no Mapa
                            </a>
                        </div>
                    </div>
                </section>
            </main>

            <footer className="bg-white py-10 border-t border-gray-200">
                <div className="container mx-auto px-6 text-center text-gray-500">
                    <img src="/logo.png" alt="Pneumosono Logo" className="h-14 mx-auto mb-4"/>
                    <p>&copy; {new Date().getFullYear()} {CLINIC_INFO.name}. Todos os direitos reservados.</p>
                    <p className="text-sm mt-2">{CLINIC_INFO.address}</p>
                </div>
            </footer>

            <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="fixed bottom-5 right-5 bg-green-500 text-white w-14 h-14 rounded-full flex items-center justify-center shadow-lg z-30 transition-transform hover:scale-110 animate-pulse-whatsapp">
                <WhatsAppIcon />
            </a>

            <div className={`fixed bottom-5 right-5 md:right-8 md:bottom-8 z-50 transition-all duration-500 ease-in-out ${isChatOpen ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10 pointer-events-none'}`}>
                <div className="w-[calc(100vw-2rem)] max-w-md h-[75vh] max-h-[600px] shadow-2xl rounded-2xl">
                    <Chatbot />
                </div>
                <button onClick={closeChat} title="Fechar Chat" className="absolute -top-3 -right-3 bg-secondary text-white rounded-full p-2 shadow-md hover:bg-opacity-80 transition-all">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                </button>
            </div>
             {isChatOpen && <div onClick={closeChat} className="fixed inset-0 bg-black/30 z-40 md:hidden"></div>}
        </div>
    );
};

export default App;