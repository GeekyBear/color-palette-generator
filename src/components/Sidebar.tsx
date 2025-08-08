import React from "react";

const Sidebar: React.FC = () => (
    <aside className="hidden lg:flex flex-col w-80 min-h-screen bg-[#181B23] text-white py-12 px-8 gap-10 shadow-2xl" aria-label="Sidebar" role="complementary">
        <div className="flex items-center gap-4 mb-12">
            {/* Logo placeholder */}
            <span className="inline-block w-10 h-10 bg-gradient-to-br from-purple-500 to-indigo-500 rounded-lg"></span>
            <span className="font-bold text-2xl tracking-wide">Palette Color Generator</span>
        </div>
        <nav className="flex flex-col gap-5">
            <button className="flex items-center gap-4 px-5 py-4 rounded-xl bg-gradient-to-r from-purple-600 to-indigo-600 font-semibold text-white shadow-lg hover:from-purple-700 hover:to-indigo-700 transition text-lg">
                <span className="text-3xl">＋</span>
                Create new Color
            </button>
            <button className="flex items-center gap-4 px-5 py-4 rounded-xl hover:bg-[#23263a] transition text-lg">
                <span className="text-xl">🔍</span>
                Explore
            </button>
            <button className="flex items-center gap-4 px-5 py-4 rounded-xl hover:bg-[#23263a] transition text-lg">
                <span className="text-xl">★</span>
                Your favorite
            </button>
            <button className="flex items-center gap-4 px-5 py-4 rounded-xl hover:bg-[#23263a] transition text-lg">
                <span className="text-xl">🖼️</span>
                Import from Image
            </button>
        </nav>
        <div className="mt-auto flex flex-col gap-4 text-sm text-gray-400">
            <div className="bg-[#23263a] rounded-xl p-6 flex flex-col gap-3">
                <div className="flex items-center gap-3">
                    <span className="w-2 h-2 bg-yellow-400 rounded-full"></span>
                    Make your first color pallet
                </div>
                <div className="flex items-center gap-3">
                    <span className="w-2 h-2 bg-yellow-400 rounded-full"></span>
                    Create your Own profile
                </div>
                <div className="flex items-center gap-3">
                    <span className="w-2 h-2 bg-yellow-400 rounded-full"></span>
                    Publish your first color
                </div>
                <button className="mt-3 bg-purple-600 text-white rounded-xl px-4 py-2 font-semibold hover:bg-purple-700 transition">Compleat</button>
            </div>
            <div className="flex items-center gap-3 mt-8">
                <span className="text-gray-500">@Username</span>
            </div>
        </div>
    </aside>
);

export default Sidebar;
