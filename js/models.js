setupModels();

function setupModels() {
  const desktop = matchMedia(
    "(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)",
  );
  let active = null;
  let activeArt = null;
  let timer = null;

  function pause() {
    clearTimeout(timer);
    timer = null;
    activeArt?.classList.remove("playing");
    active?.pause();
    active = null;
    activeArt = null;
  }

  desktop.addEventListener("change", pause);
  document.addEventListener("visibilitychange", pause);
  window.addEventListener("pagehide", pause);

  for (const card of document.querySelectorAll(".model-box")) {
    const art = card.querySelector(".model-art");
    if (!art) continue;

    card.addEventListener("pointerleave", pause);
    card.addEventListener("pointercancel", pause);
    card.addEventListener("pointerenter", (event) => {
      if (!desktop.matches || event.pointerType !== "mouse") return;
      pause();
      timer = setTimeout(() => {
        timer = null;
        let video = art.querySelector("video");
        if (!video) {
          video = document.createElement("video");
          video.src = art.dataset.src;
          video.muted = true;
          video.loop = true;
          video.playsInline = true;
          video.preload = "auto";
          video.disablePictureInPicture = true;
          video.disableRemotePlayback = true;
          video.setAttribute("aria-hidden", "true");
          video.addEventListener("playing", () => {
            video.classList.add("ready");
          });
          art.append(video);
        }
        active = video;
        activeArt = art;
        art.classList.add("playing");
        video
          .play()
          .then(() => {
            if (active !== video) video.pause();
          })
          .catch(() => {});
      }, 60);
    });
  }
}
