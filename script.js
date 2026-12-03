// ==========================================
// Theme toggle
// ==========================================

const root = document.documentElement;
const themeBtn = document.getElementById("theme");
const metaTheme = document.querySelector('meta[name="theme-color"]');

function applyTheme(t) {
	root.dataset.theme = t;

	themeBtn.textContent = t === "dark" ? "\u2600\uFE0E" : "\u263E";

	themeBtn.setAttribute(
		"aria-label",
		t === "dark" ? "Switch to light mode" : "Switch to dark mode",
	);

	metaTheme.content = t === "dark" ? "#0a192f" : "#ffffff";
}

applyTheme(root.dataset.theme === "dark" ? "dark" : "light");

themeBtn.onclick = () => {
	const t = root.dataset.theme === "dark" ? "light" : "dark";

	applyTheme(t);

	try {
		localStorage.setItem("theme", t);
	} catch (e) {}
};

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
// Edit the texts here
// ==========================================

const PLACES = [
	{
		group: "Based here",
		cards: [
			{
				city: "Hamburg",
				answer: "Yes",
				model: "On-site, hybrid or fully remote. Any setup works for me.",
				office: "I'm based here, so the office is always within reach.",
			},
		],
	},
	{
		group: "Elsewhere in Germany",
		cards: [
			{
				city: "Berlin",
				answer: "Yes",
				model: "Remote, with regular visits to the office.",
				office: "I can be there once or twice a month.",
			},
			{
				city: "Frankfurt",
				answer: "Yes",
				model: "Remote, with regular visits to the office.",
				office: "I can be there once or twice a month.",
			},
			{
				city: "Munich",
				answer: "Yes",
				model: "Remote, with regular visits to the office.",
				office: "I can be there once or twice a month.",
			},
		],
	},
	{
		group: "Elsewhere in Europe",
		cards: [
			{
				city: "Porto",
				answer: "Yes",
				model: "Fully remote, working from the EU.",
				office: "I can visit the office a few times a year, roughly every three months.",
			},
			{
				city: "Lisbon",
				answer: "Yes",
				model: "Fully remote, working from the EU.",
				office: "I can visit the office a few times a year, roughly every three months.",
			},
			{
				city: "Other European capitals and major cities",
				answer: "Yes",
				model: "Fully remote, working from the EU.",
				office: "I can visit the office a few times a year, roughly every three months.",
			},
		],
	},
	{
		group: "Around the world",
		cards: [
			{
				city: "United States",
				answer: "Yes",
				model: "Fully remote, working from the EU.",
				office: "No regular office visits. A team event or meeting about once a year is possible.",
			},
			{
				city: "Australia",
				answer: "Yes",
				model: "Fully remote, working from the EU.",
				office: "No regular office visits. A team event or meeting about once a year is possible.",
			},
		],
	},
];

const placesEl = document.getElementById("places");

const allPlaces = PLACES.flatMap((group) =>
	group.cards.map((card) => ({
		...card,
		group: group.group,
	})),
);

let currentIndex = 0;

// Build carousel
const carousel = document.createElement("div");
carousel.className = "availability-carousel";

carousel.innerHTML = `
    <div class="carousel-viewport">
        <div class="carousel-track"></div>
    </div>

    <div class="carousel-controls">
        <button class="carousel-arrow prev" aria-label="Previous location">
            &larr;
        </button>

        <span class="carousel-counter" aria-live="polite"></span>

        <button class="carousel-arrow next" aria-label="Next location">
            &rarr;
        </button>
    </div>
`;

placesEl.appendChild(carousel);

const track = carousel.querySelector(".carousel-track");
const viewport = carousel.querySelector(".carousel-viewport");
const counter = carousel.querySelector(".carousel-counter");

// Create location cards
allPlaces.forEach((place) => {
	const card = document.createElement("article");
	card.className = "availability-card";

	const group = document.createElement("span");
	group.className = "availability-group";
	group.textContent = place.group;

	const city = document.createElement("h3");
	city.textContent = place.city;

	const answer = document.createElement("div");
	answer.className = "availability-answer";
	answer.textContent = place.answer;

	const model = document.createElement("div");
	model.className = "availability-detail";

	const modelTitle = document.createElement("strong");
	modelTitle.textContent = "Working arrangement";

	const modelText = document.createElement("p");
	modelText.textContent = place.model;

	const office = document.createElement("div");
	office.className = "availability-detail";

	const officeTitle = document.createElement("strong");
	officeTitle.textContent = "Office visits";

	const officeText = document.createElement("p");
	officeText.textContent = place.office;

	model.append(modelTitle, modelText);
	office.append(officeTitle, officeText);

	card.append(group, city, answer, model, office);
	track.appendChild(card);
});

const cards = Array.from(track.children);

function updateCarousel() {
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

carousel.querySelector(".prev").onclick = () => {
	currentIndex = (currentIndex - 1 + cards.length) % cards.length;
	updateCarousel();
};

carousel.querySelector(".next").onclick = () => {
	currentIndex = (currentIndex + 1) % cards.length;
	updateCarousel();
};

window.addEventListener("resize", updateCarousel);

updateCarousel();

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
