/* 小寒 풍속도 — MJ Coffee Science */
(function(){
"use strict";
var me=document.currentScript,B=me?me.src.replace(/[^\/]*$/,""):"https://mjcafe-code.github.io/bgm-play/sohan2027/",V=(me&&me.src.split("?")[1])||"1";
var I=function(k){return B+k+".jpg?"+V};
/* n 번호, t 화제, h 때, c 바탕, d 글자리(l/r), o 그림과 겹침(%), v 글 */
var S=[
{k:"s1",n:"제1경",t:"오늘은 기어코 잡고 말 테야!",h:"아침",c:"#e6ecfa",d:"l",o:27,a:"소쿠리 덫 아래 모이를 쪼는 참새들과 장독 뒤에 숨어 줄을 쥔 아이들, 강아지",v:"쉿!\n숨도 쉬지 마.\n조금만, 조금만 더…….\n\n그렇게 한겨울을 보냈다.\n\n참새는 한 마리도 잡지 못하고\n오십 번쯤 아침밥만 차려주었다."},
{k:"s2",n:"제2경",t:"내 신발 좀 잡아라!",h:"오전",c:"#eff4fd",d:"l",o:33,a:"널판지 썰매를 타다 고무신 한 짝을 날린 아이와 신발을 쫓는 강아지",v:"고무신 한 짝이 하늘을 날았다.\n\n그 바람에 들키고 말았다.\n어젯밤 등잔불 아래서\n어머니가 빨간 실로 기워주신\n내 양말의 작은 꽃 한 송이."},
{k:"s3",n:"제3경",t:"누렁아, 그건 코란 말이야!",h:"한나절",c:"#f4f8ff",d:"r",o:18,a:"눈사람을 만드는 아이들과 눈사람 코였던 당근을 물고 달아나는 누렁이",v:"밤새 하늘에서\n하얀 장난감이 쏟아졌다.\n\n굴리면 커지고\n뭉치면 날아가고\n쌓으면 친구가 되는.\n\n그날 아침,\n우리 동네 아이들은 모두 부자였다."},
{k:"s4",n:"제4경",t:"비켜라, 내가 간다!",h:"한낮",c:"#e8f3fd",d:"l",o:29,a:"얼음판에서 썰매를 지치는 아이와 미끄러진 강아지, 팽이 치는 아이들",v:"뚝딱, 뚝딱.\n\n건넌방에서 들려오는 망치 소리에\n좀처럼 잠이 오지 않았다.\n\n아버지는 아직 썰매를 만들고 계셨는데\n나는 벌써\n얼음판 저 끝을 돌아오고 있었다."},
{k:"s5",n:"제5경",t:"너희들은 안 춥니?",h:"한낮",c:"#e6f1f8",d:"r",o:22,a:"얼음판에 엎드려 얼음 밑 물고기를 들여다보는 아이들과 강아지, 물총새",v:"얼음 한 장을 사이에 두고\n한참을 들여다보았다.\n\n물고기도 우리를 들여다보았다.\n\n어느 쪽 세상이\n더 신기했을까."},
{k:"s6",n:"제6경",t:"저 연이 뉘 집 연이냐!",h:"오후",c:"#fdf0e4",d:"m",o:11,a:"노을 지는 눈밭에서 방패연을 날리는 아이와 올려다보는 강아지",v:"할아버지의 손은 참 이상했다.\n\n대나무를 쪼개면 날개가 되고\n나무토막을 깎으면 얼레가 되었다.\n\n그리고 어느 날,\n내 작은 두 손에\n하늘을 쥐여주셨다."},
{k:"s7",n:"제7경",t:"하늘을 나누는 아이들",h:"해 질 녘",c:"#fce4d9",d:"r",o:5,w:1672,g:941,a:"해 질 녘 들판에서 저마다 연을 날리고 달리는 아이들",v:"“내 연이 더 높다!”\n“아니야, 내 것이 더 높아!”\n\n해가 서산에 걸리도록\n하늘의 높이를 다투던 아이들.\n\n그 넓은 하늘을 두고도\n우리는 꼭\n서로의 곁에서 연을 날렸다."},
{k:"sp",n:"특별경",t:"하늘 높이, 더 높이!",h:"노을",c:"#f6dbe2",d:"r",o:7,w:1024,g:1536,a:"노을 가득한 하늘로 높이 솟은 연을 올려다보는 아이",v:"그 시절\n하늘은 참 가까웠다.\n\n실 한 가닥이면\n닿을 수 있었으니까."},
{k:"s8",n:"제8경",t:"야, 너 코에 검댕 묻었다!",h:"초저녁",c:"#d5d3ef",d:"l",o:29,a:"모닥불 앞에서 군고구마를 먹으며 서로의 검댕을 놀리는 아이들",v:"고구마를 반으로 쪼갰다.\n\n조금 더 큰 쪽을\n슬그머니 내게 건네던 그 아이.\n\n그날 고구마가 얼마나 달았는지는\n이제 잘 기억나지 않는다.\n\n그 손은 기억난다."},
{k:"s9",n:"제9경",t:"겨울밤은 왜 이리 짧은겨!",h:"밤",c:"#f6e2bd",d:"l",o:21,a:"등불 밝힌 아랫목에서 실뜨기와 공기놀이, 윷놀이를 하는 아이들",v:"실 한 가닥에 다리가 놓이고\n돌멩이 다섯 알이 하늘을 오르내리고\n나무토막 네 개에 온 방이 들썩였다.\n\n어른들은 그러셨다.\n겨울밤은 길기도 하다고.\n\n참 이상했다.\n우리에게는 늘 모자랐는데."},
{k:"s10",n:"제10경",t:"옛날 옛적에……",h:"깊은 밤",c:"#f0d6a8",d:"l",o:23,a:"등잔불 곁에서 호랑이 이야기를 들려주시는 할머니와 이불 속의 아이들",v:"호랑이가 나타날 때마다\n이불을 조금씩 끌어올렸다.\n\n무서워서 그랬을까.\n할머니 품으로 조금 더\n파고들고 싶어서 그랬을까.\n\n그날 밤 이야기의 끝은\n한 번도 들어본 적이 없다.\n\n언제나 그 목소리 속에서\n잠이 들었으므로."}];
/* 소한의 세 손님 */
var H=[
{k:"goose",n:"초후 初候",t:"안북향 雁北鄕",e:"기러기가 북쪽 고향으로 향한다",c:"#f7e3e6",d:"l",o:9,a:"해 뜨는 눈 마을 위로 줄지어 날아가는 기러기 떼",v:"고향 가는 길은\n누가 가르쳐주지 않아도\n가슴이 먼저 아는 모양이다."},
{k:"magpie",n:"중후 中候",t:"작시소 鵲始巢",e:"까치가 집을 짓기 시작한다",c:"#e9ebfb",d:"r",o:12,a:"감나무 둥지로 나뭇가지를 물고 오는 까치와 반기는 짝",v:"잔가지 하나 물어다 놓고\n둘이서 한참을 들여다보았다.\n\n우리 집이란다."},
{k:"pheasant",n:"말후 末候",t:"치시구 雉始雊",e:"꿩이 울기 시작한다",c:"#f8ebe2",d:"l",o:31,a:"해돋이 눈밭에서 목청껏 우는 장끼와 곁에 앉은 까투리",v:"온 산이 떠나가도록 불러대더니\n정작 들으라는 이는\n바로 곁에 있었다."}];
var PRO="소한(小寒).\n작은 추위라는 이름이 무색하게\n온 세상을 꽁꽁 얼려버리던 절기.\n\n처마 끝에는 고드름이 자라고\n장독대에는 하얀 눈모자가 씌워지고\n밤새 흐르던 개울물마저 걸음을 멈추었다.\n\n어른들은 아침마다\n올겨울 추위가 예사롭지 않다고 하셨다.\n\n그러나 아이들에게는\n추우면 추울수록 좋은 날이었다.\n\n눈이 내리면 썰매장이 생겼고\n개울이 얼면 빙상장이 열렸으며\n바람이 불면 하늘이 놀이터가 되었다.\n\n입장료도 없었다.\n폐장 시간도 없었다.\n\n다만,\n저 멀리서 어머니의 목소리가 들려올 때까지였다.";
var EPI="어머니가 기워주신 양말이 있었고\n아버지가 만들어주신 썰매가 있었다.\n할아버지가 깎아주신 얼레가 있었고\n할머니가 들려주시던 옛날이야기가 있었다.\n\n고구마 하나를 반으로 나누던 친구가 있었고\n어디를 가든 졸졸 따라다니던 누렁이가 있었다.\n\n가진 것이 넉넉하지 않았던 시절.\n그러나 돌아보니\n내 곁에는 참 많은 것이 있었다.\n\n눈이 녹고\n얼음이 풀리고\n연줄이 끊어지고\n그 많던 아이들이 저마다의 세상으로 흩어졌다.\n\n이제는 그 이름을 불러도\n대답을 들을 수 없는 사람들도 있다.\n\n그런데도 눈이 내리는 날이면\n그들은 어김없이 돌아온다.\n\n빨간 실로 기운 양말 한 켤레를 들고,\n나무 썰매 한 대를 들고,\n얼레를 들고,\n따뜻한 고구마를 들고.\n\n그리고 그 뒤를 따라\n누렁이가 달려온다.";
var css=`#sh27{--ink:#2b2a3a;position:relative;container-type:inline-size;color:var(--ink);font-family:"Gowun Batang","Noto Serif KR",serif;word-break:keep-all;overflow-wrap:break-word;text-align:left;border-radius:14px;overflow:hidden;background:#e6ecfa}
#sh27 *{box-sizing:border-box}
#sh27 h2,#sh27 h3,#sh27 p,#sh27 figure,#sh27 img{margin:0!important;padding:0!important;border:0!important;background:none!important;text-indent:0!important;color:inherit!important;float:none!important;max-width:none!important;box-shadow:none!important}
#sh27 .in{max-width:1080px;margin:0 auto;position:relative}
#sh27 .door{position:relative;padding:clamp(14px,3.2cqw,34px);background:linear-gradient(135deg,#6b4a30,#4c3221 55%,#5d3f29);touch-action:pan-y}
#sh27 .glass{position:relative;aspect-ratio:16/9;overflow:hidden;background:url(${I("door")}) center/cover;box-shadow:inset 0 0 0 2px #2e1d12}
#sh27 .glass canvas{position:absolute;inset:0;width:100%;height:100%;cursor:grab;touch-action:pan-y;transition:opacity 2.2s}
#sh27 .glass.open canvas{opacity:0;pointer-events:none}
#sh27 .bar{position:absolute;background:linear-gradient(90deg,#6d4c32,#50351f);pointer-events:none;z-index:2;box-shadow:0 1px 4px rgba(20,10,0,.45)}
#sh27 .bar.v{top:0;bottom:0;left:50%;width:max(7px,1.5cqw);transform:translateX(-50%)}#sh27 .bar.h{left:0;right:0;top:50%;height:max(7px,1.5cqw);transform:translateY(-50%)}
#sh27 .sill{display:flex;flex-wrap:wrap;gap:8px 18px;align-items:center;justify-content:space-between;padding-top:clamp(10px,2cqw,20px);color:#f7e8cf;font-size:16px;line-height:1.5}
#sh27 button{font:inherit;font-size:15px;color:#3b2717;background:#f3dfbd;border:0;border-radius:99px;padding:8px 18px;min-height:40px;cursor:pointer;white-space:nowrap}
#sh27 .bs{display:flex;flex-wrap:wrap;gap:8px 10px}#sh27 .bg{background:#ffc85c;color:#2e1a0c;font-weight:700;box-shadow:0 0 0 3px rgba(255,200,92,.28)}#sh27 .bg[hidden]{display:none}
#sh27 button:focus-visible,#sh27-bgm:focus-visible{outline:3px solid #ffb84d;outline-offset:2px}
#sh27 .ti{padding:clamp(44px,9cqw,100px) 7% clamp(20px,4cqw,50px);text-align:center}
#sh27 .ti h2{font:400 clamp(40px,10cqw,92px)/1.15 "Yuji Boku","Noto Serif KR",serif!important;letter-spacing:.02em}
#sh27 .ti h2 span{font-family:"Nanum Pen Script","Gowun Batang",cursive;font-size:.92em;letter-spacing:0;margin-left:.12em}
#sh27 .ti p{font-size:clamp(17px,2.9cqw,25px)!important;line-height:1.7!important;margin-top:.7em!important}
#sh27 section{position:relative;isolation:isolate;padding:clamp(40px,7cqw,84px) 0 clamp(8px,2cqw,26px)}
#sh27 .tx{position:relative;z-index:2;width:fit-content;max-width:88%;padding:0 6%;pointer-events:none}
#sh27 .tx small{display:block;font-size:15px;letter-spacing:.02em;opacity:.78;margin-bottom:2px}
#sh27 .tx h3{font:400 clamp(32px,5.9cqw,56px)/1.12 "Nanum Pen Script","Gowun Batang",cursive!important;margin-bottom:.38em!important;letter-spacing:-.01em!important}
#sh27 .ln{display:block;font-size:clamp(17px,2.62cqw,23px)!important;line-height:1.72!important;transition:opacity 1s,transform 1s}
#sh27 .gp{display:block;height:.8em}
#sh27 .js .ln.w{opacity:0;transform:translateY(7px)}
#sh27 figure{position:relative;z-index:1}
#sh27 figure img{display:block!important;width:100%!important;height:auto!important;mix-blend-mode:multiply;border-radius:0!important}
#sh27 figure{mix-blend-mode:multiply}
#sh27 .glow{position:absolute;border-radius:50%;pointer-events:none;mix-blend-mode:soft-light;animation:sh27f 2.6s ease-in-out infinite alternate}
@keyframes sh27f{0%{opacity:.55;transform:scale(.96)}35%{opacity:.85}60%{opacity:.62;transform:scale(1.03)}100%{opacity:1;transform:scale(1)}}
#sh27 .off{position:absolute;inset:0;z-index:3;pointer-events:none;background:linear-gradient(to bottom,rgba(13,17,45,0),#0d112d 62%);opacity:0}
#sh27 .sc .e{opacity:.85;margin:-4px 0 12px}
#sh27 .bk{width:fit-content;max-width:88%;margin:0 auto;position:relative}
#sh27 .bk h3{font:400 clamp(30px,5.6cqw,52px)/1.2 "Nanum Pen Script","Gowun Batang",cursive!important;margin-bottom:.7em!important;letter-spacing:-.01em!important}
#sh27 .pr{position:relative;background:linear-gradient(to bottom,#e6ecfa,#dfe7f8 50%,#e6ecfa);padding:clamp(20px,4cqw,50px) 0 clamp(50px,9cqw,110px)}
#sh27 p{text-align:left!important}#sh27 .ti p,#sh27 .ti h2,#sh27 .nt p,#sh27 .qu p{text-align:center!important}
#sh27 figure{overflow:hidden}
#sh27 .pr .call{font:400 clamp(33px,7.4cqw,70px)/1.25 "Nanum Pen Script",cursive!important;text-align:center!important;color:#a8442c!important;padding:.9em 4% 0!important}
#sh27 .nt{padding:clamp(70px,16cqw,170px) 7% clamp(80px,20cqw,210px);background:linear-gradient(to bottom,#0d112d,#1b2250 48%,#48508a 74%,#b5a9cf 91%,#f7e3e6);color:#eef0ff;text-align:center}
#sh27 .nt .sm{font-size:clamp(16px,2.3cqw,20px)!important;line-height:1.75!important;margin-top:2em!important;color:#d5d9f5!important}
#sh27 .ep{background:linear-gradient(to bottom,#f9eee4,#fbf1e6 20%,#f7f0ee 62%,#f3eef6);padding:clamp(56px,11cqw,130px) 0 clamp(50px,9cqw,100px);isolation:isolate}
#sh27 .ep figure{margin:clamp(20px,4cqw,44px) auto clamp(30px,6cqw,64px)!important}
#sh27 .qu{background:#3a2a4a;color:#fff1d8;text-align:center;padding:clamp(60px,12cqw,140px) 6%}
#sh27 .qu .ln{font:400 clamp(33px,6.8cqw,64px)/1.35 "Nanum Pen Script","Gowun Batang",cursive!important}
#sh27 .cr{background:#f7efe2;padding:26px 7% 44px;font-size:16px;line-height:1.85;display:grid;grid-template-columns:max-content 1fr;gap:2px 20px;justify-content:center}
#sh27 .cr i{font-style:normal;color:#7a5638}
#sh27 .snow{position:absolute;inset:0;z-index:4;pointer-events:none;overflow:hidden}
#sh27 .snow u{position:absolute;top:-4%;border-radius:50%;background:#fff;box-shadow:0 0 3px rgba(90,110,170,.55);animation:sh27s var(--t) linear var(--d) infinite}
@keyframes sh27s{0%{transform:translate(0,0)}50%{transform:translate(18px,calc(var(--h)*.5))}100%{transform:translate(-6px,var(--h))}}
#sh27-bgm{position:fixed;left:14px;bottom:18px;z-index:9990;display:none;align-items:center;gap:8px;min-height:44px;padding:0 18px;border:0;border-radius:99px;background:#3a2a4a;color:#fff3dc;font:16px/1 "Gowun Batang",serif;cursor:pointer;box-shadow:0 3px 14px rgba(20,10,40,.35)}
#sh27-bgm.show{display:flex}
@container (min-width:560px){#sh27 section .tx{max-width:none}#sh27 .l .tx{margin-left:0}#sh27 .r .tx{margin-left:53%;padding:0 3% 0 0}#sh27 .m .tx{margin-left:35%;padding:0}#sh27 .sc figure{margin-top:calc(var(--o)*-1%)!important}#sh27 .sp figure{width:86%;margin-left:auto!important;margin-right:auto!important}#sh27 .sp .tx{margin-left:54%}#sh27 .magpie .tx{margin-left:66%;padding:0 1% 0 0}}
@container (max-width:559.9px){#sh27 .sc figure{margin-top:calc(var(--o)*-.28%)!important}#sh27 .m figure,#sh27 .r figure,#sh27 .sp figure{margin-top:8px!important}#sh27 .door{padding:12px}#sh27 .bk{max-width:none;padding:0 4.5%}#sh27 .glass{aspect-ratio:4/3}#sh27 .cr{grid-template-columns:1fr;gap:0}#sh27 .cr i{margin-top:10px}}
@media (prefers-reduced-motion:reduce){#sh27 .snow{display:none}#sh27 .glow{animation:none}#sh27 *{transition:none!important}}`;
function hx(c){return [1,3,5].map(function(i){return parseInt(c.substr(i,2),16)})}
function mid(a,b){a=hx(a);b=hx(b);return "rgb("+a.map(function(v,i){return Math.round((v+b[i])/2)})+")"}
function lines(v){return v.split("\n").map(function(s){return s?'<span class="ln">'+s+'</span>':'<span class="gp"></span>'}).join("")}
function sec(s,i,p,n){var g="",G=function(st,c1,c2){return '<div class="glow" style="'+st+';background:radial-gradient(closest-side,rgba('+c1+'),rgba('+c2+'))"></div>'};
if(s.k=="s8")g=G("left:26%;top:56%;width:56%;height:48%","255,170,60,.95","255,150,40,0");
if(s.k=="s9")g=G("left:74%;top:-12%;width:38%;height:50%","255,220,130,.9","255,200,90,0");
if(s.k=="s10")g=G("left:26%;top:34%;width:60%;height:70%","255,215,120,.9","255,190,80,0");
return '<section class="sc '+s.d+" "+s.k+'" style="--o:'+s.o+';background:linear-gradient(to bottom,'+mid(p,s.c)+','+s.c+' 22%,'+s.c+' 78%,'+mid(s.c,n)+')">'+(/^(s[1358]|magpie)$/.test(s.k)?'<div class="snow"></div>':"")+'<div class="in"><div class="tx"><small>'+s.n+(s.h?" · "+s.h:"")+'</small><h3>'+s.t+'</h3>'+(s.e?'<small class="e">'+s.e+'</small>':"")+'<p>'+lines(s.v)+'</p></div><figure><img src="'+I(s.k)+'" width="'+(s.w||1448)+'" height="'+(s.g||1086)+'" alt="'+s.a+'" loading="lazy">'+g+'</figure></div>'+(s.k=="s10"?'<div class="off"></div>':"")+'</section>'}
function row(A,p,n){return A.map(function(s,i){return sec(s,i,i?A[i-1].c:p,A[i+1]?A[i+1].c:n)}).join("")}
var html='<div class="door"><div class="glass"><canvas aria-hidden="true"></canvas><div class="bar v"></div><div class="bar h"></div></div><div class="sill"><span class="say" role="status">성에 낀 창을 손으로 닦아 보세요.</span><span class="bs"><button type="button" class="bg">♪ 음악 켜기</button><button type="button" class="melt">한 번에 녹이기</button></span></div></div>'
+'<div class="ti in"><h2>小寒<span>풍속도</span></h2><p>그 시절, 겨울은 왜 그리 따뜻했을까</p></div>'
+'<div class="pr"><div class="snow"></div><div class="bk"><h3>추위가 놀이터를 만들어주던 시절</h3><p>'+lines(PRO)+'</p></div><p class="call ln">“얘들아아~ 밥 먹어라아~~!”</p></div>'
+row(S,S[0].c,S[10].c)
+'<div class="nt"><p>'+lines("등잔불이 꺼지고\n온 마을이 잠든 사이,\n\n새들이 먼저\n봄을 준비한다.")+'</p><p class="sm ln">옛사람들은 소한의 보름을<br>닷새씩 셋으로 나누고,<br>그 마디마다 새 한 마리를 두었다.</p></div>'
+row(H,H[0].c,"#fbf1e6")
+'<div class="ep"><div class="bk"><h3>그 시절, 겨울은 왜 그리 따뜻했을까</h3><p>'+lines(EPI)+'</p></div><figure class="in"><img src="'+I("home")+'" width="1448" height="1086" loading="lazy" alt="눈 쌓인 마을 길을 손잡고 달려오는 두 아이와 누렁이"></figure><div class="bk"><p>'+lines("그 시절의 겨울이 그토록 추웠는데도\n우리의 기억 속에서 따뜻한 이유를\n이제야 알 것 같다.")+'</p></div></div>'
+'<div class="qu"><p>'+lines("당신의 겨울에는\n어떤 사람들이 살고 계십니까?")+'</p></div>'
+'<div class="cr"><i>그림 · 글</i><span>미재 彌齋 · MG Art Team</span><i>음악</i><span>「입장료 없는 놀이터」 낮과 밤 · MC 음악팀</span><i>무대 설계 및 디자인</i><span>MJ Tinkering Lab (MJ × Claude)</span><i>웹 테크놀로지</i><span>MC 기술팀</span></div>';
function start(){
var R=document.getElementById("sh27");if(!R){R=document.createElement("div");R.id="sh27";me.parentNode.insertBefore(R,me)}
R.removeAttribute("style");
var f=document.createElement("link");f.rel="stylesheet";f.href="https://fonts.googleapis.com/css2?family=Gowun+Batang&family=Nanum+Pen+Script&display=swap";document.head.appendChild(f);
f=document.createElement("link");f.rel="stylesheet";f.href="https://fonts.googleapis.com/css2?family=Yuji+Boku&display=swap&text="+encodeURIComponent("小寒");document.head.appendChild(f);
var s=document.createElement("style");s.textContent=css;document.head.appendChild(s);
R.innerHTML='<div class="js">'+html+'</div>';
snow(R);frost(R);reveal(R);music(R)}
function snow(R){R.querySelectorAll(".snow").forEach(function(o){var n=R.clientWidth<560?14:26;for(var i=0;i<n;i++){var u=document.createElement("u"),z=3+Math.random()*5,t=11+Math.random()*12;u.style.cssText="left:"+Math.random()*100+"%;width:"+z+"px;height:"+z+"px;opacity:"+(.55+Math.random()*.45)+";--t:"+t+"s;--d:-"+Math.random()*t+"s";o.appendChild(u)}
var set=function(){o.style.setProperty("--h",o.parentNode.offsetHeight*1.06+"px")};set();if(window.ResizeObserver)new ResizeObserver(set).observe(o.parentNode)})}
function reveal(R){var L=R.querySelectorAll(".ln"),off=R.querySelector(".off"),ls=R.querySelector(".s10");
if("IntersectionObserver" in window&&!matchMedia("(prefers-reduced-motion:reduce)").matches){L.forEach(function(e){e.classList.add("w")});
var io=new IntersectionObserver(function(en){en.forEach(function(x){if(x.isIntersecting){x.target.classList.remove("w");io.unobserve(x.target)}})},{rootMargin:"0px 0px -14% 0px"});L.forEach(function(e){io.observe(e)})}
var q=0,go=function(){q=0;var b=ls.getBoundingClientRect(),h=innerHeight,p=(h*.86-b.bottom)/(h*.5);off.style.opacity=Math.max(0,Math.min(1,p))};
addEventListener("scroll",function(){if(!q)q=requestAnimationFrame(go)},{passive:true});go()}
function frost(R){var G=R.querySelector(".glass"),c=G.querySelector("canvas"),x=c.getContext("2d"),say=R.querySelector(".say"),btn=R.querySelector(".melt"),W,Hh,base,done=false,N=24,M=14,cell,last=0,busy=0;
var rnd=function(s){return function(){s=(s*16807)%2147483647;return s/2147483647}};
function make(){var r=rnd(2027),d=Math.min(2,devicePixelRatio||1);W=Math.round(G.clientWidth*d);Hh=Math.round(G.clientHeight*d);if(!W)return;c.width=W;c.height=Hh;base=document.createElement("canvas");base.width=W;base.height=Hh;var b=base.getContext("2d"),g=b.createLinearGradient(0,0,W,Hh);
g.addColorStop(0,"rgba(214,228,246,.97)");g.addColorStop(.5,"rgba(232,241,251,.95)");g.addColorStop(1,"rgba(203,219,241,.97)");b.fillStyle=g;b.fillRect(0,0,W,Hh);
b.lineCap="round";function fern(px,py,a,l,w,k){if(l<3*d||k>5)return;var ex=px+Math.cos(a)*l,ey=py+Math.sin(a)*l;b.strokeStyle="rgba(255,255,255,"+(.3+r()*.5)+")";b.lineWidth=w;b.beginPath();b.moveTo(px,py);b.lineTo(ex,ey);b.stroke();
var n=5;for(var i=1;i<=n;i++){var t=i/n,q=l*(.46-.26*t);fern(px+(ex-px)*t,py+(ey-py)*t,a+.95,q,w*.6,k+2);fern(px+(ex-px)*t,py+(ey-py)*t,a-.95,q,w*.6,k+2)}}
for(var i=0;i<34;i++){var e=Math.floor(r()*4),px=e<2?r()*W:(e==2?0:W),py=e<2?(e?Hh:0):r()*Hh;fern(px,py,Math.atan2(Hh/2-py,W/2-px)+(r()-.5)*1.5,W*(.07+r()*.13),1.6*d,0)}
for(i=0;i<W*Hh/(260*d*d);i++){b.fillStyle="rgba(255,255,255,"+r()*.55+")";b.fillRect(r()*W,r()*Hh,d*(1+r()),d*(1+r()))}
/* 손가락으로 쓴 小寒 */
b.globalCompositeOperation="destination-out";b.fillStyle="rgba(0,0,0,.9)";b.strokeStyle="rgba(0,0,0,.55)";b.lineWidth=W*.006;b.lineJoin="round";var fs=Math.min(W*.2,Hh*.37);b.font=fs+'px "Yuji Boku","Noto Serif KR",serif';b.textAlign="center";b.textBaseline="middle";
[["小",.25],["寒",.75]].forEach(function(a){b.fillText(a[0],W*a[1],Hh*.245);b.strokeText(a[0],W*a[1],Hh*.245)});
[[.215,.4,.07],[.8,.42,.1],[.7,.41,.05]].forEach(function(a){b.lineWidth=W*.0045;b.strokeStyle="rgba(0,0,0,.5)";b.beginPath();b.moveTo(W*a[0],Hh*a[1]);b.lineTo(W*a[0]+d,Hh*(a[1]+a[2]));b.stroke()});
b.globalCompositeOperation="source-over";x.clearRect(0,0,W,Hh);x.drawImage(base,0,0);cell=new Uint8Array(N*M)}
function wipe(px,py,r,s){var g=x.createRadialGradient(px,py,r*.45,px,py,r);g.addColorStop(0,"rgba(0,0,0,"+(s||1)+")");g.addColorStop(1,"rgba(0,0,0,0)");x.globalCompositeOperation="destination-out";x.fillStyle=g;x.beginPath();x.arc(px,py,r,0,7);x.fill();x.globalCompositeOperation="source-over";
for(var j=0;j<M;j++)for(var i=0;i<N;i++){var dx=(i+.5)/N*W-px,dy=(j+.5)/M*Hh-py;if(dx*dx+dy*dy<r*r*.6)cell[j*N+i]=1}last=Date.now();
var n=0;cell.forEach(function(v){n+=v});if(n>N*M*.52)open()}
function open(){if(done)return;done=true;G.classList.add("open");say.textContent="창밖은 겨울 아침입니다. 아래로 걸어 내려가 보세요.";btn.textContent="다시 얼리기"}
function close(){done=false;make();G.classList.remove("open");say.textContent="성에 낀 창을 손으로 닦아 보세요.";btn.textContent="한 번에 녹이기"}
btn.onclick=function(){done?close():open()};
var dn=null,P=function(e){var b=c.getBoundingClientRect();return [(e.clientX-b.left)/b.width*W,(e.clientY-b.top)/b.height*Hh]},rad=function(){return Math.max(W*.055,Hh*.09)};
function line(a,b){var l=Math.hypot(b[0]-a[0],b[1]-a[1]),n=Math.max(1,Math.ceil(l/(rad()*.35)));for(var i=1;i<=n;i++)wipe(a[0]+(b[0]-a[0])*i/n,a[1]+(b[1]-a[1])*i/n,rad())}
c.addEventListener("pointerdown",function(e){dn=P(e);wipe(dn[0],dn[1],rad());var q=dn,k=0,t=setInterval(function(){if(done||++k>9)return clearInterval(t);wipe(q[0],q[1],rad()*(1+k*.07),.5)},50);try{c.setPointerCapture(e.pointerId)}catch(_){}});
c.addEventListener("pointermove",function(e){if(!dn)return;var p=P(e);line(dn,p);dn=p});["pointerup","pointercancel"].forEach(function(t){c.addEventListener(t,function(){dn=null})});
setInterval(function(){if(done||dn||!last||Date.now()-last<9000||document.hidden)return;if(++busy%2)return;x.globalAlpha=.05;x.drawImage(base,0,0);x.globalAlpha=1;if(Date.now()-last>40000){cell.fill(0);last=0}},250);
make();var tr=0,ft=function(){if(last||done||!document.fonts)return;document.fonts.load('80px "Yuji Boku"',"小寒").then(function(f){if(f.length){if(!last&&!done)make()}else if(++tr<20)setTimeout(ft,400)}).catch(function(){})};ft();
var w0=G.clientWidth;addEventListener("resize",function(){if(G.clientWidth!==w0){w0=G.clientWidth;if(!done)make()}})}
function music(R){var b=document.createElement("button");b.id="sh27-bgm";b.type="button";document.body.appendChild(b);
var A=["day","night"].map(function(k){var a=new Audio();a.preload="metadata";a.loop=true;a.src=B+k+".mp3?"+V;return a}),ok=0,on=false,cur=0,tm=0,vol=.8;
A.forEach(function(a){a.addEventListener("loadedmetadata",function(){if(++ok==2){lab();vis()}},{once:true})});
var w=R.querySelector(".bg");function lab(){[b,w].forEach(function(e){e.textContent=on?"♪ 음악 끄기":"♪ 음악 켜기";e.setAttribute("aria-pressed",on)});w.hidden=false}
function fade(){clearInterval(tm);tm=setInterval(function(){var fin=true;A.forEach(function(a,i){var t=on&&i==cur?vol:0,d=t-a.volume;if(Math.abs(d)>.03){var o=a.volume;a.volume=Math.max(0,Math.min(1,o+Math.sign(d)*.02));if(a.volume!==o){fin=false;return}}if(!t&&!a.paused)a.pause()});if(fin)clearInterval(tm)},60)}
function sw(){if(!on)return;A[cur].play().catch(function(){});fade()}
b.onclick=w.onclick=function(){on=!on;if(on){A.forEach(function(a,i){a.volume=0;var p=a.play();if(i!=cur&&p)p.then(function(){if(i!=cur)a.pause()}).catch(function(){})})}lab();fade()};
var s8=R.querySelector(".s8"),q=0;function vis(){q=0;var r=R.getBoundingClientRect(),h=innerHeight;var t=w.getBoundingClientRect(),see=t.bottom>0&&t.top<h;b.classList.toggle("show",ok==2&&!see&&((t.bottom<=0&&r.bottom>0)||on));b.style.left=Math.max(14,r.left-b.offsetWidth-18)+"px";var n=s8.getBoundingClientRect().top<h*.55?1:0;if(n!=cur){cur=n;sw()}}
["scroll","resize"].forEach(function(t){addEventListener(t,function(){if(!q)q=requestAnimationFrame(vis)},{passive:true})});
A.forEach(function(a){["play"].forEach(function(t){a.addEventListener(t,function(){if("mediaSession" in navigator&&window.MediaMetadata)navigator.mediaSession.metadata=new MediaMetadata({title:"입장료 없는 놀이터 · "+(cur?"밤":"낮"),artist:"MC 음악팀",album:"小寒 풍속도 — MJ Coffee Science"})})})})}
start()})();
