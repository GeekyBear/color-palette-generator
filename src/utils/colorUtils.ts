export function generateRandomColor(): string {
    // Generates a random hexadecimal color
    return '#' + Math.floor(Math.random() * 16777215).toString(16).padStart(6, '0');
}

export function generatePalette(size: number = 5): string[] {
    // Returns an array of 'size' random colors
    return Array.from({ length: size }, generateRandomColor);
}