# -*- coding: utf-8 -*-
import os

filepath = r"c:\Users\Admin\OneDrive\Desktop\Maison tropez\frontend\src\app\globals.css"
with open(filepath, 'r', encoding='utf-8') as f:
    content = f.read()

start_idx = content.find(".hc-photo-grid {")
# go back slightly to include the comment if present, but it doesn't matter much.
# Let's just replace from .hc-photo-grid {
if start_idx != -1:
    end_marker = ".hc-photo-cell:nth-child(even) {"
    end_block = "}"
    end_idx = content.find(end_marker, start_idx)
    if end_idx != -1:
        end_idx = content.find(end_block, end_idx) + len(end_block)
        
        replacement = '''/* -- Photo Marquee Grid -- */
.hc-photo-marquee-container {
    width: 100%;
    overflow: hidden;
    background-color: transparent;
    padding: 0;
    display: flex;
    flex-direction: column;
    gap: 16px;
    padding: 0 var(--section-padding-x);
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
    transform: translateX(calc(-50% - 8px));
    animation: scrollMarqueeRight 35s linear infinite;
}

.hc-marquee-row:hover .hc-marquee-track {
    animation-play-state: paused;
}

.hc-photo-cell {
    height: clamp(160px, 22vw, 280px);
    aspect-ratio: 4 / 3;
    background-color: #ddd9d0;
    position: relative;
    border-radius: 12px;
    overflow: hidden;
    flex-shrink: 0;
}

.hc-photo-cell:nth-child(odd) {
    background-color: #d4d0c7;
}
.hc-photo-cell:nth-child(even) {
    background-color: #cdc9c0;
}

@keyframes scrollMarqueeLeft {
    0% { transform: translateX(0); }
    100% { transform: translateX(calc(-50% - 8px)); }
}

@keyframes scrollMarqueeRight {
    0% { transform: translateX(calc(-50% - 8px)); }
    100% { transform: translateX(0); }
}'''
        
        content = content[:start_idx] + replacement + content[end_idx:]
        with open(filepath, 'w', encoding='utf-8') as f:
            f.write(content)
        print("Updated globals.css successfully.")
    else:
        print("Could not find end marker.")
else:
    print("Could not find start marker.")
