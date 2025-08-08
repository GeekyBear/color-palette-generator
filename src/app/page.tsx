"use client";

import { useState, useRef } from "react";
import React from "react";
import { Fragment } from "react";
import Palette from "../components/Palette";
import { generatePalette } from "../utils/colorUtils";
import { useLocalStorage } from "../hooks/useLocalStorage";
import Toast from "../components/Toast";
import Sidebar from "../components/Sidebar";


import Modal from "../components/Modal";

interface SidebarWithNavProps {
  onNav: (section: string) => void;
  activeSection: string;
  showToast: (msg: string) => void;
}

const SidebarWithNav: React.FC<SidebarWithNavProps> = ({ onNav, activeSection, showToast }) => {
  React.useEffect(() => {
    const handler = (e: Event) => {
      const custom = e as CustomEvent;
      showToast(custom.detail || 'Feature coming soon!');
    };
    window.addEventListener('sidebar-task-toast', handler);
    return () => window.removeEventListener('sidebar-task-toast', handler);
  }, [showToast]);
  return (
    <aside className="hidden lg:flex flex-col w-80 min-h-screen bg-[#181B23] text-white py-12 px-8 gap-10 shadow-2xl" aria-label="Sidebar" role="complementary">
      <div className="flex flex-col gap-2 mb-12">
        <div className="flex items-center gap-4">
          <span className="inline-block w-10 h-10 bg-gradient-to-br from-purple-500 to-indigo-500 rounded-lg"></span>
          <span className="font-bold text-2xl tracking-wide">Affinity Color</span>
        </div>
        <span className="text-gray-500 ml-14 mt-1">@Username</span>
      </div>
      <nav className="flex flex-col gap-5">
        <button
          className={`flex items-center gap-4 px-5 py-4 rounded-xl font-semibold text-white shadow-lg text-lg transition ${activeSection === "generator" ? "bg-gradient-to-r from-purple-600 to-indigo-600" : "hover:bg-[#23263a]"}`}
          onClick={() => onNav("generator")}
        >
          <span className="text-3xl">＋</span>
          Create new Color
        </button>
        <button
          className={`flex items-center gap-4 px-5 py-4 rounded-xl shadow text-lg transition ${activeSection === "explore" ? "bg-gradient-to-r from-purple-600 to-indigo-600" : "hover:bg-[#23263a]"}`}
          onClick={() => onNav("explore")}
        >
          <span className="text-xl">🔍</span>
          Explore
        </button>
        <button
          className={`flex items-center gap-4 px-5 py-4 rounded-xl shadow text-lg transition ${activeSection === "favorites" ? "bg-gradient-to-r from-purple-600 to-indigo-600" : "hover:bg-[#23263a]"}`}
          onClick={() => onNav("favorites")}
        >
          <span className="text-xl">★</span>
          Your favorite
        </button>
        <button
          className={`flex items-center gap-4 px-5 py-4 rounded-xl shadow text-lg transition ${activeSection === "import" ? "bg-gradient-to-r from-purple-600 to-indigo-600" : "hover:bg-[#23263a]"}`}
          onClick={() => onNav("import")}
        >
          <span className="text-xl">🖼️</span>
          Import from Image
        </button>
      </nav>
      {/* Initial tasks below menu */}
      <div className="flex flex-col gap-4 text-sm text-gray-400 mt-8">
        <div className="bg-[#23263a] rounded-xl p-6 flex flex-col gap-3">
          <button
            className="flex items-center gap-3 w-full text-left hover:bg-[#23263a] px-2 py-2 rounded transition"
            onClick={() => window.dispatchEvent(new CustomEvent('sidebar-task-toast', { detail: 'Feature coming soon!' }))}
          >
            <span className="w-2 h-2 bg-yellow-400 rounded-full"></span>
            Make your first color pallet
          </button>
          <button
            className="flex items-center gap-3 w-full text-left hover:bg-[#23263a] px-2 py-2 rounded transition"
            onClick={() => window.dispatchEvent(new CustomEvent('sidebar-task-toast', { detail: 'Feature coming soon!' }))}
          >
            <span className="w-2 h-2 bg-yellow-400 rounded-full"></span>
            Create your Own profile
          </button>
          <button
            className="flex items-center gap-3 w-full text-left hover:bg-[#23263a] px-2 py-2 rounded transition"
            onClick={() => window.dispatchEvent(new CustomEvent('sidebar-task-toast', { detail: 'Feature coming soon!' }))}
          >
            <span className="w-2 h-2 bg-yellow-400 rounded-full"></span>
            Publish your first color
          </button>
        </div>
      </div>
    </aside>
  );

};

function Topbar({ onNav }: { onNav: (section: string) => void }) {
  const [active, setActive] = useState("generator");
  return (
    <nav className="flex lg:hidden w-full bg-[#181B23] text-white px-4 py-3 shadow-md items-center justify-between z-20">
      <div className="flex items-center gap-3">
        <span className="inline-block w-8 h-8 bg-gradient-to-br from-purple-500 to-indigo-500 rounded-lg"></span>
        <span className="font-bold text-lg tracking-wide">Affinity Color</span>
      </div>
      <div className="flex gap-2">
        <button
          className={`flex items-center gap-2 px-3 py-2 rounded-lg font-semibold text-white shadow text-base transition ${active === "generator" ? "bg-gradient-to-r from-purple-600 to-indigo-600" : "hover:bg-[#23263a]"}`}
          onClick={() => { setActive("generator"); onNav("generator"); }}
        >
          <span className="text-xl">＋</span>
        </button>
        <button
          className={`flex items-center gap-2 px-3 py-2 rounded-lg shadow text-base transition ${active === "explore" ? "bg-gradient-to-r from-purple-600 to-indigo-600" : "hover:bg-[#23263a]"}`}
          onClick={() => { setActive("explore"); onNav("explore"); }}
        >
          <span className="text-lg">🔍</span>
        </button>
        <button
          className={`flex items-center gap-2 px-3 py-2 rounded-lg shadow text-base transition ${active === "favorites" ? "bg-gradient-to-r from-purple-600 to-indigo-600" : "hover:bg-[#23263a]"}`}
          onClick={() => { setActive("favorites"); onNav("favorites"); }}
        >
          <span className="text-lg">★</span>
        </button>
        <button
          className={`flex items-center gap-2 px-3 py-2 rounded-lg shadow text-base transition ${active === "import" ? "bg-gradient-to-r from-purple-600 to-indigo-600" : "hover:bg-[#23263a]"}`}
          onClick={() => { setActive("import"); onNav("import"); }}
        >
          <span className="text-lg">🖼️</span>
        </button>
      </div>
    </nav>
  );
}



export default function Home() {
  const [colors, setColors] = useState<string[]>(() => generatePalette());
  const [savedPalettes, setSavedPalettes] = useLocalStorage<string[][]>("palettes", []);
  const [paletteNames, setPaletteNames] = useLocalStorage<string[]>("paletteNames", []);
  const [saveMsg, setSaveMsg] = useState<string | null>(null);
  const [toast, setToast] = useState<{ message: string; show: boolean }>({ message: "", show: false });
  const [favoritePalettes, setFavoritePalettes] = useLocalStorage<boolean[]>("favoritePalettes", []);
  const [showTrending, setShowTrending] = useState(true);
  const [showFavorites, setShowFavorites] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("generator");
  const generatorRef = useRef<HTMLDivElement>(null);
  const trendingRef = useRef<HTMLDivElement>(null);
  const favoritesRef = useRef<HTMLDivElement>(null);
  // Trending palettes (mocked)
  const trendingPalettes: string[][] = [
    ["#FF6B6B", "#FFD93D", "#6BCB77", "#4D96FF", "#1B1B1B"],
    ["#F72585", "#B5179E", "#7209B7", "#560BAD", "#480CA8"],
    ["#F9C80E", "#F86624", "#EA3546", "#662E9B", "#43BCCD"],
    ["#22223B", "#4A4E69", "#9A8C98", "#C9ADA7", "#F2E9E4"],
    ["#00B4D8", "#48CAE4", "#90E0EF", "#CAF0F8", "#03045E"],
  ];

  const showToast = (message: string) => {
    setToast({ message, show: true });
    setTimeout(() => setToast({ message: "", show: false }), 1500);
  };

  const handleGenerate = () => {
    setColors(generatePalette());
    showToast("Nueva paleta generada");
  };

  const handleSave = () => {
    if (savedPalettes.some(p => JSON.stringify(p) === JSON.stringify(colors))) {
      showToast("¡Ya guardaste esta paleta!");
      return;
    }
    setSavedPalettes([colors, ...savedPalettes]);
    setPaletteNames([`Palette #${savedPalettes.length + 1}`, ...paletteNames]);
    setFavoritePalettes([false, ...favoritePalettes]);
    showToast("Paleta guardada ✔");
  };

  const handleExportJSON = () => {
    const dataStr = JSON.stringify(colors, null, 2);
    const blob = new Blob([dataStr], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "paleta.json";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const handleExportCSS = () => {
    const cssVars = colors
      .map((color, i) => `  --color${i + 1}: ${color};`)
      .join("\n");
    const cssContent = `:root {\n${cssVars}\n}`;
    const blob = new Blob([cssContent], { type: "text/css" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "paleta.css";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const handleCopyCSS = () => {
    const cssVars = colors.map((color, i) => `  --color${i + 1}: ${color};`).join("\n");
    const cssContent = `:root {\n${cssVars}\n}`;
    navigator.clipboard.writeText(cssContent);
    showToast("¡Variables CSS copiadas!");
  };

  const handleDeletePalette = (idx: number) => {
    setSavedPalettes(savedPalettes.filter((_, i) => i !== idx));
    setPaletteNames(paletteNames.filter((_, i) => i !== idx));
    setFavoritePalettes(favoritePalettes.filter((_, i) => i !== idx));
    showToast("Paleta eliminada");
  };

  const handleColorChange = (idx: number, newColor: string) => {
    setColors(prev => prev.map((c, i) => (i === idx ? newColor : c)));
  };

  const handleRenamePalette = (idx: number, newName: string) => {
    const updated = [...paletteNames];
    updated[idx] = newName;
    setPaletteNames(updated);
  };

  const handleToggleFavorite = (idx: number) => {
    const updated = [...favoritePalettes];
    updated[idx] = !updated[idx];
    setFavoritePalettes(updated);
  };

  const handleImportPalette = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        const imported = JSON.parse(event.target?.result as string);
        if (Array.isArray(imported) && imported.every(c => typeof c === 'string')) {
          setSavedPalettes([imported, ...savedPalettes]);
          setPaletteNames([`Imported Palette #${savedPalettes.length + 1}`, ...paletteNames]);
          setFavoritePalettes([false, ...favoritePalettes]);
          showToast("Palette imported!");
        } else {
          showToast("Invalid palette format");
        }
      } catch {
        showToast("Invalid JSON file");
      }
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  // Modal for Import from Image
  const handleImportFromImage = () => {
    setModalOpen(true);
    setActiveSection("import");
    showToast("Coming soon!");
  };

  // Navigation handler for sidebar/topbar
  const handleNav = (section: string) => {
    setActiveSection(section);
    if (section === "generator") {
      // Scroll to top of generator and generate new palette
      generatorRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
      handleGenerate();
      showToast("New palette generated");
    } else if (section === "explore") {
      setShowTrending(true);
      trendingRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
      showToast("Trending palettes");
    } else if (section === "favorites") {
      setShowFavorites(true);
      favoritesRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
      showToast("Showing favorites");
    } else if (section === "import") {
      handleImportFromImage();
    }
  };

  return (
    <div className="flex flex-col min-h-screen w-full bg-[#181B23]">
      <Topbar onNav={handleNav} />
      <Modal open={modalOpen} onClose={() => setModalOpen(false)} title="Import from Image">
        <div className="flex flex-col items-center gap-4">
          <span className="text-5xl">🖼️</span>
          <p className="text-white text-center">This feature is coming soon!<br />You will be able to extract palettes from images.</p>
          <button onClick={() => setModalOpen(false)} className="mt-2 px-4 py-2 bg-purple-600 text-white rounded-xl hover:bg-purple-700 transition">Close</button>
        </div>
      </Modal>
      <div className="flex-1 w-full flex flex-col lg:flex-row gap-0 items-stretch justify-center">
        <SidebarWithNav onNav={handleNav} activeSection={activeSection} showToast={showToast} />
        <main className="flex-1 flex flex-col lg:flex-row gap-0 items-stretch justify-center p-4 sm:p-6 md:p-8 lg:p-12">
          {/* Top-aligned row: Generator and Saved Palettes side by side */}
          <div className="flex flex-col lg:flex-row w-full gap-8 md:gap-10 lg:gap-12 items-start justify-center">
            {/* Left: Generator and controls */}
            <div className="flex flex-col w-full gap-8 md:gap-10 lg:gap-12 items-start justify-center">
              {/* Left: Generator and controls, with Trending below */}
              <div ref={generatorRef} className="flex-1 max-w-xl w-full flex flex-col items-center">
                <Toast message={toast.message} show={toast.show} />
                {/* Make New Color Card */}
                <div className={`w-full bg-[#23263a] rounded-2xl shadow-xl p-4 sm:p-6 md:p-8 flex flex-col gap-4 sm:gap-5 md:gap-6 mb-8 ${activeSection === "generator" ? "ring-2 ring-purple-500" : ""}`}>
                  <h1 className="text-3xl font-bold mb-6 text-center text-white tracking-tight">Make New Color</h1>
                  {/* Palette swatches */}
                  <div className="flex gap-1 sm:gap-2 justify-center mt-2 flex-wrap">
                    {colors.map((color, idx) => (
                      <div key={color + idx} className="flex flex-col items-center">
                        <div
                          className="w-20 h-28 rounded-lg shadow-lg cursor-pointer flex items-end justify-center relative group border-2 border-transparent hover:border-[#6c63ff] transition"
                          style={{ backgroundColor: color }}
                          title={`Copy ${color}`}
                          onClick={() => { navigator.clipboard.writeText(color); showToast('Color copied!') }}
                        >
                        </div>
                        <span className="mt-2 text-xs text-white font-mono">{color}</span>
                      </div>
                    ))}
                  </div>
                  {/* Primary action: Generate Palette */}
                  <div className="flex flex-col gap-3 sm:gap-4 mt-4 sm:mt-6 items-center w-full">
                    <button
                      onClick={handleGenerate}
                      className="w-full px-6 py-3 bg-gradient-to-r from-purple-600 to-indigo-600 text-white rounded-xl shadow-lg hover:from-purple-700 hover:to-indigo-700 transition font-bold text-lg tracking-wide mb-2"
                      aria-label="Generate new palette"
                    >
                      Generate Palette
                    </button>
                    {/* Secondary actions as icons */}
                    <div className="flex flex-row gap-4 justify-center w-full relative">
                      {/* Import from Image icon */}
                      <button
                        onClick={handleImportFromImage}
                        className="group p-3 rounded-full bg-blue-500 hover:bg-blue-600 shadow transition-colors flex items-center justify-center"
                        aria-label="Import palette from image"
                        type="button"
                      >
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6 text-white">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5V7.5A2.25 2.25 0 015.25 5.25h13.5A2.25 2.25 0 0121 7.5v9a2.25 2.25 0 01-2.25 2.25H5.25A2.25 2.25 0 013 16.5z" />
                          <circle cx="12" cy="12" r="3.5" fill="currentColor" />
                        </svg>
                        <span className="absolute opacity-0 group-hover:opacity-100 bg-gray-900 text-white text-xs rounded px-2 py-1 ml-10 transition pointer-events-none">Import from Image</span>
                      </button>
                      <button
                        onClick={handleSave}
                        className="group p-3 rounded-full bg-green-600 hover:bg-green-700 shadow transition-colors flex items-center justify-center"
                        aria-label="Save palette"
                      >
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6 text-white">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a2 2 0 01-2 2H7a2 2 0 01-2-2V7a2 2 0 012-2h4a2 2 0 012 2v1" />
                        </svg>
                        <span className="absolute opacity-0 group-hover:opacity-100 bg-gray-900 text-white text-xs rounded px-2 py-1 ml-10 transition pointer-events-none">Save</span>
                      </button>
                      <button
                        onClick={handleExportJSON}
                        className="group p-3 rounded-full bg-yellow-500 hover:bg-yellow-600 shadow transition-colors flex items-center justify-center"
                        aria-label="Export palette as JSON"
                      >
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6 text-white">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M12 16v-8m0 8l-4-4m4 4l4-4" />
                        </svg>
                        <span className="absolute opacity-0 group-hover:opacity-100 bg-gray-900 text-white text-xs rounded px-2 py-1 ml-10 transition pointer-events-none">Export JSON</span>
                      </button>
                      <button
                        onClick={handleExportCSS}
                        className="group p-3 rounded-full bg-purple-500 hover:bg-purple-600 shadow transition-colors flex items-center justify-center"
                        aria-label="Export palette as CSS"
                      >
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6 text-white">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M4 16v2a2 2 0 002 2h12a2 2 0 002-2v-2M7 10V6a5 5 0 0110 0v4" />
                        </svg>
                        <span className="absolute opacity-0 group-hover:opacity-100 bg-gray-900 text-white text-xs rounded px-2 py-1 ml-10 transition pointer-events-none">Export CSS</span>
                      </button>
                      <button
                        onClick={handleCopyCSS}
                        className="group p-3 rounded-full bg-indigo-500 hover:bg-indigo-600 shadow transition-colors flex items-center justify-center"
                        aria-label="Copy CSS variables"
                      >
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6 text-white">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M8 16h8M8 12h8m-8-4h8M4 6h16M4 10h16M4 14h16M4 18h16" />
                        </svg>
                        <span className="absolute opacity-0 group-hover:opacity-100 bg-gray-900 text-white text-xs rounded px-2 py-1 ml-10 transition pointer-events-none">Copy CSS</span>
                      </button>
                      <label className="group p-3 rounded-full bg-gray-500 hover:bg-gray-600 shadow transition-colors flex items-center justify-center cursor-pointer relative" aria-label="Import palette from JSON">
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6 text-white">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M12 16v-8m0 8l-4-4m4 4l4-4" />
                        </svg>
                        <input type="file" accept="application/json" onChange={handleImportPalette} className="hidden" />
                        <span className="absolute opacity-0 group-hover:opacity-100 bg-gray-900 text-white text-xs rounded px-2 py-1 ml-10 transition pointer-events-none">Import JSON</span>
                      </label>
                    </div>
                  </div>
                  {saveMsg && (
                    <div className="mt-2 text-sm text-center text-green-700 bg-green-100 px-4 py-2 rounded shadow">
                      {saveMsg}
                    </div>
                  )}
                </div>
                {/* Trending Palettes */}
                {showTrending && (
                  <div ref={trendingRef} className={`w-full mb-2 ${activeSection === "explore" ? "ring-2 ring-purple-500" : ""}`}>
                    <h2 className="text-xl font-semibold mb-4 text-white text-center flex items-center gap-2">
                      <svg className="w-6 h-6 text-yellow-400 inline-block" fill="currentColor" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.286 3.967a1 1 0 00.95.69h4.175c.969 0 1.371 1.24.588 1.81l-3.38 2.455a1 1 0 00-.364 1.118l1.287 3.966c.3.922-.755 1.688-1.54 1.118l-3.38-2.454a1 1 0 00-1.175 0l-3.38 2.454c-.784.57-1.838-.196-1.54-1.118l1.287-3.966a1 1 0 00-.364-1.118L2.05 9.394c-.783-.57-.38-1.81.588-1.81h4.175a1 1 0 00.95-.69l1.286-3.967z" /></svg>
                      Trending Palettes
                    </h2>
                    <div className="flex flex-wrap gap-3 sm:gap-4 md:gap-6 justify-center">
                      {trendingPalettes.map((palette, idx) => (
                        <div key={idx} className="border rounded-lg p-2 bg-[#23263a] shadow relative min-w-[220px]">
                          <Palette colors={palette} />
                        </div>
                      ))}
                    </div>
                    <button onClick={() => setShowTrending(false)} className="mt-4 px-4 py-2 bg-gray-700 text-white rounded hover:bg-gray-800 transition mx-auto block">Hide Trending</button>
                  </div>
                )}
              </div>
            </div>
            {/* Right: Saved palettes only */}
            <div className="flex-1 max-w-2xl w-full flex flex-col justify-start gap-6 md:gap-8 mt-8 lg:mt-0">
              <div ref={favoritesRef}></div>
              {savedPalettes.length > 0 && (
                <div className="w-full">
                  <div className="flex items-center justify-between mb-4">
                    <h2 className={`text-xl font-semibold text-white text-center lg:text-left ${activeSection === "favorites" ? "ring-2 ring-yellow-400 px-2" : ""}`}>Saved Palettes</h2>
                    <button
                      onClick={() => setShowFavorites(f => !f)}
                      className={`flex items-center gap-2 px-3 py-1 rounded-full text-sm font-semibold transition-colors ${showFavorites ? 'bg-yellow-400 text-gray-900' : 'bg-gray-700 text-white hover:bg-yellow-400 hover:text-gray-900'}`}
                      aria-label="Show favorites only"
                    >
                      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.286 3.967a1 1 0 00.95.69h4.175c.969 0 1.371 1.24.588 1.81l-3.38 2.455a1 1 0 00-.364 1.118l1.287 3.966c.3.922-.755 1.688-1.54 1.118l-3.38-2.454a1 1 0 00-1.175 0l-3.38 2.454c-.784.57-1.838-.196-1.54-1.118l1.287-3.966a1 1 0 00-.364-1.118L2.05 9.394c-.783-.57-.38-1.81.588-1.81h4.175a1 1 0 00.95-.69l1.286-3.967z" /></svg>
                      {showFavorites ? 'Show All' : 'Show Favorites'}
                    </button>
                  </div>
                  <div className="flex flex-wrap gap-3 sm:gap-4 md:gap-6 justify-center lg:justify-start">
                    {(showFavorites
                      ? savedPalettes.map((palette, idx) => favoritePalettes[idx] ? { palette, idx } : null).filter((item): item is { palette: string[]; idx: number } => item !== null)
                      : savedPalettes.map((palette, idx) => ({ palette, idx }))
                    ).map(({ palette, idx }) => (
                      <div key={idx} className={`border rounded-lg p-2 bg-[#23263a] shadow relative min-w-[220px] ${favoritePalettes[idx] ? 'ring-2 ring-yellow-400' : ''}`}>
                        <div className="flex items-center justify-between mb-2">
                          <button
                            onClick={() => handleToggleFavorite(idx)}
                            className={`mr-2 ${favoritePalettes[idx] ? 'text-yellow-400' : 'text-gray-400'} hover:text-yellow-500 transition-colors`}
                            aria-label={favoritePalettes[idx] ? 'Unstar palette' : 'Star palette'}
                            title={favoritePalettes[idx] ? 'Unstar palette' : 'Star palette'}
                          >
                            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-6 h-6">
                              <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.286 3.967a1 1 0 00.95.69h4.175c.969 0 1.371 1.24.588 1.81l-3.38 2.455a1 1 0 00-.364 1.118l1.287 3.966c.3.922-.755 1.688-1.54 1.118l-3.38-2.454a1 1 0 00-1.175 0l-3.38 2.454c-.784.57-1.838-.196-1.54-1.118l1.287-3.966a1 1 0 00-.364-1.118L2.05 9.394c-.783-.57-.38-1.81.588-1.81h4.175a1 1 0 00.95-.69l1.286-3.967z" />
                            </svg>
                          </button>
                          <input
                            type="text"
                            className="w-full px-2 py-1 rounded border border-gray-700 bg-[#23263a] text-center text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-blue-400 text-white"
                            value={paletteNames[idx] || `Palette #${idx + 1}`}
                            onChange={e => handleRenamePalette(idx, e.target.value)}
                            aria-label="Palette name"
                          />
                        </div>
                        <button
                          onClick={() => handleDeletePalette(idx)}
                          className="absolute top-2 right-2 text-xs bg-red-500 text-white rounded px-2 py-1 hover:bg-red-700 transition-colors"
                          aria-label="Delete palette"
                          title="Delete palette"
                        >
                          ✕
                        </button>
                        <Palette colors={palette} />
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div> {/* End main flex row */}
        </main>
      </div>
      <footer className="w-full flex flex-col items-center text-center text-gray-400 text-sm gap-2 py-8 bg-[#181B23] border-t border-[#23263a] mt-0">
        <div className="flex items-center gap-2">
          {/* Placeholder for logo */}
          <span className="inline-block w-8 h-8 bg-gradient-to-br from-purple-500 to-indigo-500 rounded-lg"></span>
          <span className="font-bold text-gray-200">Color Palette Generator</span>
        </div>
        <div>
          Created by Ezequiel Sanchez &middot; 2025
        </div>
        <div>
          Generate, edit, save, and export beautiful color palettes for your projects. Open source and made with ❤️ using Next.js & Tailwind CSS.
        </div>
      </footer>
    </div>
  );
}
