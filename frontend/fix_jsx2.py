import os

filepath = r"c:\Users\Admin\OneDrive\Desktop\Maison tropez\frontend\src\app\HomeComfortsGallery.jsx"
with open(filepath, 'r', encoding='utf-8') as f:
    content = f.read()

replacement = r'''{/* -- Photo Marquee Grid -- */}
      <div className="hc-photo-marquee-container">
        {/* Top Row: Scrolls Left */}
        <div className="hc-marquee-row hc-scroll-left">
          <div className="hc-marquee-track">
            {/* Render twice for seamless loop */}
            {[...row1Images, ...row1Images].map((src, idx) => (
              <div key={ow1-} className="hc-photo-cell">
                <Image 
                  src={src} 
                  alt={Villa Comfort } 
                  fill 
                  style={{ objectFit: 'cover' }} 
                  unoptimized 
                />
              </div>
            ))}
          </div>
        </div>
        
        {/* Bottom Row: Scrolls Right */}
        <div className="hc-marquee-row hc-scroll-right">
          <div className="hc-marquee-track right-track">
            {/* Render twice for seamless loop */}
            {[...row2Images, ...row2Images].map((src, idx) => (
              <div key={ow2-} className="hc-photo-cell">
                <Image 
                  src={src} 
                  alt={Villa Comfort } 
                  fill 
                  style={{ objectFit: 'cover' }} 
                  unoptimized 
                />
              </div>
            ))}
          </div>
        </div>
      </div>
'''

start_idx = content.find("{/* -- Photo Marquee Grid -- */}")
end_idx = content.find("{/* -- Bottom Block (triangle left + text right) -- */}")

if start_idx != -1 and end_idx != -1:
    content = content[:start_idx] + replacement + "\n      " + content[end_idx:]
    with open(filepath, 'w', encoding='utf-8') as f:
        f.write(content)
    print("Fixed JSX syntax")
else:
    print(f"Markers not found. start={start_idx}, end={end_idx}")
