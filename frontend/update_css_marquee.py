import os
import re

filepath = r"c:\Users\Admin\OneDrive\Desktop\Maison tropez\frontend\src\app\globals.css"
with open(filepath, 'r', encoding='utf-8') as f:
    content = f.read()

replacement = '''/* -- Photo Marquee Grid -- */
.hc-photo-marquee-container {
    width: 100%;
    overflow: hidden;
    background-color: #DEE3DE;
    padding: 0;
    display: flex;
    flex-direction: column;
    gap: 16px;
    /* Optional constraints if you want it inset vs full-width edge-to-edge. 
       Usually marquees look better edge-to-edge, but Figma shows an inset on left. */
    /* padding: 0 var(--section-padding-x); */
}

.hc-marquee-row {
    width: 100%;
    display: flex;
    overflow: hidden;
}

.hc-marquee-track {
    display: flex;
    gap: 16px;
    width: max-content;
}

.hc-scroll-left .hc-marquee-track {
    animation: scrollMarqueeLeft 35s linear infinite;
}

.hc-scroll-right .hc-marquee-track {
    /* To scroll right, we start shifted left and animate to 0. */
    transform: translateX(-50%);
    animation: scrollMarqueeRight 35s linear infinite;
}

/* Pause on hover for better UX */
.hc-marquee-row:hover .hc-marquee-track {
    animation-play-state: paused;
}

.hc-photo-cell {
    /* Using aspect ratio or fixed dimensions so images scale predictably */
    height: clamp(160px, 22vw, 260px);
    aspect-ratio: 4 / 3;
    background-color: #ddd9d0;
    position: relative;
    border-radius: 12px;
    overflow: hidden;
    flex-shrink: 0;
}

/* Subtle shimmer-like pattern to differentiate cells */
.hc-photo-cell:nth-child(odd) {
    background-color: #d4d0c7;
}
.hc-photo-cell:nth-child(even) {
    background-color: #cdc9c0;
}

@keyframes scrollMarqueeLeft {
    0% { transform: translateX(0); }
    100% { transform: translateX(calc(-50% - 8px)); } /* 8px is half the gap */
}

@keyframes scrollMarqueeRight {
    0% { transform: translateX(calc(-50% - 8px)); }
    100% { transform: translateX(0); }
}'''

content = re.sub(
    r'/\*\s*+\s*Photo Grid.*?\.hc-photo-cell:nth-child\(even\)\s*\{[^}]*\}',
    replacement,
    content,
    flags=re.DOTALL
)

with open(filepath, 'w', encoding='utf-8') as f:
    f.write(content)

print("Updated globals.css with marquee CSS")
