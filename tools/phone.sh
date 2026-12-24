#!/bin/bash
# Runs a tools/*.cjs browser script with its libraries, at most three browsers at once (the machine is short of memory).
# Use: tools/phone.sh phone.cjs /about    tools/phone.sh desk-lock.cjs check /about
cd "$(dirname "$0")/.." || exit 1
S="$1"; shift
export LD_LIBRARY_PATH=/home/muqsit/.cache/pw-libs/x/usr/lib/x86_64-linux-gnu
[[ "$S" = /* ]] || S="tools/$S"
while :; do
  for i in 1 2 3; do
    exec 9>"/tmp/marriotz-browser-$i.lock"
    if flock -n 9; then timeout 280 node "$S" "$@"; exit $?; fi
  done
  sleep 1
done
