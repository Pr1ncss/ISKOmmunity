(() => {
  const key = "iskommunity.loginTransition";
  try {
    if (sessionStorage.getItem(key) !== "1") return;
    sessionStorage.removeItem(key);
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const preferences = JSON.parse(localStorage.getItem("iskommunity.preferences"));
    if (preferences?.reduceMotion) return;
  } catch {
    return;
  }

  const root = document.documentElement;
  root.classList.add("show-login-transition");
  const listeners = new AbortController();
  let frame;
  const dismiss = () => {
    root.classList.remove("show-login-transition");
    listeners.abort();
    cancelAnimationFrame(frame);
  };
  document.addEventListener("keydown", dismiss, { signal: listeners.signal });
  document.addEventListener("animationend", (event) => {
    if (event.animationName === "login-reveal") dismiss();
  }, { signal: listeners.signal });
  document.addEventListener("DOMContentLoaded", () => {
    const context = document.getElementById("welcome-isko").getContext("2d");
    if (!context) return;
    const start = performance.now();
    function draw(time) {
      drawWelcomeIsko(context, time - start);
      frame = requestAnimationFrame(draw);
    }
    frame = requestAnimationFrame(draw);
  }, { once: true, signal: listeners.signal });
})();

function drawWelcomeIsko(context, elapsed) {
  const ink = "#522730";
  const skin = "#d99160";
  const gold = "#f6c56b";
  const cloth = "#fff0d1";
  const bob = 2 * Math.sin(elapsed / 300);
  const raised = Math.min(elapsed / 300, 1);
  const wave = (1 - raised) * 0.47 + Math.sin(elapsed / 90) * 0.23 * raised;
  const blink = elapsed > 1120 && elapsed < 1220;

  function shape(path, color, border = ink, width = 2.7) {
    const outline = new Path2D(path);
    if (color) {
      context.fillStyle = color;
      context.fill(outline);
    }
    if (border) {
      context.strokeStyle = border;
      context.lineWidth = width;
      context.stroke(outline);
    }
  }

  function ellipse(x, y, width, height, color) {
    context.beginPath();
    context.ellipse(x, y, width, height, 0, 0, Math.PI * 2);
    context.fillStyle = color;
    context.fill();
  }

  context.setTransform(2, 0, 0, 2, 0, 0);
  context.clearRect(0, 0, 320, 280);
  context.lineJoin = "round";
  context.lineCap = "round";
  ellipse(157, 135, 115, 115, "#853143");
  ellipse(155, 252, 85, 10, "#622237");
  context.save();
  context.translate(0, bob);

  // The arm pivots at the elbow. The upper sleeve stays attached to the barong.
  context.save();
  context.translate(226, 172);
  context.rotate(wave);
  shape("M-10 0 Q-11 -24 -9 -52 L11 -55 Q16 -27 15 -4 Q10 11 -10 0Z", cloth);
  shape("M-9 -50 L11 -52 L12 -57 L-9 -56Z", "#e2bd82");
  shape("M-8 -56 C-10 -64 -15 -70 -13 -75 Q-10 -79 -5 -73 L-4 -88 Q-3 -93 1 -91 L3 -77 L6 -94 Q9 -98 12 -94 L10 -76 L15 -89 Q19 -92 21 -88 L16 -73 L22 -79 Q27 -80 28 -76 L21 -66 Q17 -58 10 -54Z", skin);
  context.restore();

  shape("M115 147 Q98 147 88 169 L75 209 Q72 225 89 229 L106 230 L105 250 L207 250 L205 195 Q218 197 232 183 L232 167 L220 162 L210 169 Q201 153 185 148 L167 140 L135 140Z", cloth);
  shape("M107 178 L103 231 M91 214 L104 218 M201 167 L204 193", null, "#b88b54", 2);
  shape("M143 156 L143 245 M153 160 L153 244 M163 156 L163 238", null, "#cfa56a", 1.5);
  shape("M147 174 L149 168 L151 174 L149 180Z M147 192 L149 186 L151 192 L149 198Z M147 210 L149 204 L151 210 L149 216Z M147 228 L149 222 L151 228 L149 234Z", "#d8ae76", null);

  // Maroon sablay with gold and green woven trim.
  shape("M182 145 L196 150 Q167 196 108 232 L105 250 L122 250 Q171 221 204 157 L192 147Z", "#86253c");
  shape("M199 155 Q169 210 114 244 M186 148 Q158 196 110 228", null, gold, 2.2);
  shape("M193 155 Q165 203 116 233", null, "#294b40", 2.4);
  shape("M184 164 l3 4 -5 3 -3 -4Z M174 181 l3 4 -5 3 -3 -4Z M162 197 l3 4 -5 3 -3 -4Z M147 211 l3 4 -5 3 -3 -4Z M132 223 l3 4 -5 3 -3 -4Z", gold, null);

  shape("M133 131 L134 149 Q151 166 170 148 L170 131Z", skin);
  shape("M134 147 L126 152 L138 166 L150 155 L163 165 L177 152 L170 146", cloth);
  shape("M113 87 Q116 58 152 60 Q190 58 197 93 L191 117 L117 118Z", "#382523");
  shape("M116 102 Q101 96 104 110 Q106 122 119 121 M188 101 Q204 98 201 112 Q199 122 187 121", skin);
  shape("M116 88 Q118 68 151 68 Q183 68 190 88 L187 120 Q180 142 154 145 Q127 144 119 121Z", skin);
  shape("M117 96 Q120 81 134 78 L165 78 Q183 82 190 95 L190 78 Q173 68 150 68 Q126 68 115 82Z", "#382523", null);
  shape("M128 98 Q135 94 141 97 M163 97 Q169 94 176 98", null, ink, 1.8);
  if (blink) {
    shape("M130 105 h9 M165 105 h9", null, ink, 2);
  } else {
    ellipse(135, 105, 2.6, 3.5, ink);
    ellipse(169, 105, 2.6, 3.5, ink);
  }
  ellipse(128, 115, 5, 2.5, "#cf6e56");
  ellipse(178, 115, 5, 2.5, "#cf6e56");
  shape("M144 120 Q153 126 163 119 Q161 133 153 132 Q147 132 144 120Z", "#6e2932");
  shape("M147 122 Q154 125 161 121", null, "#fff6e7", 1.8);

  // A woven salakot with a wide brim and warm straw tones.
  shape("M96 77 Q110 65 124 47 Q137 31 151 27 Q158 22 161 29 Q175 34 189 48 Q201 63 210 75 Q188 89 150 89 Q115 89 96 77Z", "#d49a47");
  shape("M103 74 Q127 59 151 29 Q176 47 203 74", null, "#f8d48a", 2);
  shape("M117 76 Q135 65 143 43 M135 80 Q147 64 151 39 M155 81 Q159 65 158 41 M176 79 Q172 63 166 47 M192 77 Q185 67 178 56", null, "#ad7336", 1.4);
  shape("M113 66 Q152 80 196 65 M124 54 Q152 66 184 55", null, "#edbb6c", 1.6);
  shape("M96 77 Q150 92 210 75 Q194 93 154 94 Q114 94 96 77Z", "#b67439");
  shape("M103 81 Q154 95 203 80", null, gold, 1.8);
  context.restore();

  if (raised > 0.35) {
    const lift = 2 * Math.sin(elapsed / 95);
    context.save();
    context.translate(0, lift);
    shape("M261 79 l7 -10 M275 89 l11 -5", null, "#f6c56b", 2);
    context.restore();
  }
}
