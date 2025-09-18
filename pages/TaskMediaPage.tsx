
import React, { useState, useMemo } from 'react';
import { YouTubeEmbedModal } from '../components/YouTubeEmbedModal';
import { Client } from '../types';

interface ImageItem {
    id: string;
    src: string;
    title: string;
    prompt: string;
}

interface VideoItem {
    id:string;
    src: string;
    title: string;
    thumbnail: string;
    prompt: string;
    youtubeUrl?: string;
}

// Data for clients with specific media
const clientMediaData: Record<string, { images: ImageItem[], videos: VideoItem[] }> = {
    '1': { // Corresponds to 'Estética Plena'
        images: [
            { 
                id: 'card1', 
                src: 'https://taskdun.com.br/wp-content/uploads/2025/07/1-1.png', 
                title: 'CARD 1 - Promoção', 
                prompt: 'Criado para campanhas em que há vantagem sobre o valor de mercado, posicionando o cliente através de uma proposta de ganho direto.' 
            },
            { 
                id: 'card2', 
                src: 'https://taskdun.com.br/wp-content/uploads/2025/07/3.png', 
                title: 'CARD 2 - EED em Destaque', 
                prompt: 'Voltado para divulgar o Elemente Exclusivo de Disrupção em sua forma visual, trazendo imagens que possam impactar e criar curiosidade.' 
            },
            { 
                id: 'card3', 
                src: 'https://taskdun.com.br/wp-content/uploads/2025/07/luciana-dorsch-4.png', 
                title: 'CARD 3 - Conscientização', 
                prompt: 'Desenvolvido para gerar consciência sobre serviços ou produtos que seu cliente entrega, mas sobre os quais ainda existem dúvidas ou crenças negativas.' 
            },
            { 
                id: 'card4', 
                src: 'https://taskdun.com.br/wp-content/uploads/2025/07/dra-carolina-cani-3.png',
                title: 'CARD 4 - Subjetividade Inteligente', 
                prompt: 'Normalmente utillizado para públicos específicos e que irão entender o "recado" ao apenas visualizar os elementos. Esse cards possuem alto poder de conversão quando aplicados em públicos com alto nível de consciência.' 
            },
        ],
        videos: [
            { 
                id: 'vid1', 
                src: 'https://storage.googleapis.com/web-dev-assets/video-dark.mp4', 
                title: 'Anúncio Live - Daves Davolli (30s)', 
                thumbnail: 'https://storage.googleapis.com/maker-studio-project-media-prod/spec-maker-project/prompts/2024-07-29/18/prompt_2518299/instance/1722295686_0.jpg',
                prompt: `DAVES: "Chega de 'dicas'. Chega de fórmulas mágicas. O que separa você do próximo nível do seu negócio é ACESSO..."`
            },
        ]
    }
};

// Placeholder data for when no client is selected
const placeholderMediaData: { images: ImageItem[], videos: VideoItem[] } = {
    images: [
        { id: 'ph1', src: 'https://via.placeholder.com/500x400/1C1D1F/8a8a9e?text=CARD+1', title: 'Título 1', prompt: 'Copywriting 1' },
        { id: 'ph2', src: 'https://via.placeholder.com/500x400/1C1D1F/8a8a9e?text=CARD+2', title: 'Título 2', prompt: 'Copywriting 2' },
        { id: 'ph3', src: 'https://via.placeholder.com/500x400/1C1D1F/8a8a9e?text=CARD+3', title: 'Título 3', prompt: 'Copywriting 3' },
        { id: 'ph4', src: 'https://via.placeholder.com/500x400/1C1D1F/8a8a9e?text=CARD+4', title: 'Título 4', prompt: 'Copywriting 4' },
    ],
    videos: []
};

const cartaMagnaText = "Carta Magna Estratégica (O Porquê): Libertar o Gênio Estratégico. O verdadeiro valor de uma agência ou de um prestador de serviço não está na operação, mas na estratégia. Nosso propósito é aniquilar o trabalho repetitivo e a exaustão operacional, liberando a mente do estrategista para que ele possa fazer o que apenas ele pode: pensar, criar e construir relacionamentos. Nós existimos para devolver o controle e a paixão aos criadores.";

const MediaCard = ({ item, onPlayClick }: { item: (ImageItem & { thumbnail?: undefined }) | VideoItem; onPlayClick?: () => void }) => {
    return (
        <div className="bg-[var(--c-bg-card)] border border-[var(--c-border-color)] rounded-lg shadow-lg overflow-hidden group flex flex-col">
            <div className="relative overflow-hidden cursor-pointer" onClick={onPlayClick}>
                <img src={item.thumbnail || item.src} alt={item.title} className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300" />
                {item.thumbnail && (
                     <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                        <span className="material-icons text-white text-6xl">play_circle_outline</span>
                    </div>
                )}
            </div>
            <div className="p-4 flex flex-col flex-grow">
                <h3 className="font-semibold text-[var(--c-text-main)] font-neue-machina">{item.title}</h3>
                {item.prompt && <p className="text-xs text-[var(--c-text-secondary)] mt-1 flex-grow italic">"{item.prompt}"</p>}
                <div className="mt-4 pt-4 border-t border-[var(--c-border-color)] flex items-center justify-end space-x-2">
                    <button className="text-[var(--c-text-secondary)] hover:text-[var(--c-text-main)] p-2 rounded-full"><span className="material-icons">download</span></button>
                    <button className="text-[var(--c-text-secondary)] hover:text-[var(--c-text-main)] p-2 rounded-full"><span className="material-icons">share</span></button>
                    <button className="text-[var(--c-accent-action)] hover:text-opacity-80 p-2 rounded-full"><span className="material-icons">smart_display</span></button>
                </div>
            </div>
        </div>
    );
};

interface TaskMediaPageProps {
    clients: Client[];
}

export const TaskMediaPage: React.FC<TaskMediaPageProps> = ({ clients }) => {
    const [activeTab, setActiveTab] = useState<'images' | 'videos'>('images');
    const [isEmbedModalOpen, setIsEmbedModalOpen] = useState(false);
    const [selectedVideo, setSelectedVideo] = useState<VideoItem | null>(null);
    const [selectedClientId, setSelectedClientId] = useState<string>('');

    // State to hold all media data, allowing for modifications like adding YouTube URLs
    const [allMedia, setAllMedia] = useState(clientMediaData);

    const handleSaveYoutubeUrl = (url: string) => {
        if (!selectedVideo || !selectedClientId) return;
        
        setAllMedia(prevAllMedia => {
            const clientMedia = prevAllMedia[selectedClientId];
            if (!clientMedia) return prevAllMedia;

            const updatedVideos = clientMedia.videos.map(v => 
                v.id === selectedVideo.id ? { ...v, youtubeUrl: url } : v
            );

            return {
                ...prevAllMedia,
                [selectedClientId]: {
                    ...clientMedia,
                    videos: updatedVideos,
                },
            };
        });
        
        setIsEmbedModalOpen(false);
        setSelectedVideo(null);
    };

    const currentMedia = useMemo(() => {
        if (!selectedClientId) {
            return placeholderMediaData;
        }
        return allMedia[selectedClientId] || { images: [], videos: [] };
    }, [selectedClientId, allMedia]);

    const handleOpenEmbedModal = (video: VideoItem) => {
        setSelectedVideo(video);
        setIsEmbedModalOpen(true);
    };

    return (
        <>
            <main className="flex-1 p-8 text-[var(--c-text-main)]">
                <header className="flex justify-between items-center mb-8">
                    <h1 className="text-5xl font-bold text-white tracking-wider font-neue-machina">TASK MEDIA</h1>
                    <div className="relative">
                        <span className="material-icons text-3xl text-[var(--c-text-secondary)] cursor-pointer hover:text-[var(--c-text-main)]">notifications</span>
                        <span className="absolute top-0 right-0 h-3 w-3 bg-[var(--c-accent-error)] rounded-full border-2 border-[var(--c-bg-body)]"></span>
                    </div>
                </header>
                
                {/* Client Selector Section */}
                <section className="mb-12 bg-[var(--c-bg-card)] p-6 rounded-xl border border-[var(--c-border-color)]">
                    <label htmlFor="client-selector" className="block text-sm font-medium text-[var(--c-text-secondary)] mb-2">Selecione um cliente para visualizar a mídia:</label>
                    <select
                        id="client-selector"
                        value={selectedClientId}
                        onChange={(e) => setSelectedClientId(e.target.value)}
                        className="w-full max-w-md appearance-none bg-[var(--c-bg-input)] border border-[var(--c-border-color)] text-[var(--c-text-main)] py-3 px-4 pr-8 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-[var(--c-accent-focus)] custom-select-arrow"
                    >
                        <option value="">Selecione um cliente...</option>
                        {clients.map(client => (
                            <option key={client.id} value={client.id}>{client.name}</option>
                        ))}
                    </select>

                    {selectedClientId && (
                        <div className="mt-6 pt-6 border-t border-[var(--c-border-color)]/50 animate-fade-in-up">
                            <h3 className="text-xl font-semibold text-[var(--c-accent-dunner)] mb-3">Carta Magna Estratégica (O Porquê)</h3>
                            <p className="text-[var(--c-text-secondary)] leading-relaxed italic">"{cartaMagnaText}"</p>
                        </div>
                    )}
                </section>

                <div className="mb-8">
                    <div className="flex border-b border-[var(--c-border-color)]">
                        <button 
                            onClick={() => setActiveTab('images')}
                            className={`py-2 px-4 text-sm font-semibold transition-colors ${activeTab === 'images' ? 'text-[var(--c-accent-action)] border-b-2 border-[var(--c-accent-action)]' : 'text-[var(--c-text-secondary)] hover:text-[var(--c-text-main)]'}`}
                        >
                            IMAGENS DA BIBLIOTECA
                        </button>
                        <button 
                            onClick={() => setActiveTab('videos')}
                            className={`py-2 px-4 text-sm font-semibold transition-colors ${activeTab === 'videos' ? 'text-[var(--c-accent-action)] border-b-2 border-[var(--c-accent-action)]' : 'text-[var(--c-text-secondary)] hover:text-[var(--c-text-main)]'}`}
                        >
                            VÍDEOS DA BIBLIOTECA
                        </button>
                    </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 animate-fade-in-up">
                    {activeTab === 'images' && currentMedia.images.map(item => (
                        <MediaCard key={item.id} item={item} />
                    ))}
                    {activeTab === 'videos' && currentMedia.videos.map(item => (
                        <MediaCard key={item.id} item={item} onPlayClick={() => handleOpenEmbedModal(item)} />
                    ))}
                </div>
            </main>
            {isEmbedModalOpen && selectedVideo && (
                <YouTubeEmbedModal 
                    isOpen={isEmbedModalOpen}
                    onClose={() => setIsEmbedModalOpen(false)}
                    onSave={handleSaveYoutubeUrl}
                    videoTitle={selectedVideo.title}
                    initialUrl={selectedVideo.youtubeUrl}
                />
            )}
        </>
    );
};

export default TaskMediaPage;