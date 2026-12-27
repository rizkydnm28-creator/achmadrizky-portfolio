import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ORBIT_INNER_TOOLS, ORBIT_OUTER_TOOLS, SKILL_GROUPS } from '../data/portfolio';

export const RadialToolkit: React.FC = () => {
  const [hoveredTool, setHoveredTool] = useState<string | null>(null);
  const allTools = [...ORBIT_OUTER_TOOLS, ...ORBIT_INNER_TOOLS];

  return (
    <section id="toolkit" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24 scroll-mt-16">
      <div className="rounded-3xl bg-white border border-black/[0.08] p-6 sm:p-10 lg:p-14 shadow-[0_8px_30px_rgba(10,10,10,0.03)] overflow-hidden">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div>
            <span className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#666666]">
              04 / 06 · Toolkit &amp; Creative Stack
            </span>
            <h2 className="mt-2 font-extrabold text-3xl sm:text-5xl tracking-[-0.03em] text-[#0A0A0A]">
              Software &amp; AI Orbit
            </h2>
          </div>
          <p className="max-w-sm text-sm text-[#666666]">
            {hoveredTool ? (
              <span className="font-semibold text-[#0A0A0A]">Active: {hoveredTool}</span>
            ) : (
              'Hover the orbit to pause and inspect each editing, motion, and AI tool.'
            )}
          </p>
        </div>

        {/* Desktop / Tablet Radial Orbit */}
        <div className="hidden sm:flex items-center justify-center py-6">
          <div className="orbit-stage relative w-[520px] h-[520px] lg:w-[580px] lg:h-[580px] flex items-center justify-center">
            {/* Center Hub */}
            <div className="relative z-20 w-36 h-36 rounded-full bg-[#0A0A0A] text-white flex flex-col items-center justify-center text-center p-4 shadow-xl">
              <span className="text-[10px] font-semibold uppercase tracking-[0.14em] text-white/60">
                Creative Stack
              </span>
              <span className="mt-1 font-extrabold text-lg tracking-tight">
                {hoveredTool || '13 Tools'}
              </span>
            </div>

            {/* Inner Ring (5 AI Tools) */}
            <div className="absolute w-[290px] h-[290px] lg:w-[320px] lg:h-[320px] rounded-full border border-dashed border-black/[0.14]" />
            <div
              className="orbit-ring-reverse absolute w-[290px] h-[290px] lg:w-[320px] lg:h-[320px]"
              style={{ '--orbit-duration': '28s' } as React.CSSProperties}
            >
              {ORBIT_INNER_TOOLS.map((tool, idx) => {
                const angle = (idx / ORBIT_INNER_TOOLS.length) * 2 * Math.PI - Math.PI / 2;
                const radiusPct = 50;
                const x = 50 + radiusPct * Math.cos(angle);
                const y = 50 + radiusPct * Math.sin(angle);
                return (
                  <div
                    key={tool.name}
                    style={{ left: `${x}%`, top: `${y}%` }}
                    className="absolute -translate-x-1/2 -translate-y-1/2"
                    onMouseEnter={() => setHoveredTool(tool.name)}
                    onMouseLeave={() => setHoveredTool(null)}
                  >
                    <div
                      className="orbit-item-upright-reverse group w-12 h-12 lg:w-14 lg:h-14 rounded-2xl bg-white border border-black/[0.1] shadow-md flex items-center justify-center p-2.5 hover:scale-110 transition-transform cursor-pointer"
                      style={{ '--orbit-duration': '28s' } as React.CSSProperties}
                      title={tool.name}
                    >
                      <img
                        src={tool.icon}
                        alt={tool.name}
                        loading="lazy"
                        decoding="async"
                        className="w-full h-full object-contain"
                      />
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Outer Ring (8 Video & Motion Tools) */}
            <div className="absolute w-[480px] h-[480px] lg:w-[540px] lg:h-[540px] rounded-full border border-black/[0.1]" />
            <div
              className="orbit-ring absolute w-[480px] h-[480px] lg:w-[540px] lg:h-[540px]"
              style={{ '--orbit-duration': '42s' } as React.CSSProperties}
            >
              {ORBIT_OUTER_TOOLS.map((tool, idx) => {
                const angle = (idx / ORBIT_OUTER_TOOLS.length) * 2 * Math.PI - Math.PI / 2;
                const radiusPct = 50;
                const x = 50 + radiusPct * Math.cos(angle);
                const y = 50 + radiusPct * Math.sin(angle);
                return (
                  <div
                    key={tool.name}
                    style={{ left: `${x}%`, top: `${y}%` }}
                    className="absolute -translate-x-1/2 -translate-y-1/2"
                    onMouseEnter={() => setHoveredTool(tool.name)}
                    onMouseLeave={() => setHoveredTool(null)}
                  >
                    <div
                      className="orbit-item-upright group w-14 h-14 lg:w-16 lg:h-16 rounded-2xl bg-white border border-black/[0.1] shadow-md flex items-center justify-center p-3 hover:scale-110 transition-transform cursor-pointer"
                      style={{ '--orbit-duration': '42s' } as React.CSSProperties}
                      title={tool.name}
                    >
                      <img
                        src={tool.icon}
                        alt={tool.name}
                        loading="lazy"
                        decoding="async"
                        className="w-full h-full object-contain"
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Mobile Clean Grid Fallback */}
        <div className="sm:hidden grid grid-cols-2 gap-2.5">
          {allTools.map((tool) => (
            <motion.div
              key={tool.name}
              whileTap={{ scale: 0.97 }}
              className="flex items-center gap-2.5 p-2.5 rounded-2xl bg-[#F5F5F3] border border-black/[0.06]"
            >
              <div className="w-8 h-8 rounded-xl bg-white border border-black/[0.06] flex items-center justify-center p-1.5 shrink-0">
                <img
                  src={tool.icon}
                  alt={tool.name}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-contain"
                />
              </div>
              <span className="text-xs font-semibold text-[#0A0A0A] truncate">{tool.name}</span>
            </motion.div>
          ))}
        </div>

        {/* Structured CV Skill Groups */}
        <div className="mt-10 pt-8 border-t border-black/[0.08] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {SKILL_GROUPS.map((group) => (
            <div key={group.label}>
              <h3 className="text-[11px] font-semibold uppercase tracking-[0.1em] text-[#666666] mb-2.5">
                {group.label}
              </h3>
              <div className="flex flex-wrap gap-1.5">
                {group.items.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-full bg-[#F5F5F3] border border-black/[0.06] px-2.5 py-1 text-xs font-medium text-[#0A0A0A]"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
