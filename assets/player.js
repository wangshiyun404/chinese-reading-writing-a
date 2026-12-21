/* Original SVG animation player and file:// compatible messaging bridge. */
(function(){
'use strict';
var D=window.DECK,frame=document.getElementById('slideFrame'),preview=document.getElementById('slideImg'),loading=document.getElementById('frameLoading'),custom=document.getElementById('customSlide');
var lesson=null,desired=0,current=0,ready=false,step=0,total=0,pendingRestore=null,gotoSent=false,loadGeneration=0;
var supplement=false;
var mediaLayer=document.createElement('div');mediaLayer.id='mediaLayer';document.getElementById('stage').appendChild(mediaLayer);var mediaPage=0,mediaRate=1;
function label(t){document.getElementById('animationStatus').textContent=t;}
function send(command,args){if(frame.contentWindow)frame.contentWindow.postMessage(Object.assign({type:'rw:command',command:command,lesson:lesson},args||{}),'*');}
// Lesson 10 source slides 3–6 are course pages 313–316. The SVG export
// stretches individual punctuation glyphs and whole pinyin lines. Use
// natural advances and a small Simplified Chinese + pinyin font subset.
function fixL10Text(){
  try {
    var doc=frame.contentDocument;
    if(!doc||doc.documentElement.localName!=='svg')return;
    var family='RW Lesson Text';
    var win=frame.contentWindow,load;
    if(win.FontFace&&doc.fonts){
      var url=new URL('assets/l10-classroom-text.woff',window.location.href).href;
      var face=new win.FontFace(family,'url("'+url+'") format("woff")');
      doc.fonts.add(face);
      load=face.load();
    }
    var stack='"'+family+'", "PingFang SC", "Microsoft YaHei", "Noto Sans CJK SC", sans-serif';
    function normalize(t){
      if(t.getAttribute('font-family')===stack)return;
      t.setAttribute('font-family',stack);
      t.setAttributeNS('http://www.w3.org/XML/1998/namespace','xml:lang','zh-CN');
      t.querySelectorAll('.TextPosition').forEach(function(line){
        // The exporter put every Han character in its own stretched tspan.
        // Use a single run so WebKit cannot paint those characters on top of one another.
        var first=line.firstElementChild,fill=first&&first.getAttribute('fill');
        var uniform=first&&Array.prototype.every.call(line.children,function(span){
          return span.localName==='tspan'&&!span.firstElementChild&&
            Array.prototype.every.call(span.attributes,function(a){
              return a.name==='fill'||a.name==='textLength'||a.name==='lengthAdjust';
            })&&span.getAttribute('fill')===fill;
        });
        if(uniform){line.textContent=line.textContent;if(fill)line.setAttribute('fill',fill);}
      });
      t.querySelectorAll('[textLength],[lengthAdjust]').forEach(function(span){
        span.removeAttribute('textLength');
        span.removeAttribute('lengthAdjust');
      });
    }
    var groups=doc.querySelectorAll('.Slide#id3,.Slide#id4,.Slide#id5,.Slide#id6');
    function normalizeSlides(){
      groups.forEach(function(slide){slide.querySelectorAll('text').forEach(normalize);});
    }
    normalizeSlides();
    // LibreOffice may replace animated shapes with copies cached before rw:ready.
    // Normalize those too, without observing other slides or attribute updates.
    if(win.MutationObserver){
      var observer=new win.MutationObserver(normalizeSlides);
      groups.forEach(function(slide){observer.observe(slide,{childList:true,subtree:true});});
    }
    return load;
  } catch(e) {
    // Local file previews can restrict iframe DOM access; keep playback.
  }
}
function markReady(){
  if(lesson!=='L10'){ready=true;apply();return;}
  var expected=frame.contentWindow, generation=loadGeneration,done=false,loadingFont=fixL10Text();
  function finish(){
    if(done)return;
    done=true;
    if(lesson==='L10'&&frame.contentWindow===expected&&loadGeneration===generation){ready=true;apply();}
  }
  if(!loadingFont){finish();return;}
  loadingFont.then(finish,finish);
  setTimeout(finish,1500);
}
function renderSlide(page){return D.slides[page-1];}
function activeLesson(){return D.lessons[renderSlide(desired).l];}
function apply(){if(!ready||!desired||supplement||policies[desired])return;var s=renderSlide(desired);if(current!==s.sourcePage&&!gotoSent){gotoSent=true;send('goto',{page:s.sourcePage});}else if(current===s.sourcePage){frame.style.visibility='visible';loading.hidden=true;preview.hidden=true;gotoSent=false;if(pendingRestore!==null){var n=pendingRestore;pendingRestore=null;send('restore',{step:n});}}}
function media(page){if(page===mediaPage)return;mediaPage=page;mediaLayer.querySelectorAll('video,audio').forEach(function(v){v.pause();});mediaLayer.innerHTML='';(window.RW_MEDIA||[]).filter(function(v){return v.page===page;}).forEach(function(v){var e=document.createElement('video'),r=v.normalizedRect;e.controls=true;e.defaultPlaybackRate=e.playbackRate=mediaRate;e.preload='metadata';e.playsInline=true;e.src='media/'+v.file;e.poster='media/'+v.file.replace(/\.mp4$/i,'.jpg');e.setAttribute('aria-label',v.name||'课件视频');e.style.left=(r.x*100)+'%';e.style.top=(r.y*100)+'%';e.style.width=(r.width*100)+'%';e.style.height=(r.height*100)+'%';e.addEventListener('pointerdown',function(ev){ev.stopPropagation();});e.addEventListener('keydown',function(ev){ev.stopPropagation();});['timeupdate','play','pause','ended','loadedmetadata','seeked','ratechange'].forEach(function(ev){e.addEventListener(ev,function(){mediaRate=e.playbackRate;if(window.HTDeck&&window.HTDeck.updateMedia)window.HTDeck.updateMedia();});});e.addEventListener('error',function(){if(window.HTDeck)window.HTDeck.toast('视频文件无法打开，请确认 media 文件夹完整。',6000);});mediaLayer.appendChild(e);});}
var policies={
3:'<section class="policy-slide"><h1>课堂要求 <small>Course Requirements</small></h1><ol><li>按时上课，不能到课应事先请假。<small>Be on time. Ask for leave before class if you cannot attend.</small></li><li>作业独立完成，按时提交。<small>Complete your own assignments and submit them on time.</small></li><li>课前预习生词、句型和例句。<small>Prepare new words, sentence patterns and examples before class.</small></li><li>带齐听写本、汉字抄写本。<small>Bring a dictation notebook and a character-writing notebook.</small></li></ol><div class="policy-attendance"><b>出勤占总评10%，包含在课堂表现30%中。</b><p>大纲列示：全勤10分；出勤2/3得7分；出勤1/3得4分；不足1/3得0分。</p></div><footer>依据：SIE1671A《汉语读写 A》2026秋教学大纲，第2–3页</footer></section>'
};
D.slides.forEach(function(s,i){if(s.customType&&s.html)policies[i+1]=s.html;});
function updateStatus(){var s=D.slides[desired-1];
  // rw-page-codes-v1
  if (s && s.stepCount > 0 && current===s.sourcePage) total=Math.max(total,s.stepCount);
  if(s && s.writingSteps && current===s.sourcePage) {
    // Each writing step has its own pen layer. The SVG registers clicks one by one.
    total=s.writingSteps.length-1;
    if(window.RWPen) window.RWPen.pageChanged(step ? (s.pageCode||desired)+'-'+step : (s.pageCode||desired));
    label(s.writingSteps[step]+' · '+(step<total?'下一步「'+s.writingSteps[step+1]+'」':'下一步进入下一页'));
  } else label(total?'动画 '+step+' / '+total+(step>=total?' · 下一步进入下一页':' · 按 → 或空格继续'):(s&&s.animated?'本页含点击或自动动画':'按 → 或空格进入下一页'));document.getElementById('stepAll').disabled=!total;document.getElementById('stepReplay').disabled=!ready;var b=document.getElementById('btnPrev'),n=document.getElementById('btnNext');if(b)b.disabled=desired===1&&step===0;if(n)n.disabled=desired===(D.lastPage||D.count)&&step>=total;document.getElementById('edgePrev').disabled=desired===1&&step===0;document.getElementById('edgeNext').disabled=desired===(D.lastPage||D.count)&&step>=total;}
function show(page){if(supplement){current=0;custom.replaceChildren();}supplement=false;if(page!==desired)pendingRestore=null;desired=page;if(window.RWarmup)window.RWarmup.stop();media(page);if(policies[page]){frame.hidden=true;preview.hidden=true;custom.hidden=false;custom.innerHTML=policies[page];if(window.RWarmup&&renderSlide(page).customType==='warmup')window.RWarmup.mount(custom,page);loading.hidden=true;step=total=0;updateStatus();label(renderSlide(page).customType==='replacement'?'汉字的基本结构 · 按 → 进入下一页':renderSlide(page).customType==='warmup'?'热身朗读 · 慢读 → 齐读 → 稍微加快 · '+(renderSlide(page+1)&&renderSlide(page+1).customType==='warmup'?'下一步继续热身':'下一步进入课文'):'课程要求已按本课教学大纲更新');step=total=0;document.getElementById('stepAll').disabled=true;document.getElementById('stepReplay').disabled=true;return;}custom.hidden=true;frame.hidden=false;var s=renderSlide(page);if(lesson!==s.lessonId){loadGeneration++;lesson=s.lessonId;ready=false;current=0;step=total=0;gotoSent=false;preview.hidden=false;frame.style.visibility='hidden';loading.hidden=false;label('正在载入本课动画…');frame.src='animations/'+lesson+'.svg'+(lesson==='L15'?'?v=492e-signs-2':(lesson==='R01'||lesson==='R02')?'?v=l15-review-1':lesson==='L01'?'?v=grading-v2':lesson==='L08'?'?v=20261116-layout261':lesson==='L11'?'?v=p371-aa':lesson==='L10'?'?v=p328-opposites':lesson==='L13'?'?v=p446-words':lesson==='L14'?'?v=l14-examples-1':'');}else if(current!==s.sourcePage){frame.style.visibility='hidden';preview.hidden=false;loading.hidden=false;gotoSent=false;}apply();updateStatus();}
function showSupplement(page,render){
  desired=page; supplement=true; pendingRestore=null; gotoSent=false; step=total=0;
  if(window.RWarmup)window.RWarmup.stop();
  media(page);
  frame.hidden=true; preview.hidden=true; loading.hidden=true; custom.hidden=false;
  render(custom);
  updateStatus();
  label('421A · 视频原字幕与跟读');
  document.getElementById('stepReplay').disabled=true;
}
function next(){if(supplement||policies[desired])return false;if(!ready){label('动画载入中，请稍候…');return true;}send('next');return true;}
function prev(){if(supplement||policies[desired])return false;if(!ready)return true;send('prev');return true;}
window.addEventListener('message',function(e){var d=e.data;if(e.source!==frame.contentWindow||!d||d.lesson!==lesson)return;if(d.type==='rw:ready'){markReady();return;}if(d.type==='rw:state'){if(!ready||policies[desired])return;var l=activeLesson();current=d.page;if(supplement)return;step=d.step||0;total=d.total||0;
  // The two exam details are registered one at a time on first playback.
  if(current===2 && (lesson==='L01'||lesson==='R01')) total=Math.max(total,2);
  if(gotoSent&&current!==renderSlide(desired).sourcePage)return;if(!gotoSent&&current!==renderSlide(desired).sourcePage){var globalPage=0;for(var i=0;i<D.slides.length;i++){if(D.slides[i].lessonId===l.id&&D.slides[i].sourcePage===current){globalPage=i+1;break;}}if(globalPage>=1&&globalPage<=D.count&&window.HTDeck){
  // Native SVG clicks can move between these original slides as well.
  if(window.RW421Lyrics&&desired===421&&globalPage===422){window.HTDeck.next();return;}
  if(window.RW421Lyrics&&desired===422&&globalPage===421){window.HTDeck.prev();return;}
  window.HTDeck.go(globalPage);
}}apply();updateStatus();return;}if(d.type==='rw:error'){label('本页动画暂时出错，请点“重播本页”重试');if(window.HTDeck)window.HTDeck.toast('第 '+window.HTDeck.pageCode(desired)+' 页动画未能完成，请重播本页。',5000);console.error('Animation page '+desired+': '+d.message);return;}if(d.type==='rw:boundary'){var target=window.HTDeck.adjacent(desired,d.direction<0?-1:1);if(target>=1&&target<=D.count)window.HTDeck.go(target);return;}if(d.type==='rw:key'){document.dispatchEvent(new KeyboardEvent('keydown',{key:d.key,code:d.code,ctrlKey:d.ctrlKey,metaKey:d.metaKey,altKey:d.altKey,shiftKey:d.shiftKey,bubbles:true,cancelable:true}));return;}if(d.type==='rw:wake'&&window.HTDeck)window.HTDeck.wake();});
window.RWPlayer={show:show,showSupplement:showSupplement,next:next,prev:prev,media:function(){return mediaLayer.querySelector('video');},position:function(){return {page:desired,step:step,total:total,lesson:lesson};},restoreStep:function(n){if(supplement||policies[desired]){pendingRestore=null;return;}pendingRestore=n;apply();},replay:function(){if(ready&&!supplement&&!policies[desired])send('replay');},all:function(){if(ready&&!supplement&&!policies[desired])send('all');}};
document.getElementById('stepNext').onclick=function(){window.HTDeck.next();};document.getElementById('stepBack').onclick=function(){window.HTDeck.prev();};document.getElementById('stepReplay').onclick=window.RWPlayer.replay;document.getElementById('stepAll').onclick=window.RWPlayer.all;
})();
