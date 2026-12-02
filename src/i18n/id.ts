import type en from "./en";

// Same set of keys as en.ts (the type check fails the build if a key is missing).
export default {
	// Meta (page titles and descriptions for search engines)
	metaSiteName: "Clay Bali",
	metaHomeDescription: "Clay – pengalaman bersantap khas Ubud, Bali. Dimasak di atas api kayu, hidangan untuk berbagi, ritual teh dan malam shisha yang santai. Buka setiap hari 17.00 – 22.00.",
	metaContactDescription: "Restoran Clay, Jl. Sri Wedari No.11, Ubud, Bali. Buka setiap hari 17.00 – 22.00. Hubungi kami lewat WhatsApp, pesan antar lewat GoFood atau Grab, atau lihat rute.",

	// Header
	headerHome: "Beranda",
	headerMenu: "Menu",
	headerEvents: "Acara",
	headerPhilosophy: "Filosofi",
	headerContact: "Kontak",
	headerBook: "Nantikan",
	headerOpenMenu: "Buka menu",
	headerLanguageEn: "English",
	headerLanguageId: "Bahasa Indonesia",

	// Hero
	heroDescriptionLine1: "Pengalaman bersantap khas Ubud",
	heroDescriptionLine2: "Dibentuk dari tanah liat · Dimasak di atas api kayu · Hidangan untuk berbagi",
	heroDescriptionLine3: "Ritual teh · Malam shisha yang santai",
	heroStatus: "Api sedang menyala...",

	// Soon (Menu, Events, Philosophy placeholders)
	soonTitle: "Segera",

	// Contact
	contactTag: "Temukan jalanmu ke Clay",
	contactContacts: "Kontak",
	contactOpeningHours: "Jam operasional",
	contactRestaurant: "Restoran Clay",
	contactHoursDays: "Setiap hari",
	contactHoursTime: "17.00 – 22.00",
	contactPrivateEvents: "Acara privat",
	contactAvailableUponRequest: "Tersedia berdasarkan permintaan",
	contactAddress: "Alamat",
	contactSocialMedia: "Media sosial",
	contactDelivery: "Pesan antar",
	contactMapTitle: "Restoran Clay di Google Maps",

	// Collab (Gymnasium)
	collabTitle: "Penawaran spesial untuk member Gymnasium",
	collabOff: "diskon",
	collabText: "Sebagai member Gymnasium, nikmati diskon spesial di Restoran Clay.",
	collabShow: "Tunjukkan layar ini kepada pelayan Anda",
	collabNote: "Tidak dapat digabungkan dengan promo lainnya",

	// 404
	notFoundTitle: "Halaman tidak ditemukan",
	notFoundText: "Halaman tidak ditemukan",
} satisfies Record<keyof typeof en, string>;
