"""Build a standalone visual preview from the successful Next.js static export."""
from pathlib import Path
import base64
import mimetypes
import re

ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / 'out'
PREFIX = '/it-professii-urok/'


def embed(url):
    path = OUT / url.split('?')[0].removeprefix(PREFIX).lstrip('/')
    mime = mimetypes.guess_type(path)[0] or 'application/octet-stream'
    return 'data:' + mime + ';base64,' + base64.b64encode(path.read_bytes()).decode()


def stylesheet(match):
    text = (OUT / match[1].removeprefix(PREFIX)).read_text()

    def font(match):
        url = match[1].strip('\"\'')
        if url.startswith(PREFIX):
            return 'url(' + embed(url) + ')'
        if url.startswith('../media/'):
            return 'url(' + embed(PREFIX + '_next/static/media/' + url.split('/')[-1]) + ')'
        return match[0]

    return '<style>' + re.sub(r'url\(([^)]+)\)', font, text) + '</style>'


html = (OUT / 'index.html').read_text()
html = re.sub(r'<script\b[^>]*>.*?</script>', '', html, flags=re.S)
html = re.sub(r'<link\b[^>]*rel="(?:preload|modulepreload)"[^>]*>', '', html)
html = re.sub(r'<link rel="stylesheet" href="([^"]+)"[^>]*>', stylesheet, html)
html = re.sub(
    r'(<img\b[^>]*\bsrc=")([^"]+)(")',
    lambda m: m[1] + embed(m[2]) + m[3] if m[2].startswith(PREFIX) else m[0],
    html,
)
html = html.replace(
    '<div class="getcourse-widget"></div>',
    '<div class="getcourse-widget"><script id="a94e4797f7ca22c69cb9243054b13dd796b52cc3" '
    'src="https://university.zerocoder.ru/pl/lite/widget/script?id=1623916"></script></div>',
)

# React is omitted in the file:// preview; keep the reference timer live here too.
# The deployable Next.js export uses components/Countdown.tsx instead.
timer = '''<script>
(function () {
  var key = 'zc-it-professii-deadline-12h';
  var span = 12 * 60 * 60 * 1000;
  var deadline = 0;
  try { deadline = Number(localStorage.getItem(key)) || 0; } catch (e) {}
  function reset() {
    deadline = Date.now() + span;
    try { localStorage.setItem(key, String(deadline)); } catch (e) {}
  }
  if (deadline <= Date.now()) reset();
  var tiles = document.querySelectorAll('.zb-card .zb-tile');
  function tick() {
    if (deadline <= Date.now()) reset();
    var total = Math.max(0, Math.floor((deadline - Date.now()) / 1000));
    var values = [Math.floor(total / 3600), Math.floor(total % 3600 / 60), total % 60];
    var digits = values.map(function (v) { return String(v).padStart(2, '0'); }).join('');
    tiles.forEach(function (tile, i) {
      if (tile.firstChild) tile.firstChild.nodeValue = digits[i];
    });
  }
  tick();
  setInterval(tick, 1000);
})();
</script>'''
html = html.replace('</body>', timer + '</body>')
(ROOT / 'index.html').write_text(html)
print('Standalone preview:', ROOT / 'index.html')
