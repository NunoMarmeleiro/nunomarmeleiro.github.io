// ==========================================
// Theme toggle
// ==========================================

const root = document.documentElement;
const themeBtn = document.getElementById("theme");
const metaTheme = document.querySelector('meta[name="theme-color"]');

function applyTheme(theme) {
	root.dataset.theme = theme;

	themeBtn.textContent = theme === "dark" ? "\u2600\uFE0E" : "\u263E";

	themeBtn.setAttribute(
		"aria-label",
		t(theme === "dark" ? "aria.themeLight" : "aria.themeDark"),
	);

	metaTheme.content = theme === "dark" ? "#0a192f" : "#ffffff";
}

applyTheme(root.dataset.theme === "dark" ? "dark" : "light");

themeBtn.onclick = () => {
	const next = root.dataset.theme === "dark" ? "light" : "dark";

	applyTheme(next);

	try {
		localStorage.setItem("theme", next);
	} catch (e) {}
};

// The toggle's label is translated, so refresh it when the language changes.
window.addEventListener("languagechange", () => applyTheme(root.dataset.theme));

// ==========================================
// Mobile menu
// ==========================================

const nav = document.getElementById("nav");
const burger = document.getElementById("burger");

burger.onclick = () => {
	burger.setAttribute("aria-expanded", nav.classList.toggle("open"));
};

nav.querySelectorAll("a").forEach((a) => {
	a.onclick = () => {
		nav.classList.remove("open");
		burger.setAttribute("aria-expanded", false);
	};
});

// ==========================================
// Profile photo carousel
// ==========================================

const PHOTO_COUNT = 21;

const photos = [
	"/artifacts/profile_pictures/profile.jpeg",
	...Array.from(
		{ length: PHOTO_COUNT },
		(_, index) => `/artifacts/profile_pictures/photo-${index + 1}.jpeg`,
	),
];

// Preload all carousel images
photos.forEach((src) => {
    const img = new Image();
    img.src = src;
});

const profilePhoto = document.getElementById("profile-photo");
const prevButton = document.getElementById("prev");
const nextButton = document.getElementById("next");

let currentPhoto = 0;

function updatePhoto() {
	profilePhoto.src = photos[currentPhoto];
}

nextButton.onclick = () => {
	currentPhoto = (currentPhoto + 1) % photos.length;
	updatePhoto();
};

prevButton.onclick = () => {
	currentPhoto = (currentPhoto - 1 + photos.length) % photos.length;

	updatePhoto();
};

// ==========================================
// Availability carousel
// Edit the structure here; the wording for
// each entry lives in i18n.js
// ==========================================

const PLACES = [
	{
		group: "availability.groups.here",
		cards: [
			{
				city: "availability.cities.hamburg",
				answer: "availability.answer.yes",
				model: "availability.models.any",
				office: "availability.offices.here",
			},
		],
	},
	{
		group: "availability.groups.germany",
		cards: [
			{
				city: "availability.cities.berlin",
				answer: "availability.answer.yes",
				model: "availability.models.regional",
				office: "availability.offices.regional",
			},
			{
				city: "availability.cities.frankfurt",
				answer: "availability.answer.yes",
				model: "availability.models.regional",
				office: "availability.offices.regional",
			},
			{
				city: "availability.cities.munich",
				answer: "availability.answer.yes",
				model: "availability.models.regional",
				office: "availability.offices.regional",
			},
		],
	},
	{
		group: "availability.groups.europe",
		cards: [
			{
				city: "availability.cities.porto",
				answer: "availability.answer.yes",
				model: "availability.models.eu",
				office: "availability.offices.eu",
			},
			{
				city: "availability.cities.lisbon",
				answer: "availability.answer.yes",
				model: "availability.models.eu",
				office: "availability.offices.eu",
			},
			{
				city: "availability.cities.otherEurope",
				answer: "availability.answer.yes",
				model: "availability.models.eu",
				office: "availability.offices.eu",
			},
		],
	},
	{
		group: "availability.groups.world",
		cards: [
			{
				city: "availability.cities.usa",
				answer: "availability.answer.yes",
				model: "availability.models.worldwide",
				office: "availability.offices.worldwide",
			},
			{
				city: "availability.cities.australia",
				answer: "availability.answer.yes",
				model: "availability.models.worldwide",
				office: "availability.offices.worldwide",
			},
		],
	},
];

const placesEl = document.getElementById("places");

const allPlaces = PLACES.flatMap((group) =>
	group.cards.map((card) => ({ ...card, group: group.group })),
);

let currentIndex = 0;

// Build carousel shell once; the cards inside are re-rendered per language.
const carousel = document.createElement("div");
carousel.className = "availability-carousel";

carousel.innerHTML = `
    <div class="carousel-viewport">
        <div class="carousel-track"></div>
    </div>

    <div class="carousel-controls">
        <button class="carousel-arrow prev" data-i18n-aria-label="aria.prevLocation" aria-label="Previous location">
            &larr;
        </button>

        <span class="carousel-counter" aria-live="polite"></span>

        <button class="carousel-arrow next" data-i18n-aria-label="aria.nextLocation" aria-label="Next location">
            &rarr;
        </button>
    </div>
`;

placesEl.appendChild(carousel);

// The shell is built after i18n.js has already run its first pass, so its own
// labels need translating here. Later language changes are covered by
// applyLanguage, which walks the whole document.
translateEl(carousel);

const track = carousel.querySelector(".carousel-track");
const viewport = carousel.querySelector(".carousel-viewport");
const counter = carousel.querySelector(".carousel-counter");

function renderCards() {
	track.replaceChildren();

	allPlaces.forEach((place) => {
		const card = document.createElement("article");
		card.className = "availability-card";

		const group = document.createElement("span");
		group.className = "availability-group";
		group.textContent = t(place.group);

		const city = document.createElement("h3");
		city.textContent = t(place.city);

		const answer = document.createElement("div");
		answer.className = "availability-answer";
		answer.textContent = t(place.answer);

		const model = document.createElement("div");
		model.className = "availability-detail";

		const modelTitle = document.createElement("strong");
		modelTitle.textContent = t("availability.workingArrangement");

		const modelText = document.createElement("p");
		modelText.textContent = t(place.model);

		const office = document.createElement("div");
		office.className = "availability-detail";

		const officeTitle = document.createElement("strong");
		officeTitle.textContent = t("availability.officeVisits");

		const officeText = document.createElement("p");
		officeText.textContent = t(place.office);

		model.append(modelTitle, modelText);
		office.append(officeTitle, officeText);

		card.append(group, city, answer, model, office);
		track.appendChild(card);
	});
}

let cards = [];

function updateCarousel() {
	if (!cards.length) return;

	currentIndex = Math.min(currentIndex, cards.length - 1);

	cards.forEach((card, index) => {
		card.classList.toggle("active", index === currentIndex);

		card.classList.toggle("previous", index === currentIndex - 1);

		card.classList.toggle("next", index === currentIndex + 1);
	});

	const activeCard = cards[currentIndex];

	const offset =
		viewport.clientWidth / 2 -
		activeCard.offsetLeft -
		activeCard.clientWidth / 2;

	track.style.transform = `translateX(${offset}px)`;

	counter.textContent = `${currentIndex + 1} / ${cards.length}`;
}

function rebuildCarousel() {
	renderCards();

	cards = Array.from(track.children);

	updateCarousel();
}

carousel.querySelector(".prev").onclick = () => {
	currentIndex = (currentIndex - 1 + cards.length) % cards.length;
	updateCarousel();
};

carousel.querySelector(".next").onclick = () => {
	currentIndex = (currentIndex + 1) % cards.length;
	updateCarousel();
};

window.addEventListener("resize", updateCarousel);

window.addEventListener("languagechange", rebuildCarousel);

rebuildCarousel();

// ==========================================
// Scroll reveal
// ==========================================

const io = new IntersectionObserver(
	(entries) =>
		entries.forEach((e) => {
			if (e.isIntersecting) {
				e.target.classList.add("in");
				io.unobserve(e.target);
			}
		}),
	{ threshold: 0.12 },
);

document.querySelectorAll(".reveal").forEach((el) => io.observe(el));

// ==========================================
// Contact and social links
// Edit your details here
// ==========================================

const CONTACT = {
	github: "https://github.com/nunomarmeleiro",
	linkedin: "https://www.linkedin.com/in/nunomarmeleiro",
	email: "nunomarmeleiro2001@gmail.com",
    phone: "+49 152 31926283",
	subject: "Contacting Nuno Marmeleiro - Portfolio Visit",
	body: "Hello Nuno,\n\n",
};

document.querySelectorAll("[data-social]").forEach((a) => {
	a.href = CONTACT[a.dataset.social];
});

const mailto =
	"mailto:" +
	CONTACT.email +
	"?subject=" +
	encodeURIComponent(CONTACT.subject) +
	"&body=" +
	encodeURIComponent(CONTACT.body);

document.getElementById("mailLink").href = mailto;

const mailText = document.getElementById("mailText");
mailText.href = mailto;
mailText.textContent = CONTACT.email;

const phoneText = document.getElementById("phoneText");
phoneText.href = `tel:${CONTACT.phone}`;
phoneText.textContent = CONTACT.phone;

// ==========================================
// Footer year
// ==========================================

document.getElementById("year").textContent = new Date().getFullYear();
