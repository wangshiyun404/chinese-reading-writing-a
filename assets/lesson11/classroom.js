'use strict';

const byId = id => document.getElementById(id);
const stages = Array.from(document.querySelectorAll('[data-stage]'));
const audio = byId('wordAudio');
const newsVideo = byId('newsVideo');
const lessonVideos = Array.from(document.querySelectorAll('video'));
const newsUrl = 'https://vodpub6.v.news.cn/yqfbzx-original/20240210/20240210203c5ea1fb044a40b1b20455c46e8d57_XxjfceC007017_20240210_CBVFN0A001.mp4';
let currentStage = 0;

function showStage(index, focus = true) {
  if (!stages[index]) return;
  document.querySelectorAll('audio, video').forEach(media => media.pause());
  currentStage = index;
  stages.forEach((button, position) => {
    const active = position === index;
    button.setAttribute('aria-pressed', active);
    byId(button.dataset.stage).hidden = !active;
  });
  byId('prevStage').disabled = index === 0;
  byId('nextStage').disabled = index === stages.length - 1;
  byId('stageProgress').textContent = (index + 1) + ' / ' + stages.length;
  if (focus) byId(stages[index].dataset.stage + '-title').focus();
}

stages.forEach((button, index) => button.addEventListener('click', () => showStage(index)));
byId('prevStage').onclick = () => showStage(currentStage - 1);
byId('nextStage').onclick = () => showStage(currentStage + 1);

function reveal(id, visible) {
  byId(id).hidden = !visible;
  document.querySelector('[data-reveal="' + id + '"]').setAttribute('aria-expanded', visible);
}

document.querySelectorAll('[data-reveal]').forEach(button => {
  button.setAttribute('aria-controls', button.dataset.reveal);
  button.onclick = () => reveal(button.dataset.reveal, byId(button.dataset.reveal).hidden);
});

function photo(element, tile, label) {
  element.style.backgroundPosition = (tile % 3 * 50) + '% ' + (Math.floor(tile / 3) * 50) + '%';
  element.setAttribute('role', 'img');
  element.setAttribute('aria-label', label);
}

const guesses = [
  ['手心托着一张圆薄面片', '这张圆圆的是什么？', '饺子皮儿 · jiǎozi pír'],
  ['勺子把切碎的菜放在圆面片中间', '放在中间的是什么？', '饺子馅儿 · jiǎozi xiànr'],
  ['两只手把圆面片的边捏在一起', '这双手在做什么？', '包饺子 · bāo jiǎozi']
];
let guessIndex = 0;

function showGuess() {
  const [description, prompt, answer] = guesses[guessIndex];
  photo(byId('guessPhoto'), guessIndex, description);
  byId('guessPrompt').textContent = prompt;
  byId('guessAnswer').textContent = answer;
  reveal('guessAnswer', false);
}

byId('nextGuess').onclick = () => {
  guessIndex = (guessIndex + 1) % guesses.length;
  showGuess();
};

const newsExcerptStart = 30;
const newsExcerptEnd = 50;
let playExcerpt = false;
function newsFailed() {
  byId('newsStatus').firstChild.textContent = '视频暂时播不了，可从原片打开，或用左侧三图完成同样的任务。';
}
byId('playNews').onclick = () => {
  playExcerpt = true;
  if (!newsVideo.hasAttribute('src') || newsVideo.error) {
    newsVideo.src = newsUrl;
  }
  if (newsVideo.readyState > 0) newsVideo.currentTime = newsExcerptStart;
  newsVideo.play().catch(error => {
    if (error.name !== 'AbortError') newsFailed();
  });
};
newsVideo.addEventListener('loadedmetadata', () => {
  if (playExcerpt) newsVideo.currentTime = newsExcerptStart;
});
newsVideo.addEventListener('timeupdate', () => {
  if (playExcerpt && newsVideo.currentTime >= newsExcerptEnd) {
    playExcerpt = false;
    newsVideo.pause();
  }
});
newsVideo.addEventListener('error', newsFailed);
lessonVideos.forEach(video => {
  video.addEventListener('play', () => {
    lessonVideos.forEach(other => {
      if (other !== video) other.pause();
    });
  });
});

document.querySelectorAll('[data-play-clip]').forEach(button => {
  const video = byId(button.dataset.playClip);
  const status = byId(video.id + 'Status');
  const label = button.textContent;
  const reportError = () => {
    status.textContent = '暂时无法播放。可再试一次，或打开下方的原视频。';
    status.hidden = false;
  };

  video.addEventListener('error', reportError);
  button.addEventListener('click', async () => {
    status.hidden = true;
    video.hidden = false;
    video.scrollIntoView({block: 'nearest'});
    if (video.error) video.load();
    try {
      video.currentTime = 0;
      await video.play();
      button.textContent = label.replace('播放', '重播');
    } catch (error) {
      if (error.name !== 'AbortError') reportError();
    }
  });
});

const sounds = [
  ['dumplings', '饺子', 'jiǎozi · “子”读轻声。'],
  ['cup', '杯子', 'bēizi · “子”读轻声。'],
  ['filling', '馅儿', 'xiànr · “儿”跟前面的音节连在一起读。'],
  ['play', '玩儿', 'wánr · “儿”跟前面的音节连在一起读。'],
  ['wrapper', '饺子皮儿', 'jiǎozi pír · 一个词里既有轻声“子”，也有儿化“皮儿”。']
];
let soundIndex = 0;

function showSound(index) {
  const [clip, word, note] = sounds[index];
  soundIndex = index;
  audio.pause();
  audio.src = 'media/lesson11/' + clip + '.mp3';
  byId('soundProgress').textContent = '第 ' + (index + 1) + ' / ' + sounds.length + ' 词';
  byId('soundWord').textContent = word;
  byId('soundNote').textContent = note;
  byId('soundStatus').textContent = '';
  byId('prevSound').disabled = index === 0;
  byId('nextSound').disabled = index === sounds.length - 1;
  reveal('soundAnswer', false);
}

byId('prevSound').onclick = () => showSound(soundIndex - 1);
byId('nextSound').onclick = () => showSound(soundIndex + 1);
byId('playSound').onclick = async () => {
  audio.currentTime = 0;
  try {
    await audio.play();
    byId('soundStatus').textContent = '听完再写。';
  } catch {
    byId('soundStatus').textContent = '声音暂时播不了，请老师读这一词。';
  }
};

const dishes = [
  {name: '牛肉馅儿饺子', short: '牛肉馅儿', price: 15, tile: 3},
  {name: '鸡蛋韭菜馅儿饺子', short: '鸡蛋韭菜馅儿', price: 12, tile: 4},
  {name: '羊肉馅儿饺子', short: '羊肉馅儿', price: 18, tile: 5}
];
dishes.forEach(dish => {
  const card = document.createElement('article');
  card.className = 'food-card';
  const thumbnail = document.createElement('div');
  thumbnail.className = 'photo food-thumb';
  photo(thumbnail, dish.tile, dish.name + '配图');
  const caption = document.createElement('p');
  caption.textContent = dish.name + ' ';
  const cost = document.createElement('strong');
  cost.textContent = '¥' + dish.price + '／份';
  caption.append(cost);
  card.append(thumbnail, caption);
  byId('menuCards').append(card);
});

['compareA', 'compareB', 'orderA', 'orderB'].forEach(id => {
  const select = byId(id);
  dishes.forEach((dish, index) => select.add(new Option(id.startsWith('order')
    ? dish.short + ' · ¥' + dish.price
    : dish.short, index)));
});
const chosenDish = id => dishes[Number(byId(id).value)];
byId('compareB').value = '1';
byId('orderB').value = '1';

function updateComparison() {
  const a = chosenDish('compareA');
  const b = chosenDish('compareB');
  byId('compareAnswer').textContent = a === b ? '这两个选择一样。换一种，就能比出贵和便宜。'
    : a.short + '的饺子比' + b.short + '的饺子' + (a.price > b.price ? '贵' : '便宜') + '。';
  reveal('compareAnswer', false);
}
byId('compareA').onchange = byId('compareB').onchange = updateComparison;

const characters = [
  {word: '比', prompt: '这份饺子＿＿那份贵。', clue: 'bǐ。它放在要比较的两样东西中间。', note: '4画，左右结构。比较句：A 比 B 贵。'},
  {word: '坐', tile: 6, image: '一位同学坐在椅子上', prompt: '请＿＿下。', clue: 'zuò。看椅子上的动作。', note: '7画。“坐”是动作，“座位”的“座”上面多一个广字头。'},
  {word: '满', tile: 7, image: '玻璃杯里的水几乎到了杯口', prompt: '杯子里的水快＿＿了。', clue: 'mǎn。看看水到了哪里。', note: '13画，左边是三点水。“满意”的“满”也是这个字。'}
];
let writeIndex = 0;

function showWriting(index) {
  writeIndex = index;
  const item = characters[index];
  const visual = byId('writeVisual');
  if (item.tile === undefined) {
    visual.innerHTML = '<div class="price-pair"><span>这份<br><strong>¥18</strong></span><span>那份<br><strong>¥12</strong></span></div>';
  } else {
    const picture = document.createElement('div');
    picture.className = 'photo';
    photo(picture, item.tile, item.image);
    visual.replaceChildren(picture);
  }
  byId('writeProgress').textContent = '第 ' + (index + 1) + ' / ' + characters.length + ' 题';
  byId('writePrompt').textContent = item.prompt;
  byId('writeClue').textContent = item.clue;
  byId('writeWord').textContent = item.word;
  byId('writeNote').textContent = item.note;
  byId('prevWrite').disabled = index === 0;
  byId('nextWrite').disabled = index === characters.length - 1;
  reveal('writeClue', false);
  reveal('writeAnswer', false);
}

byId('prevWrite').onclick = () => showWriting(writeIndex - 1);
byId('nextWrite').onclick = () => showWriting(writeIndex + 1);

const labelTasks = [
  {fields: [['配料', '小麦粉、鸡蛋、韭菜'], ['生产日期', '2026年11月20日'], ['保质期', '6个月']],
    question: '哪一天生产？', answers: ['6个月', '2026年11月20日', '2027年5月20日'], correct: 1, field: 1,
    note: '“生产日期”那一行写的是2026年11月20日。'},
  {fields: [['配料', '小麦粉、鸡蛋、韭菜'], ['生产日期', '2026年11月20日'], ['保质期', '6个月']],
    question: '保质期是多长时间？', answers: ['6个月', '2026年11月20日', '20天'], correct: 0, field: 2,
    note: '这里的“6个月”表示一段时间。'},
  {fields: [['配料', '小麦粉、牛肉、白菜'], ['生产日期', '2026年11月15日'], ['有效期至', '2027年5月15日']],
    question: '“有效期至”后面写的是什么？', answers: ['6个月', '2026年11月15日', '2027年5月15日'], correct: 2, field: 2,
    note: '“至”是“到”的意思。这里写的是2027年5月15日。'}
];
let labelIndex = 0;

function showLabel() {
  const task = labelTasks[labelIndex];
  const fields = byId('packageFields');
  const options = byId('labelChoices');
  fields.replaceChildren();
  options.replaceChildren();
  task.fields.forEach(([term, value]) => {
    const field = document.createElement('div');
    const name = document.createElement('dt');
    const data = document.createElement('dd');
    name.textContent = term;
    data.textContent = value;
    field.append(name, data);
    fields.append(field);
  });
  byId('labelQuestion').textContent = task.question;
  const feedback = byId('labelFeedback');
  feedback.hidden = true;
  task.answers.forEach((answer, index) => {
    const button = document.createElement('button');
    button.textContent = answer;
    options.append(button);
    button.onclick = () => {
      const correct = index === task.correct;
      feedback.hidden = false;
      feedback.textContent = correct ? task.note : '再读问题里的词，找包装上对应的一行。';
      fields.children[task.field].classList.toggle('match', correct);
    };
  });
}

byId('nextLabel').onclick = () => {
  labelIndex = (labelIndex + 1) % labelTasks.length;
  showLabel();
};

let payment = 'host';

function updateOrder() {
  const a = chosenDish('orderA');
  const b = chosenDish('orderB');
  const total = a.price + b.price;
  byId('payPrompt').textContent = payment === 'host' ? 'A 说：“今天我请客。” 谁来付两份的钱？'
    : 'B 说：“咱们各付自己的吧。” 两人各付多少钱？';
  const lines = [
    'A：一份' + a.name + '，' + a.price + '元。',
    'B：一份' + b.name + '，' + b.price + '元。',
    payment === 'host' ? 'A 付两份，一共' + total + '元。'
      : '按各自点的菜付钱。A 付' + a.price + '元，B 付' + b.price + '元。'
  ];
  byId('orderAnswer').replaceChildren(...lines.map(line => {
    const p = document.createElement('p');
    p.textContent = line;
    return p;
  }));
  reveal('orderAnswer', false);
}

document.querySelectorAll('[data-pay]').forEach(button => {
  button.onclick = () => {
    payment = button.dataset.pay;
    document.querySelectorAll('[data-pay]').forEach(option => {
      option.setAttribute('aria-pressed', option === button);
    });
    updateOrder();
  };
});
byId('orderA').onchange = byId('orderB').onchange = updateOrder;

const params = new URLSearchParams(location.search);
const fromPage = Number(params.get('from'));
const page = Number.isInteger(fromPage) && fromPage >= 344 && fromPage <= 375 ? fromPage : 344;
const deckUrl = location.protocol === 'file:' ? '打开课件.html' : 'index.html';
byId('backToDeck').href = deckUrl + '#p=' + page;

showGuess();
showSound(0);
updateComparison();
showWriting(0);
showLabel();
updateOrder();
showStage(Math.max(0, stages.findIndex(button => button.dataset.stage === params.get('stage'))), false);
