setupModelPage();

function setupModelPage() {
  const hero = document.querySelector("main");
  const banner = document.querySelector(".model-banner");
  const video = hero.querySelector("video");
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  let heroVisible = true;

  buildBanner(banner);

  function syncVideo() {
    if (!video) return;
    if (heroVisible && !document.hidden && !reduced.matches) {
      video.muted = true;
      video.playsInline = true;
      if (video.preload === "none") video.preload = "auto";
      video
        .play()
        .then(() => {
          if (!heroVisible || document.hidden || reduced.matches) video.pause();
        })
        .catch(() => {});
    } else {
      video.pause();
    }
  }

  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        entry.target.classList.toggle("offscreen", !entry.isIntersecting);
        if (entry.target === hero) {
          heroVisible = entry.isIntersecting;
          syncVideo();
        }
      }
    },
    { rootMargin: "120px 0px" },
  );

  observer.observe(hero);
  observer.observe(banner);
  document.addEventListener("visibilitychange", syncVideo);
  reduced.addEventListener("change", syncVideo);
  syncVideo();
}

function buildBanner(banner) {
  const models = JSON.parse(banner.dataset.models);
  const row = document.createElement("ul");
  for (const [slug, name] of models) {
    const item = document.createElement("li");
    const icon = document.createElement("img");
    icon.src = "../models/icons/" + slug + ".svg";
    icon.alt = "";
    item.append(icon, name);
    row.append(item);
  }

  const repeat = row.cloneNode(true);
  repeat.setAttribute("aria-hidden", "true");
  banner.append(row, repeat);
}
