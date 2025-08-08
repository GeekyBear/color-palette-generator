import React, { useState, useRef, useLayoutEffect } from "react";
import { HexColorPicker } from "react-colorful";

type PaletteProps = {
    colors: string[];
    onColorChange?: (idx: number, newColor: string) => void;
    onColorCopy?: () => void;
};

const Palette: React.FC<PaletteProps> = ({ colors, onColorChange, onColorCopy }) => {
    const [copiedIdx, setCopiedIdx] = useState<number | null>(null);
    const [editingIdx, setEditingIdx] = useState<number | null>(null);
    const [tempColor, setTempColor] = useState<string>("");
    const pickerRef = useRef<HTMLDivElement | null>(null);
    const [pickerPosition, setPickerPosition] = useState<'top' | 'bottom'>('top');

    const handleCopy = async (color: string, idx: number) => {
        try {
            await navigator.clipboard.writeText(color);
            setCopiedIdx(idx);
            if (onColorCopy) onColorCopy();
            setTimeout(() => setCopiedIdx(null), 1200);
        } catch (e) {
            // Optionally handle error
        }
    };

    const handleEdit = (idx: number) => {
        setEditingIdx(idx);
        setTempColor(colors[idx]);
    };

    const handleColorChange = (newColor: string, idx: number) => {
        setTempColor(newColor);
    };

    const handleColorAccept = (idx: number) => {
        if (onColorChange) {
            onColorChange(idx, tempColor);
        }
        setEditingIdx(null);
    };

    const handleColorCancel = () => {
        setEditingIdx(null);
    };

    useLayoutEffect(() => {
        if (editingIdx !== null && pickerRef.current) {
            const rect = pickerRef.current.getBoundingClientRect();
            if (rect.top < 0) {
                setPickerPosition('bottom');
            } else {
                setPickerPosition('top');
            }
        }
    }, [editingIdx]);

    return (
        <div className="flex gap-4 justify-center my-8 flex-wrap sm:flex-nowrap">
            {colors.map((color, idx) => (
                <div
                    key={color + idx}
                    className="w-20 h-20 sm:w-24 sm:h-24 rounded shadow-lg cursor-pointer transition-transform hover:scale-105 flex items-end justify-center relative group"
                    style={{ backgroundColor: color }}
                    title={`Copy ${color}`}
                    tabIndex={0}
                    aria-label={`Copy color ${color}`}
                    onClick={() => handleCopy(color, idx)}
                    onKeyDown={e => {
                        if (e.key === 'Enter' || e.key === ' ') handleCopy(color, idx);
                        if ((e.key === 'e' || e.key === 'E') && onColorChange) handleEdit(idx);
                    }}
                >
                    <span className="sr-only">{color}</span>
                    {editingIdx === idx && onColorChange && (
                        <div
                            className="absolute left-1/2 -translate-x-1/2 top-full mt-2 z-[100] bg-white p-2 rounded shadow-2xl flex flex-col items-center border border-gray-200 w-56 sm:w-64"
                        >
                            <HexColorPicker color={tempColor} onChange={c => handleColorChange(c, idx)} />
                            <div className="flex gap-2 mt-2">
                                <button
                                    className="px-2 py-1 bg-green-600 text-white rounded hover:bg-green-700 text-xs"
                                    onClick={e => { e.stopPropagation(); handleColorAccept(idx); }}
                                >
                                    OK
                                </button>
                                <button
                                    className="px-2 py-1 bg-gray-400 text-white rounded hover:bg-gray-600 text-xs"
                                    onClick={e => { e.stopPropagation(); handleColorCancel(); }}
                                >
                                    Cancel
                                </button>
                            </div>
                        </div>
                    )}
                    <span className="absolute bottom-2 left-1/2 -translate-x-1/2 text-xs px-2 py-1 rounded bg-white/80 text-gray-800 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none select-none">
                        {color}
                    </span>
                    {copiedIdx === idx && (
                        <span className="absolute top-2 left-1/2 -translate-x-1/2 text-xs px-2 py-1 rounded bg-green-500 text-white shadow z-10">
                            Copied!
                        </span>
                    )}
                    {onColorChange && (
                        <button
                            type="button"
                            className="absolute top-2 right-2 text-xs bg-blue-500 text-white rounded px-2 py-1 hover:bg-blue-700 transition-colors z-30"
                            onClick={e => { e.stopPropagation(); handleEdit(idx); }}
                            aria-label="Edit color"
                            tabIndex={0}
                            title="Edit color (open color picker)"
                        >
                            ✎
                        </button>
                    )}
                </div>
            ))}
        </div>
    );
};

export default Palette;