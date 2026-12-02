// Plays only the background video that matches the screen size (same breakpoint as the CSS),
// so a phone never downloads the desktop video and vice versa.
// Videos are marked up with preload="none" and data-hero-video="<media query>".
const videos = document.querySelectorAll<HTMLVideoElement>("[data-hero-video]");

const syncHeroVideos = () => {
	videos.forEach((video) => {
		const isActive = window.matchMedia(video.dataset.heroVideo ?? "").matches;

		if (isActive) {
			video.preload = "auto";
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
