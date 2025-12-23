import React from 'react';

const categoryColorMap = {
    primary: 'text-primary-500 bg-primary-500/10 dark:bg-primary-500/20',
    pink: 'text-pink-500 bg-pink-500/10 dark:bg-pink-500/20',
    green: 'text-green-500 bg-green-500/10 dark:bg-green-500/20',
    purple: 'text-purple-500 bg-purple-500/10 dark:bg-purple-500/20',
    orange: 'text-orange-500 bg-orange-500/10 dark:bg-orange-500/20',
};

const NoteCard = ({ note }) => {
  const { title, content, time, category, pinned, aiSummary, categoryColor } = note;

  const categoryClasses = `text-xs font-medium px-2 py-0.5 rounded-md ${categoryColorMap[categoryColor] || 'text-slate-500 bg-slate-500/10 dark:bg-slate-500/20'}`;

  return (
    <div className={`flex flex-col gap-2 rounded-2xl p-5 bg-surface-light dark:bg-surface-dark shadow-card hover:shadow-card-hover border border-transparent dark:border-slate-800 transition-all active:scale-[0.98] cursor-pointer group relative ${pinned ? 'overflow-hidden' : ''}`}>
      {pinned && <div className="absolute top-0 left-0 w-1 h-full bg-primary"></div>}
      <div className="flex justify-between items-start">
        <h3 className="text-[17px] font-semibold leading-tight text-[#111418] dark:text-white group-hover:text-primary transition-colors">{title}</h3>
        {pinned && <span className="material-symbols-outlined text-amber-400 text-[20px]" style={{ fontVariationSettings: "'FILL' 1" }}>push_pin</span>}
      </div>
      <p className="text-slate-600 dark:text-slate-400 text-[15px] leading-relaxed line-clamp-2 mt-1">
        {content}
      </p>
      <div className="flex items-center flex-wrap gap-2 mt-2">
        <span className="text-xs text-slate-400 font-medium">{time}</span>
        <div className="size-1 rounded-full bg-slate-300 dark:bg-slate-600"></div>
        <span className={categoryClasses}>{category}</span>
        {aiSummary && (
          <span className="ml-auto flex items-center gap-1 text-[10px] font-semibold text-primary border border-primary/20 bg-primary/5 px-2 py-0.5 rounded-full">
            <span className="material-symbols-outlined text-[12px]">auto_awesome</span>
            AI Summary
          </span>
        )}
      </div>
    </div>
  );
};

export default NoteCard;