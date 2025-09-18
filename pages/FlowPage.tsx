
import React from 'react';

const FlowPage: React.FC = () => {
    // The image URL is from the user's prompt.
    const imageUrl = 'https://storage.googleapis.com/garden-prod/attachments/e558c49e-c85e-4c74-9a88-81204d49826a_7488094.png';

    return (
        <main className="flex-1 p-8 flex flex-col items-center">
            <header className="w-full flex justify-between items-center mb-8">
                <h1 className="text-5xl font-bold text-white tracking-wider font-neue-machina">Fluxo MVP</h1>
                <div className="relative">
                    <span className="material-icons text-3xl text-[var(--c-text-secondary)] cursor-pointer hover:text-[var(--c-text-main)]">notifications</span>
                    <span className="absolute top-0 right-0 h-3 w-3 bg-[var(--c-accent-error)] rounded-full border-2 border-[var(--c-bg-body)]"></span>
                </div>
            </header>
            <div className="w-full max-w-7xl bg-[var(--c-bg-card)] p-4 rounded-xl shadow-lg border border-[var(--c-border-color)]">
                <img 
                    src={imageUrl} 
                    alt="Fluxo MVP Taskdun PRO"
                    className="w-full h-auto rounded-lg"
                />
            </div>
        </main>
    );
};

export default FlowPage;
