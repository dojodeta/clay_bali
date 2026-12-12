// Plays only the background video that matches the screen size (same breakpoint as the CSS),
// so a phone never downloads the desktop video and vice versa.
// Videos are marked up with preload="none" and data-hero-video="<media query>".
// The matching one gets the browser's own autoplay (muted + playsinline), which is the most
// reliable way to start a background video on phones. In power-saving mode the phone may
// still block autoplay (iOS Low Power Mode does this for every site, it cannot be switched off);
// then the poster stays visible and the video starts on the first touch anywhere on the page.
const videos = document.querySelectorAll<HTMLVideoElement>("[data-hero-video]");

const syncHeroVideos = () => {
	videos.forEach((video) => {
		const isActive = window.matchMedia(video.dataset.heroVideo ?? "").matches;

		if (isActive) {
			if (!video.autoplay) {
				video.muted = true;
				video.playsInline = true;
				video.autoplay = true;
				video.preload = "auto";
				video.load();
			}

			video.play().catch(() => {
				// Autoplay blocked (e.g. power saving): the poster stays visible.
			});
		} else if (!video.paused) {
			video.pause();
		}
	});
};

syncHeroVideos();

videos.forEach((video) => {
	window
		.matchMedia(video.dataset.heroVideo ?? "")
		.addEventListener("change", syncHeroVideos);
});

// Low Power Mode blocks autoplay but allows play() after a tap: try again on the first touch.
const retryOnTouch = () => {
	videos.forEach((video) => {
		if (video.paused && window.matchMedia(video.dataset.heroVideo ?? "").matches) {
			video.play().catch(() => {});
		}
	});
};

["touchend", "click"].forEach((type) => document.addEventListener(type, retryOnTouch, { once: true, passive: true }));
