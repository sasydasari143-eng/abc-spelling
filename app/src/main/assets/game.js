"use strict";

const alphabet = [
    ["Apple","🍎"], ["Ball","⚽"], ["Cat","🐱"], ["Dog","🐶"], ["Elephant","🐘"],
    ["Fish","🐟"], ["Grapes","🍇"], ["Hat","🎩"], ["Ice cream","🍦"], ["Juice","🧃"],
    ["Kite","🪁"], ["Lion","🦁"], ["Monkey","🐒"], ["Nest","🪺"], ["Orange","🍊"],
    ["Penguin","🐧"], ["Queen","👸"], ["Rabbit","🐰"], ["Sun","☀️"], ["Tiger","🐯"],
    ["Umbrella","☂️"], ["Violin","🎻"], ["Watermelon","🍉"], ["Xylophone","🎶"], ["Yo-yo","🪀"], ["Zebra","🦓"]
];
const animalWords = [
    ["Cat", "🐱"],
    ["Dog", "🐶"],
    ["Rabbit", "🐰"],
    ["Mouse", "🐭"],
    ["Hamster", "🐹"],
    ["Guinea Pig", ""],
    ["Goldfish", "🐠"],
    ["Parrot", "🦜"],
    ["Pigeon", "🕊️"],
    ["Sparrow", ""],
    ["Cow", "🐄"],
    ["Buffalo", "🐃"],
    ["Goat", "🐐"],
    ["Sheep", "🐑"],
    ["Horse", "🐴"],
    ["Donkey", "🫏"],
    ["Pig", "🐷"],
    ["Hen", "🐔"],
    ["Duck", "🦆"],
    ["Goose", "🪿"],
    ["Lion", "🦁"],
    ["Tiger", "🐯"],
    ["Elephant", "🐘"],
    ["Giraffe", "🦒"],
    ["Zebra", "🦓"],
    ["Monkey", "🐵"],
    ["Bear", "🐻"],
    ["Panda", "🐼"],
    ["Kangaroo", "🦘"],
    ["Hippopotamus", "🦛"],
    ["Fox", "🦊"],
    ["Wolf", "🐺"],
    ["Deer", "🦌"],
    ["Leopard", "🐆"],
    ["Cheetah", ""],
    ["Jackal", ""],
    ["Hyena", ""],
    ["Rhinoceros", "🦏"],
    ["Camel", "🐪"],
    ["Squirrel", "🐿️"],
    ["Crow", ""],
    ["Owl", "🦉"],
    ["Eagle", "🦅"],
    ["Peacock", "🦚"],
    ["Turkey", "🦃"],
    ["Crane", ""],
    ["Swan", "🦢"],
    ["Flamingo", "🦩"],
    ["Ostrich", ""],
    ["Penguin", "🐧"],
    ["Frog", "🐸"],
    ["Toad", ""],
    ["Turtle", "🐢"],
    ["Crocodile", "🐊"],
    ["Crab", "🦀"],
    ["Lobster", "🦞"],
    ["Shrimp", "🦐"],
    ["Shark", "🦈"],
    ["Dolphin", "🐬"],
    ["Whale", "🐳"],
    ["Ant", "🐜"],
    ["Bee", "🐝"],
    ["Fly", "🪰"],
    ["Moth", ""],
    ["Wasp", ""],
    ["Beetle", "🪲"],
    ["Butterfly", "🦋"],
    ["Dragonfly", ""],
    ["Ladybird", "🐞"],
    ["Grasshopper", "🦗"],
    ["Snake", "🐍"],
    ["Lizard", "🦎"],
    ["Gecko", ""],
    ["Iguana", ""],
    ["Tortoise", ""],
    ["Alligator", ""],
    ["Chameleon", ""],
    ["Snail", "🐌"],
    ["Slug", ""],
    ["Earthworm", "🪱"],
    ["Bat", "🦇"],
    ["Rat", "🐀"],
    ["Otter", "🦦"],
    ["Seal", "🦭"],
    ["Walrus", ""],
    ["Sloth", "🦥"],
    ["Koala", "🐨"],
    ["Raccoon", "🦝"],
    ["Skunk", "🦨"],
    ["Zebu", ""],
    ["Octopus", "🐙"],
    ["Squid", "🦑"],
    ["Jellyfish", "🪼"],
    ["Starfish", ""],
    ["Seahorse", ""],
    ["Eel", ""],
    ["Tuna", ""],
    ["Salmon", ""],
    ["Clownfish", ""],
    ["Stingray", ""],
    ["Yak", ""],
    ["Llama", "🦙"],
    ["Alpaca", ""],
    ["Moose", ""],
    ["Elk", ""],
    ["Bison", "🦬"],
    ["Ibex", ""],
    ["Tapir", ""],
    ["Boar", "🐗"],
    ["Porcupine", ""],
    ["Gorilla", "🦍"],
    ["Chimpanzee", ""],
    ["Orangutan", "🦧"],
    ["Gibbon", ""],
    ["Baboon", ""],
    ["Macaque", ""],
    ["Lemur", ""],
    ["Langur", ""],
    ["Mongoose", ""],
    ["Pangolin", ""],
    ["Hedgehog", "🦔"],
    ["Mole", ""],
    ["Shrew", ""],
    ["Weasel", ""],
    ["Badger", ""],
    ["Beaver", "🦫"],
    ["Meerkat", ""],
    ["Chipmunk", ""],
    ["Armadillo", ""],
    ["Aardvark", ""],
    ["Gazelle", ""],
    ["Impala", ""],
    ["Okapi", ""],
    ["Wildebeest", ""],
    ["Warthog", ""],
    ["Serval", ""],
    ["Caracal", ""],
    ["Lynx", ""],
    ["Cougar", ""],
    ["Jaguar", ""],
    ["Platypus", ""],
    ["Echidna", ""],
    ["Wombat", ""],
    ["Wallaby", ""],
    ["Quokka", ""],
    ["Opossum", ""],
    ["Capybara", ""],
    ["Dingo", ""],
    ["Jerboa", ""],
    ["Musk Ox", ""],
    ["Robin", ""],
    ["Myna", ""],
    ["Magpie", ""],
    ["Raven", ""],
    ["Kingfisher", ""],
    ["Woodpecker", ""],
    ["Swallow", ""],
    ["Cuckoo", ""],
    ["Hoopoe", ""],
    ["Hornbill", ""],
    ["Pelican", ""],
    ["Heron", ""],
    ["Stork", ""],
    ["Egret", ""],
    ["Gull", ""],
    ["Cormorant", ""],
    ["Falcon", ""],
    ["Hawk", ""],
    ["Kite", ""],
    ["Vulture", ""],
    ["Emu", ""],
    ["Kiwi", ""],
    ["Cassowary", ""],
    ["Toucan", ""],
    ["Cockatoo", ""],
    ["Cobra", ""],
    ["Python", ""],
    ["Viper", ""],
    ["Anaconda", ""],
    ["Komodo Dragon", ""],
    ["Mosquito", "🦟"],
    ["Termite", ""],
    ["Firefly", ""],
    ["Cricket", ""],
    ["Cockroach", "🪳"],
    ["Mantis", ""],
    ["Spider", "🕷️"],
    ["Scorpion", "🦂"],
    ["Centipede", ""],
    ["Millipede", ""],
    ["Catfish", ""],
    ["Swordfish", ""],
    ["Pufferfish", "🐡"],
    ["Lionfish", ""],
    ["Guppy", ""],
    ["Trout", ""],
    ["Carp", ""],
    ["Tilapia", ""],
    ["Clam", ""],
    ["Oyster", "🦪"]
];

const lettersOf = word => word.toUpperCase().replace(/[^A-Z]/g, "");
const animalNames = new Set([
    ...animalWords.map(([word]) => word),
    "Fish", "Ox", "Ape", "Cod", "Cub", "Pup", "Dove", "Worm", "Calf",
    "Foal", "Lamb", "Pony", "Hare", "Chick", "Bunny", "Puppy", "Kitty"
]);
const familiarWords = new Set(everydayWords.map(([word]) => word));
const animals = [
    ...everydayWords,
    ...animalWords.filter(([word]) => !familiarWords.has(word))
].sort(([a], [b]) => lettersOf(a).length - lettersOf(b).length);

const colors = [
    ["Red", "#e22b32"], ["Blue", "#2264df"], ["Pink", "#f487b9"],
    ["Black", "#161616"], ["Green", "#229547"], ["White", "#ffffff"],
    ["Brown", "#875035"], ["Orange", "#f88318"], ["Yellow", "#ffe035"],
    ["Purple", "#8246ba"], ["Grey", "#808080"], ["Gold", "#daa520"],
    ["Silver", "#c0c0c0"], ["Violet", "#8a38d9"], ["Beige", "#e8d9b5"],
    ["Cream", "#fff0bf"], ["Teal", "#008080"], ["Maroon", "#800020"],
    ["Indigo", "#403080"], ["Turquoise", "#36cfc3"]
];
const spellingDecks = {animals, colors};

const game = document.querySelector("#game");
const toy = document.querySelector("#toy");
const toyMessage = document.querySelector("#toy-message");
const homeButton = document.querySelector("#home-button");
const menuButton = document.querySelector("#menu-button");
const options = document.querySelector("#options");
const guides = {
    boy: {name: "Bolt", greeting: "Hi! I'm Bolt. Pick a game!", pitch: 1.05},
    girl: {name: "Poppy", greeting: "Hi! I'm Poppy. Pick a game!", pitch: 1.3}
};
let player;
try { player = localStorage.getItem("toy-player"); } catch (_) {}
if (!Object.prototype.hasOwnProperty.call(guides, player)) player = "";
let lastPrompt = "";
let run;
let speechTimer;
const smallNumbers = ["", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine",
    "ten", "eleven", "twelve", "thirteen", "fourteen", "fifteen", "sixteen", "seventeen", "eighteen", "nineteen"];
const tens = ["", "", "twenty", "thirty", "forty", "fifty", "sixty", "seventy", "eighty", "ninety"];
function numberWord(value) {
    if (value === 100) return "one hundred";
    if (value < 20) return smallNumbers[value];
    return tens[Math.floor(value / 10)] + (value % 10 ? "-" + smallNumbers[value % 10] : "");
}
const numbers = Array.from({length: 100}, (_, index) => numberWord(index + 1));
const numberModes = {learn: "Learn", match: "Match", build: "Build word"};
let numberMode = "learn";
let mode = player ? "home" : "player";

const spellOut = word => [...lettersOf(word)].join("|");
const spaced = word => word.toUpperCase().split(/([ -])/).map(part =>
    /^[A-Z]+$/.test(part) ? [...part].join(" ") : part === "-" ? " - " : "   ").join("");
function pauseVoice() {
    clearTimeout(speechTimer);
    toy.classList.remove("talking");
    if (window.AppVoice) AppVoice.stop();
    else window.speechSynthesis?.cancel();
}
function speak(key) {
    const [type, id] = key.split("-");
    const index = Number(id);
    const letter = String.fromCharCode(65 + index);
    const word = alphabet[index]?.[0];
    const animal = animals[index]?.[0];
    const number = numbers[index];
    const color = colors[index]?.[0];
    const phrases = {
        prompt: letter + " for…",
        good: "Good! " + letter + " for " + word + "!",
        spell: word && spellOut(word) + "|" + word,
        name: animal,
        number,
        numberSpell: number && spellOut(number) + "|" + number,
        numberGood: number && "Good!|" + spellOut(number) + "|" + number,
        animal: animal && "Good!|" + spellOut(animal) + "|" + animal,
        color,
        colorQuestion: "Please tell me. Which color is this?",
        colorGood: color && "Good!|" + spellOut(color) + "|" + color,
        letter: id,
        retry: "Try again!"
    };
    const phrase = phrases[type];
    if (phrase) talk(phrase);
}
function talk(phrase) {
    lastPrompt = phrase;
    pauseVoice();
    if (!window.AppVoice) toy.classList.add("talking");
    if (!window.AppVoice) speechTimer = setTimeout(() => toy.classList.remove("talking"), Math.max(700, phrase.length * 75));
    const pitch = guides[player]?.pitch ?? 1.1;
    if (window.AppVoice) {
        AppVoice.say(phrase, pitch);
    } else if (window.speechSynthesis && window.SpeechSynthesisUtterance) {
        pauseVoice();
        for (const part of phrase.split("|")) {
            const utterance = new SpeechSynthesisUtterance(part);
            utterance.lang = "en-US";
            utterance.rate = 0.82;
            utterance.pitch = pitch;
            window.speechSynthesis.speak(utterance);
        }
    }
}
function shuffle(items) {
    const copy = [...items];
    for (let i = copy.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
}
function round(kind, index) {
    if (kind === "letters") {
        const alternatives = index === 0 ? [1, 2] :
            shuffle(alphabet.map((_, i) => i).filter(i => i !== index)).slice(0, 2);
        return {index, choices: shuffle([index, ...alternatives]), wrong: -1, solved: false};
    }
    if (kind === "numbers" && numberMode === "match") {
        const nearby = numbers.map((_, i) => i).filter(i => i !== index && Math.abs(i - index) <= 10);
        return {index, choices: shuffle([index, ...shuffle(nearby).slice(0, 2)]), wrong: -1, solved: false};
    }
    const word = lettersOf(spellingDecks[kind]?.[index][0] ?? numbers[index]);
    let tiles = shuffle([...word]);
    if (tiles.join("") === word) tiles = [...tiles.slice(1), tiles[0]];
    return {index, tiles, used: [], solved: false, wrong: -1};
}
function loadIndex(key, length) {
    try {
        const value = Number(localStorage.getItem(key));
        return Number.isInteger(value) && value >= 0 && value < length ? value : 0;
    } catch (_) { return 0; }
}
const state = {
    letters: round("letters", loadIndex("letters", alphabet.length)),
    animals: round("animals", loadIndex("animals-word-length", animals.length)),
    colors: round("colors", loadIndex("colors", colors.length)),
    numbers: round("numbers", loadIndex("numbers-learn", numbers.length))
};

function progress(index, length) {
    return '<div class="progress"><progress aria-label="Round progress" max="' + length +
        '" value="' + (index + 1) + '"></progress><span>' + (index + 1) + '/' + length + '</span></div>';
}
function prompt(content, label, variant = "") {
    return '<button class="prompt ' + variant + '" id="listen" aria-label="' + label +
        '"><span class="big" aria-hidden="true">' + content +
        '</span><span class="speaker" aria-hidden="true">🔊</span></button>';
}
function status(solved, wrong, message) {
    return '<p class="status' + (solved ? ' success' : '') + '" role="status">' +
        (solved ? message : wrong >= 0 ? "Try again!" : "") + '</p>';
}
function nextButton(index, length) {
    return '<button class="next" id="next">' + (index < length - 1 ? "Next →" : "Play again ↻") + '</button>';
}
function animalPhoto(word) {
    const file = animalPhotos[word];
    return file ? '<img class="animal-photo" src="animal-photos/' + file + '" alt="">' : "";
}

function renderLetters(current) {
    const {index, choices, solved, wrong} = current;
    const letter = String.fromCharCode(65 + index);
    const [word] = alphabet[index];
    game.innerHTML = progress(index, alphabet.length) + prompt(letter, "Hear " + letter + " for") +
        '<h2>Choose the matching picture</h2><div class="choices">' +
        choices.map(choice => '<button data-choice="' + choice + '" class="choice' +
            (solved && choice === index ? ' correct' : choice === wrong ? ' wrong' : '') +
            '" aria-label="' + alphabet[choice][0] + '"' + (solved ? ' disabled' : '') + '>' +
            (alphabet[choice][0] === "Xylophone" ? '<span class="xylophone" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i></span>' :
                (alphabet[choice][0] === "Kite" ? "" : animalPhoto(alphabet[choice][0])) || alphabet[choice][1]) + '</button>').join("") + '</div>' +
        status(solved, wrong, "✓ Good! " + letter + " for " + word + "!") +
        (solved ? '<button id="spell" class="spell" aria-label="Hear the spelling of ' + word +
            '">🔊 ' + [...word.toUpperCase()].join(" ") + '</button>' + nextButton(index, alphabet.length) : "");
}
function letterTiles(word, current) {
    const {tiles, used, wrong} = current;
    return '<div class="slots" aria-label="Spelling slots">' +
        [...word.toUpperCase()].map((char, index, chars) => {
            if (!/[A-Z]/.test(char)) return '<span class="slot-gap" aria-hidden="true">' + char + '</span>';
            const slot = lettersOf(chars.slice(0, index).join("")).length;
            return '<span class="slot' + (slot < used.length ? ' filled' : '') + '">' +
                (slot < used.length ? tiles[used[slot]] : '') + '</span>';
        }).join("") + '</div><div class="tiles">' +
        tiles.map((tile, i) => '<button class="tile' + (i === wrong ? ' wrong' : '') +
            '" data-tile="' + i + '"' + (used.includes(i) ? ' disabled' : '') + '>' + tile + '</button>').join("") +
        '</div>';
}
function renderAnimals(current) {
    const {index, solved, wrong} = current;
    const [name, symbol] = animals[index];
    const photo = animalPhoto(name);
    const picture = photo || (animalNames.has(name) ? "" : symbol);
    game.innerHTML = progress(index, animals.length) +
        prompt(picture || "🔊", "Hear the word", "animal-prompt" + (photo ? " photo-prompt" : picture ? "" : " audio-clue")) +
        '<h2>' + (picture ? "Spell the word" : "Tap to listen, then spell the word") + '</h2>' +
        letterTiles(name, current) + status(solved, wrong, "Good! " + name + "!") +
        (solved ? nextButton(index, animals.length) : "");
}
function renderColors(current) {
    const {index, solved, wrong} = current;
    const [name, color] = colors[index];
    game.innerHTML = progress(index, colors.length) +
        prompt('<span class="swatch" style="background:' + color + '"></span>',
            "Tap to hear the color name", "color-prompt") +
        '<h2>Which color is this?</h2><p class="color-instructions">Tap the color to hear its name. Fill in the letters below.</p>' +
        letterTiles(name, current) + status(solved, wrong, "Good! " + name + "!") +
        (solved ? nextButton(index, colors.length) : "");
}
function renderNumbers(current) {
    const {index, solved, wrong} = current;
    const word = numbers[index];
    game.innerHTML = '<div class="number-modes" aria-label="Number spelling activities">' +
        Object.entries(numberModes).map(([key, label]) => '<button data-number-mode="' + key +
            '" aria-pressed="' + (key === numberMode) + '">' + label + '</button>').join("") +
        '</div>' + progress(index, numbers.length) + prompt(index + 1, "Hear number " + (index + 1));
    if (numberMode === "learn") {
        game.innerHTML += '<button id="spell" class="number-spelling" aria-label="Hear the spelling of ' + word +
            '"><span class="number-letters">' + spaced(word) + '</span><strong>' +
            word.toUpperCase() + '</strong></button><div class="number-navigation">' +
            '<button class="next" id="previous"' + (index === 0 ? ' disabled' : '') + '>Back</button>' +
            nextButton(index, numbers.length) + '</div>';
        return;
    }
    if (numberMode === "match") {
        game.innerHTML += '<h2>Choose the matching number word</h2><div class="choices word-choices">' +
            current.choices.map(choice => '<button data-choice="' + choice + '" class="choice' +
                (solved && choice === index ? ' correct' : choice === wrong ? ' wrong' : '') +
                '"' + (solved ? ' disabled' : '') + '>' + numbers[choice].toUpperCase() + '</button>').join("") + '</div>';
    } else {
        game.innerHTML += '<h2>Build the number word</h2>' + letterTiles(word, current);
    }
    game.innerHTML += status(solved, wrong, "Good! " + word.toUpperCase() + "!") +
        (solved ? '<button id="spell" class="spell">' + spaced(word) + '</button>' + nextButton(index, numbers.length) : "");
}
function render() {
    document.body.dataset.screen = mode;
    document.body.dataset.player = player;
    homeButton.hidden = mode === "home" || mode === "player";
    if (mode === "player") {
        game.innerHTML = '<h2 class="hero">Who’s playing?</h2><div class="game-menu players">' +
            '<button class="game-card blue" data-player="boy"><span aria-hidden="true">🤖</span>Boy <small>Meet Bolt</small></button>' +
            '<button class="game-card pink" data-player="girl"><span aria-hidden="true">🎀</span>Girl <small>Meet Poppy</small></button></div>';
    } else if (mode === "home") {
        game.innerHTML = '<div class="game-menu pebbles">' +
            ["Letters", "Animals", "Numbers", "Colors"].map(label => {
                const kind = label.toLowerCase();
                const icons = kind === "numbers" ? 3 : 1;
                return '<button class="pebble ' + kind + '" data-mode="' + kind +
                    '" aria-label="' + label + '"><span class="surface">' +
                    '<i></i>'.repeat(icons) + '</span></button>';
            }).join("") + '</div>';
    } else if (mode === "letters") renderLetters(state.letters);
    else if (mode === "animals") renderAnimals(state.animals);
    else if (mode === "colors") renderColors(state.colors);
    else renderNumbers(state.numbers);
}

function askRound(autoplay = true) {
    const index = state[mode]?.index;
    const guide = guides[player];
    const messages = {
        player: "Hi! Who’s playing?",
        home: guide?.greeting,
        letters: "Which picture starts with " + String.fromCharCode(65 + index) + "?",
        animals: "Can you spell this word?",
        colors: "Which color is this? Spell its name!",
        numbers: numberMode === "learn" ? "Tap the number to hear it!" :
            numberMode === "match" ? "Can you match the number?" : "Can you spell this number?"
    };
    const message = messages[mode];
    toyMessage.textContent = message;
    const phrase = mode === "animals" ? message + "|" + animals[index][0] :
        mode === "numbers" && numberMode === "build" ? message + "|" + numbers[index] : message;
    lastPrompt = phrase;
    if (autoplay) talk(phrase);
}

window.setToyTalking = active => toy.classList.toggle("talking", active);

function runToScreen() {
    run?.cancel();
    toy.classList.remove("running");
    if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches && toy.animate) {
        toy.classList.add("running");
        const stride = Math.min(window.innerWidth * .45, 230);
        const steps = Array.from({length: 13}, (_, i) => ({
            transform: "translate(" + ((i - 12) * stride / 12) + "px," + (i % 2 ? -9 : 0) + "px)"
        }));
        run = toy.animate(steps, {duration: 760, easing: "ease-out"});
        run.onfinish = () => toy.classList.remove("running");
    }
}

function switchMode(next) {
    if (mode === next) return;
    mode = next;
    render();
    window.scrollTo(0, 0);
    runToScreen();
    askRound();
}

function setMenu(open) {
    options.hidden = !open;
    menuButton.setAttribute("aria-expanded", open);
}
homeButton.onclick = () => switchMode("home");
toy.onclick = () => talk(lastPrompt);
menuButton.onclick = () => setMenu(options.hidden);
document.querySelector("#change-player").onclick = () => {
    setMenu(false);
    switchMode("player");
};
document.querySelector("#update-button").onclick = () => {
    setMenu(false);
    if (window.AppVoice?.checkForUpdate) AppVoice.checkForUpdate();
    else toyMessage.textContent = "Updates are available in the Android app.";
};
document.addEventListener("click", event => {
    if (!options.hidden && !options.contains(event.target) && !menuButton.contains(event.target)) setMenu(false);
});

function enterGame(button, next) {
    if (!button.animate || matchMedia("(prefers-reduced-motion: reduce)").matches) {
        switchMode(next);
        return;
    }
    const bounce = button.animate([
        {transform:"scale(1)"}, {transform:"scale(.87)"}, {transform:"scale(1.055)"}, {transform:"scale(1)"}
    ], {duration:280});
    game.inert = true;
    bounce.onfinish = () => {
        game.inert = false;
        if (button.isConnected) switchMode(next);
    };
}

function progressKey() {
    if (mode === "animals") return "animals-word-length";
    return mode === "numbers" ? "numbers-" + numberMode : mode;
}
function goTo(index) {
    pauseVoice();
    state[mode] = round(mode, index);
    try { localStorage.setItem(progressKey(), index); } catch (_) {}
    render();
    window.scrollTo(0, 0);
    runToScreen();
    askRound();
}

game.addEventListener("click", event => {
    const button = event.target.closest("button");
    if (!button || button.disabled) return;
    if (button.dataset.player) {
        player = button.dataset.player;
        try { localStorage.setItem("toy-player", player); } catch (_) {}
        enterGame(button, "home");
        return;
    }
    if (button.dataset.mode) {
        enterGame(button, button.dataset.mode);
        return;
    }
    if (!state[mode]) return;
    if (button.dataset?.numberMode) {
        if (numberMode !== button.dataset.numberMode) {
            numberMode = button.dataset.numberMode;
            goTo(loadIndex(progressKey(), numbers.length));
        }
        return;
    }
    const current = state[mode];
    const index = current.index;
    if (button.id === "listen") {
        speak((mode === "letters" ? "prompt-" : mode === "animals" ? "name-" : mode === "colors" ? "color-" : "number-") + index);
        return;
    }
    if (button.id === "spell") {
        speak((mode === "numbers" ? "numberSpell-" : "spell-") + index);
        return;
    }
    if (button.id === "next") {
        const length = mode === "letters" ? alphabet.length : spellingDecks[mode]?.length ?? numbers.length;
        goTo((index + 1) % length);
        return;
    }
    if (button.id === "previous" && index > 0) {
        goTo(index - 1);
        return;
    }
    if (current.solved) return;
    if (button.dataset.choice !== undefined) {
        const choice = Number(button.dataset.choice);
        current.solved = choice === index;
        current.wrong = current.solved ? -1 : choice;
        speak(current.solved ? (mode === "numbers" ? "numberGood-" : "good-") + index : "retry");
    } else if (button.dataset.tile !== undefined) {
        const tile = Number(button.dataset.tile);
        const letter = current.tiles[tile];
        const word = lettersOf(spellingDecks[mode]?.[index][0] ?? numbers[index]);
        if (letter === word[current.used.length]) {
            current.used.push(tile);
            current.wrong = -1;
            current.solved = current.used.length === word.length;
            speak(current.solved ? (mode === "numbers" ? "numberGood-" : mode === "colors" ? "colorGood-" : "animal-") + index : "letter-" + letter);
        } else {
            current.wrong = tile;
            speak("retry");
        }
    }
    render();
});
render();
askRound(false);


let introduced = false;
window.sayToyIntroduction = () => {
    if (mode === "player" && !introduced) {
        introduced = true;
        talk("Hi! Who’s playing? Tap Boy or Girl.");
    }
};
