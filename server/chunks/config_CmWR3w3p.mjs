var SITE = {
	name: "RADIO IQRA BF",
	tagline: "La Voix du saint Coran",
	title: "RADIO IQRA BF · La Voix du saint Coran",
	description: "Écoutez RADIO IQRA BF en direct, retrouvez les replays de RADIO IQRA TV et découvrez les programmes de la radio islamique du Burkina Faso.",
	url: "https://radio-iqra-bf-site.fly.dev",
	youtube: {
		handle: "@RADIOIQRA-TV",
		url: "https://www.youtube.com/@RADIOIQRA-TV",
		liveUrl: "https://www.youtube.com/@RADIOIQRA-TV/live",
		channelId: "UCJ9nE4p5YlbTsP_fLZvxRLw",
		rss: "https://www.youtube.com/feeds/videos.xml?channel_id=UCJ9nE4p5YlbTsP_fLZvxRLw"
	},
	stream: {
		mp3: "https://a10.asurahosting.com:8170/radio.mp3",
		nowPlaying: "https://a10.asurahosting.com/api/nowplaying/524",
		onDemand: "https://a10.asurahosting.com/api/station/524/ondemand",
		apiOrigin: "https://a10.asurahosting.com",
		publicPage: "https://a10.asurahosting.com/public/radio_iqra_bf"
	}
};
/** Navigation principale du site. */
var NAV_ITEMS = [
	{
		href: "/",
		label: "Accueil"
	},
	{
		href: "/direct/",
		label: "Direct"
	},
	{
		href: "/priere/",
		label: "Prière"
	},
	{
		href: "/replays/",
		label: "Replays"
	},
	{
		href: "/programmes/binsga/",
		label: "BINSGA"
	},
	{
		href: "/actualites/",
		label: "Actualités"
	},
	{
		href: "/telecharger/",
		label: "Télécharger"
	},
	{
		href: "/a-propos/",
		label: "À propos"
	},
	{
		href: "/contact/",
		label: "Contact"
	}
];
export { SITE as n, NAV_ITEMS as t };
