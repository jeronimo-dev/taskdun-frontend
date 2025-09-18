import React, { useState } from 'react';
import { Page, Client } from '../types';

interface TaskMappingRunnerPageProps {
    client: Client;
    onNavigate: (page: Page) => void;
    onSaveResults: (clientId: string, results: Record<string, string>) => void;
}

// Data structure for our onboarding questions, inspired by the original task mapping and the new UI
const questions = [
  { 
    variableName: 'var-historia-negocio',
    prompt: "Excelente. Primeiro, a história. Qual o nome ou marca que seu cliente utiliza? Peça a ele para contar um pouco sobre a história do negócio de forma resumida.", 
    placeholder: 'Sua resposta aqui...' 
  },
  { 
    variableName: 'var-dor-original', 
    prompt: "Agora, vamos mergulhar na origem. Todo grande negócio nasce de uma frustração. Qual era a dor, a pedra no sapato do seu cliente que o fez dizer: 'Chega! Alguém precisa resolver isso'?",
    placeholder: 'Descreva a frustração original...' 
  },
  { 
    variableName: 'var-visao-futuro', 
    prompt: "Entendido. Agora, vamos transformar essa frustração em uma visão. Quando ele decidiu criar o negócio, qual era a imagem de futuro que ele tinha em mente? Que mundo ele queria criar?",
    placeholder: 'Descreva a visão/transformação...' 
  },
  { 
    variableName: 'var-falha-mercado', 
    prompt: "Perfeito. Agora conhecemos a alma do negócio. Vamos entender o campo de batalha. Onde os concorrentes do seu cliente falham? Qual é a promessa que eles fazem, mas não cumprem?",
    placeholder: 'Descreva a falha do mercado...' 
  },
  { 
    variableName: 'var-eed-promessa', 
    prompt: "Fantástico. Chegou a hora de criar a 'Bala de Prata'. Qual é a única e grande promessa que só o seu cliente pode fazer e cumprir, e que torna todos os concorrentes instantaneamente obsoletos?",
    placeholder: 'Escreva a grande promessa...' 
  },
  { 
    variableName: 'var-eed-mecanismo', 
    prompt: "Isso é potente. Agora, vamos tornar isso crível. Qual é o mecanismo, o processo único ou a 'magia técnica' que permite que seu cliente entregue essa promessa de forma consistente?",
    placeholder: 'Descreva o mecanismo único...' 
  },
  { 
    variableName: 'var-objecao-principal', 
    prompt: "Estamos na reta final. Qual é o maior medo ou a objeção mais cínica que um cliente teria ao ouvir essa promessa? O que o faria pensar 'Isso é bom demais para ser verdade'?",
    placeholder: 'Descreva a maior objeção...' 
  },
];


export const TaskMappingRunnerPage: React.FC<TaskMappingRunnerPageProps> = ({ client, onNavigate, onSaveResults }) => {
    const [currentStep, setCurrentStep] = useState(0);
    const [answers, setAnswers] = useState<Record<string, string>>({});
    const [isComplete, setIsComplete] = useState(false);
    
    const currentQuestion = questions[currentStep];
    const progress = Math.round(((currentStep) / questions.length) * 100);

    const handleAnswerChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
        setAnswers({
            ...answers,
            [currentQuestion.variableName]: e.target.value,
        });
    };

    const handleContinue = () => {
        if (currentStep < questions.length - 1) {
            setCurrentStep(currentStep + 1);
        } else {
            // Last step, save and complete
            onSaveResults(client.id, answers);
            setIsComplete(true);
            setTimeout(() => {
                onNavigate('clients');
            }, 3000);
        }
    };

    if (isComplete) {
        return (
            <main className="flex-1 p-8 flex flex-col items-center justify-center h-screen text-[var(--c-text-main)] bg-[var(--c-bg-body)]">
                 <div className="w-full h-full flex flex-col items-center justify-center rounded-lg animate-fade-in-up">
                    <span className="material-icons text-8xl text-green-500 mb-4">check_circle</span>
                    <h2 className="text-2xl font-bold text-white mb-2">Onboarding salvo com sucesso!</h2>
                    <p className="text-[var(--c-text-secondary)]">Os resultados foram salvos para {client.name}.</p>
                    <p className="text-[var(--c-text-secondary)] mt-1">Você será redirecionado em breve...</p>
                </div>
            </main>
        )
    }

    return (
        <main className="flex-1 flex flex-col h-screen text-[var(--c-text-main)] overflow-hidden bg-[var(--c-bg-body)]">
            <div className="px-8 pt-8 flex-shrink-0">
                <h2 className="text-sm font-bold uppercase tracking-widest text-[var(--c-text-secondary)]">ONBOARDING DO CLIENTE: <span className="text-white">{client.name}</span></h2>
                <div className="mt-4">
                    <div className="w-full bg-[var(--c-bg-input)] rounded-full h-2.5 border border-[var(--c-border-color)]">
                        <div 
                            className="bg-yellow-400 h-2 rounded-full" 
                            style={{ width: `${progress}%`, transition: 'width 0.5s ease-in-out' }}
                        ></div>
                    </div>
                    <p className="text-right text-xs text-[var(--c-text-secondary)] mt-1">{progress}% Concluído</p>
                </div>
            </div>

            <div className="flex-grow flex flex-col items-center justify-center px-8 text-center animate-fade-in-up">
                <h1 className="text-3xl lg:text-4xl font-semibold text-white max-w-4xl leading-snug">
                    {currentQuestion.prompt}
                </h1>
                <textarea
                    value={answers[currentQuestion.variableName] || ''}
                    onChange={handleAnswerChange}
                    placeholder={currentQuestion.placeholder}
                    className="mt-12 w-full max-w-2xl h-40 bg-[var(--c-bg-card)] border border-[var(--c-border-color)] rounded-lg p-4 text-[var(--c-text-main)] focus:outline-none focus:ring-2 focus:ring-[var(--c-accent-focus)] resize-none"
                    rows={4}
                ></textarea>
            </div>

            <footer className="w-full flex justify-between items-center p-8 flex-shrink-0">
                <button 
                    onClick={() => onNavigate('clients')}
                    className="text-[var(--c-text-secondary)] font-semibold hover:text-white transition-colors"
                >
                    Sair
                </button>
                <button
                    onClick={handleContinue}
                    disabled={!answers[currentQuestion.variableName]?.trim()}
                    className="bg-gray-700 text-gray-200 font-bold py-3 px-8 rounded-lg flex items-center space-x-3 disabled:bg-gray-800 disabled:text-gray-500 disabled:cursor-not-allowed enabled:hover:bg-gray-600 transition-colors"
                >
                    <span>Continuar</span>
                    <div className="relative w-8 h-8">
                        <img src="https://taskdun.com.br/wp-content/uploads/2025/07/Jeras.png" alt="User avatar" className="w-full h-full rounded-full"/>
                        <div className="absolute -inset-0.5 border-2 border-[var(--c-accent-action)] rounded-full"></div>
                    </div>
                </button>
            </footer>
        </main>
    );
};
