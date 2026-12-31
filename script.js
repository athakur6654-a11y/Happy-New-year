const notes = {
  romantic: [
    'Jyoti, tumhari smile meri favourite hai. Naya saal tumhare liye dher saari khushiyan laaye. — Abhishek ❤️',
    'Har din tumhare saath ek khoobsurat yaad ban jaata hai. Happy New Year, meri pyaari Jyoti! 💖',
    'Is naye saal mein bhi meri wish simple hai: tum hamesha khush raho. Tumhara, Abhishek 🌸'
  ],
  funny: [
    'New Year resolution: Jyoti ko aur zyada hasaana… aur snacks share karna (kabhi-kabhi)! 😄 — Abhishek',
    'Jyoti, tum itni cute ho ki calendar ne bhi tumhare liye extra special year rakha hai! 🦋',
    'Naye saal mein tension ko bye-bye aur cake ko hi-hi! Happy New Year, Jyoti 🎂✨'
  ],
  motivation: [
    'Jyoti, tum apne sapne zaroor poore karogi—main hamesha tumhe cheer karunga. Happy New Year! 🌟 — Abhishek',
    'Naya saal, naye mauke! Apni roshni par bharosa rakho; tum bahut kuch kar sakti ho. ✨',
    'Har chhota step tumhe tumhare bade sapnon ke kareeb le jaata hai. Keep shining, Jyoti! 🌷'
  ]
};

const randomItem = (items) => items[Math.floor(Math.random() * items.length)];

const wishes = [
  'Naya saal tumhare liye dher saari khushiyan, pyaar aur success laaye, Jyoti! ❤️ — Abhishek',
  'May this year bring you more reasons to smile. ✨',
  'May your kindest wishes find their way to you. 🌙',
  'May every new beginning bring a little magic. 🦋',
  'May happiness follow you wherever you go. 💗'
];

const flowerWishes = [
  'A rose for the warmth and sweetness you bring. 🌹',
  'May your days bloom with new beginnings. 🌷',
  'Keep shining bright, just like a sunflower. 🌻',
  'A little reminder that beautiful things take time. 🌸',
  'Wishing you calm, peace and lovely dreams. 🪻',
  'A little daisy wish for a happy, bright day. 🌼'
];

const partyNotes = [
  'Wishing you a sparkling year full of joy, Jyoti! 🎆 — Abhishek',
  'Jyoti, tumhara naya saal hasi, pyaar aur beautiful memories se bhara ho! 🎉❤️'
];

const finalNotes = [
  'Surprise, Jyoti! Tum bahut special ho aur Abhishek tumhe dher saara pyaar bhejta hai. ❤️',
  'Ek virtual hug tumhare liye, Jyoti! Hamesha muskurati raho. 🤗💖'
];

const noteMessages = {
  wish: wishes,
  flower: flowerWishes,
  party: partyNotes,
  final: finalNotes
};

function pickMessage(type) {
  return randomItem(noteMessages[type] || wishes);
}

function openGift() {
  const gift = document.getElementById('giftBox');
  gift.classList.toggle('open');
  document.getElementById('giftMessage').classList.toggle('show', gift.classList.contains('open'));
}

function toggleLetter(index) {
  const letter = document.getElementById(`letter${index}`);
  const isOpen = letter.classList.toggle('show');
  letter.closest('.letter-card').querySelector('.envelope').classList.toggle('open', isOpen);
}

function flowerMsg(message) {
  document.getElementById('flowerMsg').textContent = message;
}

function showModal(message, imageSrc = '') {
  const modal = document.getElementById('memoryModal');
  const content = document.getElementById('modalContent');
  content.replaceChildren();

  const text = document.createElement('p');
  text.textContent = message;
  content.append(text);

  if (imageSrc) {
    const image = document.createElement('img');
    image.src = imageSrc;
    image.alt = message || 'Selected memory';
    content.prepend(image);
  }

  modal.classList.add('show');
  document.getElementById('modalClose').focus();
}

function closeModal() {
  document.getElementById('memoryModal').classList.remove('show');
}

function makeWish() {
  document.getElementById('wishOutput').textContent = pickMessage('wish');
  sparkle(10);
}

function randomNote(category) {
  const choices = notes[category] || notes.romantic;
  document.getElementById('noteDisplay').textContent = randomItem(choices);
}

function sparkle(count = 24) {
  const symbols = ['✨', '💖', '🌸', '🦋', '🎆'];
  for (let index = 0; index < count; index += 1) {
    const particle = document.createElement('span');
    particle.className = 'floaty';
    particle.textContent = symbols[Math.floor(Math.random() * symbols.length)];
    particle.style.left = `${Math.random() * 100}vw`;
    particle.style.bottom = `${Math.random() * 20}px`;
    particle.style.animationDelay = `${Math.random() * 1.5}s`;
    document.body.append(particle);
    particle.addEventListener('animationend', () => particle.remove(), { once: true });
  }
}

function fireworks() {
  document.getElementById('celebrateMsg').textContent = pickMessage('party');
  sparkle(36);
}

function finalSurprise() {
  document.getElementById('finalMsg').textContent = pickMessage('final');
  sparkle(24);
}

let photoUrls = [];
let musicUrl = '';

const photoUpload = document.getElementById('photoUpload');
photoUpload.addEventListener('change', (event) => {
  const files = Array.from(event.target.files || []).filter((file) => file.type.startsWith('image/'));
  if (!files.length) return;

  photoUrls.forEach(URL.revokeObjectURL);
  photoUrls = files.map((file) => URL.createObjectURL(file));

  const gallery = document.getElementById('gallery');
  gallery.replaceChildren();
  files.forEach((file, index) => {
    const url = photoUrls[index];
    const frame = document.createElement('div');
    frame.className = 'photo';
    frame.tabIndex = 0;
    frame.setAttribute('role', 'button');
    frame.setAttribute('aria-label', `View memory: ${file.name}`);

    const image = document.createElement('img');
    image.src = url;
    image.alt = file.name;
    const caption = document.createElement('span');
    caption.textContent = file.name;
    frame.append(image, caption);

    const openPhoto = () => showModal(file.name, url);
    frame.addEventListener('click', openPhoto);
    frame.addEventListener('keydown', (keyEvent) => {
      if (keyEvent.key === 'Enter' || keyEvent.key === ' ') {
        keyEvent.preventDefault();
        openPhoto();
      }
    });
    gallery.append(frame);
  });
  event.target.value = '';
});

document.getElementById('musicUpload').addEventListener('change', (event) => {
  const file = event.target.files && event.target.files[0];
  if (!file) return;

  if (musicUrl) URL.revokeObjectURL(musicUrl);
  musicUrl = URL.createObjectURL(file);
  const audio = document.getElementById('audio');
  audio.src = musicUrl;
  audio.load();
  document.getElementById('musicStatus').textContent = file.name;
  document.getElementById('playBtn').textContent = '▶ Play';
  document.getElementById('disc').classList.remove('playing');
});

async function toggleMusic() {
  const audio = document.getElementById('audio');
  const button = document.getElementById('playBtn');
  const disc = document.getElementById('disc');
  if (!audio.src) {
    document.getElementById('musicStatus').textContent = 'Choose a song from your device first.';
    return;
  }

  if (audio.paused) {
    try {
      await audio.play();
      button.textContent = '❚❚ Pause';
      disc.classList.add('playing');
    } catch {
      document.getElementById('musicStatus').textContent = 'This audio file could not be played.';
    }
  } else {
    audio.pause();
    button.textContent = '▶ Play';
    disc.classList.remove('playing');
  }
}

document.getElementById('audio').addEventListener('ended', () => {
  document.getElementById('playBtn').textContent = '▶ Play';
  document.getElementById('disc').classList.remove('playing');
});

document.getElementById('memoryModal').addEventListener('click', (event) => {
  if (event.target.id === 'memoryModal') closeModal();
});
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') closeModal();
});
document.getElementById('giftBox').addEventListener('keydown', (event) => {
  if (event.key === 'Enter' || event.key === ' ') {
    event.preventDefault();
    openGift();
  }
});