import re

with open('frontend/src/app/globals.css', 'r', encoding='utf-8') as f:
    content = f.read()

correct_css = """
.why-benefit-text {
    font-family: var(--font-body), "Noto Sans", sans-serif;
    font-size: 16px;
    font-weight: 400;
    line-height: 1.5;
    color: #1a1a1a;
}

.why-buttons {
    display: flex;
    gap: 16px;
    margin-top: 40px;
}

.why-btn-primary {
    display: inline-block;
    background: #4C6A50;
    color: #ffffff;
    padding: 10px 22px;
    border-radius: 6px;
    font-family: var(--font-body), "Noto Sans", sans-serif;
    font-size: 14px;
    font-weight: 500;
    text-align: center;
    text-transform: none;
    letter-spacing: 0;
    transition: all 0.3s ease;
    border: 1.5px solid #4C6A50;
}

.why-btn-primary:hover {
    background: #3B533F;
    transform: translateY(-2px);
    box-shadow: 0 6px 20px rgba(76, 106, 80, 0.25);
}

.why-btn-outline {
    display: inline-block;
    background: transparent;
    color: #4C6A50;
    border: 1.5px solid #4C6A50;
    padding: 9px 20px;
    border-radius: 6px;
    font-family: var(--font-body), "Noto Sans", sans-serif;
    font-size: 14px;
    font-weight: 500;
    text-align: center;
    text-transform: none;
    letter-spacing: 0;
    transition: all 0.3s ease;
}

.why-btn-outline:hover {
    background: #4C6A50;
    color: #ffffff;
    transform: translateY(-2px);
    box-shadow: 0 6px 20px rgba(76, 106, 80, 0.15);
}

@media (max-width: 900px) {
    .why-book-section {
        padding: 60px 20px;
    }
    
    .why-grid {
        grid-template-columns: 1fr;
        gap: 40px;
    }

    .why-content-col {
        padding-top: 0;
        height: auto;
        gap: 40px;
    }

    .why-heading {
        font-size: 32px;
        margin-bottom: 24px;
    }
    
    .why-buttons {
        margin-top: 30px;
    }
}


/* ── BOOK WITH CONFIDENCE SECTION ── */
.confidence-section {
    width: 100%;
    position: relative;
    padding: 112px 0;
    background: #ffffff;
}

.conf-triangle-top-right {
    position: absolute;
    top: 30px;
    right: 58px;
    width: 0;
    height:30px;
    border-style: solid;
    border-width: 0 160px 160px 0;
    border-color: transparent #DEE3DE transparent transparent;
}

.conf-triangle-bottom-left {
    position: absolute;
    bottom: 0;
    left: 0;
    width: 0;
    height: 0;
    border-style: solid;
    border-width: 160px 0 0 160px;
    border-color: transparent transparent transparent #DEE3DE;
}

.conf-inner {
    max-width: 1186px;
    width: 100%;
    margin: 0 auto;
    display: flex;
    flex-direction: column;
    align-items: center;
    position: relative;
    z-index: 2;
    padding: 0 24px;
}

.conf-label {
    font-family: "Noto Sans", sans-serif;
    font-size: 14px;
    font-weight: 700;
    color: #1a1a1a;
    text-transform: uppercase;
    letter-spacing: 0.05em;
    margin-bottom: 16px;
    text-align: center;
}

.conf-heading {
    font-family: "Abyssinica SIL", serif;
    font-size: 56px;
    font-weight: 400;
    color: #050506;
    margin-bottom: 24px;
    text-align: center;
}

.conf-description {
    font-family: "Noto Sans", sans-serif;
    font-size: 16px;
    color: #1a1a1a;
    margin-bottom: 60px;
    text-align: center;
    max-width: 800px;
}

.conf-grid {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 32px;
    width: 100%;
}

.conf-card {
    position: relative;
    border-radius: 16px;
    overflow: hidden;
    aspect-ratio: 1/1;
    display: flex;
    align-items: flex-end;
    padding: 32px;
    box-shadow: 0 4px 20px rgba(0, 0, 0, 0.08);
}

.conf-image-wrap {
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    z-index: 1;
    transition: transform 0.6s cubic-bezier(0.25, 0.46, 0.45, 0.94);
}

.conf-card:hover .conf-image-wrap {
    transform: scale(1.06);
}

.conf-placeholder {
    width: 100%;
    height: 100%;
    background: #E8EDE6;
}

.conf-overlay {
    position: absolute;
    bottom: 0;
    left: 0;
    right: 0;
    height: 70%;
    background: linear-gradient(to top, rgba(0, 0, 0, 0.8), transparent);
}

.conf-text {
    position: relative;
    z-index: 2;
    color: #fff;
    font-family: "Abyssinica SIL", serif;
    font-size: 26px;
    font-weight: 400;
    line-height: 1.3;
    text-shadow: 0 2px 4px rgba(0, 0, 0, 0.5);
    margin: 0;
}

.conf-buttons {
    display: flex;
    justify-content: center;
    align-items: center;
    gap: 16px;
    margin-top: 48px;
    width: 100%;
}

.conf-btn-primary {
    display: inline-block;
    background: #5D765D;
    color: #ffffff;
    padding: 12px 28px;
    border-radius: 6px;
    font-family: "Noto Sans", sans-serif;
    font-size: 15px;
    font-weight: 600;
    text-decoration: none;
    transition: background 0.2s ease;
    border: 1.5px solid #5D765D;
}

.conf-btn-primary:hover {
    background: #4A5E4A;
    border-color: #4A5E4A;
}

.conf-btn-outline {
    display: inline-block;
    background: transparent;
    color: #5D765D;
    border: 1.5px solid #5D765D;
    padding: 12px 28px;
    border-radius: 6px;
    font-family: "Noto Sans", sans-serif;
    font-size: 15px;
    font-weight: 600;
    text-decoration: none;
    transition: all 0.2s ease;
}

.conf-btn-outline:hover {
    background: #5D765D;
    color: #ffffff;
}

@media (max-width: 900px) {
    .conf-grid {
        grid-template-columns: 1fr;
    }
    .conf-heading {
        font-size: 36px;
    }
    .conf-buttons {
        flex-direction: column;
    }
    .conf-btn-primary, .conf-btn-outline {
        width: 100%;
        text-align: center;
    }
}

/* ── Platform Booking Section ── */
.pbp-section {
"""

new_content = re.sub(
    r'\.why-benefit-text\s*{.*?(?=\.pbp-inner\s*{)',
    correct_css + '\n    background-color: #D5DCD0;\n    padding: 60px 24px;\n    color: #050506;\n}\n\n@media (min-width: 1000px) {\n    .pbp-section {\n        padding: 112px 114px;\n    }\n}\n\n',
    content,
    flags=re.DOTALL
)

with open('frontend/src/app/globals.css', 'w', encoding='utf-8') as f:
    f.write(new_content)

print("SUCCESS")
