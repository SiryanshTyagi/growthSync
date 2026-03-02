import React from "react";
import { Mic, Bell, Plus, ChevronDown, Rocket } from "lucide-react";


const Topbar = () => (
  <header className="h-14 bg-brand-topbar border-b border-brand-border flex items-center justify-between px-6 shrink-0">
    <div className="flex items-center gap-2">
      <Rocket className="text-brand-accent" size={20} />
      <span className="text-brand-textPrimary font-bold text-lg tracking-tight">GrowthSync</span>
    </div>
    <div className="flex items-center gap-4">
      <button className="p-2 text-brand-textSecondary hover:bg-white/5 rounded-lg transition-colors"><Mic size={18} /></button>
      <button className="p-2 text-brand-textSecondary hover:bg-white/5 rounded-lg transition-colors relative">
        <Bell size={18} /><span className="absolute top-2 right-2 w-2 h-2 bg-brand-accent rounded-full border-2 border-brand-topbar" />
      </button>
      <button className="flex items-center gap-1.5 bg-brand-accent text-brand-page px-4 py-1.5 rounded-full font-bold text-xs hover:opacity-90">
        <Plus size={16} strokeWidth={3} /> New Project
      </button>
      <div className="flex items-center gap-2 ml-2 cursor-pointer border border-brand-border p-1 pr-3 rounded-full hover:bg-white/5">
        <div className="w-7 h-7 rounded-full bg-brand-accent/20 flex items-center justify-center text-[10px] font-bold text-brand-accent border border-brand-accent/30">AD</div>
        <ChevronDown size={14} className="text-brand-textSecondary" />
      </div>
    </div>
  </header>
);
export default Topbar;