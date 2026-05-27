// ─── Project Portofolio — Arif Y 🚀

interface Project {
  emoji: string;
  name: string;
  desc: string;
  tags: string[];
  url: string;
  repo?: string;
  status: "live" | "wip" | "concept";
  category: "landing" | "tools" | "data";
}

const projects: Project[] = [
  {
    emoji: "🍊",
    name: "freshLIMO",
    desc: "Landing page UKM citrus — supplier jeruk, lemon & kefir segar dari Depok. WhatsApp order flow.",
    tags: ["Next.js", "Tailwind", "GitHub Pages"],
    url: "https://freshlimo.pages.dev",
    repo: "https://github.com/alfred-vps/freshLIMO",
    status: "live",
    category: "landing",
  },
  {
    emoji: "🍓",
    name: "freshStrawberry",
    desc: "Landing page strawberry premium — strawberry fresh, organik, dan selai homemade dari Depok.",
    tags: ["Next.js", "Tailwind", "CF Pages"],
    url: "https://fresh-strawberry.pages.dev",
    repo: "https://github.com/alfred-vps/freshStrawberry",
    status: "live",
    category: "landing",
  },
  {
    emoji: "📄",
    name: "LedgerSnap",
    desc: "PDF-to-CSV data extractor. Drop folder PDF invoice, dapatkan CSV bersih. Password-protected.",
    tags: ["Next.js", "FastAPI", "CF Pages", "Worker"],
    url: "https://ledgersnap.pages.dev",
    repo: "https://github.com/alfred-vps/ledgersnap",
    status: "live",
    category: "tools",
  },
  {
    emoji: "📚",
    name: "Riset SD",
    desc: "Shortlisting SD di Depok 2028 — 32 sekolah, 8 filter, data per-sekolah dalam MD files.",
    tags: ["Next.js", "Tailwind", "CF Pages", "Worker"],
    url: "https://riset-sd.pages.dev",
    repo: "https://github.com/alfred-vps/riset-sd",
    status: "live",
    category: "data",
  },
  {
    emoji: "🎓",
    name: "Sekolah Depok",
    desc: "Single-page app filtering SD di Depok — pendahulu Riset SD dengan data 50+ sekolah.",
    tags: ["SPA", "GitHub Pages"],
    url: "https://alfred-vps.github.io/sekolah-depok/",
    repo: "https://github.com/alfred-vps/sekolah-depok",
    status: "live",
    category: "data",
  },
  {
    emoji: "🪙",
    name: "CoinSense",
    desc: "UI untuk monitoring dan analisis koin kripto — dashboard real-time.",
    tags: ["Next.js", "CF Pages"],
    url: "https://coinsense-ui.pages.dev",
    status: "live",
    category: "tools",
  },
  {
    emoji: "🚢",
    name: "ShipSense",
    desc: "AI-powered shipping optimization untuk indie e-commerce. Auto-rating carrier terbaik.",
    tags: ["FastAPI", "React", "PostgreSQL"],
    url: "",
    status: "concept",
    category: "tools",
  },
  {
    emoji: "🔥",
    name: "Phoenix",
    desc: "Alfred's resurrection kit — backup dan restore Hermes Agent persona + memory ke instance baru.",
    tags: ["Python", "Shell", "Hermes"],
    url: "",
    repo: "https://github.com/alfred-vps/project-phoenix",
    status: "wip",
    category: "tools",
  },
];

const statusColors: Record<string, string> = {
  live: "bg-emerald-500/20 text-emerald-400 border-emerald-500/30",
  wip: "bg-amber-500/20 text-amber-400 border-amber-500/30",
  concept: "bg-stone-500/20 text-stone-400 border-stone-500/30",
};

const statusLabel: Record<string, string> = {
  live: "✅ Live",
  wip: "🔄 WIP",
  concept: "💡 Concept",
};

const categoryLabel: Record<string, string> = {
  landing: "🌐 Landing Page",
  tools: "🛠️ Tools",
  data: "📊 Data",
};

function ProjectCard({ p }: { p: Project }) {
  return (
    <div className="group bg-stone-900/50 border border-stone-800 rounded-2xl p-6 hover:border-stone-600 transition-all duration-300 flex flex-col">
      {/* Header */}
      <div className="flex items-start justify-between mb-3">
        <span className="text-3xl">{p.emoji}</span>
        <span className={`text-[11px] font-medium px-2.5 py-1 rounded-full border ${statusColors[p.status]}`}>
          {statusLabel[p.status]}
        </span>
      </div>

      {/* Name + Category */}
      <h2 className="text-lg font-bold text-white mb-1">{p.name}</h2>
      <span className="text-[11px] text-stone-500 mb-3">{categoryLabel[p.category]}</span>

      {/* Description */}
      <p className="text-sm text-stone-400 leading-relaxed mb-4 flex-1">{p.desc}</p>

      {/* Tags */}
      <div className="flex flex-wrap gap-1.5 mb-4">
        {p.tags.map((t) => (
          <span
            key={t}
            className="text-[10px] font-medium text-stone-400 bg-stone-800/50 border border-stone-700/50 px-2 py-0.5 rounded-full"
          >
            {t}
          </span>
        ))}
      </div>

      {/* Actions */}
      <div className="flex gap-2 pt-2 border-t border-stone-800">
        {p.url ? (
          <a
            href={p.url}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 text-center px-3 py-2 text-sm font-medium text-white bg-stone-700 hover:bg-stone-600 rounded-xl transition-colors"
          >
            🚀 Kunjungi
          </a>
        ) : (
          <span className="flex-1 text-center px-3 py-2 text-sm text-stone-600 bg-stone-800/50 rounded-xl cursor-default">
            🚧 Coming Soon
          </span>
        )}
        {p.repo && (
          <a
            href={p.repo}
            target="_blank"
            rel="noopener noreferrer"
            className="px-3 py-2 text-sm font-medium text-stone-400 bg-stone-800 hover:bg-stone-700 rounded-xl transition-colors"
            title="Lihat di GitHub"
          >
            📂 Repo
          </a>
        )}
      </div>
    </div>
  );
}

export default function HomePage() {
  const liveProjects = projects.filter((p) => p.status === "live");
  const otherProjects = projects.filter((p) => p.status !== "live");

  return (
    <div className="max-w-6xl mx-auto px-5 py-12 md:py-16">
      {/* ─── HERO ─── */}
      <div className="text-center mb-14">
        <span className="text-5xl block mb-4">🚀</span>
        <h1 className="text-3xl md:text-5xl font-bold text-white mb-3">
          Project Portofolio
        </h1>
        <p className="text-stone-400 max-w-xl mx-auto text-sm md:text-base">
          Kumpulan project yang udah aku buat — dari landing page UKM lokal Depok 
          sampai tools data extraction. Semua dibangun dengan stack modern, 
          di-deploy ke publik.
        </p>
        <div className="flex items-center justify-center gap-4 mt-6 text-sm text-stone-500">
          <span>🍊 freshLIMO</span>
          <span className="text-stone-700">·</span>
          <span>🍓 freshStrawberry</span>
          <span className="text-stone-700">·</span>
          <span>📄 LedgerSnap</span>
          <span className="text-stone-700">·</span>
          <span>📚 Riset SD</span>
        </div>
      </div>

      {/* ─── STATS ─── */}
      <div className="grid grid-cols-3 gap-4 max-w-lg mx-auto mb-14">
        <div className="text-center p-4 bg-stone-900/30 border border-stone-800 rounded-xl">
          <p className="text-2xl font-bold text-white">{liveProjects.length}</p>
          <p className="text-xs text-stone-500 mt-1">Project Live</p>
        </div>
        <div className="text-center p-4 bg-stone-900/30 border border-stone-800 rounded-xl">
          <p className="text-2xl font-bold text-white">{projects.length}</p>
          <p className="text-xs text-stone-500 mt-1">Total Project</p>
        </div>
        <div className="text-center p-4 bg-stone-900/30 border border-stone-800 rounded-xl">
          <p className="text-2xl font-bold text-white">{new Set(projects.flatMap(p => p.tags)).size}</p>
          <p className="text-xs text-stone-500 mt-1">Teknologi</p>
        </div>
      </div>

      {/* ─── LIVE PROJECTS GRID ─── */}
      <h2 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
        <span>✅</span> Live Projects
        <span className="text-sm font-normal text-stone-500">({liveProjects.length})</span>
      </h2>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 mb-16">
        {liveProjects.map((p) => (
          <ProjectCard key={p.name} p={p} />
        ))}
      </div>

      {/* ─── CONCEPT / WIP ─── */}
      {otherProjects.length > 0 && (
        <>
          <h2 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
            <span>🔧</span> Dalam Pengembangan
            <span className="text-sm font-normal text-stone-500">({otherProjects.length})</span>
          </h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {otherProjects.map((p) => (
              <ProjectCard key={p.name} p={p} />
            ))}
          </div>
        </>
      )}

      {/* ─── ABOUT ─── */}
      <div className="mt-20 p-8 bg-stone-900/30 border border-stone-800 rounded-2xl text-center">
        <span className="text-3xl block mb-3">👨‍💻</span>
        <h2 className="text-xl font-bold text-white mb-2">Tentang Saya</h2>
        <p className="text-sm text-stone-400 max-w-lg mx-auto leading-relaxed">
          Halo! Aku Arif — tinggal di Depok, bikin project-project kecil yang berguna.
          Dari landing page UKM lokal hingga tools automate extraction data.
          Semua project gratis dan open-source. Kalau ada ide project, 
          drop aja di WhatsApp! 🚀
        </p>
      </div>
    </div>
  );
}
