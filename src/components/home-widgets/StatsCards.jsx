import React from "react";
import { Users, Target, FileCheck } from "lucide-react";

const stats = [
  { label: "Total Followers", value: "8,000", sub: "YT / Insta", icon: Users },
  { label: "Avg Engagement %", value: "35.00", sub: "Growth %", icon: Target },
  { label: "Content Published", value: "15.00", sub: "This Week", icon: FileCheck },
];

const StatsCards = () => (
  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
    {stats.map((stat, i) => (
      <div key={i} className="bg-brand-card border border-brand-border p-5 rounded-2xl hover:border-brand-accent/30 hover:bg-brand-cardHover transition-all group">
        <div className="w-11 h-11 rounded-full bg-brand-accentDim border border-brand-accent/20 flex items-center justify-center mb-4 group-hover:scale-105 transition-transform">
          <stat.icon size={22} className="text-brand-accent" />
        </div>
        <p className="text-brand-textSecondary text-xs mb-1">{stat.label}</p>
        <p className="text-2xl font-bold text-brand-textPrimary">{stat.value}</p>
        <p className="text-brand-textSecondary/50 text-[11px] mt-1">{stat.sub}</p>
      </div>
    ))}
  </div>
);

export default StatsCards;