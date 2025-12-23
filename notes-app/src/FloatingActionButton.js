import React from 'react';

const FloatingActionButton = () => (
    <button className="fixed bottom-[90px] right-5 z-40 flex items-center justify-center size-14 rounded-full bg-primary text-white shadow-fab hover:bg-primary/90 hover:scale-105 transition-all active:scale-95 group">
        <span className="material-symbols-outlined text-[32px] group-hover:rotate-90 transition-transform duration-300">add</span>
    </button>
);

export default FloatingActionButton;