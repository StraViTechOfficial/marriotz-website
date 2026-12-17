#!/bin/sh
# Screenshots with the browser libraries set. Use: URL=... W=... tools/look.sh <outDir>
LD_LIBRARY_PATH=/home/muqsit/.cache/pw-libs/x/usr/lib/x86_64-linux-gnu exec node "$(dirname "$0")/shot.cjs" "$@"
