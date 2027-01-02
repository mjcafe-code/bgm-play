/* 하늬바람의 겨울 이야기 — MJ Coffee Science */
(function(){
"use strict";
var me=document.currentScript,B=me?me.src.replace(/[^\/]*$/,""):"https://mjcafe-code.github.io/bgm-play/hanui2027/",V=(me&&me.src.split("?")[1])||"1";
var I=function(k){return B+k+".jpg?"+V},T="https://sunny38.tistory.com/";
var TEA="하늘이 밤새\n하얀 이불을 지어 내렸다.\n\n행여 어느 한 그루라도 추울세라\n이랑마다 골고루\n두툼하게 덮어주었다.\n\n잎을 모두 내려놓은 나무 한 그루가\n잠든 차밭을 지키는 동안\n\n차나무들은\n제 몸속에 부지런히 당을 모아\n스스로 겨울을 견딜 준비를 한다.\n\n참으로 기특한 일이다.\n추위를 이겨내는 방법으로\n달콤함을 품다니.\n\n눈발 사이로\n잠시 해가 얼굴을 내밀었다.\n\n잘들 자고 있느냐고.\n이불은 따뜻하냐고.\n\n올봄에는\n차 한 잔을 조금 천천히 마셔야겠다.\n\n한 모금의 푸르름을 위해\n저토록 하얀 겨울을 건너왔으니.";
var G1="가을이 미처 떠나지 못한 밭에\n겨울이 찾아왔다.\n\n잎을 모두 내려놓은 나무들이\n붉은 열매를 품은 채\n하얀 눈을 맞는다.\n\n한 해의 햇살과\n한 해의 빗물과\n한 사람의 땀이\n가지마다 매달려 있다.\n\n풍년이라 하였는데\n수확의 손길은 오지 않고\n하늘만 부지런히\n흰 꽃을 피워 올린다.\n\n우리 감밭\n이쁘게 찍어 주시오.\n\n그 한마디에\n얼마나 많은 계절이 담겨 있었을까.\n\n빈손으로 돌아설 길손에게\n기어이 감 두 알을 건네는 사람.\n\n거두지 못한 열매는 많아도\n나누는 마음만큼은\n풍년이었다.";
var G2="두 알의 감 위에\n소복이 내려앉은 눈.\n\n하늘도 그 마음이 고마웠는지\n가만히 흰 꽃을 얹어 주었다.\n\n한 해의 끝자락에서\n내게도 두 알의 감이 도착했다.\n\n힘이 되었다는 말씀 한 알,\n고마웠다는 말씀 한 알.\n\n그 두 알을 가슴에 품으니\n겨울이 춥지 않다.\n\n새해에는\n저 감나무를 가꾼 손에도,\n눈길을 걸어온 사진가의 마음에도,\n\n정성껏 키운 모든 것들이\n제값을 얻고\n제 빛을 발하는 날들이 이어지기를.\n\n세상의 모든 풍년이\n마음의 풍년으로도 이어지기를.";
var PRO="한 해가 저물 무렵,\n사진가 하늬바람님의 블로그에서\n겨울 이야기 두 편을 만났습니다.\n\n눈 내리는 차밭, 그리고 눈 맞은 감밭.\n\n사진을 보고 적어 둔 답글 두 편에\n그림을 곁들여\n이곳에 다시 걸어 둡니다.";
var BR="눈 덮인 차밭을 홀로 지키던 그 나무도\n실은 감나무였습니다.\n붉은 감 몇 알을 아직 매단 채로요.\n\n이제 감나무가 가득한 밭으로\n건너갑니다.";
var F=[["11778850",3.45,22.2,"하얀 눈꽃이 피어난 풍경 - 장성 차밭의 오후"],["11778849",27.5,21.8,"근하신년 - 새해 복 많이 받으세요"],["11778848",51.05,21.8,"한해의 끝자락, 주남저수지의 일몰과 철새들의 비행"],["11778847",74.65,22.2,"하얀 눈 속에서 피어난 주황빛 그림 - 겨울 감밭 설경"]];
var css=`#hn27{position:relative;container-type:inline-size;color:#2c2b38;background:#eceffa;font-family:"Gowun Batang","Noto Serif KR",serif;word-break:keep-all;overflow-wrap:break-word;text-align:left;border-radius:14px;overflow:hidden}
#hn27 *{box-sizing:border-box}
#hn27 h3,#hn27 p,#hn27 figure,#hn27 img{margin:0!important;padding:0!important;border:0!important;background:none!important;text-indent:0!important;color:inherit!important;float:none!important;max-width:none!important;box-shadow:none!important;text-align:left!important}
#hn27 a{color:inherit!important;text-decoration:none!important;border:0!important;background:none}
#hn27 .s{padding:clamp(34px,7cqw,76px) clamp(14px,4.6cqw,48px)}
#hn27 .t1{background:linear-gradient(to bottom,#e6eaf9,#f1f3fc 46%,#eef0fb);color:#272c45}
#hn27 .t2{background:linear-gradient(to bottom,#fdf6ee,#fbf1e7 40%,#f6e7da)}
#hn27 .hd{text-align:center;padding-bottom:clamp(20px,4.4cqw,44px)}
#hn27 .hd small{display:block;font-size:16px;color:#5d6285}#hn27 .t2 .hd small{color:#97512a}
#hn27 .hd h3{text-align:center!important;font:400 clamp(44px,9.4cqw,86px)/1.15 "Nanum Brush Script","Gowun Batang",cursive!important;letter-spacing:0!important;margin-top:.08em!important}
#hn27 .hd h3.cj{font:400 clamp(40px,8cqw,72px)/1.25 "Yuji Boku","Noto Serif KR",serif!important;letter-spacing:.04em!important}
#hn27 .hd p{text-align:center!important;font-size:clamp(18px,2.9cqw,24px)!important;line-height:1.5!important;margin-top:.3em!important}
#hn27 .pr{position:relative;display:block;background:#fff;padding:clamp(7px,1.5cqw,14px);box-shadow:0 1px 2px rgba(40,40,80,.18),0 14px 34px -12px rgba(40,40,80,.34)}
#hn27 .t2 .pr{box-shadow:0 1px 2px rgba(90,50,20,.2),0 14px 34px -12px rgba(90,50,20,.36)}
#hn27 .pr .w{position:relative;overflow:hidden;display:block}
#hn27 .pr img{display:block!important;width:100%!important;height:auto!important;border-radius:0!important}
#hn27 .cap{display:block;font-size:15px;line-height:1.6;padding:12px 2px 0;color:#565b7c}
#hn27 .cap a{text-decoration:underline!important;text-underline-offset:3px}
#hn27 .po{width:fit-content;max-width:100%;margin:clamp(38px,7.6cqw,78px) auto;position:relative}
#hn27 .ln{display:block;font-size:clamp(17.5px,2.75cqw,23px)!important;line-height:1.78!important;transition:opacity 1s,transform 1s}
#hn27 .gp{display:block;height:.85em}
#hn27 .ln.w0{opacity:0;transform:translateY(7px)}
#hn27 .nt{text-align:center;margin:0 auto}#hn27 .nt p{text-align:center!important}
#hn27 .nt .ln{font-size:clamp(16.5px,2.3cqw,19px)!important;line-height:1.85!important}
#hn27 .t1 .nt{color:#454b70;padding-bottom:clamp(44px,8.6cqw,84px)}#hn27 .t2 .nt{color:#7d4526;padding-bottom:clamp(44px,8.6cqw,84px)}
#hn27 .t1{padding-top:clamp(28px,5cqw,48px)}
#hn27 .sn{position:absolute;inset:0;width:100%;height:100%;pointer-events:none}
/* 찰칵 */
#hn27 .vf{position:absolute;inset:7% 6%;pointer-events:none;opacity:0;transform:scale(1.1);--c:rgba(255,255,255,.95);background:linear-gradient(var(--c),var(--c)) 0 0/34px 3px,linear-gradient(var(--c),var(--c)) 0 0/3px 34px,linear-gradient(var(--c),var(--c)) 100% 0/34px 3px,linear-gradient(var(--c),var(--c)) 100% 0/3px 34px,linear-gradient(var(--c),var(--c)) 0 100%/34px 3px,linear-gradient(var(--c),var(--c)) 0 100%/3px 34px,linear-gradient(var(--c),var(--c)) 100% 100%/34px 3px,linear-gradient(var(--c),var(--c)) 100% 100%/3px 34px;background-repeat:no-repeat;filter:drop-shadow(0 0 3px rgba(20,20,60,.6))}
#hn27 .sh{position:absolute;inset:0;pointer-events:none;background:#0b0c14;clip-path:inset(0 0 100% 0)}
#hn27 .ck{cursor:pointer;-webkit-tap-highlight-color:transparent}#hn27 .ck:focus-visible{outline:3px solid #e0782f;outline-offset:3px}
#hn27 .ag .sh{animation:hns .3s ease-in-out both}
#hn27 .go .vf{animation:hnv 1.9s ease-out both}#hn27 .go .sh{animation:hns .34s 1.5s ease-in-out both}
@keyframes hnv{0%{opacity:0;transform:scale(1.14)}35%{opacity:1;transform:scale(1.04)}60%,76%{opacity:1;transform:scale(1)}84%,100%{opacity:0;transform:scale(1)}}
@keyframes hns{0%{clip-path:inset(0 0 100% 0)}45%,58%{clip-path:inset(0)}100%{clip-path:inset(100% 0 0 0)}}
/* 전시실 */
#hn27 .hall{background:#c98f52;padding:0}
#hn27 .hall .w{position:relative;display:block}
#hn27 .hall img{display:block!important;width:100%!important;height:auto!important;border-radius:0!important}
#hn27 .hall .all{position:absolute;inset:0}
#hn27 .hall .f{position:absolute;top:27%;height:29.2%;border-radius:3px;transition:box-shadow .35s,background .35s}
#hn27 .hall .f:hover,#hn27 .hall .f:focus-visible{box-shadow:0 0 0 3px #fff4d6,0 0 34px 10px rgba(255,226,150,.85);background:rgba(255,246,214,.16);outline:0}
#hn27 .door{background:linear-gradient(to bottom,#5b3419,#472711);color:#fdeed6;text-align:center;padding:22px 18px 26px;font-size:16px;line-height:1.7}
#hn27 .door .b,#hn27 button{display:inline-flex;align-items:center;justify-content:center;min-height:46px;padding:6px 24px;border-radius:99px;font:700 16px/1.3 "Gowun Batang",serif;cursor:pointer;border:0;white-space:nowrap}
#hn27 .door .b{margin-top:12px;background:#ffd58a!important;color:#3b2009!important}
#hn27 .door .b:hover{background:#ffe2ac!important}
#hn27 a:focus-visible,#hn27 button:focus-visible,#hn27-bgm:focus-visible{outline:3px solid #e0782f;outline-offset:3px}
#hn27 .mb{text-align:center;padding:clamp(20px,4cqw,34px) 0 0;background:#e6eaf9}
#hn27 .mu{background:#3b4274;color:#fff}
#hn27 .end{text-align:center;padding-top:4px}
#hn27 .end p{text-align:center!important}
#hn27 .end .a{font:400 clamp(33px,6.4cqw,56px)/1.35 "Nanum Brush Script","Gowun Batang",cursive!important;color:#a8431c!important}
#hn27 .end .g{font-size:17px!important;margin-top:1.1em!important;line-height:1.6!important}
#hn27-bgm{position:fixed;left:14px;bottom:18px;z-index:9990;display:none;min-height:44px;padding:0 18px;border:0;border-radius:99px;background:#3b4274;color:#fff;font:16px/1 "Gowun Batang",serif;cursor:pointer;box-shadow:0 3px 14px rgba(20,10,40,.35)}#hn27-bgm.show{display:block}
@container (max-width:520px){#hn27 .vf{background-size:22px 2px,2px 22px,22px 2px,2px 22px,22px 2px,2px 22px,22px 2px,2px 22px}}
@media (prefers-reduced-motion:reduce){#hn27 *{animation:none!important;transition:none!important}}`;
function L(v){return v.split("\n").map(function(s){return s?'<span class="ln">'+s+'</span>':'<span class="gp"></span>'}).join("")}
function pic(k,w,h,a,c,sh){return '<figure><span class="pr'+(sh?' ck" role="button" tabindex="0" aria-label="찰칵, 사진 찍기':"")+'"><span class="w"><img src="'+I(k)+'" width="'+w+'" height="'+h+'" alt="'+a+'"'+(k=="tea1"?"":' loading="lazy"')+'><canvas class="sn" aria-hidden="true"></canvas>'+(sh?'<span class="vf"></span><span class="sh"></span>':"")+'</span></span>'+(c?'<span class="cap">'+c+'</span>':"")+'</figure>'}
var ext=' target="_blank" rel="noopener"';
var html='<div class="mb"><button type="button" class="mu">♪ 음악 켜기</button></div>'
+'<section class="s t1"><div class="nt"><p>'+L(PRO)+'</p></div><div class="hd"><small>겨울 이야기 하나</small><h3 class="cj">雪中茶園</h3><p>눈 내리는 차밭에서</p></div>'
+pic("tea1",1448,1086,"눈 덮인 장성 차밭에서 카메라를 세워 두고 내리는 눈을 두 손으로 반기는 사진가",'하늬바람님의 글 <a href="'+T+'11778850"'+ext+'>「하얀 눈꽃이 피어난 풍경 - 장성 차밭의 오후」</a>를 보고')
+'<div class="po"><p>'+L(TEA)+'</p></div>'+pic("tea2",1448,1086,"홀로 선 나무와 눈 덮인 차밭 이랑을 카메라에 담는 사진가의 뒷모습","그림을 누르면 찰칵, 사진이 찍힙니다.",1)+'</section>'
+'<section class="hall"><div class="w"><img src="'+I("hall")+'" width="1448" height="1086" loading="lazy" alt="「하늬바람의 겨울 이야기」 전시실에서 사진 네 점을 올려다보는 아홉 친구들"><a class="all" href="'+T+'"'+ext+' aria-label="하늬바람님의 블로그 tour of wind"></a>'
+F.map(function(f){return '<a class="f" style="left:'+f[1]+'%;width:'+f[2]+'%" href="'+T+f[0]+'"'+ext+' title="'+f[3]+'" aria-label="'+f[3]+'"></a>'}).join("")
+'</div><div class="door">액자를 누르면 그 사진의 이야기로 들어갑니다.<br>그림 속 사진 · 하늬바람<br><a class="b" href="'+T+'"'+ext+'>하늬바람님의 사진 이야기 보러 가기</a></div></section>'
+'<section class="s t2"><div class="nt"><p>'+L(BR)+'</p></div><div class="hd"><small>겨울 이야기 둘</small><h3>마음의 풍년</h3></div>'
+pic("gam1",1672,941,"눈 내리는 감밭에서 감을 따는 아홉 친구들과 감을 건네는 농부, 감을 받아 든 사진가",'하늬바람님의 글 <a href="'+T+'11778847"'+ext+'>「하얀 눈 속에서 피어난 주황빛 그림 - 겨울 감밭 설경」</a>을 보고')
+'<div class="po"><p>'+L(G1)+'</p></div>'+pic("gam2",1671,941,"감으로 장식한 눈사람을 만드는 아이들을 찍는 사진가","그림을 누르면 찰칵, 사진이 찍힙니다.",1)
+'<div class="po"><p>'+L(G2)+'</p></div><div class="end"><p class="a ln">하늬바람님,<br>새해에는 행복도 풍년이시기를.</p><p class="g">— MJ, 2026년 세모(歲暮)</p></div></section>';
var R=document.getElementById("hn27");if(!R){R=document.createElement("div");R.id="hn27";me.parentNode.insertBefore(R,me)}R.removeAttribute("style");
["family=Gowun+Batang:wght@400;700&family=Nanum+Brush+Script","family=Yuji+Boku&text="+encodeURIComponent("雪中茶園")].forEach(function(q){var f=document.createElement("link");f.rel="stylesheet";f.href="https://fonts.googleapis.com/css2?"+q+"&display=swap";document.head.appendChild(f)});
var s=document.createElement("style");s.textContent=css;document.head.appendChild(s);R.innerHTML=html;
if("IntersectionObserver" in window&&!matchMedia("(prefers-reduced-motion:reduce)").matches){
var io=new IntersectionObserver(function(e){e.forEach(function(x){if(x.isIntersecting){x.target.classList.remove("w0");io.unobserve(x.target)}})},{rootMargin:"0px 0px -12% 0px"});R.querySelectorAll(".ln").forEach(function(e){e.classList.add("w0");io.observe(e)});
var i2=new IntersectionObserver(function(e){e.forEach(function(x){if(x.isIntersecting){var m=x.target.querySelector("img"),g=function(){x.target.classList.add("go");if(on)click(1.56)};m.complete?g():m.addEventListener("load",g,{once:true});i2.unobserve(x.target)}})},{threshold:.55});R.querySelectorAll(".ck").forEach(function(e){i2.observe(e)})}
/* 눈 — 설경 그림 네 장 안에서만, 화면에 보일 때만 내린다 */
if("IntersectionObserver" in window&&!matchMedia("(prefers-reduced-motion:reduce)").matches){
var fk=document.createElement("canvas");fk.width=fk.height=32;(function(){var c=fk.getContext("2d"),g=c.createRadialGradient(16,16,0,16,16,16);g.addColorStop(0,"rgba(255,255,255,1)");g.addColorStop(.45,"rgba(255,255,255,.85)");g.addColorStop(1,"rgba(255,255,255,0)");c.fillStyle=g;c.fillRect(0,0,32,32)})();
var SN=[].map.call(R.querySelectorAll(".sn"),function(c){return{c:c,x:c.getContext("2d"),on:false,w:0,h:0,f:[]}}),run=0,last=0;
var fit=function(o){var w=o.c.clientWidth,h=o.c.clientHeight,d=Math.min(2,window.devicePixelRatio||1);if(!w||!h||(w==o.w&&h==o.h))return;o.w=w;o.h=h;o.c.width=w*d;o.c.height=h*d;o.x.setTransform(d,0,0,d,0,0);var n=Math.round(Math.max(26,Math.min(64,w*h/6200)));o.f=[];for(var i=0;i<n;i++){var z=Math.random();z=z*z;o.f.push({x:Math.random()*w,y:Math.random()*h,r:(1.5+z*3.6)*(w<480?.8:1),v:13+z*25,a:.55+z*.4,p:Math.random()*6.3,q:.35+Math.random()*.5,k:5+z*9})}};
var step=function(t){run=0;var dt=Math.min(.05,(t-last)/1000||0),any=false;last=t;SN.forEach(function(o){if(!o.on)return;any=true;fit(o);var x=o.x;x.clearRect(0,0,o.w,o.h);o.f.forEach(function(e){e.y+=e.v*dt;e.x+=(3.5+Math.cos(t/1000*e.q+e.p)*e.k)*dt;if(e.y>o.h+8){e.y=-8;e.x=Math.random()*o.w}if(e.x>o.w+8)e.x=-8;if(e.x<-8)e.x=o.w+8;x.globalAlpha=e.a;x.drawImage(fk,e.x-e.r,e.y-e.r,e.r*2,e.r*2)})});if(any)run=requestAnimationFrame(step)};
var i3=new IntersectionObserver(function(e){e.forEach(function(x){SN.forEach(function(o){if(o.c===x.target)o.on=x.isIntersecting})});if(!run)run=requestAnimationFrame(step)});SN.forEach(function(o){i3.observe(o.c)})}
/* 찰칵 소리 — 파일 없이 그때그때 만든다. 거울이 올라가는 '찰', 셔터가 닫히는 '칵' */
var ac=null;function snd(c,t){var o=c.createGain();o.gain.value=.9;o.connect(c.destination);
var hit=function(at,fq,q,g,d){var n=Math.ceil(c.sampleRate*d*5),b=c.createBuffer(1,n,c.sampleRate),y=b.getChannelData(0),i;for(i=0;i<n;i++)y[i]=(Math.random()*2-1)*Math.exp(-i/c.sampleRate/d);var u=c.createBufferSource(),f=c.createBiquadFilter(),v=c.createGain();u.buffer=b;f.type="bandpass";f.frequency.value=fq;f.Q.value=q;v.gain.value=g;u.connect(f);f.connect(v);v.connect(o);u.start(at)};
var th=function(at,fq,g,d){var u=c.createOscillator(),v=c.createGain();u.frequency.setValueAtTime(fq,at);u.frequency.exponentialRampToValueAtTime(fq*.55,at+d*3);v.gain.setValueAtTime(0,at);v.gain.linearRampToValueAtTime(g,at+.002);v.gain.exponentialRampToValueAtTime(.0005,at+d*5);u.connect(v);v.connect(o);u.start(at);u.stop(at+d*5+.02)};
hit(t,2600,.8,.62,.009);hit(t,5600,1.1,.3,.005);th(t,210,.2,.012);hit(t+.022,3900,2,.16,.006);
hit(t+.105,3300,.8,.85,.011);hit(t+.105,6800,1,.34,.006);th(t+.105,165,.3,.016);hit(t+.128,2400,2,.2,.012)}
function wake(){var A=window.AudioContext||window.webkitAudioContext;if(!A)return null;ac=ac||new A();if(ac.state!="running")ac.resume();return ac}
function click(w){var c=wake();if(c)try{snd(c,c.currentTime+w)}catch(e){}}
R.querySelectorAll(".ck").forEach(function(e){var z=function(){e.classList.remove("go","ag");void e.offsetWidth;e.classList.add("ag");click(.03)};e.addEventListener("click",z);e.addEventListener("keydown",function(k){if(k.key=="Enter"||k.key==" "){k.preventDefault();z()}})});
/* 음악 */
var w=R.querySelector(".mu"),b=document.createElement("button"),a=new Audio(),on=false,tm=0;b.id="hn27-bgm";b.type="button";document.body.appendChild(b);a.preload="metadata";a.loop=true;a.src=B+"bgm.mp3?"+V;
function lab(){[w,b].forEach(function(e){e.textContent=on?"♪ 음악 끄기":"♪ 음악 켜기";e.setAttribute("aria-pressed",on)})}
function fade(){clearInterval(tm);tm=setInterval(function(){var t=on?.8:0,o=a.volume,d=t-o;if(Math.abs(d)>.03){a.volume=Math.max(0,Math.min(1,o+Math.sign(d)*.03));if(a.volume!==o)return}if(!on)a.pause();clearInterval(tm)},50)}
w.onclick=b.onclick=function(){on=!on;if(on)wake();if(on){if(a.paused)a.volume=0;var p=a.play();if(p)p.catch(function(){on=false;lab()})}lab();fade()};lab();
a.addEventListener("play",function(){if("mediaSession" in navigator&&window.MediaMetadata)navigator.mediaSession.metadata=new MediaMetadata({title:"하늬바람의 겨울 이야기",artist:"MC 음악팀",album:"MJ Coffee Science"})});
var q=0;function vis(){q=0;var t=w.getBoundingClientRect(),r=R.getBoundingClientRect();b.classList.toggle("show",(t.bottom<=0&&r.bottom>0)||(on&&!(t.bottom>0&&t.top<innerHeight)));b.style.left=Math.max(14,r.left-b.offsetWidth-18)+"px"}
["scroll","resize"].forEach(function(t){addEventListener(t,function(){if(!q)q=requestAnimationFrame(vis)},{passive:true})});
})();
