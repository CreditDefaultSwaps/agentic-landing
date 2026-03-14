#!/bin/bash

# Simplified Hype Video Generator
# Creates a 60-second cyberpunk promotional video using simpler FFmpeg filters

OUTPUT="hype-video.mp4"
TEMP="video-temp"
FONT="/System/Library/Fonts/Helvetica.ttc"

# Use fallback font if Helvetica not found
if [ ! -f "$FONT" ]; then
    FONT="/System/Library/Fonts/HelveticaNeue.ttc"
fi
if [ ! -f "$FONT" ]; then
    FONT="/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf"
fi

echo "Generating background music..."

# Create electronic beat using sine waves and noise
ffmpeg -y -f lavfi -i "
  aevalsrc='
    sin(2*PI*55*t)*exp(-t*5)*0.5 + 
    sin(2*PI*110*t)*exp(-t*10)*0.3 + 
    sin(2*PI*220*t)*exp(-t*15)*0.2
  ':s=48000:d=60
" -filter_complex "
  [0:a]volume=0.6,
  aecho=0.8:0.4:60|120:0.4|0.3,
  bass=gain=8:frequency=60,
  treble=gain=3,
  dynaudnorm,
  volume=0.5
" "$TEMP/music.wav" 2>&1 | grep -v "^\[Parsed" | tail -3

echo "Creating video scenes..."

# Scene 1: 0-5s - Glitch text "THE FUTURE OF WORK IS HERE"
ffmpeg -y -f lavfi -i testsrc=duration=5:size=1920x1080:rate=30 \
  -vf "
    format=gray,
    eq=contrast=1.5:brightness=-0.3,
    drawtext=fontfile=$FONT:text='THE FUTURE':fontsize=120:fontcolor=white:x=(w-text_w)/2:y=(h-text_h)/2-80:alpha='if(lt(t,0.5),t*2,if(gt(t,4.5),(5-t)*2,1))',
    drawtext=fontfile=$FONT:text='OF WORK IS HERE':fontsize=100:fontcolor=purple:x=(w-text_w)/2:y=(h-text_h)/2+60:alpha='if(lt(t,0.7),(t-0.2)*2,if(gt(t,4.5),(5-t)*2,1))',
    geq=lum='p(X,Y)*0.3',
    noise=alls=20:allf=t+u
  " -pix_fmt yuv420p "$TEMP/s1.mp4" 2>&1 | tail -3

# Scene 2: 5-15s - B&W paperwork crisis
ffmpeg -y -f lavfi -i testsrc=duration=10:size=1920x1080:rate=30 \
  -vf "
    format=gray,
    eq=contrast=1.8:brightness=-0.2,
    drawtext=fontfile=$FONT:text='DROWNING':fontsize=140:fontcolor=white:x=(w-text_w)/2:y=(h-text_h)/2-100:alpha=0.9,
    drawtext=fontfile=$FONT:text='IN PAPERWORK':fontsize=100:fontcolor='#888888':x=(w-text_w)/2:y=(h-text_h)/2+50:alpha=0.8,
    geq=lum='p(X,Y)*0.4',
    noise=alls=30:allf=t+u,
    fade=t=in:st=0:d=0.5,
    fade=t=out:st=9.5:d=0.5
  " -pix_fmt yuv420p "$TEMP/s2.mp4" 2>&1 | tail -3

# Scene 3: 15-25s - Agents awakening (purple glow)
ffmpeg -y -f lavfi -i testsrc=duration=10:size=1920x1080:rate=30 \
  -vf "
    color=c=#0a0010:s=1920x1080,
    drawtext=fontfile=$FONT:text='AGENTS':fontsize=160:fontcolor=#a855f7:x=(w-text_w)/2:y=(h-text_h)/2-80:alpha='min(1,t/2)',
    drawtext=fontfile=$FONT:text='AWAKENING':fontsize=100:fontcolor=white:x=(w-text_w)/2:y=(h-text_h)/2+80:alpha='min(1,(t-0.5)/2)',
    geq=r='if(gt(random(0),0.95),255,p(X,Y))':g='if(gt(random(0),0.95),0,p(X,Y))':b='if(gt(random(0),0.95),255,p(X,Y))',
    fade=t=in:st=0:d=0.5,
    fade=t=out:st=9.5:d=0.5
  " -pix_fmt yuv420p "$TEMP/s3.mp4" 2>&1 | tail -3

# Scene 4: 25-40s - Workflows automating
ffmpeg -y -f lavfi -i testsrc=duration=15:size=1920x1080:rate=30 \
  -vf "
    color=c=#050510:s=1920x1080,
    drawtext=fontfile=$FONT:text='AUTOMATING':fontsize=130:fontcolor=#a855f7:x=(w-text_w)/2:y=(h-text_h)/2-70:alpha=0.95,
    drawtext=fontfile=$FONT:text='WORKFLOWS':fontsize=110:fontcolor=white:x=(w-text_w)/2:y=(h-text_h)/2+70:alpha=0.9,
    geq=r='p(X,Y)*0.1+50*sin(X/50+T*5)':g='p(X,Y)*0.1+30*sin(X/50+T*5)':b='p(X,Y)*0.3+100*sin(X/50+T*5)',
    fade=t=in:st=0:d=0.5,
    fade=t=out:st=14.5:d=0.5
  " -pix_fmt yuv420p "$TEMP/s4.mp4" 2>&1 | tail -3

# Scene 5: 40-50s - Success metrics
ffmpeg -y -f lavfi -i testsrc=duration=10:size=1920x1080:rate=30 \
  -vf "
    color=c=#001000:s=1920x1080,
    drawtext=fontfile=$FONT:text='80%% FASTER':fontsize=140:fontcolor=#22c55e:x=(w-text_w)/2:y=(h-text_h)/2-80:alpha='min(1,t)',
    drawtext=fontfile=$FONT:text='ZERO ERRORS':fontsize=110:fontcolor=white:x=(w-text_w)/2:y=(h-text_h)/2+80:alpha='min(1,t-0.5)',
    geq=r='p(X,Y)*0.1+random(0)*10':g='p(X,Y)*0.3+50+random(0)*20':b='p(X,Y)*0.1+random(0)*10',
    fade=t=in:st=0:d=0.5,
    fade=t=out:st=9.5:d=0.5
  " -pix_fmt yuv420p "$TEMP/s5.mp4" 2>&1 | tail -3

# Scene 6: 50-60s - Logo + CTA
ffmpeg -y -f lavfi -i testsrc=duration=10:size=1920x1080:rate=30 \
  -vf "
    color=c=#09090b:s=1920x1080,
    drawtext=fontfile=$FONT:text='AGENTIC':fontsize=180:fontcolor=#a855f7:x=(w-text_w)/2:y=(h-text_h)/2-120:alpha='min(1,t*2)',
    drawtext=fontfile=$FONT:text='JOIN THE WAITLIST':fontsize=70:fontcolor=white:x=(w-text_w)/2:y=(h-text_h)/2+40:alpha='min(1,(t-1)*2)',
    drawtext=fontfile=$FONT:text='agentic.ai':fontsize=40:fontcolor=#666666:x=(w-text_w)/2:y=(h-text_h)/2+130:alpha='min(1,(t-2)*2)',
    geq=r='p(X,Y)*0.05+random(0)*5':g='p(X,Y)*0.05+random(0)*3':b='p(X,Y)*0.1+random(0)*10',
    fade=t=in:st=0:d=0.5
  " -pix_fmt yuv420p "$TEMP/s6.mp4" 2>&1 | tail -3

# Create file list for concatenation
echo "file 's1.mp4'" > "$TEMP/files.txt"
echo "file 's2.mp4'" >> "$TEMP/files.txt"
echo "file 's3.mp4'" >> "$TEMP/files.txt"
echo "file 's4.mp4'" >> "$TEMP/files.txt"
echo "file 's5.mp4'" >> "$TEMP/files.txt"
echo "file 's6.mp4'" >> "$TEMP/files.txt"

# Concatenate all scenes
echo "Combining video with music..."
ffmpeg -y -f concat -i "$TEMP/files.txt" -i "$TEMP/music.wav" \
  -c:v libx264 -preset fast -crf 23 \
  -c:a aac -b:a 192k -shortest \
  -pix_fmt yuv420p "$OUTPUT" 2>&1 | tail -5

# Check result
if [ -f "$OUTPUT" ]; then
    echo "✓ Video created successfully!"
    ls -lh "$OUTPUT"
    ffprobe -v error -select_streams v:0 -show_entries stream=duration,r_frame_rate -of csv=s=x:p=0 "$OUTPUT" 2>/dev/null
else
    echo "✗ Video creation failed"
fi
