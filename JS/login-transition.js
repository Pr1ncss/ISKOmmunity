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
