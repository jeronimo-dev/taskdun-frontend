
import React, { useState } from 'react';
import { Client, TvidUiComponentState } from '../types';

interface TvidDocumentPageProps {
    client: Client;
    onClose: () => void;
}

const colors = {
    bg: '#0A0E1A',
    textMain: '#F5F7FA',
    textSupport: '#A0AEC0',
    accent: '#43D9C9',
    amber: '#FFA800', // For Don'ts
};

const Section: React.FC<{ title: string; children: React.ReactNode }> = ({ title, children }) => (
    <section className="mb-12">
        <h2 style={{ color: colors.accent }} className="font-['Saira'] text-3xl font-bold mb-4 tracking-wider">{title}</h2>
        <div className="border-t border-cyan-400/20 pt-4">
            {children}
        </div>
    </section>
);

const ColorPaletteModule: React.FC<{ palette: NonNullable<Client['tvidDocument']>['palette'] }> = ({ palette }) => {
    const [copiedHex, setCopiedHex] = useState('');

    const handleCopy = (hex: string) => {
        navigator.clipboard.writeText(hex);
        setCopiedHex(hex);
        setTimeout(() => setCopiedHex(''), 2000);
    };

    return (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {palette.map(color => (
                <div key={color.hex} className="text-center group">
                    <div 
                        style={{ backgroundColor: color.hex, boxShadow: `0 0 15px ${color.hex}30` }}
                        className="w-full aspect-square rounded-lg mb-3 cursor-pointer transition-transform duration-200 group-hover:scale-105"
                        onClick={() => handleCopy(color.hex)}
                    ></div>
                    <h3 className="font-semibold" style={{ color: colors.textMain }}>{color.name}</h3>
                    <p className="text-sm" style={{ color: colors.textSupport }}>{color.role}</p>
                    <button onClick={() => handleCopy(color.hex)} className="text-xs font-mono p-1 rounded transition-colors" style={{ color: colors.accent, backgroundColor: 'rgba(67, 217, 201, 0.1)' }}>
                        {copiedHex === color.hex ? 'Copiado!' : color.hex}
                    </button>
                </div>
            ))}
        </div>
    );
};

const TypographyModule: React.FC<{ typography: NonNullable<Client['tvidDocument']>['typography'] }> = ({ typography }) => (
    <div className="space-y-8">
        {typography.map(style => (
            <div key={style.level}>
                <p style={{ color: colors.textSupport }} className="text-sm mb-1">{style.level}</p>
                <p style={{ fontFamily: style.fontFamily, fontSize: style.level === 'H1' ? '2.5rem' : style.level === 'H2' ? '2rem' : '1rem', color: colors.textMain }}>
                    {style.exampleText}
                </p>
            </div>
        ))}
    </div>
);

const UiComponentModule: React.FC<{ components: NonNullable<Client['tvidDocument']>['components'] }> = ({ components }) => {
    const [hoverState, setHoverState] = useState<TvidUiComponentState | null>(null);
    const component = components[0]; // Assuming one component for demo

    return (
        <div className="bg-black/30 p-6 rounded-lg">
            <h3 className="font-semibold mb-4" style={{ color: colors.textMain }}>{component.name}</h3>
            <div className="flex space-x-4 items-center">
                {component.states.map(state => (
                    <div key={state.name} className="text-center">
                        <button
                            style={hoverState?.name === state.name ? { ...state.style, transform: 'scale(1.05)' } : state.style}
                            onMouseEnter={() => setHoverState(state)}
                            onMouseLeave={() => setHoverState(null)}
                            className="font-bold py-2 px-6 rounded-md transition-all duration-200"
                        >
                            {component.name}
                        </button>
                        <p className="text-xs mt-2" style={{ color: colors.textSupport }}>{state.name}</p>
                    </div>
                ))}
            </div>
        </div>
    );
};

const GuidelinesModule: React.FC<{ guidelines: NonNullable<Client['tvidDocument']>['guidelines'] }> = ({ guidelines }) => (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {guidelines.map((guideline, index) => (
            <div key={index} className="flex items-start space-x-3">
                <span className="material-icons text-2xl" style={{ color: guideline.type === 'do' ? colors.accent : colors.amber }}>
                    {guideline.type === 'do' ? 'check_circle' : 'cancel'}
                </span>
                <p style={{ color: colors.textSupport }}>{guideline.description}</p>
            </div>
        ))}
    </div>
);


const TvidDocumentPage: React.FC<TvidDocumentPageProps> = ({ client, onClose }) => {
     if (!client.tvidDocument) {
        return (
            <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 text-white">
                <p>Task Visual ID não encontrado para este cliente.</p>
                <button onClick={onClose} className="absolute top-4 right-4">
                    <span className="material-icons text-3xl">close</span>
                </button>
            </div>
        );
    }

    const { philosophy, palette, typography, components, guidelines } = client.tvidDocument;

    return (
        <div className="fixed inset-0 z-50 flex flex-col" style={{ backgroundColor: colors.bg, color: colors.textMain, fontFamily: "'Inter', sans-serif" }}>
            <header className="flex-shrink-0 bg-black/20 backdrop-blur-sm border-b border-cyan-400/20 p-4 shadow-lg">
                <div className="max-w-6xl mx-auto flex justify-between items-center">
                    <div>
                        <h1 style={{ color: colors.accent }} className="font-['Saira'] text-xl font-bold tracking-widest">TASK VISUAL ID</h1>
                        <p className="text-sm" style={{ color: colors.textSupport }}>O Guia de Identidade Visual para {client.name}</p>
                    </div>
                    <button onClick={onClose} style={{ color: colors.textSupport }} className="hover:text-white">
                        <span className="material-icons text-3xl">close</span>
                    </button>
                </div>
            </header>

            <main className="flex-1 overflow-y-auto custom-scrollbar">
                <div className="max-w-6xl mx-auto p-8">
                    <Section title="Filosofia Visual">
                        <p className="text-lg leading-relaxed italic" style={{ color: colors.textSupport }}>"{philosophy}"</p>
                    </Section>

                    <Section title="Paleta de Cores">
                        <ColorPaletteModule palette={palette} />
                    </Section>

                    <Section title="Tipografia">
                        <TypographyModule typography={typography} />
                    </Section>

                    <Section title="Componentes de UI">
                        <UiComponentModule components={components} />
                    </Section>

                    <Section title="Diretrizes de Layout">
                        <GuidelinesModule guidelines={guidelines} />
                    </Section>
                </div>
            </main>
        </div>
    );
};

export default TvidDocumentPage;
