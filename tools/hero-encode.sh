#!/bin/sh
# Turns the rendered master (tools/hero-video.cjs) into what the site serves. Use: tools/hero-encode.sh <master.mp4> <work folder>
# The loop is turned to start at frame 21, the first clean frame of the towers, so the still picture and the video match exactly.
# Wide: 1920 x 1080. Tall: the middle of the picture, for phones held upright. AV1 first, H.264 for browsers without it.
set -e
O="$(dirname "$0")/../public/video"; M="$2/turned.mp4"; mkdir -p "$O" "$2"
F="ffmpeg -nostdin -v error -y"
$F -i "$1" -filter_complex "[0]split[a][b];[a]trim=start_frame=21,setpts=PTS-STARTPTS[x];[b]trim=end_frame=21,setpts=PTS-STARTPTS[y];[x][y]concat=n=2:v=1" -r 30 -an -c:v libx264 -crf 10 -preset veryfast "$M"
TALL="crop=ih*0.7:ih,scale=720:-2"
$F -i "$M" -an -c:v libsvtav1 -preset 4 -crf 42 -g 150 -pix_fmt yuv420p10le -movflags +faststart "$O/hero-av1.mp4"
$F -i "$M" -an -vf "$TALL" -c:v libsvtav1 -preset 4 -crf 45 -g 150 -pix_fmt yuv420p10le -movflags +faststart "$O/hero-tall-av1.mp4"
$F -i "$M" -an -c:v libx264 -preset slow -crf 27 -maxrate 3200k -bufsize 6000k -pix_fmt yuv420p -movflags +faststart "$O/hero.mp4"
$F -i "$M" -an -vf "$TALL" -c:v libx264 -preset slow -crf 28 -maxrate 1500k -bufsize 3000k -pix_fmt yuv420p -movflags +faststart "$O/hero-tall.mp4"
$F -i "$M" -frames:v 1 -update 1 "$2/still.png"
node -e '
const s=require("sharp"),[,png,o]=process.argv;(async()=>{const m=await s(png).metadata(),w=Math.round(m.height*0.7);
for(const n of [1280,1920])await s(png).resize(n).avif({quality:48}).toFile(`${o}/still-${n}.avif`);
await s(png).resize(1600).jpeg({quality:72,mozjpeg:true}).toFile(`${o}/still.jpg`);
await s(png).extract({left:Math.round((m.width-w)/2),top:0,width:w,height:m.height}).resize(720).avif({quality:48}).toFile(`${o}/still-tall.avif`)})()' "$2/still.png" "$O"
/bin/ls -l "$O"
