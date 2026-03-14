#!/usr/bin/env python3
"""
OpenAgent Hype Video Generator — Apple Product Launch Style
Clean, minimal, floating in space, intense electronic music
"""

import os, subprocess, math
import numpy as np
from PIL import Image, ImageDraw, ImageFont, ImageFilter

W, H = 1920, 1080
FPS = 30
TEMP = "video-temp"
os.makedirs(f"{TEMP}/frames", exist_ok=True)

# Apple-style color palette
BG_MAIN = (250, 250, 252)      # Soft white
BG_GRAD_TOP = (255, 255, 255)  # Pure white
BG_GRAD_BOT = (245, 245, 247)  # Apple gray-white
TEXT_DARK = (29, 29, 31)       # Apple dark gray
TEXT_GRAY = (110, 110, 115)    # Apple secondary
ACCENT_PURPLE = (175, 82, 222) # OpenAgent purple
ACCENT_BLUE = (0, 122, 255)    # Apple blue

def font(size, bold=False):
    """Try to get clean sans-serif"""
    paths = [
        "/System/Library/Fonts/SF Pro Display Bold.otf" if bold else "/System/Library/Fonts/SF Pro Display Regular.otf",
        "/System/Library/Fonts/SF Pro Text Regular.otf",
        "/System/Library/Fonts/HelveticaNeue.ttc",
        "/System/Library/Fonts/Helvetica.ttc",
        "/Library/Fonts/Arial.ttf",
    ]
    for p in paths:
        if os.path.exists(p):
            try: return ImageFont.truetype(p, size)
            except: pass
    return ImageFont.load_default()

def ease_out_cubic(t):
    return 1 - pow(1 - t, 3)

def ease_in_out_quad(t):
    return 2*t*t if t < 0.5 else 1 - pow(-2*t+2, 2)/2

def smooth_step(edge0, edge1, x):
    t = max(0.0, min(1.0, (x - edge0) / (edge1 - edge0)))
    return t * t * (3.0 - 2.0 * t)

def gradient_background(arr, t, color_top=BG_GRAD_TOP, color_bot=BG_GRAD_BOT):
    """Smooth vertical gradient background"""
    for y in range(H):
        alpha = y / H
        color = tuple(int(color_top[i] * (1-alpha) + color_bot[i] * alpha) for i in range(3))
        arr[y, :] = color

def add_soft_shadow(img, cx, cy, w, h, radius=60, opacity=0.15):
    """Add soft drop shadow under floating element"""
    shadow = Image.new('RGBA', (W, H), (0, 0, 0, 0))
    draw = ImageDraw.Draw(shadow)
    # Ellipse shadow
    ew, eh = w + 40, radius
    ex, ey = cx - ew//2, cy + h//2
    draw.ellipse([ex, ey, ex+ew, ey+eh], fill=(0, 0, 0, int(255*opacity)))
    # Blur
    shadow = shadow.filter(ImageFilter.GaussianBlur(radius//2))
    # Composite
    img_rgba = img.convert('RGBA')
    img_rgba = Image.alpha_composite(img_rgba, shadow)
    return img_rgba.convert('RGB')

def centered_text(draw, text, y, size, color, bold=False, tracking=0):
    f = font(size, bold)
    bbox = draw.textbbox((0, 0), text, font=f)
    tw = bbox[2] - bbox[0]
    x = (W - tw) // 2
    if tracking:
        # Add letter spacing manually
        x_pos = x
        for char in text:
            draw.text((x_pos, y), char, font=f, fill=color)
            cb = draw.textbbox((0, 0), char, font=f)
            x_pos += (cb[2]-cb[0]) + tracking
    else:
        draw.text((x, y), text, font=f, fill=color)
    return x, y, tw, bbox[3]-bbox[1]

def floating_card(arr, cx, cy, w, h, color, glow_intensity=0, t=0):
    """Draw a floating card with shadow and subtle glow"""
    # Card background
    half_w, half_h = w//2, h//2
    y1, y2 = max(0, cy-half_h), min(H, cy+half_h)
    x1, x2 = max(0, cx-half_w), min(W, cx+half_w)
    if y2 > y1 and x2 > x1:
        arr[y1:y2, x1:x2] = color
        # Subtle border highlight on top
        if y1 < H and x2 > x1:
            highlight = np.clip(np.array(color) + 20, 0, 255).astype(np.uint8)
            arr[y1:y1+2, x1:x2] = highlight

# ═══════════════════════════════════════════════════════════════════════════════
# SCENE RENDERERS
# ═══════════════════════════════════════════════════════════════════════════════

def scene_intro(frame):
    """0-5s: Apple-style 'The future of work' — clean, minimal, text fades in"""
    t = frame / FPS
    arr = np.zeros((H, W, 3), dtype=np.uint8)
    gradient_background(arr, t)
    
    img = Image.fromarray(arr)
    draw = ImageDraw.Draw(img)
    
    # Smooth fade in with ease
    fade = ease_out_cubic(min(1.0, t / 2.5))
    
    # "THE FUTURE OF WORK" — thin, elegant
    line1_col = tuple(int(TEXT_DARK[i] * fade + BG_MAIN[i] * (1-fade)) for i in range(3))
    centered_text(draw, "THE FUTURE OF WORK", H//2 - 80, 72, line1_col, bold=False)
    
    # "IS HERE" — appears slightly later, bold
    if t > 1.5:
        fade2 = ease_out_cubic(min(1.0, (t - 1.5) / 1.5))
        line2_col = tuple(int(ACCENT_PURPLE[i] * fade2 + BG_MAIN[i] * (1-fade2)) for i in range(3))
        centered_text(draw, "IS HERE", H//2 + 20, 96, line2_col, bold=True)
    
    return np.array(img)

def scene_problem(frame, scene_start):
    """5-15s: The problem — clean data viz showing wasted time"""
    t = (frame - scene_start) / FPS
    arr = np.zeros((H, W, 3), dtype=np.uint8)
    gradient_background(arr, t)
    
    img = Image.fromarray(arr)
    draw = ImageDraw.Draw(img)
    
    fade = ease_out_cubic(min(1.0, t / 2.0))
    col = tuple(int(TEXT_DARK[i] * fade) for i in range(3))
    
    # Header
    centered_text(draw, "YOUR TEAM DESERVES BETTER", 120, 56, col, bold=False)
    
    # Animated bar chart — clean minimal bars
    categories = [
        ("Data Entry", 0.42, (255, 59, 48)),      # Red
        ("Processing", 0.28, (255, 149, 0)),       # Orange  
        ("Communication", 0.18, (255, 204, 0)),    # Yellow
        ("Strategic Work", 0.12, (52, 199, 89)),   # Green
    ]
    
    bar_y_start = 320
    bar_height = 60
    bar_gap = 40
    max_bar_width = 800
    
    for i, (label, target_pct, color) in enumerate(categories):
        y = bar_y_start + i * (bar_height + bar_gap)
        # Label
        f_label = font(32)
        draw.text((W//2 - 420, y + 15), label, font=f_label, fill=TEXT_GRAY)
        # Background track
        track_x = W//2 - 100
        draw.rounded_rectangle([track_x, y, track_x + max_bar_width, y + bar_height], 
                               radius=8, fill=(230, 230, 230))
        # Animated fill
        anim_pct = min(target_pct, t * 0.08 * (1 + i * 0.2))  # Staggered animation
        fill_w = int(max_bar_width * anim_pct)
        if fill_w > 0:
            # Gradient fill
            for fx in range(fill_w):
                alpha = fx / fill_w if fill_w > 50 else 1.0
                grad_color = tuple(int(c * 0.8 + 255 * 0.2) for c in color)
                arr[y:y+bar_height, track_x+fx:track_x+fx+1] = grad_color
            # Rounded end
            draw.rounded_rectangle([track_x, y, track_x + fill_w, y + bar_height],
                                   radius=8, fill=color)
        # Percentage text
        pct_text = f"{int(anim_pct * 100)}%"
        f_pct = font(36, bold=True)
        draw.text((track_x + max_bar_width + 30, y + 12), pct_text, font=f_pct, fill=TEXT_DARK)
    
    return np.array(img)

def scene_agents(frame, scene_start):
    """15-28s: The solution — three agents floating in space"""
    t = (frame - scene_start) / FPS
    arr = np.zeros((H, W, 3), dtype=np.uint8)
    gradient_background(arr, t)
    
    img = Image.fromarray(arr)
    
    fade = ease_out_cubic(min(1.0, t / 2.0))
    
    # Three floating cards
    cards = [
        ("DOCUMENT", "AGENT", "Processes invoices, receipts, statements", 
         (255, 255, 255), (175, 82, 222)),
        ("RESEARCH", "AGENT", "Monitors regulations, compliance checks",
         (255, 255, 255), (0, 122, 255)),
        ("CLIENT", "AGENT", "Handles communications 24/7",
         (255, 255, 255), (48, 209, 88)),
    ]
    
    card_w, card_h = 340, 400
    spacing = 380
    total_width = 3 * spacing - (spacing - card_w)
    start_x = (W - total_width) // 2 + card_w//2
    base_y = H//2 + 50
    
    for i, (title1, title2, desc, bg_color, accent) in enumerate(cards):
        # Staggered entrance
        card_t = max(0, t - i * 0.4)
        if card_t <= 0:
            continue
            
        card_fade = ease_out_cubic(min(1.0, card_t / 1.2))
        float_offset = math.sin(t * 1.5 + i) * 8  # Gentle floating
        
        cx = start_x + i * spacing
        cy = int(base_y + float_offset * card_fade)
        
        # Card position with slide-up animation
        slide_y = int(50 * (1 - card_fade))
        cy -= slide_y
        
        # Draw shadow first
        img_shadow = Image.fromarray(arr)
        img_shadow = add_soft_shadow(img_shadow, cx, cy, card_w, card_h, radius=80, opacity=0.12)
        arr = np.array(img_shadow)
        
        # Card background
        half_w, half_h = card_w//2, card_h//2
        y1, y2 = max(0, cy-half_h), min(H, cy+half_h)
        x1, x2 = max(0, cx-half_w), min(W, cx+half_w)
        if y2 > y1 and x2 > x1:
            # White card with subtle border
            arr[y1:y2, x1:x2] = bg_color
            # Top accent bar
            arr[y1:y1+6, x1:x2] = accent
            # Subtle gradient overlay
            for y in range(y1, y2):
                grad = 1 - (y - y1) / (y2 - y1) * 0.03
                arr[y, x1:x2] = np.clip(arr[y, x1:x2] * grad, 0, 255).astype(np.uint8)
        
        # Draw text
        img_pil = Image.fromarray(arr)
        draw = ImageDraw.Draw(img_pil)
        
        # Title
        f_title = font(42, bold=True)
        tb = draw.textbbox((0, 0), title1, font=f_title)
        draw.text((cx - (tb[2]-tb[0])//2, cy - 120), title1, font=f_title, fill=TEXT_DARK)
        
        # Subtitle
        f_sub = font(42, bold=True)
        tb2 = draw.textbbox((0, 0), title2, font=f_sub)
        draw.text((cx - (tb2[2]-tb2[0])//2, cy - 70), title2, font=f_sub, fill=accent)
        
        # Description
        f_desc = font(22)
        words = desc.split(', ')
        for li, line in enumerate(words):
            tb = draw.textbbox((0, 0), line, font=f_desc)
            draw.text((cx - (tb[2]-tb[0])//2, cy + 20 + li * 32), line, font=f_desc, fill=TEXT_GRAY)
        
        arr = np.array(img_pil)
    
    # Header text
    img_pil = Image.fromarray(arr)
    draw = ImageDraw.Draw(img_pil)
    centered_text(draw, "MEET YOUR AI WORKFORCE", 100, 64, TEXT_DARK, bold=True)
    arr = np.array(img_pil)
    
    return arr

def scene_how_it_works(frame, scene_start):
    """28-40s: How it works — 3 steps with clean icons"""
    t = (frame - scene_start) / FPS
    arr = np.zeros((H, W, 3), dtype=np.uint8)
    gradient_background(arr, t)
    
    img = Image.fromarray(arr)
    draw = ImageDraw.Draw(img)
    
    centered_text(draw, "THREE STEPS TO TRANSFORMATION", 100, 56, TEXT_DARK, bold=False)
    
    steps = [
        ("01", "AUDIT", "We analyze your workflows and identify the highest-impact automation opportunities."),
        ("02", "BUILD", "Our team configures custom AI agents tailored to your specific processes and tools."),
        ("03", "DEPLOY", "Agents go live, handling real work from day one. We monitor, optimize, and scale."),
    ]
    
    step_spacing = 500
    start_x = W//2 - step_spacing
    base_y = H//2 + 20
    
    for i, (num, title, desc) in enumerate(steps):
        step_t = max(0, t - i * 0.6)
        if step_t <= 0:
            continue
        
        step_fade = ease_out_cubic(min(1.0, step_t / 1.5))
        cx = start_x + i * step_spacing
        
        # Large number
        f_num = font(140, bold=True)
        num_col = tuple(int(240 - c) for c in TEXT_DARK)  # Very light gray
        num_col = tuple(int(num_col[j] * (1-step_fade*0.8) + BG_MAIN[j] * step_fade*0.8) for j in range(3))
        nb = draw.textbbox((0, 0), num, font=f_num)
        draw.text((cx - (nb[2]-nb[0])//2, base_y - 180), num, font=f_num, fill=num_col)
        
        # Title
        f_title = font(36, bold=True)
        tb = draw.textbbox((0, 0), title, font=f_title)
        draw.text((cx - (tb[2]-tb[0])//2, base_y), title, font=f_title, 
                  fill=tuple(int(TEXT_DARK[j] * step_fade) for j in range(3)))
        
        # Description (wrapped)
        f_desc = font(22)
        desc_words = desc.split()
        lines = []
        line = ""
        for word in desc_words:
            test = line + " " + word if line else word
            tb = draw.textbbox((0, 0), test, font=f_desc)
            if tb[2] - tb[0] > 380:
                lines.append(line)
                line = word
            else:
                line = test
        lines.append(line)
        
        for li, line in enumerate(lines):
            tb = draw.textbbox((0, 0), line, font=f_desc)
            line_col = tuple(int(TEXT_GRAY[j] * step_fade) for j in range(3))
            draw.text((cx - 190, base_y + 60 + li * 30), line, font=f_desc, fill=line_col)
    
    return np.array(img)

def scene_power(frame, scene_start):
    """40-52s: The power — metrics with dramatic reveal"""
    t = (frame - scene_start) / FPS
    arr = np.zeros((H, W, 3), dtype=np.uint8)
    gradient_background(arr, t)
    
    img = Image.fromarray(arr)
    draw = ImageDraw.Draw(img)
    
    # Centered giant metric
    if t < 2:
        # Build up
        fade = ease_out_cubic(min(1.0, t / 1.5))
        centered_text(draw, "80%", H//2 - 100, 200, 
                     tuple(int(ACCENT_PURPLE[i] * fade) for i in range(3)), bold=True)
        centered_text(draw, "FASTER", H//2 + 80, 64, 
                     tuple(int(TEXT_DARK[i] * fade) for i in range(3)), bold=False)
    elif t < 4:
        # Transition to accuracy
        fade_out = max(0, 1 - (t - 2) / 0.5)
        fade_in = min(1.0, (t - 2.5) / 1.0)
        
        if fade_out > 0:
            centered_text(draw, "80%", H//2 - 100, 200, 
                         tuple(int(ACCENT_PURPLE[i] * fade_out) for i in range(3)), bold=True)
        if fade_in > 0:
            centered_text(draw, "99.9%", H//2 - 100, 200, 
                         tuple(int(ACCENT_BLUE[i] * fade_in) for i in range(3)), bold=True)
        centered_text(draw, "ACCURACY", H//2 + 80, 64, TEXT_DARK, bold=False)
    else:
        # Zero errors + stats grid
        fade = ease_out_cubic(min(1.0, (t - 4) / 1.5))
        
        centered_text(draw, "ZERO ERRORS", H//2 - 150, 96, 
                     tuple(int((52, 199, 89)[i] * fade) for i in range(3)), bold=True)
        
        # Three stats
        stats = [("24/7", "UPTIME"), ("∞", "SCALE"), ("<1s", "RESPONSE")]
        stat_x = W//2 - 300
        for i, (val, label) in enumerate(stats):
            x = stat_x + i * 300
            if t > 5 + i * 0.3:
                sf = ease_out_cubic(min(1.0, (t - (5 + i*0.3)) / 0.8))
                f_val = font(56, bold=True)
                f_lbl = font(24)
                vcol = tuple(int(TEXT_DARK[j] * sf) for j in range(3))
                draw.text((x, H//2 + 20), val, font=f_val, fill=vcol)
                draw.text((x, H//2 + 90), label, font=f_lbl, fill=TEXT_GRAY)
    
    return np.array(img)

def scene_cta(frame, scene_start):
    """52-60s: Logo + CTA — the reveal"""
    t = (frame - scene_start) / FPS
    arr = np.zeros((H, W, 3), dtype=np.uint8)
    gradient_background(arr, t)
    
    img = Image.fromarray(arr)
    draw = ImageDraw.Draw(img)
    
    # Logo mark (simple geometric)
    if t > 0.5:
        logo_fade = ease_out_cubic(min(1.0, (t - 0.5) / 1.5))
        
        # Draw abstract logo — hexagon shape
        cx, cy = W//2, H//2 - 80
        size = 60
        points = []
        for i in range(6):
            angle = math.pi / 3 * i - math.pi / 2
            px = cx + size * math.cos(angle)
            py = cy + size * math.sin(angle)
            points.append((px, py))
        
        logo_col = tuple(int(ACCENT_PURPLE[i] * logo_fade) for i in range(3))
        draw.polygon(points, outline=logo_col, width=4)
        # Inner dot
        draw.ellipse([cx-8, cy-8, cx+8, cy+8], fill=logo_col)
    
    # OpenAgent text
    if t > 1.5:
        text_fade = ease_out_cubic(min(1.0, (t - 1.5) / 1.5))
        text_col = tuple(int(TEXT_DARK[i] * text_fade) for i in range(3))
        centered_text(draw, "OpenAgent", H//2 + 40, 120, text_col, bold=True)
    
    if t > 3:
        tag_fade = ease_out_cubic(min(1.0, (t - 3) / 1.5))
        tag_col = tuple(int(TEXT_GRAY[i] * tag_fade) for i in range(3))
        centered_text(draw, "The future of professional services", H//2 + 140, 36, tag_col, bold=False)
    
    if t > 4.5:
        cta_fade = ease_out_cubic(min(1.0, (t - 4.5) / 1.0))
        
        # CTA Button
        btn_w, btn_h = 280, 60
        bx, by = W//2 - btn_w//2, H//2 + 220
        btn_col = tuple(int(ACCENT_PURPLE[i] * cta_fade) for i in range(3))
        
        # Rounded button
        corner = 30
        draw.rounded_rectangle([bx, by, bx+btn_w, by+btn_h], radius=corner, fill=btn_col)
        
        f_cta = font(24, bold=True)
        tb = draw.textbbox((0, 0), "Join the Waitlist", font=f_cta)
        text_x = bx + (btn_w - (tb[2]-tb[0]))//2
        text_y = by + (btn_h - (tb[3]-tb[1]))//2 - 2
        draw.text((text_x, text_y), "Join the Waitlist", font=f_cta, fill=(255, 255, 255))
    
    return np.array(img)

# ═══════════════════════════════════════════════════════════════════════════════
# MUSIC GENERATION
# ═══════════════════════════════════════════════════════════════════════════════

def generate_music():
    """Generate intense electronic music — Apple event style build"""
    print("Generating electronic soundtrack...")
    
    # Build the command for layered electronic music
    # Using sine waves with different envelopes to create a build
    cmd = [
        "ffmpeg", "-y",
        # Layer 1: Bass drone that builds
        "-f", "lavfi", "-i", 
        "sine=frequency=55:duration=60, volume=0.4, aeval=if(lt(t,10),0.3+0.7*t/10,1)*val",
        # Layer 2: Driving bass line (quarter notes)
        "-f", "lavfi", "-i",
        "aevalsrc='sin(2*PI*80*t)*if(gt(mod(t,0.5),0.4),0,1)*0.5':d=60:s=48000",
        # Layer 3: Arpeggiator that comes in at 15s
        "-f", "lavfi", "-i", 
        "aevalsrc='sin(2*PI*440*t)*if(gt(t,15),1,0)*if(gt(mod(t,0.125),0.1),0,0.3)':d=60:s=48000",
        # Layer 4: White noise percussion
        "-f", "lavfi", "-i",
        "anoisesrc=a=0.1:c=white:d=60, aeval=val*if(gt(mod(t,0.5),0.45),1,0)*0.3",
        # Layer 5: Rising synth pad for climax
        "-f", "lavfi", "-i",
        "sine=frequency=220:duration=60, afreqshift=shift='if(gt(t,40),min(500,(t-40)*20),0)':s=48000, volume=0.2",
        "-filter_complex",
        """
        [0:a]aecho=0.6:0.4:80:0.2,bass=gain=8:f=60[l0];
        [1:a]bass=gain=6:f=80[l1];
        [2:a]treble=gain=4[l2];
        [3:a]highpass=f=1000[l3];
        [4:a]aecho=0.8:0.6:120:0.3[l4];
        [l0][l1][l2][l3][l4]amix=inputs=5:duration=first:dropout_transition=3,
        dynaudnorm=g=15:maxgain=30,
        equalizer=f=100:t=h:w=100:g=6,
        equalizer=f=5000:t=h:w=2000:g=3,
        volume=0.85
        """,
        "-t", "60",
        f"{TEMP}/music.wav"
    ]
    
    r = subprocess.run(cmd, capture_output=True, text=True)
    if r.returncode != 0:
        print("Music cmd failed, using simpler fallback")
        # Simple fallback
        cmd2 = [
            "ffmpeg", "-y",
            "-f", "lavfi", "-i", "sine=frequency=110:duration=60",
            "-f", "lavfi", "-i", "anoisesrc=a=0.2:c=pink:duration=60",
            "-filter_complex", "[0:a]volume=0.5[b];[1:a]volume=0.2[n];[b][n]amix=2,dynaudorm",
            f"{TEMP}/music.wav"
        ]
        subprocess.run(cmd2, capture_output=True)

# ═══════════════════════════════════════════════════════════════════════════════
# MAIN
# ═══════════════════════════════════════════════════════════════════════════════

SCENES = [
    (0,   5,  scene_intro),
    (5,   15, scene_problem),
    (15,  28, scene_agents),
    (28,  40, scene_how_it_works),
    (40,  52, scene_power),
    (52,  60, scene_cta),
]

def get_scene_fn(frame):
    t = frame / FPS
    for start, end, fn in SCENES:
        if start <= t < end:
            return fn, start * FPS
    return SCENES[-1][2], SCENES[-1][0] * FPS

if __name__ == "__main__":
    generate_music()
    
    total_frames = 60 * FPS
    print(f"Rendering {total_frames} frames at {W}x{H}...")
    
    for fn in range(total_frames):
        scene_fn, scene_start = get_scene_fn(fn)
        arr = scene_fn(fn, scene_start) if scene_fn != scene_intro else scene_fn(fn)
        
        # Crossfade between scenes
        t = fn / FPS
        for i, (start, end, _) in enumerate(SCENES):
            if abs(t - start) < 0.5 and t > start:
                fade = (t - start) / 0.5
                arr = (arr * fade).astype(np.uint8)
            elif abs(t - end) < 0.5 and t < end:
                fade = (end - t) / 0.5
                arr = (arr * fade).astype(np.uint8)
        
        Image.fromarray(arr).save(f"{TEMP}/frames/frame_{fn:05d}.png")
        
        if fn % 150 == 0:
            print(f"  {fn/total_frames*100:.0f}% ({fn}/{total_frames})")
    
    print("Encoding final video...")
    cmd = [
        "ffmpeg", "-y",
        "-framerate", str(FPS),
        "-i", f"{TEMP}/frames/frame_%05d.png",
        "-i", f"{TEMP}/music.wav",
        "-c:v", "libx264", "-preset", "medium", "-crf", "18",  # Higher quality
        "-pix_fmt", "yuv420p",
        "-c:a", "aac", "-b:a", "256k",
        "-shortest",
        "hype-video.mp4"
    ]
    r = subprocess.run(cmd, capture_output=True, text=True)
    
    if r.returncode == 0:
        size = os.path.getsize("hype-video.mp4") / 1024 / 1024
        print(f"✓ hype-video.mp4 — {size:.1f} MB")
    else:
        print("Error:", r.stderr[-500:])
    
    import shutil
    shutil.rmtree(f"{TEMP}/frames")
    print("Done!")
