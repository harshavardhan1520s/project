import React from 'react';

const BottomNav = () => (
    <nav className="fixed bottom-0 w-full bg-surface-light/90 dark:bg-[#101722]/90 backdrop-blur-xl border-t border-slate-200 dark:border-slate-800 pb-6 pt-2 z-30">
        <div className="flex justify-around items-center h-14 max-w-lg mx-auto px-6">
            <button className="flex flex-col items-center gap-1 p-2 text-primary w-16 group">
                <div className="rounded-full px-4 py-1 group-hover:bg-primary/10 transition-colors">
                    <span className="material-symbols-outlined" style={{fontVariationSettings: "'FILL' 1"}}>description</span>
                </div>
                <span className="text-[11px] font-medium">Notes</span>
            </button>
            <button className="flex flex-col items-center gap-1 p-2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 w-16 group transition-colors">
                <div className="rounded-full px-4 py-1 group-hover:bg-slate-100 dark:group-hover:bg-slate-800 transition-colors">
                    <span className="material-symbols-outlined">search</span>
                </div>
                <span className="text-[11px] font-medium">Search</span>
            </button>
            <button className="flex flex-col items-center gap-1 p-2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 w-16 group transition-colors">
                <div className="rounded-full px-4 py-1 group-hover:bg-slate-100 dark:group-hover:bg-slate-800 transition-colors">
                    <span className="material-symbols-outlined">auto_awesome</span>
                </div>
                <span className="text-[11px] font-medium">AI Tools</span>
            </button>
        </div>
    </nav>
);

export default BottomNav;