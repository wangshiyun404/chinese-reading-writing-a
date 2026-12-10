/* Page 421A follows the original subtitles in the same performance linked from page 421. */
(function () {
  'use strict';

  var video = 'https://player.bilibili.com/player.html?bvid=BV1bg4y1q7Bp&autoplay=0&danmaku=0&t=10';
  var original = 'https://www.bilibili.com/video/BV1bg4y1q7Bp/?t=10';

  function render(container) {
    container.innerHTML = '<section id="lyrics421" aria-labelledby="lyrics421-title">' +
      '<header class="lyrics421-heading"><div class="lyrics421-source">中国交响乐团合唱团 · 视频原字幕</div>' +
      '<h1 id="lyrics421-title">友谊地久天长</h1>' +
      '<p lang="zh-Latn">Yǒuyì dìjiǔ tiāncháng</p></header>' +
      '<div class="lyrics421-layout">' +
      '<div class="lyrics421-media"><div class="lyrics421-screen">' +
      '<div class="lyrics421-cover"><span class="lyrics421-play-icon" aria-hidden="true">▶</span>' +
      '<a class="lyrics421-primary" target="_blank" rel="noopener noreferrer">看原唱字幕 ↗</a>' +
      '<p>打开这场合唱的完整视频，从 0:10 开始跟读。</p></div></div>' +
      '<div class="lyrics421-video-footer"><a target="_blank" rel="noopener noreferrer">去哔哩哔哩看完整版 ↗</a>' +
      '<button type="button">在课件内试播</button></div></div>' +
      '<aside class="lyrics421-note" aria-labelledby="lyrics421-note-title">' +
      '<h2 id="lyrics421-note-title">跟读第一句 · 约 0:12</h2>' +
      '<p class="lyrics421-hanzi">怎能忘记旧日朋友</p>' +
      '<p class="lyrics421-pinyin" lang="zh-Latn">Zěn néng wàngjì jiùrì péngyou?</p>' +
      '<p class="lyrics421-gloss"><strong>释义</strong>　怎么能忘掉老朋友呢？意思是不要忘记老朋友。</p>' +
      '<p class="lyrics421-vocab"><strong>旧日</strong> <span lang="zh-Latn">jiùrì</span> · 从前</p>' +
      '<p class="lyrics421-tip">听到第一句就暂停。先读一句，再用「老朋友」说一句自己的话。</p>' +
      '</aside></div></section>';
    var item = container.querySelector('.lyrics421-screen');
    var cover = item.firstElementChild;
    var toggle = container.querySelector('.lyrics421-video-footer button');
    cover.querySelector('a').href = original;
    container.querySelector('.lyrics421-video-footer a').href = original;
    toggle.addEventListener('click', function () {
      var existing = item.querySelector('iframe');
      if (existing) {
        existing.remove();
        cover.hidden = false;
        toggle.textContent = '在课件内试播';
        return;
      }
      var frame = document.createElement('iframe');
      frame.title = '《友谊地久天长》合唱视频及原中文字幕';
      frame.allow = 'autoplay; fullscreen; picture-in-picture';
      frame.allowFullscreen = true;
      frame.referrerPolicy = 'strict-origin-when-cross-origin';
      frame.src = video;
      cover.hidden = true;
      item.appendChild(frame);
      toggle.textContent = '关闭试播';
    });
  }

  window.RW421Lyrics = {title: '《友谊地久天长》视频原字幕与跟读', render: render};
})();
