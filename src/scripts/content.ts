// Content pages: gentle appearance of blocks on scroll and section videos that load
// and play only when they are on screen (so the page stays light on phones).
// Videos are marked up as <video data-section-video muted loop playsinline preload="none" poster="...">
// with <source data-src="...">: nothing is downloaded until the video comes into view.
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// Appearance on scroll
const revealItems = document.querySelectorAll<HTMLElement>(".reveal");

if (!reduceMotion && "IntersectionObserver" in window && revealItems.length) {
	document.documentElement.classList.add("js-reveal");

	const revealObserver = new IntersectionObserver(
		(entries) => {
			entries.forEach((entry) => {
				if (entry.isIntersecting) {
					entry.target.classList.add("is-visible");
					revealObserver.unobserve(entry.target);
				}
			});
		},
		{ rootMargin: "0px 0px -10% 0px" },
	);

	revealItems.forEach((item) => revealObserver.observe(item));
}

// Section videos
const sectionVideos = document.querySelectorAll<HTMLVideoElement>("[data-section-video]");

const loadVideo = (video: HTMLVideoElement) => {
	if (video.dataset.loaded) return;
	video.querySelectorAll<HTMLSourceElement>("source[data-src]").forEach((source) => {
		source.src = source.dataset.src ?? "";
	});
	video.muted = true;
	video.playsInline = true;
	video.load();
	video.dataset.loaded = "true";
};

// Videos currently on screen, to start them on the first tap if autoplay was blocked
const visibleVideos = new Set<HTMLVideoElement>();

if (!reduceMotion && "IntersectionObserver" in window) {
	const videoObserver = new IntersectionObserver(
		(entries) => {
			entries.forEach((entry) => {
				const video = entry.target as HTMLVideoElement;
				if (entry.isIntersecting) {
					visibleVideos.add(video);
					loadVideo(video);
					video.play().catch(() => {
						// Autoplay blocked (power saving): the poster stays visible.
					});
				} else {
					visibleVideos.delete(video);
					if (!video.paused) video.pause();
				}
			});
		},
		{ rootMargin: "200px 0px" },
	);

	sectionVideos.forEach((video) => videoObserver.observe(video));

	// iOS Low Power Mode blocks autoplay but allows play() after a tap: on every tap,
	// start the videos on screen that are still paused.
	const playVisible = () => {
		visibleVideos.forEach((video) => {
			if (video.paused) video.play().catch(() => {});
		});
	};
	document.addEventListener("touchend", playVisible, { passive: true });
}
