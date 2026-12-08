const castLast = document.getElementById("cast-last");
const castNext = document.getElementById("cast-next");
const castName = document.getElementById("cast-real-name");
const castRole = document.getElementById("cast-name");
const qoute = document.getElementById("cast-quote");
const castPhoto = document.getElementById("cast-photo");
const crewName = document.getElementById("crew-name");
const crewRole = document.getElementById("crew-role");
const crewLast = document.getElementById("crew-last");
const crewNext = document.getElementById("crew-next");
const crewPhoto = document.getElementById("crew-photo");
//CAST LIST\\
const castList = [
  {
    realName: "Kayden Boyde",
    character: "Percy Jackson",
    quote: "Look, I didn't want to be a half-blood.",
    photo: "../assets/images/actorfill34.png",
  },
  {
    realName: "Maya Lin",
    character: "Annabeth Chase",
    quote: "Even strength has to bow to wisdom sometimes.",
    photo: "../assets/images/actorfill34.png",
  },
  {
    realName: "Eli Vance",
    character: "Grover Underwood",
    quote: "I'm a satyr, not a goat! Well, technically half-goat.",
    photo: "../assets/images/actorfill34.png",
  },
  {
    realName: "Noah Mercer",
    character: "Luke Castellan",
    quote: "The gods don't care about us. They never have.",
    photo: "../assets/images/actorfill34.png",
  },
  {
    realName: "Chloe Sterling",
    character: "Clarisse La Rue",
    quote: "You're dead, new kid. Camp Half-Blood belongs to Ares.",
    photo: "../assets/images/actorfill34.png",
  },
  {
    realName: "Liam O'Connor",
    character: "Mr. Brunner / Chiron",
    quote: "What you learn from me is vitally important.",
    photo: "../assets/images/actorfill34.png",
  },
  {
    realName: "Ava Patel",
    character: "Sally Jackson",
    quote: "Hold fast to who you are, Percy, no matter what happens.",
    photo: "../assets/images/actorfill34.png",
  },
  {
    realName: "Lucas Bennett",
    character: "Mr. D (Dionysus)",
    quote: "Oh joy, another hero. Wake me when it's over.",
    photo: "../assets/images/actorfill34.png",
  },
  {
    realName: "Sofia Alvarez",
    character: "Silena Beauregard",
    quote: "Welcome to Camp Half-Blood—try not to get vaporized!",
    photo: "../assets/images/actorfill34.png",
  },
  {
    realName: "Ethan Brooks",
    character: "Poseidon",
    quote: "The sea does not like to be restrained.",
    photo: "../assets/images/actorfill34.png",
  },
  {
    realName: "Hannah Cho",
    character: "Mrs. Dodds / Alecto",
    quote: "Confess, honey, and you'll suffer less!",
    photo: "../assets/images/actorfill34.png",
  },
  {
    realName: "Owen Gallagher",
    character: "Gabe Ugliano",
    quote: "Where's my seven-layer dip, brain boy?",
    photo: "../assets/images/actorfill34.png",
  },
  {
    realName: "Zoe Kowalski",
    character: "Medusa (Auntie Em)",
    quote: "Look into my eyes—just for a second.",
    photo: "../assets/images/actorfill34.png",
  },
  {
    realName: "Caleb Thornton",
    character: "Ares",
    quote: "Nothing beats a good fight on an open highway.",
    photo: "../assets/images/actorfill34.png",
  },
  {
    realName: "Nora Lindqvist",
    character: "Thalia Grace",
    quote: "Run! I'll hold them off at the ridge!",
    photo: "../assets/images/actorfill34.png",
  },
  {
    realName: "Nathan Cross",
    character: "Hades",
    quote: "You think I want a war? My realm is crowded enough!",
    photo: "../assets/images/actorfill34.png",
  },
  {
    realName: "Grace Takahashi",
    character: "The Oracle",
    quote: "You shall go west, and face the god who has turned.",
    photo: "../assets/images/actorfill34.png",
  },
  {
    realName: "Mason Reid",
    character: "Charon",
    quote: "No drachmas, no boat ride across the Styx.",
    photo: "../assets/images/actorfill34.png",
  },
  {
    realName: "Lily Beaumont",
    character: "Katie Gardner",
    quote: "Stay off the strawberry fields unless you're helping harvest!",
    photo: "../assets/images/actorfill34.png",
  },
  {
    realName: "Jack Henderson",
    character: "The Minotaur",
    quote: "*Snorts furiously and charges through the rain*",
    photo: "../assets/images/actorfill34.png",
  },
  {
    realName: "Isla MacLeod",
    character: "Echidna",
    quote: "The Mother of Monsters always finds her prey.",
    photo: "../assets/images/actorfill34.png",
  },
  {
    realName: "Dylan Mercer",
    character: "Kronos (Voice)",
    quote: "Time is on my side, young demigod.",
    photo: "../assets/images/actorfill34.png",
  },
  {
    realName: "Ruby Singh",
    character: "Bianca (Ensemble)",
    quote: "Keep your shield up when you cross the creek!",
    photo: "../assets/images/actorfill34.png",
  },
  {
    realName: "Leo Zimmerman",
    character: "Charles Beckendorf",
    quote: "Forge is hot—who needs celestial bronze?",
    photo: "../assets/images/actorfill34.png",
  },
  {
    realName: "Clara Moreau",
    character: "Athena (Ensemble)",
    quote: "Strategy wins wars before a single blade is drawn.",
    photo: "../assets/images/actorfill34.png",
  },
  {
    realName: "Samir Haddad",
    character: "Hermes (Ensemble)",
    quote: "Every traveler needs a little luck on the open road.",
    photo: "../assets/images/actorfill34.png",
  },
  {
    realName: "Ella Navarro",
    character: "Bus Driver / Fury",
    quote: "Next stop: nowhere you want to be!",
    photo: "../assets/images/actorfill34.png",
  },
  {
    realName: "Toby Halvorsen",
    character: "Travis Stoll",
    quote: "Relax, it's only a minor prank—mostly harmless.",
    photo: "../assets/images/actorfill34.png",
  },
  {
    realName: "Finn Halvorsen",
    character: "Connor Stoll",
    quote: "Cabin Eleven welcomes everyone—watch your wallet.",
    photo: "../assets/images/actorfill34.png",
  },
  {
    realName: "Amara Okafor",
    character: "DJ Cerberus",
    quote: "Three heads, one beat, zero mercy at the gates!",
    photo: "../assets/images/actorfill34.png",
  },
  {
    realName: "Benji Morales",
    character: "Squirrel (New Jersey)",
    quote: "Don't mess with the wildlife in the Pine Barrens.",
    photo: "../assets/images/actorfill34.png",
  },
  {
    realName: "Sienna Fraser",
    character: "Camp Half-Blood Camper",
    quote: "Capture the Flag starts at sundown—pick a side!",
    photo: "../assets/images/actorfill34.png",
  },
  {
    realName: "Cole Campbell",
    character: "Ares Cabin Warrior",
    quote: "Nobody takes our banner without a fight.",
    photo: "../assets/images/actorfill34.png",
  },
  {
    realName: "Mila Novak",
    character: "Apollo Cabin Camper",
    quote: "Pass the ambrosia before the campfire sing-along!",
    photo: "../assets/images/actorfill34.png",
  },
  {
    realName: "Gavin Reyes",
    character: "Greyhound Passenger",
    quote: "Excuse me, why is that teenager holding a ballpoint pen?",
    photo: "../assets/images/actorfill34.png",
  },
  {
    realName: "Tessa Abbott",
    character: "Lotus Casino Host",
    quote: "Why ever leave when you can stay and play forever?",
    photo: "../assets/images/actorfill34.png",
  },
  {
    realName: "Jordan Kwan",
    character: "Newscaster",
    quote: "Breaking news: freak storms batter the East Coast tonight.",
    photo: "../assets/images/actorfill34.png",
  },
  {
    realName: "Hazel Donovan",
    character: "Underworld Soul",
    quote: "Careful where you step in the Fields of Asphodel.",
    photo: "../assets/images/actorfill34.png",
  },
  {
    realName: "Aiden Sinclair",
    character: "Zeus (Voice / Ensemble)",
    quote: "Return my master bolt by the summer solstice—or face war!",
    photo: "../assets/images/actorfill34.png",
  },
  {
    realName: "Paige McAllister",
    character: "Train Conductor",
    quote: "All aboard the westbound express to St. Louis!",
    photo: "../assets/images/actorfill34.png",
  },
];
//CREW LIST\\
const crewList = [
  {
    realName: "Dylan",
    role: "Stage Manager & Sound Op",
    photo: "../assets/images/actorfill34.png",
  },
  {
    realName: "Sarah Jenkins",
    role: "Assistant Stage Manager",
    photo: "../assets/images/actorfill34.png",
  },
  {
    realName: "Marcus Vance",
    role: "Lighting Designer & Board Op",
    photo: "../assets/images/actorfill34.png",
  },
  {
    realName: "Elena Rostova",
    role: "Head Set Carpenter",
    photo: "../assets/images/actorfill34.png",
  },
  {
    realName: "Toby Chen",
    role: "Mic Wrangler / A2 Audio",
    photo: "../assets/images/actorfill34.png",
  },
  {
    realName: "Maya Kowalski",
    role: "Props Master",
    photo: "../assets/images/actorfill34.png",
  },
  {
    realName: "Liam O'Sullivan",
    role: "Spotlight Operator",
    photo: "../assets/images/actorfill34.png",
  },
  {
    realName: "Chloe Patel",
    role: "Costume & Wardrobe Lead",
    photo: "../assets/images/actorfill34.png",
  },
  {
    realName: "Noah Takahashi",
    role: "Deck Chief / Fly Crew",
    photo: "../assets/images/actorfill34.png",
  },
  {
    realName: "Zoe Campbell",
    role: "Hair & Makeup Lead",
    photo: "../assets/images/actorfill34.png",
  },
  {
    realName: "Owen MacLeod",
    role: "Scenic Painter",
    photo: "../assets/images/actorfill34.png",
  },
  {
    realName: "Hannah Singh",
    role: "Front of House Manager",
    photo: "../assets/images/actorfill34.png",
  },
];
let castIndex = 0;
let crewIndex = 0;
//backwards logic\\
castLast.addEventListener("click", () => {
  castIndex = (castIndex - 1 + castList.length) % castList.length;
  updateCast();
});
crewLast.addEventListener("click", () => {
  crewIndex = (crewIndex - 1 + crewList.length) % crewList.length;
  updateCrew();
});
//foward logic\\
castNext.addEventListener("click", () => {
  castIndex = (castIndex + 1) % castList.length;
  updateCast();
});
crewNext.addEventListener("click", () => {
  crewIndex = (crewIndex + 1) % crewList.length;
  updateCrew();
});

function updateCast() {
  castName.textContent = castList[castIndex].realName;
  castRole.textContent = castList[castIndex].character;
  qoute.textContent = castList[castIndex].quote;
  castPhoto.src = castList[castIndex].photo;
}

function updateCrew() {
  crewName.textContent = crewList[crewIndex].realName;
  crewRole.textContent = crewList[crewIndex].role;
  crewPhoto.src = crewList[crewIndex].photo;
}
updateCast();
updateCrew();
