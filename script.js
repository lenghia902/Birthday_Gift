/* ===== CHỈNH SỬA Ở ĐÂY =====
   MUSIC_FILE : để "" thì dùng nhạc Happy Birthday tự tạo trong code.
                Muốn dùng file nhạc của bạn: bỏ file vào thư mục audio/ rồi ghi, ví dụ "audio/birthday.mp3"
   BLOW_SENS  : độ nhạy của mic. Thổi mãi không tắt thì tăng (1.5, 2); tự tắt khi nói chuyện thì giảm (0.7)
   Q          : câu hỏi. Mỗi đáp án gồm 3 phần:
                ["Chữ trên nút", "Câu phản hồi vui", "MỘT CÂU HOÀN CHỈNH đưa vào lời chúc"]
   Lời chúc   : tìm biến t trong $("gift").onclick (mở đầu + 4 câu theo đáp án + đoạn kỷ niệm + chữ ký)
*/
(function(){
var MUSIC_FILE="";
var BLOW_SENS=2;

var Q=[
{q:"Sáng thứ Bảy, không deadline, không lịch học. Cậu sẽ…",o:[
["Cày một bộ phim Hàn đến tận khuya","Tập cuối chắc chắn sẽ khóc rồi 😭🍿","Tớ mong tuổi 22 của cậu sẽ được xem thật nhiều bộ phim hay, và cái kết nào cũng đẹp như cậu muốn."],
["Học thêm tiếng Hàn hoặc tiếng Anh","Chăm vậy, sau này đi Seoul khỏi cần phiên dịch 📚","Tớ tin cậu sẽ ngày càng giỏi tiếng Anh, tiếng Hàn, và cánh cửa nào cậu muốn gõ cũng sẽ mở ra."],
["Bật Playlist Cortis thật to","Cả xóm sắp thuộc lời bài hát luôn rồi 🎶","Tớ mong những bài hát cậu yêu sẽ luôn vang lên đúng vào những lúc cậu cần được vỗ về nhất."],
["Ngủ nướng, mặc kệ cả thế giới","Quyết định sáng suốt nhất trong ngày 😴","Tớ mong cậu luôn có những buổi sáng chậm rãi, những giấc ngủ thật ngon và một tâm trạng thật nhẹ."]]},
{q:"Có một vé máy bay miễn phí, cậu sẽ bay đến…",o:[
["Seoul","Nhớ mua quà về cho tớ nhé 😆","Tớ cũng mong cậu sớm đặt chân đến Seoul thêm nhiều lần nữa, đi giữa trời lạnh với cốc tteokbokki nóng hổi trên tay."],
["Đảo Jeju","Nghe tiếng sóng biển là thấy bình yên rồi 🌊","Tớ cũng mong cậu sẽ có thật nhiều chuyến đi xa, vừa đẹp vừa bình yên."],
["Về nhà ăn cơm mẹ nấu","Không đâu bằng nhà thật 🏠","Tớ cũng mong dù đi xa đến đâu, cậu cũng luôn có một nơi ấm áp để trở về."],
["Đâu cũng được, miễn đi cùng bạn bè","Vậy cho tớ đăng ký một suất nhé ✋","Tớ cũng mong đi đâu cậu cũng có bạn bè ở bên, và cười thật nhiều."]]},
{q:"Hồi cấp 3, kỉ niệm cậu nhớ nhất là…",o:[
["Những buổi nói chuyện lén với tớ, Chi Tống, Thư trong giờ học","Cái bàn đó giữ biết bao nhiêu bí mật 🤫","Những ngày ngồi cùng bàn với cậu sẽ luôn là một trong những ký ức ấm áp nhất của tớ."],
["Những giờ ra chơi tranh thủ ngủ vội","Giờ ra chơi mới là tiết quan trọng nhất ⏰","Thêm nữa, tớ mong rằng mỗi khi nhớ về những giờ ra chơi năm ấy, cậu đều mỉm cười."],
["Những mùa thi căng thẳng","Qua hết rồi, giờ nhìn lại thấy tự hào ghê 💪","Nghĩ lại thì cậu đã vượt qua những mùa thi năm ấy, và tớ tin cậu cũng sẽ vượt qua mọi thử thách ở phía trước."],
["Những trò đùa của cả đám con trai","Nhắc lại là cười không ngậm được miệng 🤣","Nghĩ lại thì những trò đùa năm ấy đến giờ vẫn làm tớ bật cười, và tớ mong cậu cũng vậy."]]},
{q:"Điều ước sinh nhật của cậu là…",o:[
["Đi concert Cortis","Nhớ hét thật to nhé 🎤","Và tớ mong ngày cậu được hét thật to trong concert Cortis sẽ đến thật sớm."],
["Nói tiếng Hàn như người bản xứ","Annyeong, Vy-ssi! 🇰🇷","Và tớ mong cậu sẽ nói tiếng Hàn trôi chảy như người bản xứ heheh."],
["Luôn vui vẻ","Điều ước nhỏ mà quý nhất ☀️","Và tớ mong nụ cười sẽ ở lại trên gương mặt cậu thật lâu."],
["May mắn đến liên tục","Nhận ngay, không cần xếp hàng 🍀","Và tớ mong may mắn sẽ đến với cậu liên tục, không cần phải xếp hàng."],
["✍️ Điều ước khác của cậu…","",null]]}];

var $=function(i){return document.getElementById(i)},ans=[],qi=0;
function go(n){document.querySelectorAll(".scr").forEach(function(s){s.classList.remove("on")});$("s"+n).classList.add("on")}
function conf(){var c=["#f06292","#ffd54f","#81d4fa","#b39ddb","#a5d6a7","#ffab91"];
 for(var i=0;i<60;i++){var e=document.createElement("i");e.className="cf";e.style.background=c[i%6];
  e.style.setProperty("--x",(Math.random()*90-45)+"vw");e.style.setProperty("--y",(Math.random()*70-45)+"vh");e.style.setProperty("--r",(Math.random()*900)+"deg");
  e.style.borderRadius=i%3?"2px":"50%";document.body.appendChild(e);setTimeout(function(n){n.remove()}.bind(null,e),2000)}}

/* ---------- NHẠC ---------- */
var wantMusic=false,playing=false,started=false,mctx=null,master=null,timer=null,nextAt=0,fileAudio=null,micActive=false,BPM=100;
/* Happy Birthday: [số nốt MIDI, số phách] */
var TUNE=[[67,.75],[67,.25],[69,1],[67,1],[72,1],[71,2],[67,.75],[67,.25],[69,1],[67,1],[74,1],[72,2],
[67,.75],[67,.25],[79,1],[76,1],[72,1],[71,1],[69,1],[77,.75],[77,.25],[76,1],[72,1],[74,1],[72,2]];
function note(t,m,d){var f=440*Math.pow(2,(m-69)/12),o=mctx.createOscillator(),o2=mctx.createOscillator(),g=mctx.createGain(),g2=mctx.createGain();
 o.type="sine";o.frequency.value=f;o2.type="triangle";o2.frequency.value=f*2;g2.gain.value=.22;
 o.connect(g);o2.connect(g2);g2.connect(g);g.connect(master);
 g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.5,t+.015);g.gain.exponentialRampToValueAtTime(.001,t+d+.35);
 o.start(t);o2.start(t);o.stop(t+d+.4);o2.stop(t+d+.4)}
function cycle(){var t=mctx.currentTime+.05,b=60/BPM;
 TUNE.forEach(function(n){note(t,n[0],n[1]*b);t+=n[1]*b});
 nextAt=t+b*2;timer=setTimeout(cycle,(nextAt-mctx.currentTime)*1000)}
function updateMusicVisual(){document.body.classList.toggle("music-playing",playing&&wantMusic&&!micActive)}
function musicPlay(){if(playing)return;playing=true;updateMusicVisual();
 if(MUSIC_FILE){if(!fileAudio){fileAudio=new Audio(MUSIC_FILE);fileAudio.loop=true;fileAudio.volume=.5}
  fileAudio.play().catch(function(){playing=false;updateMusicVisual()});return}
 if(!mctx){var AC=window.AudioContext||window.webkitAudioContext;if(!AC){playing=false;return}
  mctx=new AC();master=mctx.createGain();master.gain.value=.25;master.connect(mctx.destination)}
 mctx.resume();
 if(!started){started=true;cycle()}else timer=setTimeout(cycle,Math.max(0,nextAt-mctx.currentTime)*1000)}
function musicPause(){if(!playing)return;playing=false;updateMusicVisual();
 if(MUSIC_FILE){if(fileAudio)fileAudio.pause();return}
 clearTimeout(timer);if(mctx)mctx.suspend()}
function applyMusic(){if(wantMusic&&!micActive)musicPlay();else musicPause();$("musicIcon").textContent=wantMusic?"🔊":"🔇";$("mus").setAttribute("aria-pressed",String(wantMusic));updateMusicVisual()}
$("mus").onclick=function(){wantMusic=!wantMusic;applyMusic()};

/* ---------- CÂU HỎI ---------- */
function ask(){var d=Q[qi];$("q").textContent=d.q;$("fb").textContent="";
 $("cw").hidden=true;$("ci").value="";
 $("dots").innerHTML=Q.map(function(_,i){return '<i class="'+(i<=qi?"d":"")+'"></i>'}).join("");
 $("opts").innerHTML="";d.o.forEach(function(o){var b=document.createElement("button");b.className="opt";b.textContent=o[0];
  b.onclick=function(){if($("opts").dataset.lock)return;if(o[2]===null){$("cw").hidden=false;$("ci").focus();return}$("opts").dataset.lock=1;b.classList.add("sel");ans.push(o[2]);$("fb").textContent=o[1];
   setTimeout(function(){delete $("opts").dataset.lock;qi++;if(qi<Q.length)ask();else cake()},1500)};$("opts").appendChild(b)})}

function sendCustom(){var v=$("ci").value.trim();if(!v||$("opts").dataset.lock)return;$("opts").dataset.lock=1;
 ans.push("Cậu ước: “"+v+"”. Tớ mong điều ước ấy sẽ thành sự thật, nhất định sẽ thành sự thật.");
 $("fb").textContent="Tớ ghi lại rồi nhé, nhất định sẽ thành sự thật ✨";
 setTimeout(function(){delete $("opts").dataset.lock;$("cw").hidden=true;qi++;if(qi<Q.length)ask();else cake()},1500)}
$("cb").onclick=sendCustom;
$("ci").onkeydown=function(e){if(e.key==="Enter")sendCustom()};

/* ---------- THỔI NẾN (mic hoặc chạm) ---------- */
var micStream=null,micCtx=null,raf=0,candles=[],finished=false;
function stopMic(){micActive=false;cancelAnimationFrame(raf);
 if(micStream){micStream.getTracks().forEach(function(t){t.stop()});micStream=null}
 if(micCtx){micCtx.close();micCtx=null}
 applyMusic()}
function snuff(c){if(c.classList.contains("off"))return;c.classList.add("off");c.style.setProperty("--b",0);
 if(!finished&&candles.every(function(x){return x.classList.contains("off")})){finished=true;stopMic();setTimeout(function(){go(3)},1100)}}
function lean(v){candles.forEach(function(c){if(!c.classList.contains("off"))c.style.setProperty("--b",v)});$("bar").style.width=(v*100)+"%"}
function startMic(){
 if(!navigator.mediaDevices||!navigator.mediaDevices.getUserMedia){$("mh").textContent="Máy này không dùng được mic, cậu chạm vào từng số để thổi nến nhé 👆";return}
 micActive=true;applyMusic();
 navigator.mediaDevices.getUserMedia({audio:{echoCancellation:true,noiseSuppression:false,autoGainControl:false}}).then(function(s){
  if(finished||!$("s2").classList.contains("on")){s.getTracks().forEach(function(t){t.stop()});stopMic();return}
  micStream=s;var AC=window.AudioContext||window.webkitAudioContext;micCtx=new AC();micCtx.resume();
  var an=micCtx.createAnalyser();an.fftSize=1024;micCtx.createMediaStreamSource(s).connect(an);
  var buf=new Float32Array(an.fftSize),cal=0,n=0,base=.02,meter=0,t0=performance.now(),last=t0;
  $("mh").textContent="Đang nghe… hít một hơi thật sâu rồi thổi vào mic nhé 💨";
  (function loop(now){if(!micActive)return;var dt=Math.min(.1,(now-last)/1000);last=now;
   an.getFloatTimeDomainData(buf);var sum=0;for(var i=0;i<buf.length;i++)sum+=buf[i]*buf[i];var rms=Math.sqrt(sum/buf.length);
   if(now-t0<700){cal+=rms;n++;base=Math.min(.08,cal/n)}
   else{var thr=Math.max(.05,base*3)/BLOW_SENS;meter+=rms>thr?dt/.6:-dt/1.0;meter=Math.max(0,Math.min(1,meter))}
   lean(meter);
   if(meter>=1){candles.forEach(function(c,i){setTimeout(function(){snuff(c)},i*350)});return}
   raf=requestAnimationFrame(loop)})(t0);
 }).catch(function(){micActive=false;applyMusic();$("mh").textContent="Không bật được mic, cậu chạm vào từng số để thổi nến nhé 👆"})}
function cake(){stopMic();go(2);finished=false;var cake=$("cake");candles=[];
 cake.querySelectorAll(".cd").forEach(function(n){n.remove()});lean(0);
 $("mh").textContent="Cho phép dùng mic rồi thổi thật mạnh vào mic nhé!";
 ["2","2"].forEach(function(d,i){var c=document.createElement("div");c.className="cd num";c.textContent=d;
  c.style.left=(i?130:62)+"px";c.onclick=function(){snuff(c)};cake.appendChild(c);candles.push(c)});
 startMic()}

/* ---------- LỜI CHÚC ---------- */
/* =================================
   VOICE MESSAGE
================================= */

var voiceAudio = $("voiceAudio");
var voiceCard = $("voiceCard");
var voiceBtn = $("voiceBtn");
var voiceStatus = $("voiceStatus");

// Đưa âm thanh về trạng thái ban đầu
function resetVoiceMessage() {

    if (!voiceAudio) return;

    voiceAudio.pause();
    voiceAudio.currentTime = 0;

    voiceCard.classList.remove("voice-playing");

    voiceBtn.textContent = "▶";
    voiceBtn.setAttribute("aria-label", "Phát lời nhắn");
    voiceStatus.textContent = "";
}

// Khi nhấn nút Play/Pause
voiceBtn.onclick = function() {

    if (voiceAudio.paused) {

        // Phát file ghi âm
        voiceAudio.play().catch(function() {

            voiceStatus.textContent =
                "Không phát được file ghi âm. Hãy kiểm tra lại thư mục audio nhé!";

        });

    } else {

        // Tạm dừng
        voiceAudio.pause();

    }

};

// Khi bắt đầu phát
voiceAudio.addEventListener("play", function() {

    voiceCard.classList.add("voice-playing");

    voiceBtn.textContent = "Ⅱ";
    voiceBtn.setAttribute("aria-label", "Tạm dừng lời nhắn");
    voiceStatus.textContent = "Đang phát lời nhắn";

});

// Khi tạm dừng
voiceAudio.addEventListener("pause", function() {

    voiceCard.classList.remove("voice-playing");

    if (voiceAudio.ended) return;

    if (voiceAudio.currentTime < 0.1) {

        voiceBtn.textContent = "▶";
        voiceBtn.setAttribute("aria-label", "Phát lời nhắn");
        voiceStatus.textContent = "Sẵn sàng phát lời nhắn";

    } else {

        voiceBtn.textContent = "▶";
        voiceBtn.setAttribute("aria-label", "Tiếp tục phát lời nhắn");
        voiceStatus.textContent = "Đã tạm dừng";

    }

});

// Khi phát hết file
voiceAudio.addEventListener("ended", function() {

    voiceCard.classList.remove("voice-playing");

    voiceBtn.textContent = "↻";
    voiceBtn.setAttribute("aria-label", "Phát lại lời nhắn");
    voiceStatus.textContent = "Đã nghe hết lời nhắn";

});

// Khi không tìm thấy file
voiceAudio.addEventListener("error", function() {

    voiceStatus.textContent =
        "Không tìm thấy file âm thanh.";

});
function type(el,t,done){var i=0,fin=false;el.textContent="";
 function end(){if(fin)return;fin=true;clearInterval(iv);el.textContent=t;done()}
 var iv=setInterval(function(){el.textContent=t.slice(0,++i);if(i>=t.length)end()},18);
 el.parentNode.onclick=end}
$("go").onclick=function(){qi=0;ans=[];wantMusic=true;applyMusic();go(1);ask()};
$("gift").onclick=function(){var g=this;if(g.classList.contains("open"))return;g.classList.add("open");conf();
 setTimeout(function(){go(4);$("n1").hidden=true;$("voiceCard").hidden = true;
  resetVoiceMessage();
  var t="Chúc mừng sinh nhật tuổi 22, Quỳnh Vy! 🎂\n"+ans.join(" ")+"\nTừ hồi mẫu giáo, qua những năm tháng cấp 3 ngồi cùng bàn, đến tận bây giờ, tớ thấy mình thật may mắn vì có người bạn như cậu. Tuổi mới, hãy cứ là chính cậu, mở lòng với cuộc sống xung quanh và thật rạng rỡ nhé.\n\n Nghĩa";
 conf();

type($("wish"),t,function(){

    // Hiện cassette sau khi đọc xong thư
    $("voiceCard").hidden = false;

    // Hiện nút hộp quà nhỏ
    $("n1").hidden = false;

})},1000)};
$("n1").onclick=function(){

    resetVoiceMessage();

    go(5);

};

$("re").onclick=function(){

    resetVoiceMessage();

    stopMic();

    $("gift").classList.remove("open");

    go(0);

};

/* ---------- HIỆU ỨNG TRANG TRÍ ---------- */
function initAmbientEffects(){
 var field=$("starfield"),symbols=["✦","✧","⋆","·"];
 if(field){for(var i=0;i<24;i++){var star=document.createElement("span");star.textContent=symbols[i%symbols.length];
  star.style.left=(Math.random()*100)+"%";star.style.top=(Math.random()*100)+"%";
  star.style.fontSize=(8+Math.random()*10)+"px";
  star.style.setProperty("--star-duration",(4.5+Math.random()*5)+"s");
  star.style.setProperty("--star-delay",(-Math.random()*8)+"s");field.appendChild(star)}}
 var reduced=window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches;
 var finePointer=window.matchMedia&&window.matchMedia("(pointer: fine)").matches;
 if(finePointer&&!reduced){var lastHeart=0;
  document.addEventListener("pointermove",function(e){var now=performance.now();if(now-lastHeart<90)return;lastHeart=now;
   var heart=document.createElement("span");heart.className="cursor-heart";heart.textContent=Math.random()>.45?"♡":"♥";
   heart.style.left=e.clientX+"px";heart.style.top=e.clientY+"px";
   heart.style.setProperty("--heart-drift",(Math.random()*24-12)+"px");
   heart.style.setProperty("--heart-rotate",(Math.random()*50-25)+"deg");
   document.body.appendChild(heart);window.setTimeout(function(){heart.remove()},950);
  },{passive:true});}
}
initAmbientEffects();
})();
