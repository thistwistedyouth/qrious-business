#!/usr/bin/env bash
# The quick round: the rules in CLAUDE.md, checked by a machine.
# Run it before every save:  bash tools/check.sh
# GitHub runs it again on every save to main, before anything is uploaded (.github/workflows/publish.yml).
# Each line it prints is PASS, FAIL or WAIT. WAIT means "not built yet, nothing to check". One FAIL stops the upload.
# A check is only ever made stricter here. To loosen one, ask Clive first.
# Its shape and several checks are copied from qrious-fruity tools/check.sh (save 55adc6d, 8 Dec 2026): see docs/SOURCES.md.
set -u
cd "$(dirname "$0")/.."
fail=0
say()  { echo "FAIL  $1"; fail=1; }
ok()   { echo "PASS  $1"; }
hold() { echo "WAIT  $1"; }
scan() { grep -rIE --exclude-dir=.git --exclude-dir=node_modules "$@"; }

# ---------------------------------------------------------------- 1. the page and its files
[ -f public/index.html ] && ok "The front page is there." || say "public/index.html is missing."
grep -q 'content="BUILD_ID"' public/index.html 2>/dev/null && ok "The page carries the build stamp." || say "public/index.html has lost its build stamp (meta name=build, content=BUILD_ID)."

missing=""
want() {
  local ref="$2" base
  ref="${ref%%#*}"; ref="${ref%%\?*}"
  case "$ref" in ""|http:*|https:*|//*|mailto:*|tel:*|data:*|javascript:*|about:*) return ;; esac
  case "$ref" in /*) base="public$ref" ;; *) base="$(dirname "$1")/$ref" ;; esac
  [ -e "$base" ] || missing="$missing $1 asks for $2;"
}
while IFS= read -r page; do
  while IFS= read -r ref; do want "$page" "$ref"; done < <(grep -oE '(src|href|poster)="[^"]*"' "$page" | sed -E 's/^[a-z]+="//; s/"$//')
done < <(find public -name '*.html')
while IFS= read -r sheet; do
  while IFS= read -r ref; do want "$sheet" "$ref"; done < <(grep -oE 'url\([^)]*\)' "$sheet" | sed -E "s/^url\(//; s/\)$//; s/^[\"']//; s/[\"']$//")
done < <(find public -name '*.css')
[ -z "$missing" ] && ok "Every file a page asks for is there." || say "A page asks for a file that is not there:$missing"

# Every cartridge named in public/carts.js has its folder and its own script.
if [ -f public/carts.js ]; then
  bad=""
  while IFS= read -r id; do [ -f "public/carts/$id/cart.js" ] || bad="$bad $id"; done < <(grep -oE "id:[[:space:]]*['\"][a-z0-9-]+['\"]" public/carts.js | sed -E "s/.*['\"]([a-z0-9-]+)['\"]/\1/")
  [ -z "$bad" ] && ok "Every cartridge in public/carts.js has public/carts/<id>/cart.js." || say "These cartridges have no public/carts/<id>/cart.js:$bad"
else hold "The cartridge list (public/carts.js) arrives in leg 1."; fi

# ---------------------------------------------------------------- 2. the house rules
dash=$'\xe2\x80\x94'
found="$(scan -l -e "$dash" -e '&mdash;' -e '&#8212;' -e '&#x2014;' -e '\\u2014' public docs tools retired .github ./*.md 2>/dev/null | grep -v '^tools/check.sh$' | grep -v '^docs/mock/' | tr '\n' ' ')"
[ -z "$found" ] && ok "No em dashes." || say "An em dash was found in: $found"

keys='-----BEGIN [A-Z ]*PRIVATE KEY|AKIA[0-9A-Z]{16}|gh[pousr]_[A-Za-z0-9]{30,}|github_pat_[A-Za-z0-9_]{20,}|sk-[A-Za-z0-9_-]{24,}|xox[baprs]-[A-Za-z0-9-]{10,}|AIza[0-9A-Za-z_-]{30,}|(password|passwd|pwd|secret|api[_-]?key|token)[[:space:]]*[:=][[:space:]]*["'"'"'][^"'"'"'$ ]{6,}["'"'"']|ftps?://[A-Za-z0-9]|[A-Za-z0-9._-]+:[^@/[:space:]$]{4,}@[a-z0-9.-]+\.[a-z]{2,}'
found="$(scan -il -e "$keys" . 2>/dev/null | tr '\n' ' ')"
[ -z "$found" ] && ok "Nothing that looks like a key, a password or a login." || say "Something that looks like a key, a password or a login is in: $found"

found="$(scan -il 'api\.anthropic\.com|api\.openai\.com|generativelanguage\.googleapis|api\.mistral\.ai|api\.cohere\.|api\.groq\.com|openrouter\.ai|api\.replicate\.com|api-inference\.huggingface|localhost:11434' public tools .github 2>/dev/null | grep -v '^tools/check.sh$' | tr '\n' ' ')"
[ -z "$found" ] && ok "No AI is called." || say "An AI service is called in: $found"

found="$(scan -il 'google-analytics|googletagmanager|gtag\(|plausible\.io|matomo|hotjar|clarity\.ms|connect\.facebook|fbq\(|mixpanel|cdn\.segment' public 2>/dev/null | tr '\n' ' ')"
[ -z "$found" ] && ok "No analytics." || say "Analytics found in: $found"
found="$(scan -il 'document\.cookie|setcookie\(|setrawcookie\(|session_start\(|localStorage|sessionStorage|indexedDB' public 2>/dev/null | tr '\n' ' ')"
[ -z "$found" ] && ok "Nothing is kept: no cookies, no storage on the device." || say "Something is kept in: $found Relay 1 keeps nothing. Ask Clive first."
found="$(scan -il 'fonts\.googleapis\.com|fonts\.gstatic\.com' public 2>/dev/null | tr '\n' ' ')"
[ -z "$found" ] && ok "The fonts come from this site, not from Google." || say "A page asks Google for a font in: $found The fonts live in public/fonts/."

# Nothing is loaded from another site: links out are fine, but no script, style, picture, font or sound from elsewhere.
found="$(scan -ilE '(src|href)="https?://[^"]+\.(js|css|woff2?|png|jpe?g|webp|gif|svg|mp3|m4a|ogg|wav)"|import[[:space:]]*\(?["'"'"']https?://|url\(["'"'"']?https?://' public 2>/dev/null | tr '\n' ' ')"
[ -z "$found" ] && ok "Nothing is loaded from another site." || say "Something is loaded from another site in: $found Copy it in, never load it."

# Relay 1 has no typing: nothing a visitor writes can reach anyone, so no safety gate is needed yet.
found="$(scan -il '<textarea|<input[^>]*type="(text|url|search|email)"|createElement\(["'"'"'](textarea|input)' public 2>/dev/null | tr '\n' ' ')"
[ -z "$found" ] && ok "No typing anywhere (relay 1 rule)." || say "A visitor can type in: $found Typing needs a plan and the safety gate first (IDEAS.md)."

# No sign of a server: this site is plain files.
found="$(find public -name '*.php' 2>/dev/null | tr '\n' ' ')"
[ -z "$found" ] && ok "Plain files only, no server code." || say "Server code found: $found This site is plain files (docs/PLAN.md)."

# ---------------------------------------------------------------- 3. the weight
# The first load is everything in public/ except the cartridges (public/carts/), which load only when picked.
bytes="$(find public -type f ! -path 'public/carts/*' -exec cat {} + 2>/dev/null | wc -c | tr -d ' ')"
kb=$(( (bytes + 1023) / 1024 ))
[ "$bytes" -le 358400 ] && ok "The first load is ${kb} KB (the limit is 350, cartridges not counted)." || say "The first load is ${kb} KB. The limit is 350 KB, not counting public/carts/."
over=""
for d in public/carts/*/; do
  [ -d "$d" ] || continue
  cb="$(find "$d" -type f ! -path '*/songs/*' -exec cat {} + 2>/dev/null | wc -c | tr -d ' ')"
  [ "$cb" -le 409600 ] || over="$over $(basename "$d") ($(( cb / 1024 )) KB);"
done
if ls -d public/carts/*/ >/dev/null 2>&1; then
  [ -z "$over" ] && ok "Every cartridge is under 400 KB, not counting its songs." || say "Over 400 KB:$over"
else hold "No cartridges yet."; fi
big="$(find public -type f -path '*/songs/*' -size +12M 2>/dev/null | tr '\n' ' ')"
[ -z "$big" ] && ok "No song file is over 12 MB." || say "A song file over 12 MB: $big"

echo
[ "$fail" -eq 0 ] && echo "The quick round passed." || { echo "The quick round FAILED."; exit 1; }
