import React from 'react';

const Layout = ({ children }) => {
    return (
        <div className="min-h-screen w-full bg-deep-bg text-white overflow-hidden flex flex-col relative px-4 py-6">
            {/* Background decoration */}
            <div className="absolute top-[-20%] left-[-20%] w-[50%] h-[50%] bg-neon-green/10 rounded-full blur-[100px] pointer-events-none" />
            <div className="absolute bottom-[-20%] right-[-20%] w-[50%] h-[50%] bg-neon-blue/10 rounded-full blur-[100px] pointer-events-none" />

            <header className="z-10 flex justify-center mb-8">
                <h1 className="text-3xl font-black italic tracking-tighter drop-shadow-lg text-transparent bg-clip-text bg-gradient-to-r from-neon-green to-neon-blue">
                    IMPOSTER WHO?
                </h1>
            </header>

            <main className="z-10 flex-1 flex flex-col items-center justify-center w-full max-w-md mx-auto relative">
                {children}
            </main>
        </div>
    );
};

export default Layout;
