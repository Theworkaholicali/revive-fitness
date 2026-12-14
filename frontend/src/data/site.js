export const SITE = {
  name: "Revive Fitness",
  address:
    "1st Floor, Ugam Complex, Plot 51, Jairam Tukaram Tandel Marg, Sector 40, Seawoods West, Navi Mumbai, Maharashtra 400706",
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=" +
    encodeURIComponent(
      "Revive Fitness, Ugam Complex, Plot 51, Jairam Tukaram Tandel Marg, Sector 40, Seawoods West, Navi Mumbai, Maharashtra 400706",
    ),
  instagram: "https://instagram.com/revivefitness_1",
  mgmtInstagram: "https://instagram.com/just_like_dev",
  mgmtName: "Devdas Shiravle",
  phoneDisplay: "+91 83699 44765",
  phoneTel: "tel:+918369944765",
  whatsappNumber: "918369944765",
  mgmtPhoneDisplay: "+91 90043 63462",
  mgmtPhoneTel: "tel:+919004363462",
  mgmtWhatsappNumber: "919004363462",
};

export const LANGS = [
  { code: "en", short: "EN", label: "English" },
  { code: "hi", short: "हिं", label: "हिन्दी" },
  { code: "mr", short: "मरा", label: "मराठी" },
];

const MESSAGES = {
  gym: {
    en: "Hi Revive Fitness, I saw your website and I want to know more about membership plans. Could you share the details and the best time to visit?",
    hi: "नमस्ते Revive Fitness, मैंने आपकी वेबसाइट देखी। मैं मेंबरशिप प्लान के बारे में जानना चाहता/चाहती हूँ। कृपया डिटेल्स और विज़िट करने का सही समय बताइए।",
    mr: "नमस्कार Revive Fitness, मी तुमची वेबसाइट पाहिली. मला मेंबरशिप प्लॅनबद्दल माहिती हवी आहे. कृपया तपशील आणि भेट देण्याची योग्य वेळ सांगा.",
  },
  mgmt: {
    en: "Hi Devdas sir, I saw your website and I would like to talk about personal training. Please let me know when we can connect.",
    hi: "नमस्ते देवदास सर, मैंने आपकी वेबसाइट देखी। मैं पर्सनल ट्रेनिंग के बारे में बात करना चाहता/चाहती हूँ। कृपया बताइए कब बात हो सकती है।",
    mr: "नमस्कार देवदास सर, मी तुमची वेबसाइट पाहिली. मला पर्सनल ट्रेनिंगबद्दल बोलायचं आहे. कृपया कधी बोलता येईल ते सांगा.",
  },
};

export function contactMessage(kind, lang) {
  const pack = MESSAGES[kind] || MESSAGES.gym;
  return pack[lang] || pack.en;
}

export function whatsappUrl(kind, lang) {
  const num = kind === "mgmt" ? SITE.mgmtWhatsappNumber : SITE.whatsappNumber;
  return `https://wa.me/${num}?text=${encodeURIComponent(contactMessage(kind, lang))}`;
}

export function whatsappHeroUrl(lang) {
  return `https://wa.me/${SITE.mgmtWhatsappNumber}?text=${encodeURIComponent(contactMessage("gym", lang))}`;
}

export const GYM_IMAGES = {
  floorOne: { base: "/assets/img/gym-floor-one", w: 4096, h: 2253 },
  floorTwo: { base: "/assets/img/gym-floor-two", w: 4096, h: 2283 },
  legs: { base: "/assets/img/legs-machines", w: 4096, h: 2260 },
  dumbbell: { base: "/assets/img/dumbbell-rack", w: 3461, h: 4096 },
  cardio: { base: "/assets/img/cardio-area", w: 4096, h: 2283 },
  mid: { base: "/assets/img/gym-floor-mid", w: 3063, h: 4096 },
  turf: { base: "/assets/img/crossfit-turf", w: 2378, h: 4096 },
  squat: { base: "/assets/img/squat-rack", w: 3287, h: 4096 },
  cable: { base: "/assets/img/cable-smith", w: 3168, h: 4096 },
  hackSquat: { base: "/assets/img/hack-squat", w: 1146, h: 1200, widths: [640, 1200] },
  latRaise: { base: "/assets/img/seated-lateral-raise", w: 1200, h: 971, widths: [640, 1200] },
  logo: "/assets/img/logo.webp",
};

export const ZONES = [
  { id: "floorOne", img: "floorOne" },
  { id: "strength", img: "squat", alt: "Power rack and squat station on the strength floor at Revive Fitness" },
  { id: "turf", img: "turf", alt: "Indoor artificial turf strip with battle ropes and pull-up bars at Revive Fitness" },
  { id: "cardio", img: "cardio", alt: "Spin bikes and elliptical trainers beside large windows at Revive Fitness" },
  { id: "legs", img: "legs", alt: "Leg press and lower-body machines on the strength floor at Revive Fitness" },
  { id: "dumbbell", img: "dumbbell", alt: "Dumbbell racks and flat benches in the free weights area at Revive Fitness" },
  { id: "mid", img: "mid", alt: "Middle of the main floor with plate-loaded machines at Revive Fitness" },
  { id: "cable", img: "cable", alt: "Cable crossover and smith machine station at Revive Fitness" },
  { id: "floorTwo", img: "floorTwo", alt: "Wide view across the second half of the main gym floor at Revive Fitness" },
  { id: "hackSquat", img: "hackSquat", isNew: true },
  { id: "latRaise", img: "latRaise", isNew: true },
];

export const REVIEWS = [
  {
    text: "The gym is very spacious the equipments are very nice the trainers will help you throughout join revive fitness to achieve your fitness goals.",
    name: "Bhavik Basantani",
  },
  {
    text: "Revive Fitness has got all the top-notch equipment and facilities - state-of-the-art cardio machines, weights, and a spacious workout area. The place is clean and well-maintained, making it a great environment to sweat it out.\nYash sir as a manager and, the personal trainer, is the cherry on top! He's super knowledgeable, patient, and really pushes you to give your best. He tailors the workout plan to your needs and is always there to support and motivate you. Highly recommend!",
    name: "Lovi Ferns",
  },
  {
    text: "Nice gym! All the equipments are quite new. They listened to us and installed 2 new air conditioners to cool down in the hot and humid summers of Navi Mumbai, affordable subscription is another highlight, special thanks to Dev sir",
    name: "Saurabh Thakur",
  },
  {
    text: "One of the best and budget-friendly gyms in Navi Mumbai. I have been going here for almost a year, and I can say that the people are supportive and the coaches are friendly. Our coach, Rani ma'am, has helped us a lot. Overall, it's my favourite gym.",
    name: "Aarez Mirjankar",
  },
  {
    text: "I’ve been going to this gym for about 6 weeks now and I’m really happy with the experience. The staff is super cooperative and know what they’re doing. The vibe is always positive and motivating, which really helps on tough days. They’ve got a wide range of machines, so you’re never limited in your workouts. Also, it’s nice that there are female staff members too, makes the environment more comfortable and welcoming for everyone. Definitely recommend checking it out!",
    name: "Prajwal Jha",
  },
];
