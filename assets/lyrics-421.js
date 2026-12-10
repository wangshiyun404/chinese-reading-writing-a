/* 《友谊地久天长》课堂译写。原词与演出版出处见页内链接。 */
(function () {
  'use strict';

  var verses = [
    {
      title: '念老友',
      lines: [
        ['难道要把老朋友忘掉？', 'Nándào yào bǎ lǎo péngyou wàngdiào?'],
        ['难道再也不想起他们？', 'Nándào zài yě bù xiǎngqǐ tāmen?'],
        ['那些一起度过的日子，', 'Nàxiē yìqǐ dùguò de rìzi,'],
        ['值得我们长久记在心里。', 'Zhídé wǒmen chángjiǔ jì zài xīnlǐ.']
      ],
      meaning: '歌里问“难道要忘掉老朋友吗？”意思是，我们应该记得老朋友，也记得一起经历的事。'
    },
    {
      title: '为友谊举杯',
      lines: [
        ['你端起你的杯子，', 'Nǐ duānqǐ nǐ de bēizi,'],
        ['我也端起我的杯子。', 'Wǒ yě duānqǐ wǒ de bēizi.'],
        ['我们碰杯，再喝一口，', 'Wǒmen pèngbēi, zài hē yì kǒu,'],
        ['纪念从前的情谊。', 'Jìniàn cóngqián de qíngyì.']
      ],
      meaning: '朋友一起举起杯子，庆祝过去的友谊。'
    },
    {
      title: '山坡上的回忆',
      lines: [
        ['我俩曾在山坡上奔跑，', 'Wǒliǎ céng zài shānpō shang bēnpǎo,'],
        ['也采过好看的雏菊。', 'Yě cǎiguo hǎokàn de chújú.'],
        ['后来我们走了很多路，', 'Hòulái wǒmen zǒule hěn duō lù,'],
        ['一路奔波，好久不见。', 'Yílù bēnbō, hǎojiǔ bú jiàn.']
      ],
      meaning: '从前两个人常一起玩。后来各自走了很远的路，见面的机会少了。'
    },
    {
      title: '小溪边的回忆',
      lines: [
        ['我俩从早到晚在小溪里踩水，', 'Wǒliǎ cóng zǎo dào wǎn zài xiǎoxī li cǎishuǐ,'],
        ['那时我们总在一起。', 'Nàshí wǒmen zǒng zài yìqǐ.'],
        ['后来，大海隔开了你我，', 'Hòulái, dàhǎi gékāile nǐ wǒ,'],
        ['浪声响在我们之间。', 'Làngshēng xiǎng zài wǒmen zhījiān.']
      ],
      meaning: '过去亲密的朋友后来隔海相望。距离远了，往日的回忆还在。'
    },
    {
      title: '重逢与祝福',
      lines: [
        ['来吧，握住我的手，', 'Lái ba, wòzhù wǒ de shǒu,'],
        ['好朋友，也请伸出你的手。', 'Hǎo péngyou, yě qǐng shēnchū nǐ de shǒu.'],
        ['我们痛快地喝一杯，', 'Wǒmen tòngkuai de hē yì bēi,'],
        ['为那一起度过的日子。', 'Wèi nà yìqǐ dùguò de rìzi.']
      ],
      meaning: '朋友重逢时握手、举杯，共同怀念从前。'
    }
  ];

  var chorus = [
    ['老朋友，为了旧日时光，', 'Lǎo péngyou, wèile jiùrì shíguāng,'],
    ['为了那些共同的回忆，', 'Wèile nàxiē gòngtóng de huíyì,'],
    ['让我们再碰一次杯，', 'Ràng wǒmen zài pèng yí cì bēi,'],
    ['把这份情谊留在心里。', 'Bǎ zhè fèn qíngyì liú zài xīnlǐ.']
  ];

  function lineMarkup(line) {
    return '<div class="lyrics421-line"><div class="lyrics421-hanzi">' + line[0] + '</div>' +
      '<div class="lyrics421-pinyin" lang="zh-Latn">' + line[1] + '</div></div>';
  }

  function render(container) {
    container.innerHTML = '<section id="lyrics421" aria-labelledby="lyrics421-title">' +
      '<header class="lyrics421-heading"><div><h1 id="lyrics421-title">友谊地久天长</h1>' +
      '<p class="lyrics421-pinyin" lang="zh-Latn">Yǒuyì dìjiǔ tiāncháng</p></div>' +
      '<p class="lyrics421-version">苏格兰民歌《Auld Lang Syne》<br>按彭斯所录原词课堂译写</p></header>' +
      '<nav class="lyrics421-tabs" aria-label="选择歌词段落"></nav>' +
      '<div class="lyrics421-columns"><article class="lyrics421-card" id="lyrics421-verse" aria-live="polite"></article>' +
      '<article class="lyrics421-card"><h2>副歌 · 译写</h2>' + chorus.map(lineMarkup).join('') +
      '<p class="lyrics421-meaning"><b>释义</b>　举杯纪念共同的回忆，祝友谊长存。</p></article></div>' +
      '<div class="lyrics421-listen"><p><b>听视频时找这一句</b>　“怎能忘记旧日朋友”<br>' +
      '<span class="lyrics421-pinyin" lang="zh-Latn">Zěn néng wàngjì jiùrì péngyou?</span>' +
      '　意思是“怎么能忘掉老朋友呢？”</p>' +
      '<div class="lyrics421-sources"><a href="https://player.bilibili.com/player.html?bvid=BV1bg4y1q7Bp&amp;autoplay=0" target="_blank" rel="noopener noreferrer">看合唱字幕 ↗</a>' +
      '<a href="https://www.scottishpoetrylibrary.org.uk/poem/auld-lang-syne/" target="_blank" rel="noopener noreferrer">苏格兰语原词 ↗</a></div></div></section>';
    var nav = container.querySelector('.lyrics421-tabs');
    var verse = container.querySelector('#lyrics421-verse');
    var tabs = verses.map(function (entry, i) {
      var button = document.createElement('button');
      button.type = 'button';
      button.textContent = (i + 1) + '　' + entry.title;
      button.setAttribute('aria-controls', verse.id);
      button.addEventListener('click', function () { selectVerse(i); });
      nav.appendChild(button);
      return button;
    });

    function selectVerse(index) {
      var entry = verses[index];
      tabs.forEach(function (button, i) {
        button.setAttribute('aria-pressed', String(index === i));
      });
      verse.innerHTML = '<h2>第' + (index + 1) + '段 · ' + entry.title + '</h2>' +
        entry.lines.map(lineMarkup).join('') +
        '<p class="lyrics421-meaning"><b>释义</b>　' + entry.meaning + '</p>';
    }
    selectVerse(0);
  }

  window.RW421Lyrics = {title: '《友谊地久天长》歌词、拼音与释义', render: render};
})();
