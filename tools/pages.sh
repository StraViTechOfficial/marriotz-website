#!/bin/bash
# Client preview. Usage: tools/pages.sh lock | unlock | save | check | status
#
# lock    Every route except Home and /services moves to src/app/_locked, a private folder Next does not route: not
#         served, not built, not in any bundle. Links to them go dead (ui/Link.tsx). In git, every src file the visible
#         pages do not use is untracked and ignored, so the next commit on main takes it out of main. Files stay on disk.
# unlock  Everything back where it was, ignored no more; the next commit on main brings it back.
# save    Stores the whole project, hidden files included, on the branch "full-site". Never switches branch or touches
#         your files. "lock" does it first. The branch is local: pushing it would publish the hidden pages.
# check   Fails if a hidden file is in main's index, or main alone would not hold all it needs.
# The ignore list is in .git/info/exclude, which is never pushed. Never run "git clean -x" while locked.
set -euo pipefail
cd "$(dirname "$0")/.."
SITE="src/app/(site)"; ROOT="src/app"; BOX="src/app/_locked"; FLAG="src/content/locked.ts"
EXC="$(git rev-parse --git-path info/exclude)"; BR=full-site
locked() { grep -q "LOCKED = true" "$FLAG"; }
flag() { sed -i "s/^export const LOCKED = .*/export const LOCKED = $1;/" "$FLAG"; }
move() { if [ -e "$2" ]; then echo "STOP: $2 already exists; nothing more moved" >&2; exit 1; fi
  mkdir -p "$(dirname "$2")"; mv "$1" "$2"; echo "  $1 -> $2"; }
hidden() { node tools/hidden.mjs; }
unexclude() { [ -f "$EXC" ] && sed -i '/^# >>> hidden pages/,/^# <<< hidden pages/d' "$EXC" || true; }
save() { # a snapshot through a throwaway index: working files, branch and staged changes are untouched
  local idx tree parent commit; idx=$(mktemp -u); cp "$(git rev-parse --git-path index)" "$idx"
  export GIT_INDEX_FILE="$idx"; git add -A . ; { hidden; echo tools/pages.sh; echo tools/hidden.mjs; } | git --literal-pathspecs add -f --pathspec-from-file=-
  tree=$(git write-tree); unset GIT_INDEX_FILE; rm -f "$idx"
  parent=$(git rev-parse -q --verify "refs/heads/$BR" || git rev-parse HEAD)
  if [ "$(git rev-parse "$parent^{tree}")" = "$tree" ]; then echo "full-site already up to date"; return; fi
  commit=$(git commit-tree "$tree" -p "$parent" -m "Full site, hidden pages included ($(date +%F))")
  git update-ref "refs/heads/$BR" "$commit"; echo "saved on $BR: ${commit:0:7}"; }
shopt -s nullglob
case "${1:-status}" in
  save) save ;;
  lock)
    save
    for d in "$SITE"/*/; do n=$(basename "$d"); case "$n" in services|about|projects) ;; *) move "$SITE/$n" "$BOX/site/$n";; esac; done
    for d in "$ROOT"/*/; do n=$(basename "$d"); case "$n" in "(site)"|_locked) ;; *) move "$ROOT/$n" "$BOX/root/$n";; esac; done
    flag true; unexclude
    { echo "# >>> hidden pages (tools/pages.sh)"; echo "/src/app/_locked/"; echo "/tools/pages.sh"; echo "/tools/hidden.mjs"
      hidden | grep -v "^src/app/" | sed 's/[][*?\\]/\\&/g; s#^#/#'; echo "# <<< hidden pages"; } >> "$EXC"
    # untrack: hidden files, the old places of the moved pages, and this tool. --cached never deletes from disk
    { hidden; echo tools/pages.sh; echo tools/hidden.mjs; git ls-files -- "$ROOT" | while read -r f; do [ -e "$f" ] || echo "$f"; done; } |
      git --literal-pathspecs rm -q --cached --ignore-unmatch --pathspec-from-file=-
    echo LOCKED ;;
  unlock)
    for d in "$BOX"/site/*/; do n=$(basename "$d"); move "$BOX/site/$n" "$SITE/$n"; done
    for d in "$BOX"/root/*/; do n=$(basename "$d"); move "$BOX/root/$n" "$ROOT/$n"; done
    [ -d "$BOX" ] && find "$BOX" -type d -empty -delete || true
    flag false; unexclude; echo "UNLOCKED. Commit on main to bring the pages back there too." ;;
  check)
    bad=$(comm -12 <({ hidden; echo tools/pages.sh; echo tools/hidden.mjs; } | sort) <(git -c core.quotePath=false ls-files | sort); git ls-files -- "$BOX")
    [ -z "$bad" ] && echo "main's index holds no hidden file" || { echo "IN MAIN:"; echo "$bad"; exit 1; } ;;
  status) locked && echo LOCKED || echo UNLOCKED; find "$ROOT" -name page.tsx | sort ;;
  *) echo "lock | unlock | save | check | status"; exit 1 ;;
esac
