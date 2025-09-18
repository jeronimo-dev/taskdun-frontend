
import React from 'react';
import { Client } from '../types';

interface PenseDocumentPageProps {
    client: Client;
    onClose: () => void;
}

const PenseDocumentRenderer: React.FC<{ markdown: string }> = ({ markdown }) => {
    const renderLine = (line: string, index: number) => {
        if (line.startsWith('## ')) {
            return <h2 key={index} className="text-2xl font-semibold mt-8 mb-4 border-b border-[#0A0E1A]/20 pb-2">{line.substring(3)}</h2>;
        }
        if (line.startsWith('# ')) {
            const [title, subtitle] = line.substring(2).split(': ');
            return (
                <div key={index} className="text-center my-8">
                    <h1 className="text-4xl font-bold">{title}</h1>
                    {subtitle && <p className="text-lg mt-1">{subtitle}</p>}
                </div>
            );
        }
        if (line.startsWith('> ')) {
            return (
                 <blockquote key={index} className="my-6 p-4 border-l-4 border-[#FFA800] bg-gray-200/50 text-gray-800 italic">
                    {line.substring(2)}
                </blockquote>
            );
        }
        if (line.startsWith('**') && line.endsWith('**')) {
             return <p key={index} className="text-lg font-semibold mt-6">{line.substring(2, line.length - 2)}</p>;
        }
        return <p key={index} className="mb-4">{line}</p>;
    };

    const sections = markdown.split('\n\n');

    return (
        <div>
            {sections.map((section, sectionIndex) => (
                <div key={sectionIndex}>
                    {section.split('\n').map(renderLine)}
                </div>
            ))}
        </div>
    );
};


const PenseDocumentPage: React.FC<PenseDocumentPageProps> = ({ client, onClose }) => {
    if (!client.penseDocument) {
        return (
            <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 text-white">
                <p>Documento P.E.N.S.E. não encontrado para este cliente.</p>
                <button onClick={onClose} className="absolute top-4 right-4">
                    <span className="material-icons text-3xl">close</span>
                </button>
            </div>
        );
    }
    
    return (
        <div className="fixed inset-0 bg-[#F5F7FA] z-50 flex flex-col font-['Inter',_sans-serif] text-[#0A0E1A]">
            {/* Header Fixo */}
            <header className="flex-shrink-0 bg-white/80 backdrop-blur-sm border-b border-gray-300 p-4 shadow-sm">
                <div className="max-w-4xl mx-auto flex justify-between items-center">
                    <div>
                        <h1 className="text-xl font-bold">P.E.N.S.E.</h1>
                        <p className="text-sm text-gray-600">O Blueprint Estratégico para {client.name}</p>
                    </div>
                    <div className="flex items-center space-x-4">
                         <div className="text-right text-xs text-gray-500">
                            <p>Versão: 1.0</p>
                            <p>Autor: Dunner</p>
                        </div>
                        <button onClick={onClose} className="text-gray-600 hover:text-black">
                            <span className="material-icons text-3xl">close</span>
                        </button>
                    </div>
                </div>
            </header>

            {/* Conteúdo Rolável */}
            <main className="flex-1 overflow-y-auto custom-scrollbar">
                <div className="max-w-4xl mx-auto p-8" style={{ lineHeight: 1.5 }}>
                   <PenseDocumentRenderer markdown={client.penseDocument} />
                </div>
            </main>
        </div>
    );
};

export default PenseDocumentPage;
