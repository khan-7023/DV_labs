// data comes from Python (summary.json)
const base = 250; // y of the x-axis
let svg = `<svg width="460" height="300" font-family="Arial">`;
svg += `<text x="230" y="24" text-anchor="middle"` +
` font-weight="bold" fill="#F5F5F5">Average Python by section</text>`;
svg += `<line x1="40" y1="${base}" x2="440" y2="${base}"` +
` stroke="black"/>`;
data.forEach((d, i) => {
const h = d.Python * 2; // 100 marks = 200 px
const x = 60 + i * 120; // left edge of the bar
svg += `<rect x="${x}" y="${base - h}" width="80"` +
` height="${h}" fill="#F5F5F5"/>`;
svg += `<text x="${x + 40}" y="${base - h - 6}"` +
` text-anchor="middle" fill="#F5F5F5">${d.Python}</text>`;
svg += `<text x="${x + 40}" y="${base + 20}"` +
` text-anchor="middle" fill="#F5F5F5">Section ${d.Section}</text>`;
});
svg += `</svg>`;
document.getElementById("chart").innerHTML = svg;
