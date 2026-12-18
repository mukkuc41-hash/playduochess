import React, { useState } from 'react';
import {
  ExternalLink,
  Sparkles,
  Rocket,
  Gamepad2,
  Copy,
  Check,
  Zap,
  Globe,
  Play,
  Shield,
  Compass,
  Trees,
  Hammer,
  ShieldAlert,
  Waves,
  AlertTriangle,
  Gauge,
} from 'lucide-react';
import { soundFx } from '../utils/audio';
import { ConnectedSiteId } from './MoreLikeThisModal';

interface MoreLikeThisSectionProps {
  onOpenPreviewModal?: (siteId?: ConnectedSiteId) => void;
}

export const MoreLikeThisSection: React.FC<MoreLikeThisSectionProps> = ({
  onOpenPreviewModal,
}) => {
  const [copiedId, setCopiedId] = useState<ConnectedSiteId | null>(null);

  const voidRiderUrl = 'https://3d-void-rider.ai.studio';
  const lastSanctuaryUrl = 'https://last-sanctuary-ultimate-survival-world.ai.studio';
  const damDisasterUrl = 'https://dam-disaster-2.ai.studio';

  const handleCopyLink = (e: React.MouseEvent, siteId: ConnectedSiteId, url: string) => {
    e.stopPropagation();
    navigator.clipboard.writeText(url).then(() => {
      setCopiedId(siteId);
      soundFx.playMove();
      setTimeout(() => setCopiedId((prev) => (prev === siteId ? null : prev)), 2500);
    });
  };

  const handleLaunch = (url: string) => {
    soundFx.playWin();
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <section
      id="more-like-this"
      aria-label="More Like This - Connected Studio Websites"
      className="w-full bg-gradient-to-b from-[#060a16] via-[#090d1f] to-[#04060e] border border-cyan-500/30 hover:border-cyan-400/50 rounded-3xl p-5 sm:p-7 shadow-2xl relative overflow-hidden transition-all duration-300"
    >
      {/* Background ambient glow */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-cyan-600/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-emerald-600/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-orange-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute inset-0 bg-[radial-gradient(#38bdf8_1px,transparent_1px)] [background-size:24px_24px] opacity-10 pointer-events-none" />

      {/* Top Header Bar */}
      <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-4 pb-5 border-b border-slate-800/80">
        <div className="text-left space-y-1">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="px-2.5 py-0.5 rounded-full bg-cyan-500/20 text-cyan-300 border border-cyan-400/40 text-[10px] font-mono font-black uppercase tracking-wider flex items-center gap-1.5 shadow-sm">
              <Sparkles className="w-3 h-3 text-cyan-400 animate-spin" />
              MORE LIKE THIS
            </span>
            <span className="px-2.5 py-0.5 rounded-full bg-fuchsia-500/20 text-fuchsia-300 border border-fuchsia-400/40 text-[10px] font-mono font-black uppercase tracking-wider flex items-center gap-1 shadow-sm">
              <span>🌐</span>
              3 CONNECTED WEBSITES
            </span>
            <span className="inline-flex items-center gap-1.5 text-[11px] font-mono text-emerald-400 bg-emerald-500/10 border border-emerald-500/30 px-2 py-0.5 rounded-full">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              ONLINE &amp; CONNECTED
            </span>
          </div>
          <h2 className="text-xl sm:text-2xl font-black text-white uppercase tracking-wider flex items-center gap-2 pt-1 font-sans flex-wrap">
            <span className="bg-gradient-to-r from-cyan-300 via-emerald-300 to-orange-300 bg-clip-text text-transparent">
              STUDIO CONNECTED UNIVERSE
            </span>
            <span className="text-xs sm:text-sm font-bold text-slate-400 font-mono">
              — Sister Websites &amp; Worlds
            </span>
          </h2>
          <p className="text-xs sm:text-sm text-slate-300 font-medium max-w-2xl leading-relaxed">
            Explore our connected AI Studio games beyond Duo Chess: race through hyperspace in <strong className="text-cyan-300">3D Void Rider</strong>, build and defend in <strong className="text-emerald-300">Last Sanctuary</strong>, or survive roaring floodwaters in <strong className="text-orange-300">Dam Disaster 2</strong>.
          </p>
        </div>

        {/* Quick Top Jump Action */}
        <div className="flex items-center gap-2 shrink-0 flex-wrap">
          {onOpenPreviewModal && (
            <button
              type="button"
              onClick={() => {
                soundFx.playMove();
                onOpenPreviewModal('dam-disaster-2');
              }}
              className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-sky-500 via-blue-500 to-orange-500 hover:from-sky-400 hover:to-orange-400 text-white font-black text-xs tracking-wider uppercase flex items-center gap-2 shadow-[0_0_20px_rgba(249,115,22,0.35)] border border-orange-300/40 active:scale-95 transition cursor-pointer"
              id="more-like-this-header-dam-disaster"
            >
              <Waves className="w-4 h-4" />
              <span>DAM DISASTER 2</span>
            </button>
          )}
          {onOpenPreviewModal && (
            <button
              type="button"
              onClick={() => {
                soundFx.playMove();
                onOpenPreviewModal('last-sanctuary');
              }}
              className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white font-black text-xs tracking-wider uppercase flex items-center gap-2 shadow-[0_0_20px_rgba(16,185,129,0.35)] border border-emerald-300/40 active:scale-95 transition cursor-pointer"
              id="more-like-this-header-sanctuary"
            >
              <ShieldAlert className="w-4 h-4" />
              <span>LAST SANCTUARY</span>
            </button>
          )}
          <button
            type="button"
            onClick={() => handleLaunch(voidRiderUrl)}
            className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-cyan-500 via-blue-600 to-fuchsia-600 hover:from-cyan-400 hover:to-fuchsia-500 text-white font-black text-xs tracking-wider uppercase flex items-center gap-2 shadow-[0_0_20px_rgba(6,182,212,0.35)] border border-cyan-300/50 active:scale-95 transition cursor-pointer group"
            id="more-like-this-header-launch"
          >
            <Rocket className="w-4 h-4 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 transition-transform" />
            <span>3D VOID RIDER</span>
            <ExternalLink className="w-3.5 h-3.5 opacity-80" />
          </button>
        </div>
      </div>

      {/* Three Connected Websites Showcase Grid */}
      <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5 pt-6 items-stretch">
        
        {/* CARD 1: 3D VOID RIDER */}
        <div className="relative rounded-2xl overflow-hidden border border-cyan-500/40 bg-gradient-to-br from-[#070e24] via-[#0d1636] to-[#120b29] p-5 sm:p-6 shadow-xl group flex flex-col justify-between">
          <div className="absolute top-0 right-0 w-32 h-32 bg-cyan-400/20 rounded-full blur-2xl group-hover:bg-cyan-400/30 transition-colors pointer-events-none" />

          <div>
            {/* Card Header */}
            <div className="flex items-start justify-between gap-3 mb-4">
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-cyan-500 via-blue-600 to-fuchsia-500 flex items-center justify-center text-white text-2xl shadow-[0_0_20px_rgba(6,182,212,0.6)] border border-cyan-300/50 shrink-0">
                  🛸
                </div>
                <div className="text-left min-w-0">
                  <span className="text-[10px] font-mono uppercase tracking-widest text-cyan-400 font-bold">
                    SISTER SITE #1 • 3D ARCADE
                  </span>
                  <h3 className="text-lg sm:text-xl font-black text-white tracking-wide truncate">
                    3D Void Rider
                  </h3>
                  <a
                    href={voidRiderUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs text-fuchsia-300/90 hover:text-cyan-300 font-mono font-medium underline truncate block"
                  >
                    {voidRiderUrl}
                  </a>
                </div>
              </div>

              <span className="px-2.5 py-1 rounded-lg bg-cyan-500/10 border border-cyan-500/30 text-cyan-300 text-xs font-mono font-bold flex items-center gap-1 shrink-0">
                <span>★</span> 4.9
              </span>
            </div>

            {/* Futuristic Tunnel Simulation Graphic */}
            <div className="relative w-full h-44 rounded-xl overflow-hidden bg-[#030611] border border-cyan-500/30 flex items-center justify-center mb-4 select-none">
              <div className="absolute inset-0 opacity-40 bg-[linear-gradient(to_right,#06b6d4_1px,transparent_1px),linear-gradient(to_bottom,#06b6d4_1px,transparent_1px)] bg-[size:28px_28px] [transform:perspective(500px)_rotateX(60deg)] origin-bottom" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#030611] via-transparent to-[#030611]/80" />

              <div className="relative z-10 flex flex-col items-center text-center px-3">
                <div className="w-14 h-14 rounded-full bg-gradient-to-r from-cyan-500 to-fuchsia-500 p-[2px] animate-pulse shadow-[0_0_30px_rgba(6,182,212,0.8)]">
                  <div className="w-full h-full rounded-full bg-[#050917] flex items-center justify-center text-2xl">
                    🚀
                  </div>
                </div>
                <span className="mt-2.5 text-[11px] font-black tracking-widest uppercase text-cyan-300 font-mono bg-black/60 px-3 py-1 rounded-full border border-cyan-400/40 backdrop-blur-md">
                  HIGH-OCTANE 3D ARCADE
                </span>
                <p className="text-[11px] text-slate-300 font-mono mt-1">
                  Dodge Void Pillars • Sonic Boosts • Beat Highscores
                </p>
              </div>

              <div className="absolute top-2.5 left-2.5 bg-black/70 border border-cyan-500/40 rounded-lg px-2 py-0.5 text-[10px] font-mono text-cyan-300 backdrop-blur-sm">
                WARP: 1,420 KM/H
              </div>
              <div className="absolute top-2.5 right-2.5 bg-black/70 border border-fuchsia-500/40 rounded-lg px-2 py-0.5 text-[10px] font-mono text-fuchsia-300 backdrop-blur-sm">
                THREE.JS
              </div>
            </div>

            {/* Compact Highlights */}
            <div className="grid grid-cols-3 gap-2 mb-4 text-left">
              <div className="p-2.5 rounded-xl bg-[#060c1f] border border-cyan-500/20">
                <div className="flex items-center gap-1 text-cyan-300 text-[11px] font-bold">
                  <Zap className="w-3.5 h-3.5" />
                  <span>3D Physics</span>
                </div>
                <p className="text-[10px] text-slate-400 mt-0.5">Supersonic drift rings</p>
              </div>
              <div className="p-2.5 rounded-xl bg-[#060c1f] border border-fuchsia-500/20">
                <div className="flex items-center gap-1 text-fuchsia-300 text-[11px] font-bold">
                  <Compass className="w-3.5 h-3.5" />
                  <span>All Inputs</span>
                </div>
                <p className="text-[10px] text-slate-400 mt-0.5">Keys, touch &amp; pad</p>
              </div>
              <div className="p-2.5 rounded-xl bg-[#060c1f] border border-emerald-500/20">
                <div className="flex items-center gap-1 text-emerald-300 text-[11px] font-bold">
                  <Shield className="w-3.5 h-3.5" />
                  <span>Instant Play</span>
                </div>
                <p className="text-[10px] text-slate-400 mt-0.5">Zero downloads</p>
              </div>
            </div>
          </div>

          {/* Action Row */}
          <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-cyan-500/20">
            <div className="flex items-center gap-2 flex-wrap">
              <button
                type="button"
                onClick={() => handleLaunch(voidRiderUrl)}
                className="px-4 py-2 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white font-bold text-xs tracking-wider uppercase flex items-center gap-1.5 shadow-lg shadow-cyan-500/20 active:scale-95 transition cursor-pointer"
                id="btn-play-void-rider-card"
              >
                <Play className="w-3.5 h-3.5 fill-current" />
                <span>Launch Site</span>
              </button>

              {onOpenPreviewModal && (
                <button
                  type="button"
                  onClick={() => {
                    soundFx.playMove();
                    onOpenPreviewModal('void-rider');
                  }}
                  className="px-3 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-cyan-300 hover:text-white border border-cyan-500/40 font-bold text-xs flex items-center gap-1.5 transition active:scale-95 cursor-pointer"
                  title="Preview 3D Void Rider inside modal"
                >
                  <Gamepad2 className="w-3.5 h-3.5 text-cyan-400" />
                  <span>Preview</span>
                </button>
              )}
            </div>

            <button
              type="button"
              onClick={(e) => handleCopyLink(e, 'void-rider', voidRiderUrl)}
              className="px-3 py-2 rounded-xl bg-slate-900/90 hover:bg-slate-800 text-slate-300 hover:text-white border border-slate-700 hover:border-slate-500 text-xs font-mono font-medium flex items-center gap-1.5 transition active:scale-95 cursor-pointer"
              title="Copy 3D Void Rider URL"
            >
              {copiedId === 'void-rider' ? (
                <>
                  <Check className="w-3.5 h-3.5 text-emerald-400" />
                  <span className="text-emerald-400 font-bold">Copied!</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5 text-slate-400" />
                  <span>Copy Link</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* CARD 2: LAST SANCTUARY: ULTIMATE SURVIVAL WORLD */}
        <div className="relative rounded-2xl overflow-hidden border border-emerald-500/40 bg-gradient-to-br from-[#061813] via-[#0b201b] to-[#1a1308] p-5 sm:p-6 shadow-xl group flex flex-col justify-between">
          <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-400/20 rounded-full blur-2xl group-hover:bg-emerald-400/30 transition-colors pointer-events-none" />

          <div>
            {/* Card Header */}
            <div className="flex items-start justify-between gap-3 mb-4">
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-emerald-500 via-teal-600 to-amber-500 flex items-center justify-center text-white text-2xl shadow-[0_0_20px_rgba(16,185,129,0.55)] border border-emerald-300/50 shrink-0">
                  🏕️
                </div>
                <div className="text-left min-w-0">
                  <span className="text-[10px] font-mono uppercase tracking-widest text-emerald-400 font-bold">
                    SISTER SITE #2 • SURVIVAL WORLD
                  </span>
                  <h3 className="text-lg sm:text-xl font-black text-white tracking-wide truncate">
                    Last Sanctuary
                  </h3>
                  <a
                    href={lastSanctuaryUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs text-amber-300/90 hover:text-emerald-300 font-mono font-medium underline truncate block"
                    title={lastSanctuaryUrl}
                  >
                    {lastSanctuaryUrl}
                  </a>
                </div>
              </div>

              <span className="px-2.5 py-1 rounded-lg bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-xs font-mono font-bold flex items-center gap-1 shrink-0">
                <span>★</span> 5.0
              </span>
            </div>

            {/* Survival Sanctuary Simulation Graphic */}
            <div className="relative w-full h-44 rounded-xl overflow-hidden bg-[#030b08] border border-emerald-500/30 flex items-center justify-center mb-4 select-none">
              <div className="absolute inset-0 opacity-35 bg-[linear-gradient(to_right,#10b981_1px,transparent_1px),linear-gradient(to_bottom,#10b981_1px,transparent_1px)] bg-[size:26px_26px] [transform:perspective(500px)_rotateX(58deg)] origin-bottom" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#030b08] via-transparent to-[#030b08]/80" />

              <div className="relative z-10 flex flex-col items-center text-center px-3">
                <div className="w-14 h-14 rounded-full bg-gradient-to-r from-emerald-500 to-amber-500 p-[2px] animate-pulse shadow-[0_0_30px_rgba(16,185,129,0.75)]">
                  <div className="w-full h-full rounded-full bg-[#04110c] flex items-center justify-center text-2xl">
                    🛡️
                  </div>
                </div>
                <span className="mt-2.5 text-[11px] font-black tracking-widest uppercase text-emerald-300 font-mono bg-black/60 px-3 py-1 rounded-full border border-emerald-400/40 backdrop-blur-md">
                  ULTIMATE SURVIVAL WORLD
                </span>
                <p className="text-[11px] text-slate-300 font-mono mt-1">
                  Scavenge Resources • Craft Gear • Defend Base
                </p>
              </div>

              <div className="absolute top-2.5 left-2.5 bg-black/70 border border-emerald-500/40 rounded-lg px-2 py-0.5 text-[10px] font-mono text-emerald-300 backdrop-blur-sm">
                DAY/NIGHT CYCLE
              </div>
              <div className="absolute top-2.5 right-2.5 bg-black/70 border border-amber-500/40 rounded-lg px-2 py-0.5 text-[10px] font-mono text-amber-300 backdrop-blur-sm">
                OPEN WORLD
              </div>
            </div>

            {/* Compact Highlights */}
            <div className="grid grid-cols-3 gap-2 mb-4 text-left">
              <div className="p-2.5 rounded-xl bg-[#04120d] border border-emerald-500/20">
                <div className="flex items-center gap-1 text-emerald-300 text-[11px] font-bold">
                  <Trees className="w-3.5 h-3.5" />
                  <span>Wild World</span>
                </div>
                <p className="text-[10px] text-slate-400 mt-0.5">Dynamic survival biomes</p>
              </div>
              <div className="p-2.5 rounded-xl bg-[#04120d] border border-amber-500/20">
                <div className="flex items-center gap-1 text-amber-300 text-[11px] font-bold">
                  <Hammer className="w-3.5 h-3.5" />
                  <span>Base Craft</span>
                </div>
                <p className="text-[10px] text-slate-400 mt-0.5">Build &amp; upgrade forts</p>
              </div>
              <div className="p-2.5 rounded-xl bg-[#04120d] border border-teal-500/20">
                <div className="flex items-center gap-1 text-teal-300 text-[11px] font-bold">
                  <ShieldAlert className="w-3.5 h-3.5" />
                  <span>Night Raids</span>
                </div>
                <p className="text-[10px] text-slate-400 mt-0.5">Tactical wave defense</p>
              </div>
            </div>
          </div>

          {/* Action Row */}
          <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-emerald-500/20">
            <div className="flex items-center gap-2 flex-wrap">
              <button
                type="button"
                onClick={() => handleLaunch(lastSanctuaryUrl)}
                className="px-4 py-2 rounded-xl bg-gradient-to-r from-emerald-500 to-amber-600 hover:from-emerald-400 hover:to-amber-500 text-white font-bold text-xs tracking-wider uppercase flex items-center gap-1.5 shadow-lg shadow-emerald-500/20 active:scale-95 transition cursor-pointer"
                id="btn-play-last-sanctuary-card"
              >
                <Play className="w-3.5 h-3.5 fill-current" />
                <span>Launch Site</span>
              </button>

              {onOpenPreviewModal && (
                <button
                  type="button"
                  onClick={() => {
                    soundFx.playMove();
                    onOpenPreviewModal('last-sanctuary');
                  }}
                  className="px-3 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-emerald-300 hover:text-white border border-emerald-500/40 font-bold text-xs flex items-center gap-1.5 transition active:scale-95 cursor-pointer"
                  title="Preview Last Sanctuary inside modal"
                >
                  <Gamepad2 className="w-3.5 h-3.5 text-emerald-400" />
                  <span>Preview</span>
                </button>
              )}
            </div>

            <button
              type="button"
              onClick={(e) => handleCopyLink(e, 'last-sanctuary', lastSanctuaryUrl)}
              className="px-3 py-2 rounded-xl bg-slate-900/90 hover:bg-slate-800 text-slate-300 hover:text-white border border-slate-700 hover:border-slate-500 text-xs font-mono font-medium flex items-center gap-1.5 transition active:scale-95 cursor-pointer"
              title="Copy Last Sanctuary URL"
            >
              {copiedId === 'last-sanctuary' ? (
                <>
                  <Check className="w-3.5 h-3.5 text-emerald-400" />
                  <span className="text-emerald-400 font-bold">Copied!</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5 text-slate-400" />
                  <span>Copy Link</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* CARD 3: DAM DISASTER 2 */}
        <div className="relative rounded-2xl overflow-hidden border border-sky-500/45 hover:border-orange-400/60 bg-gradient-to-br from-[#06182c] via-[#0c2138] to-[#26110b] p-5 sm:p-6 shadow-xl group flex flex-col justify-between transition-colors md:col-span-2 xl:col-span-1">
          <div className="absolute top-0 right-0 w-36 h-36 bg-sky-400/20 rounded-full blur-2xl group-hover:bg-orange-400/25 transition-colors pointer-events-none" />
          <div className="absolute bottom-0 left-0 w-28 h-28 bg-rose-500/15 rounded-full blur-2xl pointer-events-none" />

          <div>
            {/* Card Header */}
            <div className="flex items-start justify-between gap-3 mb-4">
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-sky-500 via-blue-500 to-orange-500 flex items-center justify-center text-white text-2xl shadow-[0_0_20px_rgba(14,165,233,0.6)] border border-sky-300/50 shrink-0">
                  🌊
                </div>
                <div className="text-left min-w-0">
                  <span className="text-[10px] font-mono uppercase tracking-widest text-orange-300 font-bold">
                    SISTER SITE #3 • DISASTER SIM
                  </span>
                  <h3 className="text-lg sm:text-xl font-black text-white tracking-wide truncate">
                    Dam Disaster 2
                  </h3>
                  <a
                    href={damDisasterUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs text-sky-300/95 hover:text-orange-300 font-mono font-medium underline truncate block"
                    title={damDisasterUrl}
                  >
                    {damDisasterUrl}
                  </a>
                </div>
              </div>

              <span className="px-2.5 py-1 rounded-lg bg-orange-500/15 border border-orange-400/40 text-orange-300 text-xs font-mono font-bold flex items-center gap-1 shrink-0">
                <span>NEW</span> ★ 5.0
              </span>
            </div>

            {/* Hydro-Surge Simulation Graphic */}
            <div className="relative w-full h-44 rounded-xl overflow-hidden bg-[#030b16] border border-sky-500/35 flex items-center justify-center mb-4 select-none">
              <div className="absolute inset-0 opacity-40 bg-[linear-gradient(to_right,#0ea5e9_1px,transparent_1px),linear-gradient(to_bottom,#38bdf8_1px,transparent_1px)] bg-[size:26px_26px] [transform:perspective(500px)_rotateX(60deg)] origin-bottom" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#030b16] via-sky-500/10 to-[#1f0d08]/80" />

              <div className="relative z-10 flex flex-col items-center text-center px-3">
                <div className="w-14 h-14 rounded-full bg-gradient-to-r from-sky-400 via-blue-500 to-orange-500 p-[2px] animate-pulse shadow-[0_0_30px_rgba(14,165,233,0.85)]">
                  <div className="w-full h-full rounded-full bg-[#041222] flex items-center justify-center text-2xl">
                    🚨
                  </div>
                </div>
                <span className="mt-2.5 text-[11px] font-black tracking-widest uppercase text-sky-300 font-mono bg-black/60 px-3 py-1 rounded-full border border-orange-400/45 backdrop-blur-md">
                  HYDRO-SURGE EMERGENCY
                </span>
                <p className="text-[11px] text-slate-200 font-mono mt-1">
                  Flood Physics • Gate Control • Survive the Wave
                </p>
              </div>

              <div className="absolute top-2.5 left-2.5 bg-black/70 border border-sky-400/50 rounded-lg px-2 py-0.5 text-[10px] font-mono text-sky-300 backdrop-blur-sm">
                FLOW: MAX SURGE
              </div>
              <div className="absolute top-2.5 right-2.5 bg-black/70 border border-rose-400/50 rounded-lg px-2 py-0.5 text-[10px] font-mono text-rose-300 backdrop-blur-sm">
                ALERT LVL 5
              </div>
            </div>

            {/* Compact Highlights */}
            <div className="grid grid-cols-3 gap-2 mb-4 text-left">
              <div className="p-2.5 rounded-xl bg-[#04111f] border border-sky-500/25">
                <div className="flex items-center gap-1 text-sky-300 text-[11px] font-bold">
                  <Waves className="w-3.5 h-3.5" />
                  <span>Hydro Surge</span>
                </div>
                <p className="text-[10px] text-slate-400 mt-0.5">Rising floodwater rush</p>
              </div>
              <div className="p-2.5 rounded-xl bg-[#04111f] border border-orange-500/25">
                <div className="flex items-center gap-1 text-orange-300 text-[11px] font-bold">
                  <AlertTriangle className="w-3.5 h-3.5" />
                  <span>Crisis Ops</span>
                </div>
                <p className="text-[10px] text-slate-400 mt-0.5">Fast spillway decisions</p>
              </div>
              <div className="p-2.5 rounded-xl bg-[#04111f] border border-rose-500/25">
                <div className="flex items-center gap-1 text-rose-300 text-[11px] font-bold">
                  <Gauge className="w-3.5 h-3.5" />
                  <span>Instant Play</span>
                </div>
                <p className="text-[10px] text-slate-400 mt-0.5">Zero downloads</p>
              </div>
            </div>
          </div>

          {/* Action Row */}
          <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-sky-500/25">
            <div className="flex items-center gap-2 flex-wrap">
              <button
                type="button"
                onClick={() => handleLaunch(damDisasterUrl)}
                className="px-4 py-2 rounded-xl bg-gradient-to-r from-sky-500 via-blue-500 to-orange-500 hover:from-sky-400 hover:to-orange-400 text-white font-bold text-xs tracking-wider uppercase flex items-center gap-1.5 shadow-lg shadow-sky-500/25 active:scale-95 transition cursor-pointer"
                id="btn-play-dam-disaster-card"
              >
                <Play className="w-3.5 h-3.5 fill-current" />
                <span>Launch Site</span>
              </button>

              {onOpenPreviewModal && (
                <button
                  type="button"
                  onClick={() => {
                    soundFx.playMove();
                    onOpenPreviewModal('dam-disaster-2');
                  }}
                  className="px-3 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-sky-300 hover:text-white border border-sky-500/40 font-bold text-xs flex items-center gap-1.5 transition active:scale-95 cursor-pointer"
                  title="Preview Dam Disaster 2 inside modal"
                >
                  <Gamepad2 className="w-3.5 h-3.5 text-sky-400" />
                  <span>Preview</span>
                </button>
              )}
            </div>

            <button
              type="button"
              onClick={(e) => handleCopyLink(e, 'dam-disaster-2', damDisasterUrl)}
              className="px-3 py-2 rounded-xl bg-slate-900/90 hover:bg-slate-800 text-slate-300 hover:text-white border border-slate-700 hover:border-slate-500 text-xs font-mono font-medium flex items-center gap-1.5 transition active:scale-95 cursor-pointer"
              title="Copy Dam Disaster 2 URL"
            >
              {copiedId === 'dam-disaster-2' ? (
                <>
                  <Check className="w-3.5 h-3.5 text-emerald-400" />
                  <span className="text-emerald-400 font-bold">Copied!</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5 text-slate-400" />
                  <span>Copy Link</span>
                </>
              )}
            </button>
          </div>
        </div>

      </div>

      {/* Bottom Connected Directory Bar */}
      <div className="relative z-10 mt-5 p-3.5 rounded-2xl bg-[#050814] border border-slate-800/90 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs font-mono">
        <div className="flex items-center gap-2 text-slate-300 flex-wrap">
          <Globe className="w-4 h-4 text-cyan-400 shrink-0" />
          <span>
            Direct AI Studio Links:{' '}
            <a
              href={voidRiderUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-cyan-300 hover:text-cyan-200 underline font-bold"
            >
              3D Void Rider
            </a>
            {' • '}
            <a
              href={lastSanctuaryUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-emerald-300 hover:text-emerald-200 underline font-bold"
            >
              Last Sanctuary
            </a>
            {' • '}
            <a
              href={damDisasterUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-orange-300 hover:text-sky-300 underline font-bold"
            >
              Dam Disaster 2
            </a>
          </span>
        </div>
        {onOpenPreviewModal && (
          <button
            type="button"
            onClick={() => {
              soundFx.playMove();
              onOpenPreviewModal('dam-disaster-2');
            }}
            className="text-xs font-bold text-amber-300 hover:text-amber-200 flex items-center gap-1 shrink-0 transition cursor-pointer"
          >
            <span>Open Multi-Site Preview Hub</span>
            <ExternalLink className="w-3 h-3" />
          </button>
        )}
      </div>
    </section>
  );
};
