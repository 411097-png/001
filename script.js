const words = [
  {
    word: 'abstract',
    translation: '抽象的',
    part: 'adj.',
    example: 'The concept is difficult to understand because it is too abstract.',
    root: 'ab- (離開) + tract (拉) = 抽離後的概念',
  },
  {
    word: 'valid',
    translation: '有效的',
    part: 'adj.',
    example: 'Please make sure the ticket is valid before entry.',
    root: 'val- (強大、力量) + id = 有力量的',
  },
  {
    word: 'dense',
    translation: '密集的、稠密的',
    part: 'adj.',
    example: 'The forest is dense and difficult to walk through.',
    root: 'dens- (厚重) = 密集',
  },
  {
    word: 'interpret',
    translation: '解釋、翻譯',
    part: 'v.',
    example: 'He can interpret the foreign speech very well.',
    root: 'inter- (之間) + pret (放置) = 放在之間、解釋',
  },
  {
    word: 'impact',
    translation: '衝擊、影響',
    part: 'n.',
    example: 'The new policy had a strong impact on student life.',
    root: 'im- (進入) + pact (壓) = 壓進去、衝擊',
  },
  {
    word: 'adapt',
    translation: '適應',
    part: 'v.',
    example: 'Animals adapt to their environment over time.',
    root: 'ad- (到) + apt (適合) = 適應',
  },
  {
    word: 'construct',
    translation: '建造、構成',
    part: 'v.',
    example: 'They plan to construct a new library next year.',
    root: 'con- (一起) + struct (建立) = 建造',
  },
  {
    word: 'append',
    translation: '附加、添加',
    part: 'v.',
    example: 'Please append your signature to the form.',
    root: 'ad- (到) + pend (掛) = 掛上去、添加',
  },
  {
    word: 'visible',
    translation: '可見的',
    part: 'adj.',
    example: 'The mountain is visible from the town on clear days.',
    root: 'vis- (看) + ible = 可見的',
  },
  {
    word: 'survey',
    translation: '調查',
    part: 'n./v.',
    example: 'The teacher asked students to complete the survey.',
    root: 'sur- (上方) + vey (看) = 從上方看、調查',
  },
];

const card = document.getElementById('wordCard');
const cardFront = document.getElementById('cardFront');
const cardBack = document.getElementById('cardBack');
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');
const flipBtn = document.getElementById('flipBtn');
const searchInput = document.getElementById('searchInput');
const searchBtn = document.getElementById('searchBtn');
const searchResult = document.getElementById('searchResult');

let currentIndex = 0;
let isFlipped = false;

function renderCard() {
  const item = words[currentIndex];
  cardFront.innerHTML = `<h2>${item.word}</h2><p class="meta">按「翻面」查看詳細內容</p>`;
  cardBack.innerHTML = `
    <p class="meta"><span class="label">詞性：</span>${item.part}</p>
    <p class="meta"><span class="label">翻譯：</span>${item.translation}</p>
    <p class="example"><strong>例句：</strong>${item.example}</p>
    <p class="root"><strong>字根分析：</strong>${item.root}</p>
  `;
  if (isFlipped === false) {
    card.classList.remove('flipped');
  }
}

function showPrevious() {
  currentIndex = (currentIndex - 1 + words.length) % words.length;
  isFlipped = false;
  renderCard();
}

function showNext() {
  currentIndex = (currentIndex + 1) % words.length;
  isFlipped = false;
  renderCard();
}

function toggleFlip() {
  isFlipped = !isFlipped;
  card.classList.toggle('flipped', isFlipped);
}

async function searchWord() {
  const term = searchInput.value.trim().toLowerCase();
  if (!term) {
    searchResult.innerHTML = '<p class="hint">請輸入英文單字再搜尋。</p>';
    return;
  }

  searchResult.innerHTML = '<p class="hint">搜尋中，請稍候...</p>';

  try {
    const response = await fetch(`https://api.dictionaryapi.dev/api/v2/entries/en/${encodeURIComponent(term)}`);
    if (!response.ok) {
      throw new Error('查無結果');
    }

    const data = await response.json();
    const entry = data[0];
    const meanings = entry.meanings.slice(0, 3);
    const meaningItems = meanings
      .map((meaning) => `
        <li><span class="label">${meaning.partOfSpeech}</span> ${meaning.definitions[0].definition}</li>
      `)
      .join('');

    searchResult.innerHTML = `
      <div class="result-word">
        <strong>${entry.word}</strong>
        <span>${entry.phonetic || ''}</span>
      </div>
      <ul class="meaning-list">${meaningItems}</ul>
    `;
  } catch (error) {
    searchResult.innerHTML = `<p class="hint">${error.message || '搜尋失敗，請稍後再試。'}</p>`;
  }
}

prevBtn.addEventListener('click', showPrevious);
nextBtn.addEventListener('click', showNext);
flipBtn.addEventListener('click', toggleFlip);
card.addEventListener('click', toggleFlip);
searchBtn.addEventListener('click', searchWord);
searchInput.addEventListener('keydown', (event) => {
  if (event.key === 'Enter') {
    searchWord();
  }
});

renderCard();
