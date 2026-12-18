import React, { useState, useEffect } from 'react';
import {
  X,
  ExternalLink,
  Rocket,
  Gamepad2,
  Copy,
  Check,
  Globe,
  Maximize2,
  RotateCcw,
  Zap,
  Info,
  ShieldAlert,
  Trees,
  Waves,
  AlertTriangle,
} from 'lucide-react';
import { soundFx } from '../utils/audio';

export type ConnectedSiteId = 'void-rider' | 'last-sanctuary' | 'dam-disaster-2';

interface ConnectedSiteConfig {
  id: ConnectedSiteId;
  name: string;
  shortName: string;
  badge: string;
  emoji: string;
  url: string;
  tagline: string;
  heroTitle: string;
  heroDescription: string;
  techBadge: string;
  genre: string;
  genreDesc: string;
  platformDesc: string;
  compatibilityDesc: string;
  accentFrom: string;
  accentTo: string;
  borderClass: string;
  modalGlowClass: string;
  badgeClass: string;
  switcherActiveClass: string;
  activeTabClass: string;
  heroBgClass: string;
  accentTextClass: string;
  accentLinkClass: string;
  accentKeyClass: string;
  accentSolidBtnClass: string;
  controls: { keys: string; label: string }[];
}

const CONNECTED_SITES: Record<ConnectedSiteId, ConnectedSiteConfig> = {
  'void-rider': {
    id: 'void-rider',
    name: '3D Void Rider',
    shortName: '3D Void Rider',
    badge: 'SISTER SITE #1',
    emoji: '🚀',
    url: 'https://3d-void-rider.ai.studio',
    tagline: 'Hyperspeed Sci-Fi Runner',
    heroTitle: 'Ride the Neon Abyss',
    heroDescription:
      'Navigate an endless hyperspace corridor filled with shifting obstacles, warp speed boosters, and quantum portals. Connect seamlessly between Duo Chess and 3D Void Rider!',
    techBadge: 'POWERED BY WEBGL & THREE.JS',
    genre: '3D Sci-Fi Runner',
    genreDesc: 'High-speed procedural obstacle avoidance with drift mechanics.',
    platformDesc: 'Host URL: https://3d-void-rider.ai.studio with instant cloud deployment.',
    compatibilityDesc: 'Keyboard, mouse, touch swipe, and game controller compatible.',
    accentFrom: 'from-cyan-500',
    accentTo: 'to-fuchsia-600',
    borderClass: 'border-cyan-500/40',
    modalGlowClass: 'shadow-[0_0_50px_rgba(6,182,212,0.22)]',
    badgeClass: 'bg-cyan-500/20 text-cyan-300 border-cyan-400/40',
    switcherActiveClass: 'bg-cyan-500/20 text-cyan-200 border-cyan-400/60 shadow-[0_0_12px_rgba(6,182,212,0.25)]',
    activeTabClass: 'bg-cyan-500 text-slate-950 font-black shadow-[0_0_15px_rgba(6,182,212,0.4)]',
    heroBgClass: 'border-cyan-500/30 bg-gradient-to-r from-[#0a122c] via-[#091538] to-[#120f30]',
    accentTextClass: 'text-cyan-400',
    accentLinkClass: 'text-cyan-400 hover:text-cyan-300',
    accentKeyClass: 'text-cyan-300',
    accentSolidBtnClass: 'bg-cyan-600 hover:bg-cyan-500',
    controls: [
      { keys: 'A / D or ◀ / ▶', label: 'Steer Left / Right' },
      { keys: 'W or ▲', label: 'Sonic Afterburner' },
      { keys: 'SPACEBAR', label: 'Shield Pulse / Jump' },
      { keys: 'TOUCH / DRAG', label: 'Mobile Gyro & Swipe' },
    ],
  },
  'last-sanctuary': {
    id: 'last-sanctuary',
    name: 'Last Sanctuary: Ultimate Survival World',
    shortName: 'Last Sanctuary',
    badge: 'SISTER SITE #2',
    emoji: '🏕️',
    url: 'https://last-sanctuary-ultimate-survival-world.ai.studio',
    tagline: 'Open-World Tactical Survival',
    heroTitle: 'Survive & Rebuild the Sanctuary',
    heroDescription:
      'Scavenge scarce resources, fortify your bunker perimeter, craft tactical gear, and defend the Last Sanctuary against dynamic world hazards and night raids.',
    techBadge: 'SURVIVAL SANDBOX ENGINE',
    genre: 'Ultimate Survival World',
    genreDesc: 'Resource gathering, base fortification, crafting, and tactical defense.',
    platformDesc: 'Host URL: https://last-sanctuary-ultimate-survival-world.ai.studio with instant cloud play.',
    compatibilityDesc: 'Full desktop keyboard + mouse & touch survival HUD support.',
    accentFrom: 'from-emerald-500',
    accentTo: 'to-amber-600',
    borderClass: 'border-emerald-500/40',
    modalGlowClass: 'shadow-[0_0_50px_rgba(16,185,129,0.22)]',
    badgeClass: 'bg-emerald-500/20 text-emerald-300 border-emerald-400/40',
    switcherActiveClass: 'bg-emerald-500/20 text-emerald-200 border-emerald-400/60 shadow-[0_0_12px_rgba(16,185,129,0.25)]',
    activeTabClass: 'bg-emerald-500 text-slate-950 font-black shadow-[0_0_15px_rgba(16,185,129,0.4)]',
    heroBgClass: 'border-emerald-500/30 bg-gradient-to-r from-[#071a14] via-[#0c221b] to-[#1a1509]',
    accentTextClass: 'text-emerald-400',
    accentLinkClass: 'text-emerald-400 hover:text-emerald-300',
    accentKeyClass: 'text-emerald-300',
    accentSolidBtnClass: 'bg-emerald-600 hover:bg-emerald-500',
    controls: [
      { keys: 'W / A / S / D', label: 'Explore & Move' },
      { keys: 'E / CLICK', label: 'Scavenge & Craft' },
      { keys: 'B / TAB', label: 'Build & Fortify Base' },
      { keys: 'SHIFT / SPACE', label: 'Sprint & Dodge Roll' },
    ],
  },
  'dam-disaster-2': {
    id: 'dam-disaster-2',
    name: 'Dam Disaster 2',
    shortName: 'Dam Disaster 2',
    badge: 'SISTER SITE #3',
    emoji: '🌊',
    url: 'https://dam-disaster-2.ai.studio',
    tagline: 'Hydro-Surge Action & Rescue',
    heroTitle: 'Outrun the Breaking Dam',
    heroDescription:
      'Face roaring floodwaters, crumbling spillways, and emergency evacuation challenges in Dam Disaster 2. React fast, manage crisis gates, and survive the surge!',
    techBadge: 'REAL-TIME HYDRO DISASTER SIM',
    genre: 'Action & Disaster Survival',
    genreDesc: 'High-stakes flood physics, spillway defense, and fast crisis response.',
    platformDesc: 'Host URL: https://dam-disaster-2.ai.studio with instant cloud play.',
    compatibilityDesc: 'Responsive desktop keyboard, mouse, and mobile touch controls.',
    accentFrom: 'from-sky-500',
    accentTo: 'to-orange-500',
    borderClass: 'border-sky-500/40',
    modalGlowClass: 'shadow-[0_0_50px_rgba(14,165,233,0.25)]',
    badgeClass: 'bg-orange-500/20 text-orange-300 border-orange-400/40',
    switcherActiveClass: 'bg-sky-500/20 text-sky-200 border-orange-400/60 shadow-[0_0_12px_rgba(249,115,22,0.28)]',
    activeTabClass: 'bg-gradient-to-r from-sky-400 to-orange-400 text-slate-950 font-black shadow-[0_0_15px_rgba(14,165,233,0.45)]',
    heroBgClass: 'border-sky-500/35 bg-gradient-to-r from-[#07192d] via-[#0c233a] to-[#26120c]',
    accentTextClass: 'text-sky-400',
    accentLinkClass: 'text-sky-400 hover:text-orange-300',
    accentKeyClass: 'text-orange-300',
    accentSolidBtnClass: 'bg-gradient-to-r from-sky-500 to-orange-500 hover:from-sky-400 hover:to-orange-400',
    controls: [
      { keys: 'W / A / S / D', label: 'Navigate & Escape' },
      { keys: 'CLICK / TAP', label: 'Trigger Floodgates' },
      { keys: 'SPACEBAR', label: 'Emergency Jump / Action' },
      { keys: 'R / ESC', label: 'Quick Restart / Pause' },
    ],
  },
};

interface MoreLikeThisModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialSite?: ConnectedSiteId;
}

export const MoreLikeThisModal: React.FC<MoreLikeThisModalProps> = ({
  isOpen,
  onClose,
  initialSite = 'void-rider',
}) => {
  const [selectedSite, setSelectedSite] = useState<ConnectedSiteId>(initialSite);
  const [activeTab, setActiveTab] = useState<'overview' | 'preview'>('overview');
  const [copied, setCopied] = useState(false);
  const [iframeKey, setIframeKey] = useState(0);

  useEffect(() => {
    if (isOpen) {
      setSelectedSite(initialSite);
      setCopied(false);
    }
  }, [isOpen, initialSite]);

  if (!isOpen) return null;

  const site = CONNECTED_SITES[selectedSite];
  const renderSiteIcon = (className: string) => {
    if (site.id === 'void-rider') return <Rocket className={className} />;
    if (site.id === 'last-sanctuary') return <ShieldAlert className={className} />;
    return <Waves className={className} />;
  };
  const renderTechIcon = (className: string) => {
    if (site.id === 'void-rider') return <Zap className={className} />;
    if (site.id === 'last-sanctuary') return <Trees className={className} />;
    return <AlertTriangle className={className} />;
  };

  const handleLaunchExternal = () => {
    soundFx.playWin();
    window.open(site.url, '_blank', 'noopener,noreferrer');
  };

  const handleCopyLink = () => {
    navigator.clipboard.writeText(site.url).then(() => {
      setCopied(true);
      soundFx.playMove();
      setTimeout(() => setCopied(false), 2000);
    });
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="more-like-this-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-slate-950/80 backdrop-blur-md animate-in fade-in duration-200"
      onClick={onClose}
    >
      <div
        className={`relative w-full max-w-3xl bg-[#070b18] border ${site.borderClass} rounded-3xl ${site.modalGlowClass} overflow-hidden flex flex-col max-h-[92vh] text-left`}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Top Header */}
        <div className="flex items-center justify-between px-5 sm:px-6 py-4 border-b border-slate-800 bg-[#090e21]">
          <div className="flex items-center gap-3 min-w-0">
            <div
              className={`w-10 h-10 rounded-xl bg-gradient-to-tr ${site.accentFrom} ${site.accentTo} flex items-center justify-center text-white text-xl shadow-lg border border-white/20 shrink-0`}
            >
              {site.emoji}
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-2 flex-wrap">
                <h3
                  id="more-like-this-modal-title"
                  className="text-base sm:text-lg font-black text-white uppercase tracking-wider font-sans truncate"
                >
                  {site.name}
                </h3>
                <span
                  className={`text-[10px] font-mono font-bold uppercase px-2 py-0.5 rounded-full border shrink-0 ${site.badgeClass}`}
                >
                  {site.badge}
                </span>
              </div>
              <p className="text-xs text-slate-400 font-mono truncate">
                Connected Studio Game: {site.url}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              onClick={() => {
                soundFx.playMove();
                onClose();
              }}
              className="w-8 h-8 rounded-full bg-slate-800/80 hover:bg-slate-700 text-slate-400 hover:text-white flex items-center justify-center transition border border-slate-700"
              title="Close modal"
              aria-label="Close modal"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Connected Websites Switcher Bar */}
        <div className="px-5 sm:px-6 py-2.5 border-b border-slate-800/80 bg-[#040712] flex flex-wrap items-center gap-2">
          <span className="text-[10px] font-mono font-black uppercase tracking-widest text-slate-400 mr-1">
            Connected Websites:
          </span>
          <button
            type="button"
            onClick={() => {
              soundFx.playMove();
              setSelectedSite('void-rider');
              setIframeKey((k) => k + 1);
            }}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold flex items-center gap-1.5 transition cursor-pointer border ${
              selectedSite === 'void-rider'
                ? CONNECTED_SITES['void-rider'].switcherActiveClass
                : 'bg-slate-900/70 text-slate-400 border-slate-800 hover:text-white hover:border-slate-700'
            }`}
          >
            <span>🚀</span>
            <span>3D Void Rider</span>
          </button>

          <button
            type="button"
            onClick={() => {
              soundFx.playMove();
              setSelectedSite('last-sanctuary');
              setIframeKey((k) => k + 1);
            }}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold flex items-center gap-1.5 transition cursor-pointer border ${
              selectedSite === 'last-sanctuary'
                ? CONNECTED_SITES['last-sanctuary'].switcherActiveClass
                : 'bg-slate-900/70 text-slate-400 border-slate-800 hover:text-white hover:border-slate-700'
            }`}
          >
            <span>🏕️</span>
            <span>Last Sanctuary</span>
          </button>

          <button
            type="button"
            onClick={() => {
              soundFx.playMove();
              setSelectedSite('dam-disaster-2');
              setIframeKey((k) => k + 1);
            }}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold flex items-center gap-1.5 transition cursor-pointer border ${
              selectedSite === 'dam-disaster-2'
                ? CONNECTED_SITES['dam-disaster-2'].switcherActiveClass
                : 'bg-slate-900/70 text-slate-400 border-slate-800 hover:text-white hover:border-slate-700'
            }`}
          >
            <span>🌊</span>
            <span>Dam Disaster 2</span>
          </button>
        </div>

        {/* Tab Switcher */}
        <div className="px-5 sm:px-6 pt-3 pb-2 border-b border-slate-800/70 flex items-center justify-between gap-3 bg-[#050814]">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => {
                soundFx.playMove();
                setActiveTab('overview');
              }}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition flex items-center gap-1.5 cursor-pointer ${
                activeTab === 'overview'
                  ? site.activeTabClass
                  : 'text-slate-400 hover:text-white hover:bg-slate-800/60'
              }`}
            >
              <Info className="w-3.5 h-3.5" />
              <span>Game Overview &amp; Controls</span>
            </button>

            <button
              type="button"
              onClick={() => {
                soundFx.playMove();
                setActiveTab('preview');
              }}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition flex items-center gap-1.5 cursor-pointer ${
                activeTab === 'preview'
                  ? site.activeTabClass
                  : 'text-slate-400 hover:text-white hover:bg-slate-800/60'
              }`}
            >
              <Gamepad2 className="w-3.5 h-3.5" />
              <span>Live In-App Preview</span>
            </button>
          </div>

          <button
            type="button"
            onClick={handleCopyLink}
            className="text-xs font-mono text-slate-400 hover:text-white flex items-center gap-1 bg-slate-900 border border-slate-800 px-2.5 py-1 rounded-lg transition shrink-0"
            title="Copy URL"
          >
            {copied ? (
              <>
                <Check className="w-3 h-3 text-emerald-400" />
                <span className="text-emerald-400 font-bold">Copied!</span>
              </>
            ) : (
              <>
                <Copy className="w-3 h-3 text-slate-400" />
                <span>Copy URL</span>
              </>
            )}
          </button>
        </div>

        {/* Modal Body */}
        <div className="flex-1 overflow-y-auto p-5 sm:p-6 custom-scrollbar space-y-5">
          {activeTab === 'overview' ? (
            <>
              {/* Hero Banner */}
              <div
                className={`relative rounded-2xl overflow-hidden border p-6 text-center sm:text-left flex flex-col sm:flex-row items-center justify-between gap-6 shadow-xl ${site.heroBgClass}`}
              >
                <div className="space-y-2 max-w-md">
                  <div
                    className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full border text-[10px] font-mono font-bold ${site.badgeClass}`}
                  >
                    {renderTechIcon(`w-3 h-3 ${site.accentTextClass}`)}
                    {site.techBadge}
                  </div>
                  <h4 className="text-2xl font-black text-white tracking-wide">
                    {site.heroTitle}
                  </h4>
                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-medium">
                    {site.heroDescription}
                  </p>
                </div>

                <div className="flex flex-col items-center sm:items-end gap-3 shrink-0">
                  <button
                    type="button"
                    onClick={handleLaunchExternal}
                    className={`px-6 py-3 rounded-2xl bg-gradient-to-r ${site.accentFrom} ${site.accentTo} hover:brightness-110 text-white font-black text-sm tracking-wider uppercase flex items-center gap-2.5 shadow-xl border border-white/30 active:scale-95 transition-all duration-200 cursor-pointer group`}
                    id="btn-modal-launch-hero"
                  >
                    {renderSiteIcon('w-4 h-4 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 transition-transform')}
                    <span>LAUNCH GAME NOW</span>
                    <ExternalLink className="w-4 h-4" />
                  </button>
                  <span className="text-[11px] font-mono text-emerald-400 font-semibold flex items-center gap-1">
                    <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                    Free to Play • No Sign-up Required
                  </span>
                </div>
              </div>

              {/* Specs & Features Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div className="p-4 rounded-xl bg-[#090f23] border border-cyan-500/20 text-left space-y-1">
                  <span className="text-[10px] font-mono uppercase text-cyan-400 font-bold">
                    GENRE
                  </span>
                  <div className="text-sm font-black text-white">{site.genre}</div>
                  <p className="text-[11px] text-slate-400">{site.genreDesc}</p>
                </div>

                <div className="p-4 rounded-xl bg-[#090f23] border border-fuchsia-500/20 text-left space-y-1">
                  <span className="text-[10px] font-mono uppercase text-fuchsia-400 font-bold">
                    PLATFORM
                  </span>
                  <div className="text-sm font-black text-white">Google AI Studio</div>
                  <p className="text-[11px] text-slate-400 break-words">{site.platformDesc}</p>
                </div>

                <div className="p-4 rounded-xl bg-[#090f23] border border-emerald-500/20 text-left space-y-1">
                  <span className="text-[10px] font-mono uppercase text-emerald-400 font-bold">
                    COMPATIBILITY
                  </span>
                  <div className="text-sm font-black text-white">Desktop &amp; Mobile</div>
                  <p className="text-[11px] text-slate-400">{site.compatibilityDesc}</p>
                </div>
              </div>

              {/* Controls Cheatsheet */}
              <div className="p-4 rounded-2xl bg-[#050816] border border-slate-800 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-mono font-bold text-slate-300 uppercase tracking-wider flex items-center gap-1.5">
                    <Gamepad2 className={`w-4 h-4 ${site.accentTextClass}`} />
                    <span>Controls Cheatsheet</span>
                  </span>
                  <span className="text-[10px] font-mono text-slate-500">
                    Intuitive &amp; Responsive
                  </span>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-center text-xs">
                  {site.controls.map((ctrl) => (
                    <div key={ctrl.keys} className="p-2.5 rounded-xl bg-slate-900/80 border border-slate-800">
                      <div className={`font-mono font-black ${site.accentKeyClass}`}>
                        {ctrl.keys}
                      </div>
                      <div className="text-[10px] text-slate-400 mt-0.5">{ctrl.label}</div>
                    </div>
                  ))}
                </div>
              </div>
            </>
          ) : (
            /* Live Embedded IFrame Sandbox */
            <div className="space-y-3">
              <div className="flex items-center justify-between text-xs text-slate-400 gap-2 flex-wrap">
                <div className="flex items-center gap-2 min-w-0">
                  <Globe className={`w-4 h-4 shrink-0 ${site.accentTextClass}`} />
                  <span className="shrink-0">Interactive Live Frame:</span>
                  <strong className="text-white font-mono truncate">{site.url}</strong>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => setIframeKey((k) => k + 1)}
                    className="p-1.5 rounded bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs flex items-center gap-1"
                    title="Reload embedded view"
                  >
                    <RotateCcw className="w-3 h-3" />
                    <span>Reload</span>
                  </button>
                  <button
                    type="button"
                    onClick={handleLaunchExternal}
                    className={`p-1.5 rounded text-white text-xs flex items-center gap-1 font-bold ${site.accentSolidBtnClass}`}
                    title="Open full page"
                  >
                    <Maximize2 className="w-3 h-3" />
                    <span>Full Screen</span>
                  </button>
                </div>
              </div>

              <div className={`w-full h-[420px] rounded-2xl overflow-hidden border ${site.borderClass} bg-black relative shadow-inner`}>
                <iframe
                  key={`${site.id}-${iframeKey}`}
                  src={site.url}
                  title={`${site.name} - Connected Game`}
                  className="w-full h-full border-0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  sandbox="allow-scripts allow-same-origin allow-popups allow-forms"
                />
              </div>

              <p className="text-[11px] text-slate-400 font-mono text-center">
                Tip: For the highest framerate and full audio immersion, click{' '}
                <strong
                  className={`${site.accentKeyClass} cursor-pointer underline`}
                  onClick={handleLaunchExternal}
                >
                  Launch in New Tab
                </strong>
                .
              </p>
            </div>
          )}
        </div>

        {/* Modal Bottom Actions */}
        <div className="px-5 sm:px-6 py-4 border-t border-slate-800 bg-[#060a17] flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="flex items-center gap-2 text-xs font-mono text-slate-400 min-w-0 max-w-full">
            <span className="shrink-0">Website Address:</span>
            <a
              href={site.url}
              target="_blank"
              rel="noopener noreferrer"
              className={`${site.accentLinkClass} underline font-bold truncate`}
            >
              {site.url}
            </a>
          </div>

          <div className="flex items-center gap-2.5 w-full sm:w-auto shrink-0">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 sm:flex-none px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-bold transition"
            >
              Back to Duo Chess
            </button>
            <button
              type="button"
              onClick={handleLaunchExternal}
              className={`flex-1 sm:flex-none px-5 py-2 rounded-xl bg-gradient-to-r ${site.accentFrom} ${site.accentTo} hover:brightness-110 text-white font-bold text-xs tracking-wider uppercase flex items-center justify-center gap-2 shadow-lg transition cursor-pointer`}
            >
              {renderSiteIcon('w-3.5 h-3.5')}
              <span>Launch {site.shortName}</span>
              <ExternalLink className="w-3 h-3" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
