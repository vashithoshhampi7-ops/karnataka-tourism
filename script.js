const STORAGE_KEY = "karunadu30_state_v1";
const EXTRA_DAY_GUIDE_FEE = 800;

const FALLBACK_IMG =
  "data:image/svg+xml;utf8," +
  encodeURIComponent(`
    <svg xmlns="http://www.w3.org/2000/svg" width="800" height="500" viewBox="0 0 800 500">
      <rect width="800" height="500" fill="#16324f"/>
      <text x="50%" y="50%" dominant-baseline="middle" text-anchor="middle"
        font-family="system-ui, sans-serif" font-size="26" fill="#f4d37d">
        Karnataka Tourism • Photo Preview
      </text>
    </svg>
  `);

window.handleImgError = function (imgEl, altListStr = "") {
  const candidates = altListStr ? altListStr.split("||").filter(Boolean) : [];
  const tried = Number(imgEl.dataset.tryIndex || 0);
  if (tried < candidates.length) {
    imgEl.dataset.tryIndex = tried + 1;
    imgEl.src = candidates[tried];
    return;
  }
  imgEl.onerror = null;
  imgEl.src = FALLBACK_IMG;
};

/* =========================
   2-SECOND WELCOME SPLASH (LOGIN / FIRST ENTRY ONLY)
========================= */
window.triggerWelcomeSplash = function (callback) {
  const splash = document.getElementById("welcomeSplash");
  if (!splash) return;
  splash.classList.remove("hidden");
  clearTimeout(window._splashTimer);
  window._splashTimer = setTimeout(() => {
    splash.classList.add("hidden");
    if (typeof callback === "function") callback();
  }, 2000);
};

/* =========================
   BILINGUAL DICTIONARY (EN / KN)
========================= */
const I18N = {
  en: {
    navReviews: "Reviews",
    navGuide: "Local Guide",
    navAdmin: "Admin",
    navLogout: "Logout",
    heroPill: "Interactive & Satellite Maps • Verified Local Guides",
    heroTitle: "Explore Karnataka Region by Region",
    heroDesc: "Complete 2 full tours and unlock 30% OFF your 3rd tour! Select a region or search any single spot below.",
    searchBtn: "Go",
    exploreRegions: "Explore Regions",
    exploreSub: "Prices shown are per person • 30% off your 3rd tour after 2 completed tours",
    reviewsTitle: "Traveler Reviews & Feedback",
    writeReview: "+ Write a Review",
    backExplore: "← Back to Explore",
    allRegions: "← All Regions",
    prevRegion: "← Previous Region",
    nextRegion: "Next Region →",
    bookRegion: "Book This Region Package",
    openGoogleMaps: "Open in Google Maps ↗",
    getDirections: "Get Directions ↗",
    mapHint: "Switch between Road Map and Satellite view without leaving Karnataka Tourism.",
    openFullRegion: "Open Full Region",
    spotsItinerary: "Spots & Itinerary",
    saveSpot: "♡ Save",
    savedSpot: "♥ Saved",
    receiptsTitle: "🧾 Bookings & Receipts",
    step1Title: "Step 1: People, Guest House Rooms & Dates",
    step2Title: "Step 2: Choose an Available Local Guide",
    step2Hint: "Select a Local Guide to unlock available Guest House rooms below.",
    step3Title: "Step 3: Choose a Guest House Room",
    lblPeople: "Number of People",
    lblStartDate: "Check-in / Start Date",
    lblDuration: "Package Duration",
    lblRooms: "Number of Rooms",
    lblExtraDays: "Extra Stay Days (+₹800/day guide fee)",
    lblYourName: "Your Name",
    lblPhone: "Phone Number",
    lblNote: "Special Requests / Unlisted Nearby Spots",
    lblEstTotal: "Estimated Total",
    bookingSubmitHint: "Your request will be sent to the Admin for review. Once approved, you can pay right inside the Receipts (🧾) tab.",
    btnSubmitBooking: "Submit Booking Request (Pending Review)",
    reviewModalTitle: "Write a Review",
    lblRating: "Rating",
    lblRevTarget: "Region / Spot / Local Guide",
    lblRevComment: "Your Feedback",
    btnSubmitReview: "Submit Review",
    btnDetails: "Details",
    btnBookSpot: "Book This Spot",
    singleSpotTour: "Single Spot Tour (1 Person)",
    perPerson: "per person"
  },
  kn: {
    navReviews: "ವಿಮರ್ಶೆಗಳು",
    navGuide: "ಸ್ಥಳೀಯ ಗೈಡ್",
    navAdmin: "ಅಡ್ಮಿನ್",
    navLogout: "ಲಾಗ್ ಔಟ್",
    heroPill: "ರಸ್ತೆ ಮತ್ತು ಉಪಗ್ರಹ ನಕ್ಷೆಗಳು • ಸ್ಥಳೀಯ ಮಾರ್ಗದರ್ಶಕರು",
    heroTitle: "ಕರ್ನಾಟಕವನ್ನು ಪ್ರದೇಶವಾರು ಅನ್ವೇಷಿಸಿ",
    heroDesc: "2 ಪೂರ್ಣ ಪ್ರವಾಸಗಳನ್ನು ಮುಗಿಸಿ 3ನೇ ಪ್ರವಾಸದಲ್ಲಿ 30% ರಿಯಾಯಿತಿ ಪಡೆಯಿರಿ!",
    searchBtn: "ಹುಡುಕಿ",
    exploreRegions: "ಪ್ರದೇಶಗಳನ್ನು ಅನ್ವೇಷಿಸಿ",
    exploreSub: "ದರಗಳು ಒಬ್ಬ ವ್ಯಕ್ತಿಗೆ ಮಾತ್ರ • 2 ಪ್ರವಾಸಗಳ ನಂತರ 30% ರಿಯಾಯಿತಿ",
    reviewsTitle: "ಪ್ರವಾಸಿಗರ ವಿಮರ್ಶೆಗಳು",
    writeReview: "+ ವಿಮರ್ಶೆ ಬರೆಯಿರಿ",
    backExplore: "← ಹಿಂದಕ್ಕೆ",
    allRegions: "← ಎಲ್ಲಾ ಪ್ರದೇಶಗಳು",
    prevRegion: "← ಹಿಂದಿನ ಪ್ರದೇಶ",
    nextRegion: "ಮುಂದಿನ ಪ್ರದೇಶ →",
    bookRegion: "ಈ ಪ್ರದೇಶವನ್ನು ಬುಕ್ ಮಾಡಿ",
    openGoogleMaps: "ಗೂಗಲ್ ಮ್ಯಾಪ್ಸ್‌ನಲ್ಲಿ ತೆರೆಯಿರಿ ↗",
    getDirections: "ದಿಕ್ಕುಗಳನ್ನು ಪಡೆಯಿರಿ ↗",
    mapHint: "ರಸ್ತೆ ಮತ್ತು ಉಪಗ್ರಹ (Satellite) ನಕ್ಷೆಯನ್ನು ಇಲ್ಲಿಂದಲೇ ನೋಡಿ.",
    openFullRegion: "ಪೂರ್ಣ ಪ್ರದೇಶ ತೆರೆಯಿರಿ",
    spotsItinerary: "ಸ್ಥಳಗಳು ಮತ್ತು ವೇಳಾಪಟ್ಟಿ",
    saveSpot: "♡ ಉಳಿಸಿ",
    savedSpot: "♥ ಉಳಿಸಲಾಗಿದೆ",
    receiptsTitle: "🧾 ಬುಕಿಂಗ್ ಮತ್ತು ರಸೀದಿಗಳು",
    step1Title: "ಹಂತ 1: ಜನರ ಸಂಖ್ಯೆ, ಕೊಠಡಿಗಳು ಮತ್ತು ದಿನಾಂಕ",
    step2Title: "ಹಂತ 2: ಲಭ್ಯವಿರುವ ಸ್ಥಳೀಯ ಗೈಡ್ ಆಯ್ಕೆಮಾಡಿ",
    step2Hint: "ಕೊಠಡಿಗಳನ್ನು ನೋಡಲು ಮೊದಲು ಸ್ಥಳೀಯ ಗೈಡ್ ಆಯ್ಕೆಮಾಡಿ.",
    step3Title: "ಹಂತ 3: ಅತಿಥಿ ಗೃಹ ಕೊಠಡಿ ಆಯ್ಕೆಮಾಡಿ",
    lblPeople: "ಜನರ ಸಂಖ್ಯೆ",
    lblStartDate: "ಪ್ರಾರಂಭದ ದಿನಾಂಕ",
    lblDuration: "ಪ್ಯಾಕೇಜ್ ಅವಧಿ",
    lblRooms: "ಕೊಠಡಿಗಳ ಸಂಖ್ಯೆ",
    lblExtraDays: "ಹೆಚ್ಚುವರಿ ದಿನಗಳು (+₹800/ದಿನ)",
    lblYourName: "ನಿಮ್ಮ ಹೆಸರು",
    lblPhone: "ಮೊಬೈಲ್ ಸಂಖ್ಯೆ",
    lblNote: "ವಿಶೇಷ ವಿನಂತಿ / ಇತರ ಸ್ಥಳಗಳು",
    lblEstTotal: "ಅಂದಾಜು ಮೊತ್ತ",
    bookingSubmitHint: "ನಿಮ್ಮ ವಿನಂತಿಯನ್ನು ಅಡ್ಮಿನ್ ಪರಿಶೀಲನೆಗೆ ಕಳುಹಿಸಲಾಗುತ್ತದೆ. ಅನುಮೋದನೆಯ ನಂತರ ರಸೀದಿಗಳ (🧾) ವಿಭಾಗದಲ್ಲಿ ಪಾವತಿಸಿ.",
    btnSubmitBooking: "ಬುಕಿಂಗ್ ವಿನಂತಿ ಸಲ್ಲಿಸಿ",
    reviewModalTitle: "ವಿಮರ್ಶೆ ಬರೆಯಿರಿ",
    lblRating: "ರೇಟಿಂಗ್",
    lblRevTarget: "ಪ್ರದೇಶ / ಸ್ಥಳ / ಗೈಡ್",
    lblRevComment: "ನಿಮ್ಮ ಅಭಿಪ್ರಾಯ",
    btnSubmitReview: "ವಿಮರ್ಶೆ ಸಲ್ಲಿಸಿ",
    btnDetails: "ವಿವರಗಳು",
    btnBookSpot: "ಈ ಸ್ಥಳವನ್ನು ಬುಕ್ ಮಾಡಿ",
    singleSpotTour: "ಒಂದು ಸ್ಥಳದ ಪ್ರವಾಸ (1 ವ್ಯಕ್ತಿ)",
    perPerson: "ವ್ಯಕ್ತಿಗೆ"
  }
};

/* =========================
   HELPER: 6 ROOM TYPES
========================= */
function buildRooms(base) {
  return [
    { type: "Single Standard Room", capacity: "1 Guest", price: base, available: true },
    { type: "Single AC Room", capacity: "1 Guest", price: base + 250, available: true },
    { type: "Double Deluxe Room", capacity: "2 Guests", price: base + 450, available: true },
    { type: "Family Suite", capacity: "3–4 Guests", price: base + 950, available: true },
    { type: "Group Dormitory", capacity: "4–6 Guests", price: base + 1450, available: true },
    { type: "Heritage Villa", capacity: "6–8 Guests", price: base + 2200, available: true }
  ];
}

/* =========================
   6 REGIONS
========================= */
const REGIONS = [
  {
    id: "hampi", name: "Hampi", nameKn: "ಹಂಪಿ",
    themeLabel: "Vijayanagara — The Royal Kingdom", themeLabelKn: "ವಿಜಯನಗರ — ರಾಜ ಸಾಮ್ರಾಜ್ಯ",
    description: "UNESCO ruins, Virupaksha Temple, Vijaya Vittala Stone Chariot, sunrise hills & Tungabhadra.",
    descriptionKn: "ವಿರೂಪಾಕ್ಷ ದೇವಸ್ಥಾನ, ವಿಜಯ ವಿಠ್ಠಲ ಕಲ್ಲಿನ ರಥ, ಮತಂಗ ಬೆಟ್ಟ ಮತ್ತು ತುಂಗಭದ್ರಾ.",
    cover: "images/hampi-cover.jpg", basePrice: 1800, mapQuery: "Hampi Karnataka India",
    guides: [
      { name: "Ramesh Nayak", langs: "Kannada, English, Hindi", specialty: "Vijayanagara History", available: true },
      { name: "Kiran Shetty", langs: "Kannada, English", specialty: "Sunrise & Photography", available: true },
      { name: "Mahesh K", langs: "Kannada, Telugu, English", specialty: "Architecture & Ruins", available: true }
    ],
    rooms: buildRooms(600)
  },
  {
    id: "badami", name: "Badami Circuit", nameKn: "ಬಾದಾಮಿ ವಲಯ",
    themeLabel: "Chalukya — The Rock-Cut Empire", themeLabelKn: "ಚಾಲುಕ್ಯ — ಗುಹಾಂತರ ಸಾಮ್ರಾಜ್ಯ",
    description: "Cave temples, Agastya Lake, Pattadakal, Aihole, Mahakuta, Vijayapur & Bidar.",
    descriptionKn: "ಗುಹಾ ದೇವಾಲಯಗಳು, ಅಗಸ್ತ್ಯ ಕೆರೆ, ಪಟ್ಟದಕಲ್ಲು, ಐಹೊಳೆ, ವಿಜಯಪುರ ಮತ್ತು ಬೀದರ್.",
    cover: "images/badami-cover.jpg", basePrice: 2000, mapQuery: "Badami Cave Temples Karnataka",
    guides: [
      { name: "Basavaraj H", langs: "Kannada, English, Hindi", specialty: "Chalukya Heritage", available: true },
      { name: "Suresh Patil", langs: "Kannada, Marathi", specialty: "Driver-Guide", available: true }
    ],
    rooms: buildRooms(550)
  },
  {
    id: "hoysala", name: "Hoysala & Heritage", nameKn: "ಹೊಯ್ಸಳ ಪರಂಪರೆ",
    themeLabel: "Hoysala — The Dynasty of Stone", themeLabelKn: "ಹೊಯ್ಸಳ — ಶಿಲ್ಪಕಲಾ ವೈಭವ",
    description: "Belur, Halebidu, Shravanabelagola, Chitradurga Fort, Nandi Hills & Bengaluru.",
    descriptionKn: "ಬೇಲೂರು, ಹಳೇಬೀಡು, ಶ್ರವಣಬೆಳಗೊಳ, ಚಿತ್ರದುರ್ಗ ಕೋಟೆ, ನಂದಿ ಬೆಟ್ಟ ಮತ್ತು ಬೆಂಗಳೂರು.",
    cover: "images/hoysala-cover.jpg", basePrice: 1900, mapQuery: "Belur Halebidu Karnataka",
    guides: [
      { name: "Prakash Rao", langs: "Kannada, English", specialty: "Temple Sculptures", available: true },
      { name: "Deepak M", langs: "Kannada, English, Hindi", specialty: "Fort & Heritage", available: true }
    ],
    rooms: buildRooms(650)
  },
  {
    id: "mysuru", name: "Mysuru & Wildlife", nameKn: "ಮೈಸೂರು ಮತ್ತು ವನ್ಯಜೀವಿ",
    themeLabel: "Wadiyar — The Royal Heritage", themeLabelKn: "ಒಡೆಯರ್ — ರಾಜ ಪರಂಪರೆ",
    description: "Mysuru Palace, Zoo, Chamundi Hills, Kabini, Brindavan Gardens & Srirangapatna.",
    descriptionKn: "ಮೈಸೂರು ಅರಮನೆ, ಮೃಗಾಲಯ, ಚಾಮುಂಡಿ ಬೆಟ್ಟ, ಕಬಿನಿ ಮತ್ತು ಬೃಂದಾವನ ಉದ್ಯಾನ.",
    cover: "images/mysuru-cover.jpg", basePrice: 2100, mapQuery: "Mysore Palace Karnataka",
    guides: [
      { name: "Harish Gowda", langs: "Kannada, English, Tamil", specialty: "Wadiyar Royal History", available: true },
      { name: "Anil Kumar", langs: "Kannada, English, Hindi", specialty: "Kabini Wildlife", available: true }
    ],
    rooms: buildRooms(700)
  },
  {
    id: "malnad", name: "Malnad & Waterfalls", nameKn: "ಮಲೆನಾಡು ಮತ್ತು ಜಲಪಾತಗಳು",
    themeLabel: "Western Ghats — The Misty Highlands", themeLabelKn: "ಪಶ್ಚಿಮ ಘಟ್ಟಗಳು — ಮಲೆನಾಡು ಸೊಬಗು",
    description: "Chikkamagaluru, Jog Falls, Kodagu, Sakleshpur, Agumbe, Hebbe Falls & Dandeli.",
    descriptionKn: "ಚಿಕ್ಕಮಗಳೂರು, ಜೋಗ ಜಲಪಾತ, ಕೊಡಗು, ಸಕಲೇಶಪುರ, ಆಗುಂಬೆ ಮತ್ತು ದಾಂಡೇಲಿ.",
    cover: "images/malnad-cover.jpg", basePrice: 2300, mapQuery: "Chikkamagaluru Karnataka",
    guides: [
      { name: "Vikram Bhat", langs: "Kannada, English, Tulu", specialty: "Treks & Coffee Estates", available: true },
      { name: "Sanjay N", langs: "Kannada, English", specialty: "Waterfalls & Nature", available: true }
    ],
    rooms: buildRooms(750)
  },
  {
    id: "coastal", name: "Coastal Karnataka", nameKn: "ಕರಾವಳಿ ಕರ್ನಾಟಕ",
    themeLabel: "Karavali — The Arabian Sea Coast", themeLabelKn: "ಕರಾವಳಿ — ಅರಬ್ಬೀ ಸಮುದ್ರ ತೀರ",
    description: "Murudeshwar, Om Beach, Malpe Beach, Udupi, Mangaluru, Yana Rocks & Dharmasthala.",
    descriptionKn: "ಮುರುಡೇಶ್ವರ, ಓಂ ಬೀಚ್, ಮಲ್ಪೆ ಬೀಚ್, ಉಡುಪಿ, ಮಂಗಳೂರು, ಯಾಣ ಮತ್ತು ಧರ್ಮಸ್ಥಳ.",
    cover: "images/coastal-cover.jpg", basePrice: 2200, mapQuery: "Murudeshwar Karnataka",
    guides: [
      { name: "Karthik Poojary", langs: "Kannada, Tulu, English", specialty: "Beaches & Coast", available: true },
      { name: "Nitin Shetty", langs: "Kannada, Hindi, English", specialty: "Temples & Coastal Food", available: true }
    ],
    rooms: buildRooms(700)
  }
];

/* =========================
   ALL SPOTS (NETLIFY-SAFE LOWERCASE FILENAMES)
========================= */
const SPOTS = [
  { id: "matanga-hill", regionId: "hampi", name: "Matanga Hill", time: "05:30 AM (Sunrise)", singlePrice: 450, desc: "Highest viewpoint in Hampi—best for sunrise panoramas over boulders, temples, and the Tungabhadra river.", images: ["images/matanga-1.jpg", "images/matanga-2.png", "images/matanga-3.jpg"] },
  { id: "virupaksha", regionId: "hampi", name: "Virupaksha Temple", time: "07:00 AM", singlePrice: 400, desc: "Active 7th-century temple in Hampi Bazaar with a towering gopuram and rich Vijayanagara history.", images: ["images/virupaksha-1.jpg", "images/virupaksha-2.jpg", "images/virupaksha-3.jpg", "images/virupaksha-4.jpg", "images/virupaksha-5.jpg", "images/virupaksha-6.jpg", "images/virupaksha-7.jpg"] },
  { id: "vittala-temple", regionId: "hampi", name: "Vijaya Vittala Temple", time: "09:30 AM", singlePrice: 550, desc: "Famous for the iconic Stone Chariot and musical pillars of the Vijayanagara Empire.", images: ["images/vittala-temple.jpg", "images/vittala-2.jpg", "images/vittala-3.jpg", "images/vittala-4.jpg"] },
  { id: "lotus-mahal", regionId: "hampi", name: "Lotus Mahal", time: "11:30 AM", singlePrice: 350, desc: "Graceful Indo-Islamic pavilion inside the Zenana Enclosure with arched symmetry.", images: ["images/lotus-mahal.jpg", "images/lotus-mahal-2.jpg", "images/lotus-mahal-3.jpg", "images/lotus-mahal-4.jpg"] },
  { id: "hazara-rama", regionId: "hampi", name: "Hazara Rama Temple", time: "12:30 PM", singlePrice: 300, desc: "Royal chapel covered in intricate bas-relief panels telling the story of the Ramayana.", images: ["images/hazara-rama-temple.jpg", "images/hazara-rama-temple-2.jpg", "images/hazara-rama-temple-3.jpg", "images/hazara-rama-temple-4.jpg"] },
  { id: "hemakuta-hill", regionId: "hampi", name: "Hemakuta Hill", time: "04:00 PM", singlePrice: 300, desc: "Cluster of ancient shrines overlooking Virupaksha Temple—peaceful sunset spot.", images: ["images/hemakuta-hill.jpg"] },
  { id: "sasivekalu-ganesha", regionId: "hampi", name: "Sasivekalu Ganesha", time: "04:45 PM", singlePrice: 250, desc: "Monolithic mustard-seed Ganesha sculpture carved on the slope of Hemakuta Hill.", images: ["images/sasivekalu-ganesha.jpg"] },
  { id: "narasimha", regionId: "hampi", name: "Lakshmi Narasimha Statue", time: "05:15 PM", singlePrice: 250, desc: "Largest monolith statue in Hampi depicting Lord Narasimha in a seated posture.", images: ["images/narasimha.jpg", "images/narasimha-2.jpg", "images/narasimha-3.jpg"] },
  { id: "achyutaraya", regionId: "hampi", name: "Achyutaraya Temple", time: "Day 2 • 08:30 AM", singlePrice: 350, desc: "Quiet courtyard temple nestled between Gandhamadana and Matanga Hills.", images: ["images/achyutaraya-temple.jpg"] },
  { id: "anjanadri-hill", regionId: "hampi", name: "Anjanadri Hill", time: "Day 2 • 06:00 AM", singlePrice: 450, desc: "Traditional birthplace of Lord Hanuman with 575 steps and sweeping valley views.", images: ["images/anjanadri.jpg", "images/anjanadri-2.jpg", "images/anjanadri-3.jpg"] },
  { id: "sanapur-lake", regionId: "hampi", name: "Sanapur Lake", time: "Day 2 • 10:30 AM", singlePrice: 500, desc: "Coracle rides, rocky boulders, and calm waters near Anegundi.", images: ["images/sanapur-lake.jpg", "images/sanapur-2.jpg", "images/sanapur-3.jpg"] },
  { id: "anegundi-village", regionId: "hampi", name: "Anegundi Village & Pampa Sarovar", time: "Day 2 • 01:00 PM", singlePrice: 400, desc: "Historic riverside village, heritage lanes, and sacred Pampa Sarovar.", images: ["images/anegundi-village.jpg", "images/pampa-sarovar.jpg"] },
  { id: "kamalapur-lake", regionId: "hampi", name: "Kamalapur Lake", time: "Day 2 • 04:00 PM", singlePrice: 250, desc: "Scenic lakeside stop just outside the royal ruins of Hampi.", images: ["images/kamalapur-lake.jpg"] },
  { id: "tungabhadra-dam", regionId: "hampi", name: "Tungabhadra Dam", time: "Day 2 • 06:00 PM", singlePrice: 450, desc: "Massive reservoir, gardens, and evening light views.", images: ["images/tungabhadra-dam.jpg", "images/tungabhadra-2.jpg", "images/tungabhadra-3.jpg"] },
  { id: "daroji", regionId: "hampi", name: "Daroji Sloth Bear Sanctuary", time: "Day 3 • 03:30 PM", singlePrice: 600, desc: "Watch wild sloth bears foraging on granite hills from the observation tower.", images: ["images/daroji.jpg", "images/daroji-2.jpg", "images/daroji-3.jpg", "images/daroji-4.jpg"] },

  { id: "badami-caves", regionId: "badami", name: "Badami Cave Temples", time: "08:30 AM", singlePrice: 500, desc: "Rock-cut Chalukya sandstone caves overlooking Agastya Lake.", images: ["images/badami-cave-temple.jpg", "images/badami-cave-2.jpg", "images/badami-cave-3.jpg"] },
  { id: "agastya-lake", regionId: "badami", name: "Agastya Lake & Bhutanatha Temple", time: "10:30 AM", singlePrice: 350, desc: "Sandstone shrines mirrored against the red cliffs and calm waters of Agastya Lake.", images: ["images/agastya-lake-bhutanatha-temple.png"] },
  { id: "mahakuta", regionId: "badami", name: "Mahakuta & Banashankari Temple", time: "12:00 PM", singlePrice: 350, desc: "Sacred temple cluster and spring pond surrounded by greenery.", images: ["images/mahakuta-temple-badami.jpg", "images/banashankari-temple.jpg"] },
  { id: "pattadakal", regionId: "badami", name: "Pattadakal", time: "02:30 PM", singlePrice: 450, desc: "UNESCO World Heritage complex blending Dravidian and Nagara temple architecture.", images: ["images/pattadakal.jpg", "images/pattadakal-2.jpg", "images/pattadakal-3.jpg"] },
  { id: "aihole", regionId: "badami", name: "Aihole", time: "04:30 PM", singlePrice: 450, desc: "Cradle of Indian temple architecture with over 120 stone temples.", images: ["images/aihole.jpg", "images/aihole-2.jpg", "images/aihole-3.jpg", "images/aihole-4.jpg", "images/aihole-5.jpg"] },
  { id: "kudalasangama", regionId: "badami", name: "Kudalasangama", time: "Day 2 • 09:00 AM", singlePrice: 400, desc: "Pilgrimage center at the confluence of the Krishna and Malaprabha rivers.", images: ["images/kudalasangamadeva-temple.jpg"] },
  { id: "gol-gumbaz", regionId: "badami", name: "Vijayapur (Gol Gumbaz)", time: "Day 2 • 01:00 PM", singlePrice: 550, desc: "Iconic whispering gallery dome and Adil Shahi architecture.", images: ["images/vijayapur-golgumbaz.jpg", "images/vijayapur-2.jpg"] },
  { id: "bidar-fort", regionId: "badami", name: "Bidar Fort", time: "Day 3 • 09:30 AM", singlePrice: 550, desc: "Sprawling Deccan hilltop fortress with Rangin Mahal and panoramic views.", images: ["images/bidar-fort.jpg", "images/bidar-fort-2.jpg", "images/bidar-fort-3.jpg", "images/bidar-fort-4.jpg"] },
  { id: "sharana-basaveshwara", regionId: "badami", name: "Shri Sharana Basaveshwara Temple", time: "Day 3 • 04:00 PM", singlePrice: 300, desc: "Historic Kalaburagi shrine known for its carved stone pillars and serene ambiance.", images: ["images/shri-sharana-basaveshwara-temple.webp"] },

  { id: "belur", regionId: "hoysala", name: "Belur Chennakeshava Temple", time: "08:30 AM", singlePrice: 500, desc: "Masterpiece of Hoysala soapstone carving famous for its star-shaped platform and Madanika brackets.", images: ["images/belur-2.jpg", "images/belur.jpg", "images/belur-3.jpg", "images/belur-4.jpg", "images/belur-5.jpg"] },
  { id: "halebidu", regionId: "hoysala", name: "Halebidu Hoysaleshwara Temple", time: "11:00 AM", singlePrice: 500, desc: "Twin-shrined Hoysala temple covered in dense sculptural friezes.", images: ["images/halebidu-hoysaleshwara-temple.jpg", "images/halebidu-hoysaleshwara-temple-2.jpg", "images/halebidu-hoysaleshwara-temple-3.jpg", "images/halebidu-hoysaleshwara-temple-4.jpg", "images/halebidu-hoysaleshwara-temple-5.jpg"] },
  { id: "shravanabelagola", regionId: "hoysala", name: "Shravanabelagola", time: "03:00 PM", singlePrice: 450, desc: "Towering 57-foot monolithic statue of Gommateshvara Bahubali atop Vindhyagiri.", images: ["images/shravanabelagola-gommateshvara.jpg"] },
  { id: "chitradurga-fort", regionId: "hoysala", name: "Chitradurga Fort", time: "Day 2 • 09:00 AM", singlePrice: 500, desc: "Seven-tiered hill fortress famous for Onake Obavva's Kindi and boulder trails.", images: ["images/chitradurga-fort.jpg"] },
  { id: "nandi-hills", regionId: "hoysala", name: "Nandi Hills", time: "Day 2 • 05:30 AM", singlePrice: 550, desc: "Cloud-wrapped sunrise hill station and fort viewpoint near Bengaluru.", images: ["images/nandi-2.jpg", "images/nandi-3.jpg", "images/nandi-hills.jpg"] },
  { id: "bannerghatta", regionId: "hoysala", name: "Bannerghatta National Park", time: "Day 3 • 09:30 AM", singlePrice: 650, desc: "Lion & tiger safari park, butterfly garden, and green trails.", images: ["images/bannerghatta-national-park.jpg", "images/bannerghatta-national-park-2.jpg", "images/bannerghatta-national-park-3.jpg"] },
  { id: "garden-city", regionId: "hoysala", name: "Bengaluru Garden City & Kotilinga", time: "Day 3 • 03:00 PM", singlePrice: 400, desc: "Lush city gardens paired with the serene temple grounds of Kotilinga.", images: ["images/garden-city.jpg", "images/garden-city-2.jpg", "images/garden-city-3.jpg", "images/garden-city-4.jpg", "images/kotilinga.jpg"] },

  { id: "mysore-palace", regionId: "mysuru", name: "Mysuru Palace", time: "09:30 AM", singlePrice: 500, desc: "Grand royal residence of the Wadiyar dynasty, dazzling at night when illuminated.", images: ["images/mysore.jpg", "images/mysore-2.jpg", "images/mysore-3.jpg", "images/mysore-4.jpg", "images/mysore-5.jpg"] },
  { id: "mysore-zoo", regionId: "mysuru", name: "Mysuru Zoo", time: "11:30 AM", singlePrice: 400, desc: "One of India's oldest and best-maintained zoological gardens.", images: ["images/mysore-zoo-1.jpg", "images/mysore-zoo-2.jpg", "images/mysore-zoo-3.jpg", "images/mysore-zoo-4.jpg"] },
  { id: "jaganmohan-palace", regionId: "mysuru", name: "Jaganmohan Palace & St. Philomena's", time: "02:30 PM", singlePrice: 400, desc: "Art gallery palace and soaring Neo-Gothic cathedral spires.", images: ["images/jaganmohan-palace.jpg", "images/st-philomenas-cathedral.jpg"] },
  { id: "chamundeshwari", regionId: "mysuru", name: "Chamundeshwari Temple", time: "04:30 PM", singlePrice: 350, desc: "Hilltop Shakti Peetha overlooking the entire city of Mysuru.", images: ["images/chamundeshwari-temple.jpg"] },
  { id: "brindavan-gardens", regionId: "mysuru", name: "Brindavan Gardens", time: "06:30 PM", singlePrice: 350, desc: "Symmetrical terrace gardens and musical fountain show below KRS Dam.", images: ["images/brindavan-gardens.jpg"] },
  { id: "somanathapura", regionId: "mysuru", name: "Somanathapura & Nanjangudu", time: "Day 2 • 09:00 AM", singlePrice: 450, desc: "Ornate Keshava Temple carvings and the historic Srikanteshwara Temple.", images: ["images/somanathapura-temple.jpg", "images/srikanteshwara-temple-nanjangudu.jpg", "images/ranganaathaswaami-temple.jpg"] },
  { id: "kabini", regionId: "mysuru", name: "Kabini Wildlife Safari", time: "Day 2 • 03:30 PM", singlePrice: 950, desc: "Premier backwater wildlife reserve famous for elephants, tigers, and black panthers.", images: ["images/kabini.jpg", "images/kabini-2.jpg", "images/kabini-3.jpg", "images/kabini-4.jpg"] },

  { id: "chikkamagaluru", regionId: "malnad", name: "Chikkamagaluru (Mullayanagiri)", time: "06:30 AM", singlePrice: 650, desc: "Karnataka's highest peak, misty coffee estates, and ridge viewpoints.", images: ["images/chikkamagaluru.jpg", "images/chikkamagaluru-2.jpg", "images/chikkamagaluru-3.jpg", "images/chikkamagaluru-4.jpg", "images/chikkamagaluru-6.jpg"] },
  { id: "hebbe-falls", regionId: "malnad", name: "Hebbe Falls", time: "10:30 AM", singlePrice: 600, desc: "Two-tiered forest waterfall reachable via coffee estate jeep trail.", images: ["images/hebbe-falls.jpg"] },
  { id: "sakaleshpur", regionId: "malnad", name: "Sakleshpur", time: "Day 2 • 08:30 AM", singlePrice: 600, desc: "Western Ghats green valleys, rail tracks, and estate homestays.", images: ["images/sakaleshpur.jpg", "images/sakaleshpur-2.jpg", "images/sakaleshpur-3.jpg"] },
  { id: "jog-falls", regionId: "malnad", name: "Jog Falls", time: "Day 2 • 01:30 PM", singlePrice: 550, desc: "Iconic four-stream plunge waterfall on the Sharavathi River.", images: ["images/jog-falls.jpg", "images/jog-falls-2.jpg", "images/jog-falls-3.jpg"] },
  { id: "kodagu", regionId: "malnad", name: "Kodagu (Coorg) & Dubare", time: "Day 3 • 09:00 AM", singlePrice: 700, desc: "Lakshmana Tirtha Falls, coffee hills, and Dubare Elephant Camp.", images: ["images/kodagu-coorg-lakshmana-tirtha-falls.jpg", "images/kodagu-2.jpg", "images/dubare-elephant-camp.jpg"] },
  { id: "dandeli", regionId: "malnad", name: "Dandeli Kali River", time: "Day 3 • 02:30 PM", singlePrice: 750, desc: "River rafting, jungle lodges, and hornbill sightings in northern Malnad.", images: ["images/dandeli-kali-river.jpg", "images/dandeli-kali-river-2.jpg", "images/dandeli-kali-river-3.jpg", "images/dandeli-kali-river-4.jpg"] },
  { id: "agumbe-shringeri", regionId: "malnad", name: "Agumbe, Shringeri & Horanaadu", time: "Day 4 • 09:00 AM", singlePrice: 550, desc: "Sunset rainforest viewpoint alongside the sacred river temples of Shringeri and Horanaadu.", images: ["images/agumbe.jpg", "images/shringeri.jpg", "images/horanaadu-annapoorneshwari.jpg"] },

  { id: "murudeshwar", regionId: "coastal", name: "Murudeshwar Temple & Beach", time: "08:30 AM", singlePrice: 500, desc: "Towering Shiva statue and temple gopuram surrounded on three sides by the Arabian Sea.", images: ["images/murudeshwara.jpg", "images/murudeshwara-2.jpg", "images/murudeshwara-3.jpg"] },
  { id: "om-beach", regionId: "coastal", name: "Om Beach (Gokarna)", time: "11:30 AM", singlePrice: 550, desc: "Famous Om-shaped shoreline with cliff cafes, sunset views, and water sports.", images: ["images/om-1.jpg", "images/om-2.jpg", "images/om-3.jpg"] },
  { id: "yana-rocks", regionId: "coastal", name: "Yana Rocks & Sahasralinga", time: "03:00 PM", singlePrice: 550, desc: "Dramatic black karst limestone monoliths hidden inside Sahyadri forests.", images: ["images/yana-rocks.jpg", "images/sahasralinga.jpg"] },
  { id: "malpe-udupi", regionId: "coastal", name: "Malpe Beach & Udupi Krishna Temple", time: "Day 2 • 09:00 AM", singlePrice: 500, desc: "Golden sandy beach paired with the historic Udupi Sri Krishna Matha.", images: ["images/malpe-beach.jpg", "images/udupi-shri-krishna-temple.jpg"] },
  { id: "mangaluru", regionId: "coastal", name: "Mangaluru Coastal City", time: "Day 2 • 02:30 PM", singlePrice: 500, desc: "Port city beaches, coastal cuisine, and vibrant temples.", images: ["images/mangaluru-coastal-city.jpg", "images/mangaluru-2.jpg", "images/mangaluru-3.jpg", "images/mangaluru-4.jpg"] },
  { id: "dharmasthala-kukke", regionId: "coastal", name: "Dharmasthala, Kukke & Mookambika", time: "Day 3 • 08:00 AM", singlePrice: 550, desc: "Major coastal pilgrimage circuit nestled against the Western Ghats.", images: ["images/dharmasthala.jpg", "images/kukke-shree.jpg", "images/mookambika-temple.jpg"] }
];

/* =========================
   STATE
========================= */
const defaultState = {
  lang: "en",
  user: null,
  lastRole: "traveler",
  hostAcceptingBookings: true,
  visits: 0,
  wishlist: [],
  bookings: [],
  hiddenReceiptsByRole: { traveler: [], guide: [], roomOwner: [] },
  pendingMembers: [],
  notifications: [],
  reviews: [
    { name: "Rohan Deshmukh", rating: 5, target: "Matanga Hill, Hampi", comment: "Sunrise with Ramesh was unforgettable—everything was timed smoothly!", date: "2026-12-10" },
    { name: "Divya Nair", rating: 5, target: "Belur & Halebidu", comment: "Loved the single-spot tour option and seeing the satellite map right inside the page.", date: "2026-12-14" }
  ]
};

let state = loadState();
let authMode = "login";
let currentRegionId = null;
let currentSpotQuery = "";
let currentRegionQuery = "";
let bookingContext = { type: "region", regionId: null, spotId: null };
let activePayBookingId = null;
let selectedGuide = null;
let selectedRoom = null;
let spotPhotoIndex = {};
let lbState = { images: [], index: 0, zoom: 1, title: "" };

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    const parsed = raw ? { ...structuredClone(defaultState), ...JSON.parse(raw) } : structuredClone(defaultState);
    if (!parsed.hiddenReceiptsByRole) {
      parsed.hiddenReceiptsByRole = { traveler: [], guide: [], roomOwner: [] };
    }
    return parsed;
  } catch {
    return structuredClone(defaultState);
  }
}

function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  updateHeaderBadges();
}

if (!sessionStorage.getItem("kt_visited")) {
  state.visits = (state.visits || 0) + 1;
  sessionStorage.setItem("kt_visited", "1");
  saveState();
}

function isAdminUser() {
  return Boolean(state.user && (state.user.role === "admin" || state.user.role === "developer"));
}

function getCompletedFullToursCount() {
  return state.bookings.filter(b => b.status === "Paid — Confirmed" || b.status === "paid").length;
}

function isLoyaltyDiscountEligible() {
  return getCompletedFullToursCount() >= 2;
}

function showToast(msg) {
  const el = document.getElementById("toast");
  if (!el) return;
  el.textContent = msg;
  el.classList.remove("hidden");
  clearTimeout(showToast._t);
  showToast._t = setTimeout(() => el.classList.add("hidden"), 3200);
}

function mapsUrl(query) {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;
}

function mapsEmbedUrl(query, mode = "m") {
  return `https://maps.google.com/maps?q=${encodeURIComponent(query)}&t=${mode}&z=13&ie=UTF8&iwloc=&output=embed`;
}

window.setMapMode = function (target, mode) {
  if (target === "region") {
    document.getElementById("regionMapIframe").src = mapsEmbedUrl(currentRegionQuery, mode);
    document.getElementById("regionRoadMapBtn").classList.toggle("active", mode === "m");
    document.getElementById("regionSatMapBtn").classList.toggle("active", mode === "k");
  } else {
    document.getElementById("spotMapIframe").src = mapsEmbedUrl(currentSpotQuery, mode);
    document.getElementById("spotRoadMapBtn").classList.toggle("active", mode === "m");
    document.getElementById("spotSatMapBtn").classList.toggle("active", mode === "k");
  }
};

function applyTheme(themeId) {
  document.body.dataset.theme = themeId || "home";
}

function getWishlistBtnHtml(spotId) {
  const saved = state.wishlist.includes(spotId);
  const dict = I18N[state.lang || "en"];
  return `<button type="button" class="btn-wish ${saved ? "saved" : ""}" onclick="toggleWishlist('${spotId}')">${saved ? dict.savedSpot : dict.saveSpot}</button>`;
}

/* =========================
   DATE OVERLAP HELPER
========================= */
function addDaysToDateStr(dateStr, daysToAdd) {
  const d = new Date(dateStr + "T00:00:00");
  d.setDate(d.getDate() + daysToAdd);
  return d.toISOString().slice(0, 10);
}

function checkBookingOverlap(newStart, newTotalDays, guideName, roomType) {
  const newEnd = addDaysToDateStr(newStart, Math.max(1, newTotalDays) - 1);
  return state.bookings.find(b => {
    if (b.status === "Rejected" || b.status === "cancelled" || b.status === "rejected") return false;
    const bStart = b.startDate;
    const bDays = Math.max(1, Number(b.totalDays || 1));
    const bEnd = addDaysToDateStr(bStart, bDays - 1);
    const datesOverlap = newStart <= bEnd && bStart <= newEnd;
    if (!datesOverlap) return false;

    const sameGuide = guideName && b.guide && b.guide.startsWith(guideName);
    const sameRoom = roomType && b.roomType === roomType;
    return sameGuide || sameRoom;
  });
}

/* =========================
   LANGUAGE SWITCHER (EN / KN)
========================= */
function applyLanguage() {
  const lang = state.lang || "en";
  const dict = I18N[lang] || I18N.en;
  document.querySelectorAll("[data-i18n]").forEach(el => {
    const key = el.dataset.i18n;
    if (dict[key]) el.textContent = dict[key];
  });
  const langBtn = document.getElementById("langToggleBtn");
  if (langBtn) langBtn.textContent = lang === "en" ? "ಕನ್ನಡ" : "English";
  renderRegionCards();
  if (currentRegionId && !document.getElementById("regionView").classList.contains("hidden")) {
    const r = REGIONS.find(x => x.id === currentRegionId);
    if (r) {
      document.getElementById("regionHeroTitle").textContent = lang === "kn" ? r.nameKn : r.name;
      document.getElementById("regionThemeChip").textContent = lang === "kn" ? r.themeLabelKn : r.themeLabel;
      document.getElementById("regionHeroDesc").textContent = lang === "kn" ? r.descriptionKn : r.description;
      const spots = SPOTS.filter(s => s.regionId === currentRegionId);
      document.getElementById("regionSpotsGrid").innerHTML = spots.map(renderSpotCard).join("");
    }
  }
}

document.getElementById("langToggleBtn")?.addEventListener("click", () => {
  state.lang = state.lang === "en" ? "kn" : "en";
  saveState();
  applyLanguage();
  showToast(state.lang === "kn" ? "ಕನ್ನಡ ಭಾಷೆ ಸಕ್ರಿಯವಾಗಿದೆ" : "Switched to English");
});

/* =========================
   AUTH (SUPABASE BACKEND — ADMIN ROLE SERVER-VERIFIED)
========================= */
function syncAuthPartnerFields() {
  const role = document.querySelector('input[name="authRole"]:checked')?.value || "traveler";
  const isSignupPartner = authMode === "signup" && (role === "guide" || role === "roomOwner");
  document.getElementById("partnerExtraGroup")?.classList.toggle("hidden", !isSignupPartner);
  document.getElementById("guideLangGroup")?.classList.toggle("hidden", !(isSignupPartner && role === "guide"));
  document.getElementById("roomPropertyGroup")?.classList.toggle("hidden", !(isSignupPartner && role === "roomOwner"));
}

document.querySelectorAll(".auth-tab").forEach(tab => {
  tab.addEventListener("click", () => {
    authMode = tab.dataset.authTab;
    document.querySelectorAll(".auth-tab").forEach(t => t.classList.toggle("active", t === tab));
    document.getElementById("authNameGroup")?.classList.toggle("hidden", authMode !== "signup");
    const submitBtn = document.getElementById("authSubmitBtn");
    if (submitBtn) {
      submitBtn.textContent = authMode === "signup" ? "Create Account & Continue" : "Sign In to Karnataka Tourism";
    }
    syncAuthPartnerFields();
  });
});

document.querySelectorAll('input[name="authRole"]').forEach(radio => {
  radio.addEventListener("change", syncAuthPartnerFields);
});

document.getElementById("authForm")?.addEventListener("submit", async e => {
  e.preventDefault();
  const selectedRole = document.querySelector('input[name="authRole"]:checked')?.value || "traveler";
  const email = document.getElementById("authEmail").value.trim().toLowerCase();
  const password = document.getElementById("authPassword").value;
  const nameInput = document.getElementById("authName").value.trim();
  const errEl = document.getElementById("authError");
  errEl.classList.add("hidden");

  if (!window.KarunaduBackend) {
    errEl.textContent = "Backend script (supabase-backend.js) is not loaded.";
    errEl.classList.remove("hidden");
    return;
  }

  let authResult;
  if (authMode === "signup") {
    const fullName = nameInput || email.split("@")[0] || "Traveler";
    authResult = await window.KarunaduBackend.signUpUser({
      email,
      password,
      fullName,
      role: selectedRole
    });
  } else {
    authResult = await window.KarunaduBackend.loginUser(email, password);
  }

  if (authResult.error) {
    errEl.textContent = authResult.error;
    errEl.classList.remove("hidden");
    return;
  }

  const user = authResult.user;
  const profile = user ? await window.KarunaduBackend.getUserProfile(user.id) : null;
  const serverRole = (profile && profile.role) || (user && user.user_metadata && user.user_metadata.role) || selectedRole;
  const userName = (profile && profile.full_name) || nameInput || email.split("@")[0] || "User";

  if (authMode === "signup" && (selectedRole === "guide" || selectedRole === "roomOwner")) {
    const regionId = document.getElementById("partnerRegion").value;
    const regionName = REGIONS.find(r => r.id === regionId)?.name || regionId;
    const detail = selectedRole === "guide"
      ? `Languages: ${document.getElementById("guideLangInput").value.trim() || "Not specified"}`
      : `Guest House: ${document.getElementById("roomPropertyInput").value.trim() || "Local Guest House"}`;
    const timestamp = new Date().toLocaleString();

    state.pendingMembers.unshift({
      id: "MEM-" + Date.now().toString().slice(-6),
      name: userName, email,
      role: selectedRole === "guide" ? "Local Guide" : "Guest House",
      region: regionName, detail,
      status: "Pending Verification", date: timestamp
    });

    state.notifications.unshift({
      id: "N-" + Date.now() + "-" + Math.floor(Math.random() * 1000),
      target: "Admin",
      text: `New ${selectedRole === "guide" ? "Local Guide" : "Guest House"} signup awaiting verification: ${userName} (${email}) • Region: ${regionName} • ${detail}`,
      time: timestamp
    });
  }

  state.user = { id: user ? user.id : null, name: userName, email, role: serverRole, isGuest: false };
  state.lastRole = serverRole;
  saveState();
  triggerWelcomeSplash(enterApp);
});

document.getElementById("guestContinueBtn")?.addEventListener("click", () => {
  state.user = { id: null, name: "Guest Traveler", email: "guest@karnatakatourism.in", role: "traveler", isGuest: true };
  state.lastRole = "traveler";
  saveState();
  triggerWelcomeSplash(enterApp);
});

async function logoutToLogin() {
  if (window.KarunaduBackend && state.user && !state.user.isGuest) {
    await window.KarunaduBackend.logoutUser();
  }
  state.user = null;
  saveState();
  applyTheme("home");
  document.body.dataset.role = "traveler";
  document.getElementById("appShell")?.classList.add("hidden");
  document.getElementById("authView")?.classList.remove("hidden");
}

document.getElementById("logoutBtn")?.addEventListener("click", logoutToLogin);
document.getElementById("switchRoleBtn")?.addEventListener("click", logoutToLogin);

document.getElementById("deleteAccountBtn")?.addEventListener("click", async () => {
  if (!state.user) return;
  const ok = confirm(`Clear local session for ${state.user.name} and sign out?`);
  if (!ok) return;
  await logoutToLogin();
  showToast("Local session cleared.");
});
 async function syncBookingsFromSupabase() {
  if (!window.KarunaduBackend || !state.user || state.user.isGuest) return;
  const { bookings, error } = await window.KarunaduBackend.getMyBookings();
  if (error || !Array.isArray(bookings)) return;

  // Map Supabase columns to the shape your UI expects
  state.bookings = bookings.map(b => {
    const total = Number(b.total_price_inr || 0);
    const guideShare = Math.round(total * 0.6);
    const roomShare = Math.round(total * 0.25);
    const devShare = total - guideShare - roomShare;

    const statusLabel =
      b.status === "paid"
        ? "Paid — Confirmed"
        : b.status === "approved"
        ? "Approved — Awaiting Payment"
        : b.status === "rejected" || b.status === "cancelled"
        ? "Rejected"
        : "Pending Admin Review";

    return {
      id: b.id,
      title: b.spot_name,
      regionName: b.spot_name,
      customerName: state.user.name,
      customerPhone: "",
      startDate: b.visit_date,
      totalDays: 1,
      people: b.guests || 1,
      roomCount: 1,
      extraDays: 0,
      guide: b.guide_name || "Assigned Guide",
      roomType: "Guest House Room",
      guideFee: guideShare,
      roomFee: roomShare,
      note: "",
      discount: 0,
      price: total,
      paymentStatus: b.status === "paid" ? "Paid" : "Unpaid",
      status: statusLabel,
      guideShare,
      roomShare,
      devShare,
      submittedAt: b.created_at ? new Date(b.created_at).toLocaleString() : ""
    };
  });

  saveState();
  updateHeaderBadges();
}
async function enterApp() {
  document.getElementById("authView")?.classList.add("hidden");
  document.getElementById("appShell")?.classList.remove("hidden");

  const role = state.user ? state.user.role : "traveler";
  document.body.dataset.role = role === "admin" ? "developer" : role;

  const isDev = isAdminUser();
  const isGuide = role === "guide";
  const isHost = role === "roomOwner";

  document.getElementById("openAdminBtn")?.classList.toggle("hidden", !isDev);
  document.getElementById("openGuideBtn")?.classList.toggle("hidden", !isGuide);
  document.getElementById("openRoomOwnerBtn")?.classList.toggle("hidden", !isHost);

  const roleLabel = isDev ? "Admin" : isGuide ? "Local Guide" : isHost ? "Guest House" : "Traveler";
  const bannerText = document.getElementById("roleBannerText");
  if (bannerText) bannerText.textContent = `Logged in as: ${roleLabel} (${state.user.name})`;
  const greeting = document.getElementById("userGreeting");
  if (greeting) greeting.textContent = `${roleLabel} • ${state.user.name}`;

  applyLanguage();
  await syncBookingsFromSupabase();
  updateHeaderBadges();
  showView("homeView");
}

function getVisibleReceipts() {
  const role = state.user ? state.user.role : "traveler";
  if (isAdminUser()) return state.bookings;
  const hiddenIds = (state.hiddenReceiptsByRole && state.hiddenReceiptsByRole[role]) || [];
  return state.bookings.filter(b => !hiddenIds.includes(b.id));
}

function updateHeaderBadges() {
  const wishEl = document.getElementById("wishlistCount");
  if (wishEl) wishEl.textContent = state.wishlist.length;
  const notifEl = document.getElementById("notifCount");
  if (notifEl) notifEl.textContent = getVisibleNotifications().length;
  const receiptCountEl = document.getElementById("receiptCount");
  if (receiptCountEl) receiptCountEl.textContent = getVisibleReceipts().length;

  const done = getCompletedFullToursCount();
  const chip = document.getElementById("loyaltyBannerChip");
  if (chip) {
    if (done >= 2) {
      chip.textContent = `🎉 Loyalty Unlocked: 30% OFF Active (${done} tours completed)`;
      chip.classList.add("unlocked");
    } else {
      chip.textContent = `Completed Tours: ${done}/2 (30% off 3rd tour)`;
      chip.classList.remove("unlocked");
    }
  }

  const pendingBookings = state.bookings.filter(b => b.status === "Pending Admin Review" || b.status === "pending").length;
  const pendingMembers = state.pendingMembers.filter(m => m.status === "Pending Verification").length;
  const totalPending = pendingBookings + pendingMembers;
  const adminBadge = document.getElementById("adminPendingBadge");
  if (adminBadge) {
    if (totalPending > 0 && isAdminUser()) {
      adminBadge.textContent = totalPending;
      adminBadge.classList.remove("hidden");
    } else {
      adminBadge.classList.add("hidden");
    }
  }
}

function showView(viewId) {
  ["homeView", "regionView", "spotDetailView"].forEach(id => {
    document.getElementById(id)?.classList.toggle("hidden", id !== viewId);
  });
  if (viewId === "homeView") applyTheme("home");
  window.scrollTo({ top: 0, behavior: "smooth" });
}

/* =========================
   HOME REGIONS & REGION VIEW
========================= */
function renderRegionCards() {
  const grid = document.getElementById("regionGrid");
  if (!grid) return;
  const isKn = state.lang === "kn";
  const dict = I18N[state.lang || "en"];
  grid.innerHTML = REGIONS.map(r => {
    const count = SPOTS.filter(s => s.regionId === r.id).length;
    return `
      <article class="region-card" onclick="openRegion('${r.id}')">
        <img src="${r.cover}" alt="${r.name}" loading="lazy" onerror="handleImgError(this)" />
        <div class="region-card-body">
          <div class="region-card-title">
            <h3>${isKn ? r.nameKn : r.name}</h3>
            <span class="price-tag">₹${r.basePrice} / ${dict.perPerson}</span>
          </div>
          <p class="muted">${isKn ? r.descriptionKn : r.description}</p>
          <span class="hint" style="margin-top:auto;">${count} spots • ${isKn ? r.themeLabelKn : r.themeLabel} →</span>
        </div>
      </article>
    `;
  }).join("");
}

window.openRegion = function (regionId) {
  const region = REGIONS.find(r => r.id === regionId);
  if (!region) return;
  currentRegionId = regionId;
  currentRegionQuery = region.mapQuery;
  applyTheme(region.id);
  const isKn = state.lang === "kn";

  const heroImg = document.getElementById("regionHeroImg");
  if (heroImg) {
    heroImg.dataset.tryIndex = 0;
    heroImg.onerror = () => handleImgError(heroImg);
    heroImg.src = region.cover;
  }

  document.getElementById("regionThemeChip").textContent = isKn ? region.themeLabelKn : region.themeLabel;
  document.getElementById("regionHeroTitle").textContent = isKn ? region.nameKn : region.name;
  document.getElementById("regionHeroDesc").textContent = isKn ? region.descriptionKn : region.description;

  const extUrl = mapsUrl(region.mapQuery);
  document.getElementById("regionMapLink").href = extUrl;
  document.getElementById("regionMapLinkSecondary").href = extUrl;
  document.getElementById("regionMapTitle").textContent = `${isKn ? region.nameKn : region.name} — Map`;
  setMapMode("region", "m");

  const spots = SPOTS.filter(s => s.regionId === regionId);
  document.getElementById("regionSpotsGrid").innerHTML = spots.map(renderSpotCard).join("");
  showView("regionView");
};

function navigateRegion(delta) {
  if (!currentRegionId) return;
  const idx = REGIONS.findIndex(r => r.id === currentRegionId);
  if (idx < 0) return;
  const nextIdx = (idx + delta + REGIONS.length) % REGIONS.length;
  openRegion(REGIONS[nextIdx].id);
}

document.getElementById("prevRegionBtn")?.addEventListener("click", () => navigateRegion(-1));
document.getElementById("nextRegionBtn")?.addEventListener("click", () => navigateRegion(1));

document.addEventListener("keydown", e => {
  const lb = document.getElementById("imageLightbox");
  const lbOpen = lb && !lb.classList.contains("hidden");
  if (lbOpen) {
    if (e.key === "ArrowRight") changeLightboxImage(1);
    if (e.key === "ArrowLeft") changeLightboxImage(-1);
    if (e.key === "Escape") lb.classList.add("hidden");
    return;
  }
  const rv = document.getElementById("regionView");
  const regionOpen = rv && !rv.classList.contains("hidden");
  if (!regionOpen) return;
  if (e.target.tagName === "INPUT" || e.target.tagName === "TEXTAREA") return;
  if (e.key === "ArrowRight") navigateRegion(1);
  if (e.key === "ArrowLeft") navigateRegion(-1);
});

function renderSpotCard(spot) {
  const idx = spotPhotoIndex[spot.id] || 0;
  const imgSrc = spot.images[idx] || FALLBACK_IMG;
  const altList = spot.images.join("||").replace(/'/g, "\\'");
  const dict = I18N[state.lang || "en"];

  return `
    <article class="spot-card">
      <div class="spot-img-wrap">
        <img
          src="${imgSrc}"
          alt="${spot.name}"
          loading="lazy"
          data-try-index="0"
          onerror="handleImgError(this, '${altList}')"
          onclick="openLightbox('${spot.id}', ${idx})"
        />
        <span class="spot-time-badge">${spot.time}</span>
        ${
          spot.images.length > 1
            ? `<div class="spot-photo-nav">
                <button type="button" onclick="cycleSpotPhoto('${spot.id}', -1)">◀</button>
                <button type="button" onclick="cycleSpotPhoto('${spot.id}', 1)">${idx + 1}/${spot.images.length} ▶</button>
               </div>`
            : ""
        }
      </div>
      <div class="spot-body">
        <h3>${spot.name}</h3>
        <p class="muted">${spot.desc}</p>
        <div class="spot-actions">
          <button type="button" class="btn-primary" onclick="openSpotDetail('${spot.id}', false)">${dict.btnDetails}</button>
          <button type="button" class="btn-accent" onclick="openSingleSpotBooking('${spot.id}')">₹${spot.singlePrice} / ${dict.perPerson}</button>
          <a class="btn-outline" href="${mapsUrl(spot.name + ' Karnataka')}" target="_blank" rel="noopener">Map ↗</a>
          ${getWishlistBtnHtml(spot.id)}
        </div>
      </div>
    </article>
  `;
}

window.cycleSpotPhoto = function (spotId, delta) {
  const spot = SPOTS.find(s => s.id === spotId);
  if (!spot || spot.images.length < 2) return;
  const cur = spotPhotoIndex[spotId] || 0;
  spotPhotoIndex[spotId] = (cur + delta + spot.images.length) % spot.images.length;
  if (!document.getElementById("regionView").classList.contains("hidden") && currentRegionId) {
    const spots = SPOTS.filter(s => s.regionId === currentRegionId);
    document.getElementById("regionSpotsGrid").innerHTML = spots.map(renderSpotCard).join("");
  }
};

/* =========================
   SPOT DETAIL VIEW
========================= */
window.openSpotDetail = function (spotId, isDirectSearch = false) {
  const spot = SPOTS.find(s => s.id === spotId);
  if (!spot) return;
  const region = REGIONS.find(r => r.id === spot.regionId);
  const dict = I18N[state.lang || "en"];
  currentRegionId = region.id;
  currentSpotQuery = `${spot.name} Karnataka`;
  applyTheme(region.id);

  const altList = spot.images.join("||").replace(/'/g, "\\'");

  document.getElementById("spotDetailContainer").innerHTML = `
    <div class="spot-detail-gallery">
      <img
        id="detailMainImg"
        class="spot-detail-main-img"
        src="${spot.images[0]}"
        alt="${spot.name}"
        data-try-index="0"
        onerror="handleImgError(this, '${altList}')"
        onclick="openLightbox('${spot.id}', 0)"
      />
      <div class="spot-thumb-strip">
        ${spot.images
          .map(
            (src, i) => `
          <img
            src="${src}"
            class="${i === 0 ? "active" : ""}"
            onerror="handleImgError(this)"
            onclick="selectDetailThumb('${spot.id}', '${src}', ${i}, this)"
          />
        `
          )
          .join("")}
      </div>
    </div>
    <div class="spot-detail-info">
      <button type="button" class="region-badge-btn" onclick="openRegion('${region.id}')" title="View all spots in ${region.name}">
        Region: ${state.lang === "kn" ? region.nameKn : region.name} →
      </button>
      <span class="price-tag" style="align-self:flex-start;">${spot.time}</span>
      <h1>${spot.name}</h1>
      <p>${spot.desc}</p>
      <div class="price-summary-box">
        <span>${dict.singleSpotTour}</span>
        <strong>₹${spot.singlePrice} / ${dict.perPerson}</strong>
      </div>
      <div class="spot-actions" style="margin-top:4px;">
        <button type="button" class="btn-accent" onclick="openSingleSpotBooking('${spot.id}')">${dict.btnBookSpot}</button>
        <a class="btn-outline" href="${mapsUrl(currentSpotQuery)}" target="_blank" rel="noopener">${dict.openGoogleMaps}</a>
        ${getWishlistBtnHtml(spot.id)}
      </div>
    </div>
  `;

  document.getElementById("spotMapTitle").textContent = `${spot.name} — Interactive Map`;
  document.getElementById("spotExternalMapLink").href = mapsUrl(currentSpotQuery);
  setMapMode("spot", "m");

  const relatedWrap = document.getElementById("spotRelatedWrapper");
  if (isDirectSearch) {
    relatedWrap.classList.add("hidden");
  } else {
    relatedWrap.classList.remove("hidden");
    document.getElementById("spotRegionHeading").textContent = `More in ${region.name}`;
    document.getElementById("openFullRegionFromSpotBtn").onclick = () => openRegion(region.id);
    const related = SPOTS.filter(s => s.regionId === region.id && s.id !== spot.id);
    document.getElementById("spotRelatedGrid").innerHTML = related.map(renderSpotCard).join("");
  }

  showView("spotDetailView");
};

window.selectDetailThumb = function (spotId, src, i, el) {
  const main = document.getElementById("detailMainImg");
  main.src = src;
  main.onclick = () => openLightbox(spotId, i);
  el.parentElement.querySelectorAll("img").forEach(t => t.classList.remove("active"));
  el.classList.add("active");
};

/* =========================
   SEARCH
========================= */
document.getElementById("searchForm")?.addEventListener("submit", e => {
  e.preventDefault();
  const q = document.getElementById("searchInput").value.trim().toLowerCase();
  if (!q) return;

  const spotMatch = SPOTS.find(s => s.name.toLowerCase().includes(q));
  if (spotMatch) {
    openSpotDetail(spotMatch.id, true);
    showToast(`Showing details for ${spotMatch.name}`);
    return;
  }
  const regionMatch = REGIONS.find(r => r.name.toLowerCase().includes(q) || r.nameKn.includes(q));
  if (regionMatch) {
    openRegion(regionMatch.id);
    showToast(`Showing all spots in ${regionMatch.name}`);
    return;
  }
  showToast(`No matching spot or region found for "${q}"`);
});

/* =========================
   WISHLIST
========================= */
window.toggleWishlist = function (spotId) {
  const i = state.wishlist.indexOf(spotId);
  if (i >= 0) {
    state.wishlist.splice(i, 1);
    showToast(state.lang === "kn" ? "ಇಷ್ಟಪಟ್ಟಿಯಿಂದ ತೆಗೆದುಹಾಕಲಾಗಿದೆ" : "Removed from wishlist");
  } else {
    state.wishlist.push(spotId);
    showToast(state.lang === "kn" ? "ಇಷ್ಟಪಟ್ಟಿಗೆ ಸೇರಿಸಲಾಗಿದೆ ♥" : "Saved to wishlist ♥");
  }
  saveState();

  if (!document.getElementById("regionView").classList.contains("hidden") && currentRegionId) {
    const spots = SPOTS.filter(s => s.regionId === currentRegionId);
    document.getElementById("regionSpotsGrid").innerHTML = spots.map(renderSpotCard).join("");
  }
  if (!document.getElementById("spotDetailView").classList.contains("hidden")) {
    const detailBtn = document.querySelector("#spotDetailContainer .btn-wish");
    if (detailBtn) {
      const saved = state.wishlist.includes(spotId);
      const dict = I18N[state.lang || "en"];
      detailBtn.classList.toggle("saved", saved);
      detailBtn.textContent = saved ? dict.savedSpot : dict.saveSpot;
    }
  }
};

function renderWishlist() {
  const box = document.getElementById("wishlistContainer");
  if (!box) return;
  if (state.wishlist.length === 0) {
    box.innerHTML = `<p class="muted">No saved spots yet.</p>`;
    return;
  }
  box.innerHTML = state.wishlist
    .map(id => SPOTS.find(s => s.id === id))
    .filter(Boolean)
    .map(
      s => `
      <div class="cart-item">
        <div>
          <strong>${s.name}</strong>
          <div class="hint">${s.time} • ₹${s.singlePrice} / person</div>
        </div>
        <div style="display:flex;gap:6px;">
          <button type="button" class="btn-primary" onclick="closeModal('wishlistModal'); openSpotDetail('${s.id}', true)">View</button>
          <button type="button" class="btn-outline" onclick="toggleWishlist('${s.id}'); renderWishlist();">Remove</button>
        </div>
      </div>
    `
    )
    .join("");
}

/* =========================
   4-STEP BOOKING FLOW (SAVES TO SUPABASE WHEN LOGGED IN)
========================= */
function renderGuideCards(region) {
  const container = document.getElementById("guideCardsList");
  if (!container) return;
  container.innerHTML = region.guides
    .map((g, idx) => {
      const isActive = selectedGuide && selectedGuide.name === g.name;
      return `
        <button
          type="button"
          class="select-card ${isActive ? "active" : ""} ${!g.available ? "disabled" : ""}"
          ${!g.available ? "disabled" : `onclick="selectGuide(${idx})"`}
        >
          <div class="select-card-head">
            <span>${g.name}</span>
            <span class="avail-dot ${g.available ? "avail-yes" : "avail-no"}">${g.available ? "Available" : "Unavailable"}</span>
          </div>
          <span class="hint">Languages: ${g.langs}</span>
          <span class="hint">${g.specialty}</span>
        </button>
      `;
    })
    .join("");
}

window.selectGuide = function (idx) {
  const region = REGIONS.find(r => r.id === bookingContext.regionId);
  if (!region) return;
  const g = region.guides[idx];
  if (!g || !g.available) return;
  selectedGuide = g;
  renderGuideCards(region);
  document.getElementById("roomStepBox")?.classList.remove("hidden");
  renderRoomCards(region);
  updateBookPricePreview();
};

function renderRoomCards(region) {
  const container = document.getElementById("roomCardsList");
  if (!container) return;
  const accepting = state.hostAcceptingBookings !== false;
  container.innerHTML = region.rooms
    .map((rm, idx) => {
      const isAvail = rm.available && accepting;
      const isActive = selectedRoom && selectedRoom.type === rm.type;
      return `
        <button
          type="button"
          class="select-card ${isActive ? "active" : ""} ${!isAvail ? "disabled" : ""}"
          ${!isAvail ? "disabled" : `onclick="selectRoom(${idx})"`}
        >
          <div class="select-card-head">
            <span>${rm.type}</span>
            <span class="avail-dot ${isAvail ? "avail-yes" : "avail-no"}">${isAvail ? "Available" : "Paused"}</span>
          </div>
          <span class="hint">${rm.capacity}</span>
          <strong style="font-size:0.86rem;color:var(--primary);">₹${rm.price} / room</strong>
        </button>
      `;
    })
    .join("");
}

window.selectRoom = function (idx) {
  const region = REGIONS.find(r => r.id === bookingContext.regionId);
  if (!region) return;
  const rm = region.rooms[idx];
  if (!rm || !rm.available) return;
  selectedRoom = rm;
  renderRoomCards(region);
  updateBookPricePreview();
};

function calcBookingPrice() {
  const people = Math.max(1, Number(document.getElementById("bookPeopleCount")?.value || 1));
  const roomCount = Math.max(1, Number(document.getElementById("bookRoomCount")?.value || 1));
  const extraDays = Math.max(0, Number(document.getElementById("bookExtraDays")?.value || 0));
  const extraFee = extraDays * EXTRA_DAY_GUIDE_FEE;
  const roomUnit = selectedRoom ? selectedRoom.price : 0;
  const roomTotal = roomUnit * roomCount;

  let perPersonBase = 400;
  let baseDays = 1;
  if (bookingContext.type === "spot") {
    const spot = SPOTS.find(s => s.id === bookingContext.spotId);
    perPersonBase = spot ? spot.singlePrice : 400;
    baseDays = 1;
  } else {
    const region = REGIONS.find(r => r.id === bookingContext.regionId);
    baseDays = Number(document.getElementById("bookDaysSelect")?.value || 1);
    const mult = baseDays === 1 ? 1 : baseDays === 2 ? 1.85 : baseDays === 3 ? 2.65 : 3.45;
    perPersonBase = Math.round((region ? region.basePrice : 1800) * mult);
  }

  const totalDays = baseDays + extraDays;
  const guideFeeTotal = perPersonBase * people + extraFee;
  const subtotal = guideFeeTotal + roomTotal;
  const hasLoyalty = isLoyaltyDiscountEligible();
  const discount = hasLoyalty ? Math.round(subtotal * 0.3) : 0;
  const grandTotal = subtotal - discount;

  return { perPersonBase, people, roomCount, extraDays, totalDays, extraFee, roomTotal, guideFeeTotal, subtotal, hasLoyalty, discount, grandTotal };
}

function updateBookPricePreview() {
  const p = calcBookingPrice();
  document.getElementById("loyaltyDiscountBox")?.classList.toggle("hidden", !p.hasLoyalty);
  const prev = document.getElementById("bookPricePreview");
  if (prev) prev.textContent = `₹${p.grandTotal}`;
  const parts = [`Local Guide/Tour: ₹${p.guideFeeTotal} (${p.people} ppl)`];
  if (p.roomTotal > 0 && selectedRoom) parts.push(`+ Guest House: ₹${p.roomTotal} (${p.roomCount} × ${selectedRoom.type})`);
  if (p.discount > 0) parts.push(`−₹${p.discount} (30% Loyalty Discount!)`);
  const brk = document.getElementById("priceBreakdownText");
  if (brk) brk.textContent = parts.join(" ");
}

function resetBookingSelections(region) {
  selectedGuide = null;
  selectedRoom = null;
  document.getElementById("bookPeopleCount").value = 1;
  document.getElementById("bookRoomCount").value = 1;
  document.getElementById("bookExtraDays").value = 0;
  document.getElementById("dateOverlapError")?.classList.add("hidden");
  document.getElementById("roomStepBox")?.classList.add("hidden");
  renderGuideCards(region);
  updateBookPricePreview();
}

function openRegionBooking() {
  const region = REGIONS.find(r => r.id === currentRegionId);
  if (!region) return;
  bookingContext = { type: "region", regionId: region.id, spotId: null };
  document.getElementById("bookingModalTitle").textContent = `Request Booking: ${region.name}`;
  document.getElementById("packageDaysGroup")?.classList.remove("hidden");
  document.getElementById("bookDaysSelect").disabled = false;
  resetBookingSelections(region);
  document.getElementById("bookingModal")?.classList.remove("hidden");
}

window.openSingleSpotBooking = function (spotId) {
  const spot = SPOTS.find(s => s.id === spotId);
  if (!spot) return;
  const region = REGIONS.find(r => r.id === spot.regionId);
  bookingContext = { type: "spot", regionId: region.id, spotId: spot.id };
  document.getElementById("bookingModalTitle").textContent = `Request Booking: ${spot.name} (1-Day Base)`;
  document.getElementById("bookDaysSelect").value = "1";
  document.getElementById("bookDaysSelect").disabled = true;
  document.getElementById("packageDaysGroup")?.classList.add("hidden");
  resetBookingSelections(region);
  document.getElementById("bookingModal")?.classList.remove("hidden");
};

document.getElementById("bookRegionBtn")?.addEventListener("click", openRegionBooking);
document.getElementById("bookPeopleCount")?.addEventListener("input", updateBookPricePreview);
document.getElementById("bookRoomCount")?.addEventListener("input", updateBookPricePreview);
document.getElementById("bookDaysSelect")?.addEventListener("change", updateBookPricePreview);
document.getElementById("bookExtraDays")?.addEventListener("input", updateBookPricePreview);

document.getElementById("bookingForm")?.addEventListener("submit", async e => {
  e.preventDefault();
  const errEl = document.getElementById("dateOverlapError");
  errEl.classList.add("hidden");

  if (!selectedGuide) {
    errEl.textContent = "Please choose an available Local Guide in Step 2.";
    errEl.classList.remove("hidden");
    return;
  }
  if (!selectedRoom) {
    errEl.textContent = "Please choose an available Guest House room in Step 3.";
    errEl.classList.remove("hidden");
    return;
  }

  const startDate = document.getElementById("bookStartDate").value;
  const p = calcBookingPrice();

  const overlap = checkBookingOverlap(startDate, p.totalDays, selectedGuide.name, selectedRoom.type);
  if (overlap) {
    errEl.textContent = `Date conflict: "${overlap.title}" already reserves ${selectedGuide.name} or ${selectedRoom.type} starting ${overlap.startDate}. Please pick different dates or another guide/room.`;
    errEl.classList.remove("hidden");
    return;
  }

  const region = REGIONS.find(r => r.id === bookingContext.regionId);
  const spot = bookingContext.spotId ? SPOTS.find(s => s.id === bookingContext.spotId) : null;
  const durationLabel = spot ? "1-Day Base" : `${document.getElementById("bookDaysSelect").value}-Day Package`;
  const title = spot ? `Spot: ${spot.name}` : `${region.name} (${durationLabel})`;
  const customerName = document.getElementById("bookCustomerName").value.trim();
  const timestamp = new Date().toLocaleString();

  let bookingId = "KT-" + Date.now().toString().slice(-6);
  if (window.KarunaduBackend && state.user && !state.user.isGuest) {
    const { booking, error } = await window.KarunaduBackend.createBooking({
      spotName: title,
      guideName: selectedGuide.name,
      visitDate: startDate,
      guests: p.people,
      totalPriceInr: p.grandTotal
    });
    if (error) {
      errEl.textContent = "Supabase booking error: " + error;
      errEl.classList.remove("hidden");
      return;
    }
    if (booking && booking.id) bookingId = booking.id;
  }

  state.bookings.unshift({
    id: bookingId,
    title, regionName: region.name, customerName,
    customerPhone: document.getElementById("bookCustomerPhone").value.trim(),
    startDate, totalDays: p.totalDays, people: p.people, roomCount: p.roomCount, extraDays: p.extraDays,
    guide: `${selectedGuide.name} (${selectedGuide.langs})`,
    roomType: `${selectedRoom.type}`,
    guideFee: p.guideFeeTotal, roomFee: p.roomTotal,
    note: document.getElementById("bookCustomNote").value.trim(),
    discount: p.discount, price: p.grandTotal,
    paymentStatus: "Unpaid", status: "Pending Admin Review",
    guideShare: Math.round(p.grandTotal * 0.6),
    roomShare: Math.round(p.grandTotal * 0.25),
    devShare: p.grandTotal - Math.round(p.grandTotal * 0.6) - Math.round(p.grandTotal * 0.25),
    submittedAt: timestamp
  });

  state.notifications.unshift({
    id: "N-" + Date.now() + "-" + Math.floor(Math.random() * 1000),
    target: "Admin",
    text: `New booking request: ${customerName} (${p.people} ppl, ${p.roomCount} room) • ${title} • Est. ₹${p.grandTotal}. Ready for Admin review.`,
    time: timestamp
  });

  saveState();
  closeModal("bookingModal");
  showToast(state.user && !state.user.isGuest ? "Booking saved to Supabase! Waiting for Admin approval." : "Request submitted! Waiting for Admin approval.");
});

/* =========================
   ADMIN APPROVE / REJECT / DYNAMIC UPI QR PAYMENT
========================= */
window.adminApproveAndSendBill = async function (id) {
  const b = state.bookings.find(x => x.id === id);
  if (!b) return;
  if (window.KarunaduBackend && String(id).includes("-")) {
    await window.KarunaduBackend.updateBookingStatus(id, "approved");
  }
  b.status = "Approved — Awaiting Payment";
  const timestamp = new Date().toLocaleString();
  state.notifications.unshift({
    id: "N-" + Date.now() + "-" + Math.floor(Math.random() * 1000),
    target: "Traveler",
    text: `Good news! Your booking for ${b.title} was approved. Open Receipts (🧾) to pay ₹${b.price}.`,
    time: timestamp
  });
  saveState();
  renderAdminDashboard();
  showToast(`Approved & bill sent to ${b.customerName}!`);
};

window.adminRejectBooking = async function (id) {
  const b = state.bookings.find(x => x.id === id);
  if (!b) return;
  if (window.KarunaduBackend && String(id).includes("-")) {
    await window.KarunaduBackend.updateBookingStatus(id, "rejected");
  }
  b.status = "Rejected";
  const timestamp = new Date().toLocaleString();
  state.notifications.unshift({
    id: "N-" + Date.now() + "-" + Math.floor(Math.random() * 1000),
    target: "Traveler",
    text: `Your booking request for ${b.title} was declined by Admin.`,
    time: timestamp
  });
  saveState();
  renderAdminDashboard();
  showToast("Booking request rejected.");
};

window.openPayModal = function (id) {
  const b = state.bookings.find(x => x.id === id);
  if (!b) return;
  activePayBookingId = id;
  document.getElementById("payBookingSummary").innerHTML = `
    <strong>${b.title}</strong> (${b.people} ppl • ${b.roomCount} room)<br/>
    <span class="hint">Local Guide Fee: ₹${b.guideFee} • Guest House Fee: ₹${b.roomFee}${b.discount ? ` • Discount: −₹${b.discount}` : ""}</span>
  `;
  document.getElementById("qrPayAmount").textContent = `₹${b.price}`;

  const upiString = `upi://pay?pa=karnatakatourism@upi&pn=${encodeURIComponent("Karnataka Tourism")}&am=${encodeURIComponent(b.price)}&cu=INR&tn=${encodeURIComponent("Booking " + b.id)}`;
  const qrImg = document.getElementById("dynamicQrImg");
  if (qrImg) {
    qrImg.src = `https://api.qrserver.com/v1/create-qr-code/?size=180x180&data=${encodeURIComponent(upiString)}`;
  }
  const deepLink = document.getElementById("upiDeepLink");
  if (deepLink) deepLink.href = upiString;

  document.getElementById("paymentModal")?.classList.remove("hidden");
};

document.getElementById("confirmPaymentBtn")?.addEventListener("click", async () => {
  const b = state.bookings.find(x => x.id === activePayBookingId);
  if (!b) return;
  const utr = document.getElementById("upiRefInput").value.trim() || "DEMO-" + Math.floor(100000 + Math.random() * 900000);
  const timestamp = new Date().toLocaleString();

  if (window.KarunaduBackend && String(b.id).includes("-")) {
    await window.KarunaduBackend.updateBookingStatus(b.id, "paid");
  }

  b.utr = utr;
  b.paidAt = timestamp;
  b.paymentStatus = "Paid";
  b.status = "Paid — Confirmed";

  state.notifications.unshift(
    { id: "N-" + Date.now() + "-1", target: "Admin", text: `Payment confirmed (₹${b.price}, UTR: ${utr}) for ${b.title} by ${b.customerName}. Receipts A & B generated.`, time: timestamp },
    { id: "N-" + Date.now() + "-2", target: "Local Guide", text: `Confirmed tour! ${b.title} on ${b.startDate} (${b.people} ppl) is PAID. Payout: ₹${b.guideShare}.`, time: timestamp },
    { id: "N-" + Date.now() + "-3", target: "Guest House", text: `Confirmed stay! ${b.roomCount} × ${b.roomType} in ${b.regionName} (${b.customerName}) is PAID.`, time: timestamp }
  );

  saveState();
  closeModal("paymentModal");
  renderReceipts();
  showToast("Payment successful! Your receipt is ready.");
});

/* =========================
   DELETE RECEIPTS & NOTIFICATIONS
========================= */
window.deleteReceipt = function (id) {
  const role = state.user ? state.user.role : "traveler";
  if (!confirm("Delete this receipt?")) return;

  if (isAdminUser()) {
    state.bookings = state.bookings.filter(b => b.id !== id);
  } else {
    if (!state.hiddenReceiptsByRole[role]) state.hiddenReceiptsByRole[role] = [];
    if (!state.hiddenReceiptsByRole[role].includes(id)) {
      state.hiddenReceiptsByRole[role].push(id);
    }
  }
  saveState();
  renderReceipts();
  if (isAdminUser()) renderAdminDashboard();
  showToast("Receipt deleted.");
};

document.getElementById("clearOldReceiptsBtn")?.addEventListener("click", () => {
  const role = state.user ? state.user.role : "traveler";
  const oldOnes = getVisibleReceipts().filter(b => b.status === "Paid — Confirmed" || b.status === "Rejected");
  if (!oldOnes.length) {
    showToast("No old completed or rejected receipts to clear.");
    return;
  }
  if (!confirm(`Clear ${oldOnes.length} old receipt(s)? Active pending/unpaid bills will stay safe.`)) return;

  const oldIds = oldOnes.map(b => b.id);
  if (isAdminUser()) {
    state.bookings = state.bookings.filter(b => !oldIds.includes(b.id));
  } else {
    if (!state.hiddenReceiptsByRole[role]) state.hiddenReceiptsByRole[role] = [];
    oldIds.forEach(id => {
      if (!state.hiddenReceiptsByRole[role].includes(id)) state.hiddenReceiptsByRole[role].push(id);
    });
  }
  saveState();
  renderReceipts();
  if (isAdminUser()) renderAdminDashboard();
  showToast("Old receipts cleared.");
});

window.deleteNotification = function (notifId) {
  state.notifications = state.notifications.filter(n => n.id !== notifId);
  saveState();
  renderNotifications();
  if (isAdminUser()) renderAdminDashboard();
  showToast("Notification deleted.");
};

function clearRoleNotifications() {
  const role = state.user ? state.user.role : "traveler";
  if (isAdminUser()) {
    state.notifications = [];
  } else {
    const targetName = role === "guide" ? "Local Guide" : role === "roomOwner" ? "Guest House" : "Traveler";
    state.notifications = state.notifications.filter(n => n.target !== targetName);
  }
  saveState();
  renderNotifications();
  if (isAdminUser()) renderAdminDashboard();
  showToast("Notifications cleared.");
}

document.getElementById("clearAllNotifsBtn")?.addEventListener("click", clearRoleNotifications);
document.getElementById("adminClearNotifsBtn")?.addEventListener("click", clearRoleNotifications);

/* =========================
   RECEIPTS & PORTALS
========================= */
function renderReceipts() {
  const box = document.getElementById("receiptListContainer");
  if (!box) return;
  const isDev = isAdminUser();
  const visible = getVisibleReceipts();

  if (!visible.length) {
    box.innerHTML = `<p class="muted">No bookings or receipts yet.</p>`;
    return;
  }

  box.innerHTML = visible
    .map(b => {
      const isPaid = b.paymentStatus === "Paid";
      const isAwaiting = b.status === "Approved — Awaiting Payment";
      const payBtnHtml = isAwaiting && !isDev
        ? `<button type="button" class="btn-accent" style="margin-top:6px;" onclick="openPayModal('${b.id}')">Pay ₹${b.price} Now</button>`
        : "";

      const receiptA = `
        <div class="receipt-card">
          <div class="receipt-head">
            <strong>Karnataka Tourism • ${isDev ? "Receipt A (Traveler Bill)" : "Booking Receipt"} #${String(b.id).slice(0, 10)}</strong>
            <div style="display:flex;gap:6px;align-items:center;">
              <span class="pay-badge ${isPaid ? "pay-paid" : isAwaiting ? "status-awaiting" : "pay-unpaid"}">${b.status}</span>
              <button type="button" class="btn-mini-del" onclick="deleteReceipt('${b.id}')" title="Delete receipt">Delete</button>
            </div>
          </div>
          <div><strong>Package/Trip:</strong> ${b.title} (${b.people} ppl)</div>
          <div class="hint">Local Guide Fee: ₹${b.guideFee} • Guest House Fee: ₹${b.roomFee} (${b.roomCount} × ${b.roomType})</div>
          ${b.discount ? `<div class="hint" style="color:var(--success);font-weight:700;">30% Loyalty Discount Applied (−₹${b.discount})</div>` : ""}
          <div><strong>Total ${isPaid ? "Paid" : "Due"}:</strong> ₹${b.price}</div>
          <div class="hint">Traveler: ${b.customerName} (${b.customerPhone}) • Check-in: ${b.startDate}</div>
          ${isPaid ? `<div class="hint">UTR: <code>${b.utr}</code> • Paid: ${b.paidAt}</div>` : ""}
          <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:4px;">
            ${payBtnHtml}
            ${isPaid ? `<button type="button" class="btn-outline" onclick="window.print()">🖨️ Print Receipt</button>` : ""}
          </div>
        </div>
      `;

      const receiptB = isDev && isPaid
        ? `
        <div class="receipt-card receipt-card-split">
          <div class="receipt-head">
            <strong>Receipt B (Admin Payout Split Sheet) #${String(b.id).slice(0, 10)}</strong>
            <span class="pay-badge pay-paid">Balanced</span>
          </div>
          <div class="hint">Incoming Total (from Receipt A): <strong>₹${b.price}</strong></div>
          <div>• Local Guide Payout (60%): <strong>₹${b.guideShare}</strong> — ${b.guide}</div>
          <div>• Guest House Payout (25%): <strong>₹${b.roomShare}</strong> — ${b.roomCount} × ${b.roomType}</div>
          <div>• Platform Balance (15%): <strong>₹${b.devShare}</strong></div>
        </div>
        `
        : "";

      return receiptA + receiptB;
    })
    .join("");
}

function getVisibleNotifications() {
  const role = state.user ? state.user.role : "traveler";
  return state.notifications.filter(n => {
    if (isAdminUser()) return true;
    if (role === "guide") return n.target === "Local Guide";
    if (role === "roomOwner") return n.target === "Guest House";
    return n.target === "Traveler";
  });
}

function renderNotifications() {
  const box = document.getElementById("notifModalList");
  if (!box) return;
  const list = getVisibleNotifications();
  box.innerHTML = list.length
    ? list
        .map(
          n => `
          <div class="admin-row" style="display:flex;justify-content:space-between;align-items:flex-start;gap:8px;">
            <div><strong>[${n.target}]</strong> ${n.text}<br/><span class="hint">${n.time}</span></div>
            <button type="button" class="btn-mini-del" onclick="deleteNotification('${n.id}')" title="Delete notification">✕</button>
          </div>
        `
        )
        .join("")
    : `<p class="muted">No notifications for your role yet.</p>`;
}

function renderGuidePanel() {
  const box = document.getElementById("guideBookingsList");
  if (!box) return;
  const visible = getVisibleReceipts();
  box.innerHTML = visible.length
    ? visible
        .map(b => {
          const pillCls = b.paymentStatus === "Paid" ? "status-approved" : b.status === "Rejected" ? "status-rejected" : "status-pending";
          return `
            <div class="admin-row">
              <div style="display:flex;justify-content:space-between;align-items:center;">
                <strong>${b.title} (${b.people} ppl)</strong>
                <span class="status-pill ${pillCls}">${b.status}</span>
              </div>
              <span class="hint">Traveler: ${b.customerName} (${b.customerPhone}) • Check-in: ${b.startDate}</span><br/>
              <span class="hint">Local Guide: ${b.guide} • Payout: ₹${b.guideShare}</span>
            </div>
          `;
        })
        .join("")
    : `<p class="muted">No assigned bookings yet.</p>`;
}

function renderRoomOwnerPanel() {
  const accepting = state.hostAcceptingBookings !== false;
  const btn = document.getElementById("toggleHostAvailBtn");
  const text = document.getElementById("hostAvailText");
  if (btn) {
    btn.textContent = accepting ? "Accepting Bookings" : "Paused";
    btn.className = accepting ? "btn-approve" : "btn-reject";
  }
  if (text) {
    text.textContent = accepting
      ? "Your guest house is visible to travelers and accepting new requests."
      : "Your guest house is paused. Travelers will not be able to request your rooms.";
  }

  const box = document.getElementById("roomOwnerBookingsList");
  if (!box) return;
  const visible = getVisibleReceipts();
  box.innerHTML = visible.length
    ? visible
        .map(b => `
          <div class="admin-row">
            <strong>${b.roomCount} × ${b.roomType}</strong> — ${b.regionName}
            <div class="hint">Guest: ${b.customerName} • Check-in: ${b.startDate} • Status: <strong>${b.status}</strong></div>
            <div class="hint">Guest House Payout (25%): <strong>₹${b.roomShare}</strong></div>
          </div>
        `)
        .join("")
    : `<p class="muted">No room requests yet.</p>`;
}

document.getElementById("toggleHostAvailBtn")?.addEventListener("click", () => {
  state.hostAcceptingBookings = !(state.hostAcceptingBookings !== false);
  saveState();
  renderRoomOwnerPanel();
  showToast(state.hostAcceptingBookings ? "Guest House is now Accepting Bookings." : "Guest House is now Paused.");
});

/* =========================
   ADMIN DASHBOARD (SERVER-VERIFIED ADMIN ONLY)
========================= */
window.updateMemberStatus = function (id, status) {
  const m = state.pendingMembers.find(x => x.id === id);
  if (!m) return;
  m.status = status;
  saveState();
  renderAdminDashboard();
  showToast(`${m.name} marked as ${status}.`);
};

function renderAdminDashboard() {
  const pending = state.bookings.filter(b => b.status === "Pending Admin Review" || b.status === "pending").length;
  const awaiting = state.bookings.filter(b => b.status === "Approved — Awaiting Payment" || b.status === "approved").length;
  const paid = state.bookings.filter(b => b.paymentStatus === "Paid" || b.status === "paid");

  const total = paid.reduce((s, b) => s + b.price, 0);
  const guide = paid.reduce((s, b) => s + b.guideShare, 0);
  const room = paid.reduce((s, b) => s + b.roomShare, 0);
  const dev = paid.reduce((s, b) => s + b.devShare, 0);

  document.getElementById("kpiVisits").textContent = state.visits || 1;
  document.getElementById("kpiStatusMix").textContent = `${pending} / ${awaiting} / ${paid.length}`;
  document.getElementById("kpiTotal").textContent = `₹${total}`;
  document.getElementById("kpiSplitLine").textContent = `₹${guide} • ₹${room} • ₹${dev}`;

  document.getElementById("adminBookingsList").innerHTML = state.bookings.length
    ? state.bookings
        .map(b => {
          const isPending = b.status === "Pending Admin Review" || b.status === "pending";
          const pillCls = b.paymentStatus === "Paid" ? "status-approved" : b.status === "Rejected" ? "status-rejected" : b.status === "Approved — Awaiting Payment" ? "status-awaiting" : "status-pending";
          return `
            <div class="admin-row">
              <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;">
                <strong>${b.customerName} (${b.people} ppl) — ₹${b.price}</strong>
                <div style="display:flex;gap:6px;align-items:center;">
                  <span class="status-pill ${pillCls}">${b.status}</span>
                  <button type="button" class="btn-mini-del" onclick="deleteReceipt('${b.id}')">Delete</button>
                </div>
              </div>
              <span class="hint">${b.title} • Check-in: ${b.startDate}</span><br/>
              <span class="hint">Local Guide: <strong>${b.guide}</strong> • Guest House: <strong>${b.roomCount} × ${b.roomType}</strong></span><br/>
              <span class="hint">Split → Local Guide: ₹${b.guideShare} | Guest House: ₹${b.roomShare} | Platform: ₹${b.devShare}</span>
              ${
                isPending
                  ? `<div class="admin-actions-row">
                      <button type="button" class="btn-approve" onclick="adminApproveAndSendBill('${b.id}')">✓ Approve &amp; Send Bill</button>
                      <button type="button" class="btn-reject" onclick="adminRejectBooking('${b.id}')">✕ Reject</button>
                    </div>`
                  : ""
              }
            </div>
          `;
        })
        .join("")
    : `<p class="muted">No booking requests yet.</p>`;

  document.getElementById("adminMembersList").innerHTML = state.pendingMembers.length
    ? state.pendingMembers
        .map(m => `
          <div class="admin-row">
            <div style="display:flex;justify-content:space-between;align-items:center;">
              <strong>${m.name} (${m.role})</strong>
              <span class="status-pill ${m.status === "Approved" ? "status-approved" : m.status === "Rejected" ? "status-rejected" : "status-pending"}">${m.status}</span>
            </div>
            <span class="hint">${m.email} • Region: ${m.region} • ${m.detail}</span>
            ${
              m.status === "Pending Verification"
                ? `<div class="admin-actions-row">
                    <button type="button" class="btn-approve" onclick="updateMemberStatus('${m.id}', 'Approved')">✓ Approve</button>
                    <button type="button" class="btn-reject" onclick="updateMemberStatus('${m.id}', 'Rejected')">✕ Reject</button>
                  </div>`
                : ""
            }
          </div>
        `)
        .join("")
    : `<p class="muted">No new Local Guide or Guest House signups waiting.</p>`;

  document.getElementById("adminNotifsList").innerHTML = state.notifications.length
    ? state.notifications
        .map(
          n => `
          <div class="admin-row" style="display:flex;justify-content:space-between;align-items:flex-start;gap:8px;">
            <div><strong>[${n.target}]</strong> ${n.text}<br/><span class="hint">${n.time}</span></div>
            <button type="button" class="btn-mini-del" onclick="deleteNotification('${n.id}')">✕</button>
          </div>
        `
        )
        .join("")
    : `<p class="muted">No notifications yet.</p>`;
}

/* =========================
   REVIEWS
========================= */
function renderReviews() {
  const grid = document.getElementById("reviewsGrid");
  const summary = document.getElementById("reviewSummaryText");
  if (!grid || !summary) return;
  const avg = state.reviews.length
    ? (state.reviews.reduce((s, r) => s + Number(r.rating), 0) / state.reviews.length).toFixed(1)
    : "0.0";
  summary.textContent = `${state.reviews.length} reviews • Average rating: ${avg} / 5`;

  grid.innerHTML = state.reviews
    .map(
      r => `
      <div class="review-card">
        <div style="display:flex;justify-content:space-between;align-items:center;">
          <strong>${r.name}</strong>
          <span class="stars">${"★".repeat(r.rating)}${"☆".repeat(5 - r.rating)}</span>
        </div>
        <span class="hint">${r.target} • ${r.date}</span>
        <p>${r.comment}</p>
      </div>
    `
    )
    .join("");
}

document.getElementById("reviewForm")?.addEventListener("submit", e => {
  e.preventDefault();
  state.reviews.unshift({
    name: document.getElementById("revName").value.trim(),
    rating: Number(document.getElementById("revRating").value),
    target: document.getElementById("revTarget").value.trim(),
    comment: document.getElementById("revComment").value.trim(),
    date: new Date().toISOString().slice(0, 10)
  });
  saveState();
  renderReviews();
  e.target.reset();
  closeModal("reviewModal");
  showToast("Thank you for your review!");
});

/* =========================
   IMAGE LIGHTBOX
========================= */
window.openLightbox = function (spotId, startIdx = 0) {
  const spot = SPOTS.find(s => s.id === spotId);
  if (!spot) return;
  lbState = { images: spot.images, index: startIdx, zoom: 1, title: spot.name };
  updateLightbox();
  document.getElementById("imageLightbox")?.classList.remove("hidden");
};

function updateLightbox() {
  const img = document.getElementById("lightboxImg");
  if (!img) return;
  img.src = lbState.images[lbState.index] || FALLBACK_IMG;
  img.style.transform = `scale(${lbState.zoom})`;
  document.getElementById("lightboxCaption").textContent = `${lbState.title} (${lbState.index + 1}/${lbState.images.length})`;
  document.getElementById("lbResetBtn").textContent = `${Math.round(lbState.zoom * 100)}%`;
}

function changeLightboxImage(delta) {
  if (!lbState.images || lbState.images.length === 0) return;
  lbState.index = (lbState.index + delta + lbState.images.length) % lbState.images.length;
  lbState.zoom = 1;
  updateLightbox();
}

document.getElementById("lbPrevBtn")?.addEventListener("click", e => { e.stopPropagation(); changeLightboxImage(-1); });
document.getElementById("lbNextBtn")?.addEventListener("click", e => { e.stopPropagation(); changeLightboxImage(1); });
document.getElementById("lbSidePrevBtn")?.addEventListener("click", e => { e.stopPropagation(); changeLightboxImage(-1); });
document.getElementById("lbSideNextBtn")?.addEventListener("click", e => { e.stopPropagation(); changeLightboxImage(1); });
document.getElementById("lbZoomInBtn")?.addEventListener("click", e => { e.stopPropagation(); lbState.zoom = Math.min(3.5, +(lbState.zoom + 0.25).toFixed(2)); updateLightbox(); });
document.getElementById("lbZoomOutBtn")?.addEventListener("click", e => { e.stopPropagation(); lbState.zoom = Math.max(0.5, +(lbState.zoom - 0.25).toFixed(2)); updateLightbox(); });
document.getElementById("lbResetBtn")?.addEventListener("click", e => { e.stopPropagation(); lbState.zoom = 1; updateLightbox(); });
document.getElementById("lbCloseBtn")?.addEventListener("click", e => { e.stopPropagation(); document.getElementById("imageLightbox")?.classList.add("hidden"); });
document.getElementById("lightboxStage")?.addEventListener("wheel", e => {
  e.preventDefault();
  lbState.zoom = e.deltaY < 0 ? Math.min(3.5, lbState.zoom + 0.15) : Math.max(0.5, lbState.zoom - 0.15);
  updateLightbox();
});

/* =========================
   MODALS & NAV
========================= */
window.closeModal = function (id) {
  document.getElementById(id)?.classList.add("hidden");
};
document.querySelectorAll("[data-close]").forEach(btn => {
  btn.addEventListener("click", () => closeModal(btn.dataset.close));
});

document.getElementById("goHomeBtn")?.addEventListener("click", () => showView("homeView"));
document.getElementById("backToHomeBtn")?.addEventListener("click", () => showView("homeView"));
document.getElementById("backFromSpotBtn")?.addEventListener("click", () => showView("homeView"));

document.getElementById("openReviewsNavBtn")?.addEventListener("click", () => {
  showView("homeView");
  setTimeout(() => document.getElementById("reviewsSection")?.scrollIntoView({ behavior: "smooth" }), 80);
});
document.getElementById("openReviewModalBtn")?.addEventListener("click", () => document.getElementById("reviewModal")?.classList.remove("hidden"));
document.getElementById("openReceiptsBtn")?.addEventListener("click", () => { renderReceipts(); document.getElementById("receiptModal")?.classList.remove("hidden"); });
document.getElementById("openNotifBtn")?.addEventListener("click", () => { renderNotifications(); document.getElementById("notifModal")?.classList.remove("hidden"); });
document.getElementById("openWishlistBtn")?.addEventListener("click", () => { renderWishlist(); document.getElementById("wishlistModal")?.classList.remove("hidden"); });
document.getElementById("openGuideBtn")?.addEventListener("click", () => { renderGuidePanel(); document.getElementById("guideModal")?.classList.remove("hidden"); });
document.getElementById("openRoomOwnerBtn")?.addEventListener("click", () => { renderRoomOwnerPanel(); document.getElementById("roomOwnerModal")?.classList.remove("hidden"); });
document.getElementById("openAdminBtn")?.addEventListener("click", async () => {
  if (!isAdminUser()) return;
  await syncBookingsFromSupabase();
  renderAdminDashboard();
  document.getElementById("adminModal")?.classList.remove("hidden");
});

/* =========================
   INIT
========================= */
if (state.user) {
  enterApp();
}