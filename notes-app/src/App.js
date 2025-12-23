import React from 'react';
import NoteCard from './NoteCard';
import BottomNav from './BottomNav';
import FloatingActionButton from './FloatingActionButton';

const Header = () => (
    <header className="flex flex-col gap-1 px-5 pt-8 pb-2 bg-background-light/95 dark:bg-background-dark/95 sticky top-0 z-20 backdrop-blur-md">
        <div className="flex items-center justify-between h-12">
            <div className="flex items-center gap-3 group cursor-pointer">
                <div
                    className="bg-center bg-no-repeat bg-cover rounded-full size-10 ring-2 ring-white dark:ring-surface-dark shadow-sm"
                    style={{backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuAzCqHklFgUe-sa7EQ4RBuNt-yD8t8IaiQpfv45ctvFrVeRTqApBtBFk44DMxJcsCsyoFpmJEqdTUtytAgdhVz5zLLM4LiKaLA3_6w9n7nnxbepaPmnsJeHfYuGqGDI3jXWeBHC0r4J8vECQI4ZwYUnqMtlR1HuIKbaj6ScvDnKnQYXsTmoGa7lIWgIGtoXq8I6iJ3gcVVBPaeBMAcBGj2f8ZtmemhNqD3ZC4tAgZtaY7kU-lDlU-12uduE_iMUzZzDL6NT-tc9NPo")'}}
                ></div>
            </div>
            <div className="flex gap-2">
                <button className="flex items-center justify-center size-10 rounded-full text-[#111418] dark:text-white hover:bg-black/5 dark:hover:bg-white/10 transition-colors">
                    <span className="material-symbols-outlined text-[24px]">settings</span>
                </button>
            </div>
        </div>
        <h1 className="text-[34px] font-bold tracking-tight text-[#111418] dark:text-white mt-2">My Notes</h1>
    </header>
);

const SearchBar = () => (
    <div className="px-5 py-3 sticky top-[108px] z-20 bg-background-light dark:bg-background-dark">
        <label className="flex flex-col w-full h-12 group">
            <div className="flex w-full flex-1 items-stretch rounded-xl h-full shadow-sm bg-surface-light dark:bg-surface-dark transition-all duration-200 ring-1 ring-slate-200 dark:ring-slate-800 group-focus-within:ring-2 group-focus-within:ring-primary group-focus-within:shadow-md">
                <div className="text-slate-400 flex items-center justify-center pl-4 pr-3 transition-colors group-focus-within:text-primary">
                    <span className="material-symbols-outlined">search</span>
                </div>
                <input
                    className="flex w-full min-w-0 flex-1 resize-none overflow-hidden bg-transparent text-[#111418] dark:text-white focus:outline-0 border-none h-full placeholder:text-slate-400 px-0 text-base font-normal leading-normal"
                    placeholder="Search notes or ask AI..."
                />
                <div className="text-primary flex items-center justify-center pr-4 pl-2 opacity-80 hover:opacity-100 cursor-pointer">
                    <span className="material-symbols-outlined text-[20px] animate-pulse">auto_awesome</span>
                </div>
            </div>
        </label>
    </div>
);

const FilterChips = () => (
    <div className="flex gap-3 px-5 py-2 overflow-x-auto no-scrollbar pb-4">
        <button className="flex h-9 shrink-0 items-center justify-center px-5 rounded-full bg-primary text-white shadow-sm transition-all active:scale-95">
            <p className="text-sm font-medium">All</p>
        </button>
        <button className="flex h-9 shrink-0 items-center justify-center px-5 rounded-full bg-surface-light dark:bg-surface-dark text-[#111418] dark:text-white ring-1 ring-slate-200 dark:ring-slate-800 hover:bg-slate-50 dark:hover:bg-slate-700 transition-all active:scale-95">
            <p className="text-sm font-medium">Favorites</p>
        </button>
        <button className="flex h-9 shrink-0 items-center justify-center px-5 rounded-full bg-surface-light dark:bg-surface-dark text-[#111418] dark:text-white ring-1 ring-slate-200 dark:ring-slate-800 hover:bg-slate-50 dark:hover:bg-slate-700 transition-all active:scale-95">
            <p className="text-sm font-medium">Work</p>
        </button>
        <button className="flex h-9 shrink-0 items-center justify-center px-5 rounded-full bg-surface-light dark:bg-surface-dark text-[#111418] dark:text-white ring-1 ring-slate-200 dark:ring-slate-800 hover:bg-slate-50 dark:hover:bg-slate-700 transition-all active:scale-95">
            <p className="text-sm font-medium">Ideas</p>
        </button>
        <button className="flex h-9 shrink-0 items-center justify-center px-4 rounded-full bg-surface-light dark:bg-surface-dark text-primary dark:text-primary-400 ring-1 ring-primary/20 dark:ring-primary/20 hover:bg-primary/5 dark:hover:bg-primary/10 transition-all active:scale-95 gap-1.5">
            <span className="material-symbols-outlined text-[18px]">auto_awesome</span>
            <p className="text-sm font-medium">AI Insights</p>
        </button>
    </div>
);

const dummyNotes = {
    pinned: [
        {
            title: 'Q3 Project Roadmap',
            content: 'The main objectives for Q3 focus on scaling the backend infrastructure and implementing the new real-time sync features. We need to prioritize...',
            time: '2h ago',
            category: 'Work',
            pinned: true,
            categoryColor: 'primary'
        }
    ],
    today: [
        {
            title: 'Meeting Notes: Design Sync',
            content: 'Action items: Update the Figma components, review the PR for the new navigation bar, and schedule a user testing session for Friday.',
            time: '10:30 AM',
            category: 'Design',
            categoryColor: 'pink'
        },
        {
            title: 'Grocery List',
            content: '- Milk (Almond)\\n- Eggs\\n- Spinach\\n- Chicken Breast\\n- Avocados',
            time: '9:15 AM',
            category: 'Personal',
            categoryColor: 'green'
        }
    ],
    yesterday: [
        {
            title: 'Book Ideas: Sci-Fi',
            content: 'Concept: A world where memories are currency. People trade happy moments for goods. The protagonist is a memory thief who stumbles upon...',
            time: 'Yesterday',
            category: 'Ideas',
            aiSummary: true,
            categoryColor: 'purple'
        },
        {
            title: 'Workout Routine - Upper Body',
            content: 'Warmup: 5 mins rowing.\\n1. Bench Press: 3x10\\n2. Overhead Press: 3x12\\n3. Pull-ups: 3xFailure',
            time: 'Yesterday',
            category: 'Health',
            categoryColor: 'orange'
        }
    ]
};

function App() {
  return (
    <div className="dark bg-background-light dark:bg-background-dark font-display text-[#111418] dark:text-white overflow-x-hidden antialiased selection:bg-primary/30">
        <div className="relative min-h-screen w-full flex flex-col pb-28">
            <Header />
            <SearchBar />
            <FilterChips />
            <main className="flex flex-col gap-4 px-5">
                <div>
                    <p className="text-xs font-semibold text-slate-500 dark:text-slate-500 uppercase tracking-wider mb-2 ml-1">Pinned</p>
                    <div className="flex flex-col gap-3">
                        {dummyNotes.pinned.map((note, index) => <NoteCard key={index} note={note} />)}
                    </div>
                </div>
                <div>
                    <p className="text-xs font-semibold text-slate-500 dark:text-slate-500 uppercase tracking-wider mt-2 mb-2 ml-1">Today</p>
                    <div className="flex flex-col gap-3">
                        {dummyNotes.today.map((note, index) => <NoteCard key={index} note={note} />)}
                    </div>
                </div>
                <div>
                    <p className="text-xs font-semibold text-slate-500 dark:text-slate-500 uppercase tracking-wider mt-2 mb-2 ml-1">Yesterday</p>
                    <div className="flex flex-col gap-3">
                        {dummyNotes.yesterday.map((note, index) => <NoteCard key={index} note={note} />)}
                    </div>
                </div>
            </main>
            <FloatingActionButton />
            <BottomNav />
        </div>
    </div>
  );
}

export default App;