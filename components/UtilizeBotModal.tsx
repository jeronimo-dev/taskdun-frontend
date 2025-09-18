import React, { useState } from 'react';

interface UtilizeBotModalProps {
    isOpen: boolean;
    onClose: () => void;
    companyName: string;
}

export const UtilizeBotModal: React.FC<UtilizeBotModalProps> = ({ isOpen, onClose, companyName }) => {
    const botUrl = `https://taskbot.taskdun.com.br/${companyName.toLowerCase().replace(/\s+/g, '-')}`;
    const embedCode = `<script
  src="https://taskbot.taskdun.com.br/loader.js"
  data-bot-id="${companyName.toLowerCase().replace(/\s+/g, '-')}-bot"
  async
></script>`;

    const [linkCopied, setLinkCopied] = useState(false);
    const [codeCopied, setCodeCopied] = useState(false);

    const handleCopy = (textToCopy: string, type: 'link' | 'code') => {
        navigator.clipboard.writeText(textToCopy).then(() => {
            if (type === 'link') {
                setLinkCopied(true);
                setTimeout(() => setLinkCopied(false), 2000);
            } else {
                setCodeCopied(true);
                setTimeout(() => setCodeCopied(false), 2000);
            }
        });
    };

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 bg-black bg-opacity-70 flex items-center justify-center z-50 p-4 animate-fade-in-up" onClick={onClose}>
            <div className="bg-[var(--c-bg-card)] shadow-2xl rounded-lg p-8 w-full max-w-2xl relative border border-[var(--c-border-color)]" onClick={(e) => e.stopPropagation()}>
                <button onClick={onClose} className="absolute top-4 right-4 text-[var(--c-text-secondary)] hover:text-[var(--c-text-main)]">
                    <span className="material-icons-outlined">close</span>
                </button>
                <h2 className="text-xl font-semibold text-center mb-2 text-[var(--c-text-main)] font-neue-machina">Utilizar Task Bot</h2>
                <p className="text-center text-sm text-[var(--c-text-secondary)] mb-6">Use o link direto ou incorpore o bot em seu site.</p>
                
                <div className="space-y-6">
                    <div>
                        <label htmlFor="bot-url" className="block text-sm font-medium text-[var(--c-text-secondary)] mb-1">Link Direto do Bot:</label>
                        <div className="flex items-center gap-2">
                            <input 
                                id="bot-url"
                                type="text"
                                value={botUrl}
                                readOnly
                                className="w-full bg-[var(--c-bg-input)] border border-[var(--c-border-color)] text-[var(--c-text-main)] p-3 rounded-md"
                            />
                            <button 
                                onClick={() => handleCopy(botUrl, 'link')}
                                className={`w-28 text-sm font-semibold py-3 px-4 rounded-lg transition-colors flex items-center justify-center ${linkCopied ? 'bg-green-600 text-white' : 'bg-[var(--c-bg-sidebar)] text-white hover:bg-opacity-80'}`}
                            >
                                {linkCopied ? <><span className="material-icons-outlined text-base mr-1">check</span>Copiado!</> : 'Copiar'}
                            </button>
                        </div>
                    </div>

                    <div>
                        <label htmlFor="embed-code" className="block text-sm font-medium text-[var(--c-text-secondary)] mb-1">Código de Instalação:</label>
                         <div className="relative">
                            <pre className="bg-[var(--c-bg-input)] border border-[var(--c-border-color)] text-[var(--c-text-main)] p-4 rounded-md text-sm whitespace-pre-wrap overflow-x-auto custom-scrollbar">
                                <code>{embedCode}</code>
                            </pre>
                            <button 
                                onClick={() => handleCopy(embedCode, 'code')}
                                className={`absolute top-2 right-2 text-sm font-semibold py-2 px-4 rounded-lg transition-colors flex items-center justify-center ${codeCopied ? 'bg-green-600 text-white' : 'bg-[var(--c-bg-sidebar)] text-white hover:bg-opacity-80'}`}
                            >
                               {codeCopied ? <><span className="material-icons-outlined text-base mr-1">check</span>Copiado!</> : <><span className="material-icons-outlined text-base mr-1">content_copy</span>Copiar</>}
                            </button>
                        </div>
                    </div>

                    <div className="flex justify-end items-center gap-4 pt-4 border-t border-[var(--c-border-color)]/50">
                        <button 
                            type="button" 
                            onClick={onClose}
                            className="bg-[var(--c-accent-action)] text-[var(--c-bg-body)] font-bold py-2 px-6 rounded-lg flex items-center space-x-2 hover:bg-opacity-80 transition-opacity"
                        >
                            <span>Fechar</span>
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};