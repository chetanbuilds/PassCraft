const upper = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const lower = "abcdefghijklmnopqrstuvwxyz";
const number = "0123456789";
const symbol = "!@#$%^&*()_+[]{}<>?";

const uppercaseEl = document.getElementById("uppercase");
const lowercaseEl = document.getElementById("lowercase");
const symbolEl = document.getElementById("symbol");
const numberEl = document.getElementById("number");
const lengthEl = document.getElementById("length");
const pswEl = document.getElementById("psw");
const randomStatusEl = document.getElementById("random-status");
const strengthTextEl = document.getElementById("strength-text");
const strengthFillEl = document.getElementById("strength-fill");

const animalsWords = [
  "tiger", "panda", "otter", "falcon", "rabbit",
  "leopard", "koala", "dolphin", "wolf", "eagle",
  "zebra", "fox", "lion", "monkey", "whale",
  "bear", "kangaroo", "giraffe", "elephant", "cheetah",
  "hyena", "buffalo", "antelope", "raccoon", "squirrel",
  "deer", "horse", "donkey", "camel", "llama",
  "alpaca", "goat", "sheep", "pig", "cow",
  "chicken", "duck", "goose", "turkey", "peacock",
  "owl", "hawk", "parrot", "sparrow", "flamingo",
  "penguin", "seal", "shark", "octopus", "crab"
];

const foodsWords = [
  "pizza", "burger", "taco", "pasta", "mango",
  "apple", "cookie", "noodle", "carrot", "banana",
  "cheese", "pepper", "donut", "salad", "grapes",
  "sandwich", "fries", "steak", "chicken", "rice",
  "bread", "butter", "yogurt", "cereal", "pancake",
  "waffle", "soup", "sushi", "ramen", "dumpling",
  "meatball", "sausage", "bacon", "egg", "omelette",
  "cupcake", "brownie", "chocolate", "icecream", "milkshake",
  "smoothie", "juice", "coffee", "tea", "honey",
  "jam", "pickle", "ketchup", "mustard", "mayonnaise"
];


const natureWords = [
  "river", "forest", "sunset", "ocean", "mountain",
  "flower", "thunder", "breeze", "meadow", "desert",
  "valley", "rain", "waterfall", "island", "stone",
  "lake", "hill", "cliff", "canyon", "field",
  "jungle", "stream", "pond", "glacier", "reef",
  "beach", "shore", "tree", "branch", "leaf",
  "grass", "soil", "sand", "rock", "cave",
  "volcano", "geyser", "sky", "sun", "moon",
  "star", "rainbow", "horizon", "earth", "nature",
  "wild", "grove", "path", "trail", "wood"
];

const spaceWords = [
  "planet", "galaxy", "comet", "meteor", "orbit",
  "rocket", "cosmos", "nebula", "saturn", "venus",
  "eclipse", "star", "moon", "asteroid", "solar",
  "mars", "jupiter", "mercury", "uranus", "neptune",
  "pluto", "quasar", "pulsar", "cluster", "gravity",
  "telescope", "astronaut", "spaceship", "launch", "mission",
  "capsule", "station", "satellite", "universe", "vacuum",
  "radiation", "lightyear", "blackhole", "supernova", "constellation",
  "milkyway", "exoplanet", "orbiting", "dwarf", "asterism",
  "cosmic", "lunar", "stellar", "interstellar", "galactic"
];

const weatherWords = [
  "storm", "cloud", "sunny", "rainy", "windy",
  "snow", "frost", "lightning", "mist", "hail",
  "drizzle", "thunder", "breeze", "fog", "blizzard",
  "humidity", "temperature", "forecast", "climate", "season",
  "spring", "summer", "autumn", "winter", "heat",
  "cold", "freeze", "ice", "stormy", "overcast",
  "clear", "sunshine", "rainfall", "downpour", "gust",
  "tornado", "hurricane", "cyclone", "typhoon", "monsoon",
  "dew", "chill", "warm", "cool", "pressure",
  "barometer", "visibility", "cloudy", "partly", "severe"
];


const animalsEl = document.getElementById("animals");
const foodsEl = document.getElementById("foods");
const natureEl = document.getElementById("nature");
const spaceEl = document.getElementById("space");
const weatherEl = document.getElementById("weather");

const memuppercaseEl = document.getElementById("mem-uppercase");
const memsymbolEl = document.getElementById("mem-symbol");
const memnumberEl = document.getElementById("mem-number");
const mempswEl = document.getElementById("mempsw");
const memStatusEl = document.getElementById("mem-status");

function getRandomCharacter(characters) {
  const randomIndex = Math.floor(Math.random() * characters.length);
  return characters[randomIndex];
}

function capitalizeWord(word) {
  return word[0].toUpperCase() + word.slice(1);
}

function updatePasswordStrength(password) {
  let score = 0;

  if (password.length >= 8) score++;
  if (password.length >= 12) score++;
  if (/[A-Z]/.test(password)) score++;
  if (/[a-z]/.test(password)) score++;
  if (/[0-9]/.test(password)) score++;
  if (/[^A-Za-z0-9]/.test(password)) score++;

  let strengthText = "Weak";
  let strengthWidth = "25%";

  if (score <= 2) {
    strengthText = "Weak";
    strengthWidth = "25%";
  } else if (score <= 4) {
    strengthText = "Medium";
    strengthWidth = "60%";
  } else {
    strengthText = "Strong";
    strengthWidth = "100%";
  }

  strengthTextEl.textContent = strengthText;
  strengthFillEl.style.width = strengthWidth;
}

function generateRandomPassword() {
  let password = "";
  let characters = "";

  randomStatusEl.textContent = "";
  randomStatusEl.className = "status-text";

  if (uppercaseEl.checked) {
    characters += upper;
  }

  if (lowercaseEl.checked) {
    characters += lower;
  }

  if (symbolEl.checked) {
    characters += symbol;
  }

  if (numberEl.checked) {
    characters += number;
  }

  if (characters === "") {
    pswEl.textContent = "Please select at least one option.";
    strengthTextEl.textContent = "Not generated yet";
    strengthFillEl.style.width = "0%";
    return;
  }

  const passwordLength = Number(lengthEl.value);

  for (let i = 0; i < passwordLength; i++) {
    password += getRandomCharacter(characters);
  }

  pswEl.textContent = password;
  updatePasswordStrength(password);
}

async function copyPassword() {
  const passwordText = pswEl.textContent.trim();

  randomStatusEl.className = "status-text";

  if (
    passwordText === "" ||
    passwordText === "Please select at least one option."
  ) {
    randomStatusEl.textContent = "Nothing to copy yet.";
    randomStatusEl.classList.add("error");
    return;
  }

  try {
    await navigator.clipboard.writeText(passwordText);
    randomStatusEl.textContent = "Password copied to clipboard.";
    randomStatusEl.classList.add("success");
  } catch (error) {
    randomStatusEl.textContent = "Copy failed. Please try again.";
    randomStatusEl.classList.add("error");
  }
}

function generateMemorablePassword() {
  let memPassword = "";
  let selectedWordCount = 0;

  memStatusEl.textContent = "";
  memStatusEl.className = "status-text";

  if (animalsEl.checked) {
    let chosenWord =
      animalsWords[Math.floor(Math.random() * animalsWords.length)];
    if (memuppercaseEl.checked) {
      chosenWord = capitalizeWord(chosenWord);
    }
    memPassword += chosenWord;
    selectedWordCount++;
  }

  if (foodsEl.checked) {
    let chosenWord =
      foodsWords[Math.floor(Math.random() * foodsWords.length)];
    if (memuppercaseEl.checked) {
      chosenWord = capitalizeWord(chosenWord);
    }
    memPassword += chosenWord;
    selectedWordCount++;
  }

  if (natureEl.checked) {
    let chosenWord =
      natureWords[Math.floor(Math.random() * natureWords.length)];
    if (memuppercaseEl.checked) {
      chosenWord = capitalizeWord(chosenWord);
    }
    memPassword += chosenWord;
    selectedWordCount++;
  }

  if (spaceEl.checked) {
    let chosenWord =
      spaceWords[Math.floor(Math.random() * spaceWords.length)];
    if (memuppercaseEl.checked) {
      chosenWord = capitalizeWord(chosenWord);
    }
    memPassword += chosenWord;
    selectedWordCount++;
  }

  if (weatherEl.checked) {
    let chosenWord =
      weatherWords[Math.floor(Math.random() * weatherWords.length)];
    if (memuppercaseEl.checked) {
      chosenWord = capitalizeWord(chosenWord);
    }
    memPassword += chosenWord;
    selectedWordCount++;
  }

  if (selectedWordCount < 2) {
    mempswEl.textContent = "Choose at least two word categories.";
    return;
  }

  if (memsymbolEl.checked) {
    memPassword += getRandomCharacter(symbol);
  }

  if (memnumberEl.checked) {
    for (let i = 0; i < 3; i++) {
      memPassword += getRandomCharacter(number);
    }
  }

  mempswEl.textContent = memPassword;
}

async function memcopyPassword() {
  const memPasswordText = mempswEl.textContent.trim();

  memStatusEl.className = "status-text";

  if (
    memPasswordText === "" ||
    memPasswordText === "Choose at least two word categories."
  ) {
    memStatusEl.textContent = "Nothing to copy yet.";
    memStatusEl.classList.add("error");
    return;
  }

  try {
    await navigator.clipboard.writeText(memPasswordText);
    memStatusEl.textContent = "Password copied to clipboard.";
    memStatusEl.classList.add("success");
  } catch (error) {
    memStatusEl.textContent = "Copy failed. Please try again.";
    memStatusEl.classList.add("error");
  }
}