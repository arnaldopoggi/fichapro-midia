import json, sys
SITE = "https://cdn.creativeclaw.co/u/7ff05181/images/b19dde71-64a4-4b3e-862f-69edea765dbf.png"

CSS = """
*{box-sizing:border-box;margin:0;padding:0}
html,body{width:1080px;height:1920px;background:#000;overflow:hidden}
#root{position:relative;width:1080px;height:1920px;overflow:hidden;font-family:'Plus Jakarta Sans',sans-serif;color:#fff}
#cam{position:absolute;inset:0;z-index:0;transform-origin:50% 40%}
#base{position:absolute;inset:0;width:1080px;height:1920px;object-fit:cover}
.layer{position:absolute;inset:0}
#storm{background:linear-gradient(180deg,rgba(10,30,60,.55),rgba(5,20,40,.35));opacity:0;z-index:5}
#rain{background-image:repeating-linear-gradient(105deg,rgba(255,255,255,0) 0 22px,rgba(200,225,255,.24) 22px 24px,rgba(255,255,255,0) 24px 70px);background-size:300px 300px;opacity:0;mix-blend-mode:screen;z-index:5}
#sun{background:radial-gradient(circle at 50% 0%,rgba(255,214,120,.45),rgba(255,214,120,0) 60%);opacity:0;z-index:5}
#flash{background:#fff;opacity:0;z-index:40}
#prog{position:absolute;left:0;top:0;height:10px;width:1080px;background:linear-gradient(90deg,#5ef2e9,#ffd77a);transform-origin:0 50%;z-index:45}
.topscrim{position:absolute;left:0;right:0;top:0;height:560px;background:linear-gradient(180deg,rgba(2,14,22,.88),rgba(2,14,22,0));opacity:0;z-index:8}
.hook{position:absolute;left:70px;right:70px;top:170px;opacity:0;z-index:9}
.hook .tag{display:inline-block;font-size:30px;font-weight:700;letter-spacing:.12em;color:#5ef2e9;border:2px solid rgba(94,242,233,.5);border-radius:999px;padding:10px 26px;margin-bottom:22px;background:rgba(4,18,26,.6)}
.hook h1{font-size:88px;line-height:1.02;font-weight:800;text-shadow:0 6px 30px rgba(0,0,0,.6)}
em{font-style:normal;color:#5ef2e9}
.stamp{position:absolute;left:0;right:0;top:300px;text-align:center;font-size:150px;font-weight:800;line-height:.95;letter-spacing:-.02em;color:#fff;text-shadow:0 0 40px rgba(94,242,233,.9),0 10px 40px rgba(0,0,0,.6);opacity:0;z-index:9}
.stamp span{display:block;color:#ffd77a}
.chip{position:absolute;left:70px;top:190px;display:flex;align-items:center;gap:20px;font-size:54px;font-weight:800;background:rgba(4,18,26,.85);border:3px solid #5ef2e9;border-radius:28px;padding:22px 34px;box-shadow:0 20px 50px rgba(0,0,0,.45);opacity:0;z-index:9;max-width:940px}
.chip i{font-style:normal;font-size:62px}
.word{position:absolute;left:0;right:0;top:250px;text-align:center;opacity:0;z-index:9}
.word b{display:inline-block;font-size:94px;font-weight:800;letter-spacing:-.02em;background:linear-gradient(90deg,#5ef2e9,#ffd77a);-webkit-background-clip:text;background-clip:text;color:transparent;filter:drop-shadow(0 8px 30px rgba(0,0,0,.6))}
.word small{display:block;font-size:40px;font-weight:700;color:#fff;letter-spacing:.1em;margin-bottom:10px;text-shadow:0 4px 20px rgba(0,0,0,.7)}
.backdrop{background:radial-gradient(circle at 50% 40%,rgba(10,60,70,.93),rgba(2,10,16,.97));opacity:0;z-index:12}
.cut{opacity:0;z-index:14}
.label{position:absolute;left:60px;right:60px;top:110px;text-align:center}
.label small{display:block;font-size:30px;font-weight:700;letter-spacing:.14em;color:#5ef2e9;margin-bottom:12px}
.label b{display:block;font-size:64px;line-height:1.05;font-weight:800}
.phone{position:absolute;left:220px;top:390px;width:640px;height:1300px;border-radius:64px;background:#0b1116;border:14px solid #1d262d;box-shadow:0 40px 120px rgba(0,0,0,.7),0 0 0 3px #3a4650;overflow:hidden}
.screen{position:absolute;left:0;top:0;width:612px;height:1272px;overflow:hidden;border-radius:50px}
.screen img{position:absolute;left:0;top:0;width:612px;height:auto}
.notch{position:absolute;left:50%;top:14px;width:170px;height:38px;margin-left:-85px;background:#05080a;border-radius:20px;z-index:3}
.hl{position:absolute;left:24px;right:24px;border:5px solid #ffd77a;border-radius:26px;box-shadow:0 0 0 2000px rgba(0,0,0,.35),0 0 30px rgba(255,215,122,.7);opacity:0;z-index:2}
.sweep{position:absolute;top:-200px;bottom:-200px;width:420px;left:-600px;background:linear-gradient(90deg,rgba(94,242,233,0),rgba(94,242,233,.55),rgba(255,215,122,0));transform:skewX(-14deg);opacity:0;z-index:35}
#pip{position:absolute;right:46px;bottom:150px;width:250px;height:250px;border-radius:50%;overflow:hidden;border:6px solid #5ef2e9;box-shadow:0 20px 50px rgba(0,0,0,.6);opacity:0;z-index:20}
#pip video{position:absolute;left:-30px;top:-60px;width:310px;height:551px;object-fit:cover}
#endcard{position:absolute;left:0;right:0;bottom:0;height:840px;background:linear-gradient(180deg,rgba(2,14,22,0),rgba(2,14,22,.93) 30%,#03121a);opacity:0;z-index:25}
#endcard .inner{position:absolute;left:70px;right:70px;bottom:170px}
#endcard h2{font-size:96px;font-weight:800;line-height:1}
#endcard .url{margin-top:26px;display:inline-block;font-size:48px;font-weight:800;color:#04121a;background:#5ef2e9;border-radius:22px;padding:18px 30px}
#endcard ul{list-style:none;margin-top:30px;font-size:38px;font-weight:700;line-height:1.55;color:#d7f6f4}
#endcard .note{margin-top:18px;font-size:26px;color:#8fb3b6}
"""

def phone(i, small, big, hl=True):
    h = f'<div id="hl{i}" class="hl" style="top:0;height:100px"></div>' if hl else ''
    return (f'<div id="bd{i}" class="layer backdrop"></div>\n'
            f'<div id="cut{i}" class="layer cut"><div class="label"><small id="s{i}">{small}</small><b id="b{i}">{big}</b></div>'
            f'<div class="phone"><div class="notch"></div><div class="screen"><img id="img{i}" src="{SITE}">{h}</div></div></div>')

ENDCARD = ('<div id="endcard"><div class="inner"><h2>Terra <em>à Vista</em></h2>'
           '<div class="url">terra.oceanosistemas.com.br</div>'
           '<ul><li>✓ App gratuito para começar</li><li>✓ Sem senha de banco</li><li>✓ Não oferece empréstimos</li></ul>'
           '<div class="note">Conteúdo educacional. Não é promessa de resultado.</div></div></div>')

HELPERS = """
var S=612/860; function y(px){return -Math.round(px*S);} function P(px){return Math.round(px*S);}
var tl=gsap.timeline({paused:true});
function cutIn(i,t){tl.to('#bd'+i,{opacity:1,duration:.3},t);tl.fromTo('#cut'+i,{opacity:0,y:220,scale:.96},{opacity:1,y:0,scale:1,duration:.5,ease:'power3.out'},t+.05);tl.to('#pip',{opacity:1,duration:.3},t+.15);}
function cutOut(i,t){tl.to(['#cut'+i,'#bd'+i],{opacity:0,duration:.3},t);tl.to('#pip',{opacity:0,duration:.25},t);}
function scrollTo(i,px,t,d){tl.to('#img'+i,{y:y(px),duration:d||.8,ease:'power2.inOut'},t);}
function hl(i,top,h,t0,t1){tl.set('#hl'+i,{top:P(top),height:P(h)},t0-.05);tl.to('#hl'+i,{opacity:1,duration:.25},t0);tl.to('#hl'+i,{opacity:0,duration:.2},t1);}
function relabel(i,s,b,t){tl.set('#s'+i,{textContent:s},t).set('#b'+i,{textContent:b},t);tl.fromTo('#b'+i,{opacity:0,y:20},{opacity:1,y:0,duration:.3,immediateRender:false},t);}
function chip(id,t0,t1){tl.to('#scrim',{opacity:1,duration:.3},t0);tl.fromTo(id,{opacity:0,x:-80},{opacity:1,x:0,duration:.45,ease:'back.out(1.6)'},t0+.05);tl.to(id,{opacity:0,x:60,duration:.3},t1);tl.to('#scrim',{opacity:0,duration:.3},t1+.1);}
function pop(id,t0,t1){tl.fromTo(id,{opacity:0,scale:.4},{opacity:1,scale:1,duration:.35,ease:'back.out(2.2)'},t0);tl.to(id,{opacity:0,scale:1.12,duration:.28,ease:'power2.in'},t1);}
function punch(t,d){tl.to('#cam',{scale:1.12,duration:.35,ease:'power2.out'},t);tl.to('#cam',{scale:1,duration:.6,ease:'power2.inOut'},t+(d||1.5));}
function sweep(t){tl.fromTo('#sweep',{x:0,opacity:1},{x:2200,opacity:1,duration:.55,ease:'power2.inOut',immediateRender:false},t);tl.set('#sweep',{opacity:0},t+.56);}
"""

def build(name, dur, media_start, video, audio, body, js):
    ms = f' data-media-start="{media_start}"' if media_start else ''
    return f"""<!doctype html>
<html lang="pt-BR"><head><meta charset="utf-8"><title>{name}</title>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@500;700;800&display=swap" rel="stylesheet">
<script src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/gsap.min.js"></script>
<style>{CSS}</style></head><body>
<div id="root" data-composition-id="main" data-width="1080" data-height="1920" data-duration="{dur}">
<div id="cam"><video id="base" class="clip" data-start="0" data-duration="{dur}"{ms} data-track-index="0" src="{video}" muted playsinline preload="auto"></video></div>
<audio id="voz" data-start="0" data-duration="{dur}"{ms} data-track-index="1" src="{audio}" preload="auto"></audio>
<div id="ov" class="clip" data-start="0" data-duration="{dur}" data-track-index="3" style="position:absolute;inset:0;z-index:10">
<div id="storm" class="layer"></div><div id="rain" class="layer"></div><div id="sun" class="layer"></div>
<div id="scrim" class="topscrim"></div>
{body}
{ENDCARD}
<div id="sweep" class="sweep"></div><div id="flash" class="layer"></div><div id="prog"></div>
</div>
<div id="pip"><video id="pipv" class="clip" data-start="0" data-duration="{dur}"{ms} data-track-index="2" src="{video}" muted playsinline preload="auto"></video></div>
</div>
<script>(function(){{{HELPERS}
tl.fromTo('#prog',{{scaleX:0}},{{scaleX:1,ease:'none',duration:{dur}}},0);
{js}
tl.set({{}},{{}},{dur});
window.__timelines=window.__timelines||{{}};window.__timelines.main=tl;}})();</script>
</body></html>"""

# ---------------- V2: Por que funciona (31s)
v2_body = """
<div id="hook" class="hook"><div class="tag">TERRA À VISTA</div><h1>Por que esse app <em>funciona</em>?</h1></div>
<div id="c1" class="chip"><i>🧪</i>Método com começo, meio e fim</div>
<div id="c2" class="chip"><i>🌊</i>No meio do caos das dívidas</div>
""" + phone(1, "UMA TRILHA", "Para pagar todas as dívidas") + """
<div id="c3" class="chip"><i>🧭</i>Sensação de controle</div>
""" + phone(2, "DIA A DIA", "Uma missão por vez") + """
<div id="w1" class="word"><small>SENSAÇÃO DE</small><b>EMPODERAMENTO</b></div>
<div id="w2" class="stamp">VOCÊ É<span>CAPAZ.</span></div>
"""
v2_js = """
tl.to('#scrim',{opacity:1,duration:.3},0);
tl.fromTo('#hook',{opacity:0,y:40},{opacity:1,y:0,duration:.5,ease:'power3.out'},0.1);
tl.to('#hook',{opacity:0,y:-30,duration:.35},2.55);
tl.to('#scrim',{opacity:0,duration:.2},2.6);
punch(2.75,2.4); chip('#c1',2.75,5.8);
tl.to('#storm',{opacity:1,duration:.4},6.0);tl.to('#rain',{opacity:.9,duration:.4},6.0);
tl.fromTo('#rain',{backgroundPosition:'0px 0px'},{backgroundPosition:'-120px 1600px',ease:'none',duration:3},6.0);
chip('#c2',6.05,8.6);
tl.to(['#storm','#rain'],{opacity:0,duration:.3},8.85);
sweep(8.75);
cutIn(1,8.95);
scrollTo(1,2230,9.0,.01);
hl(1,40,980,9.6,11.6);
relabel(1,'PRIORIDADE','Ele escolhe por onde começar',11.95);
scrollTo(1,7150,11.8,.9);
hl(1,90,420,12.8,15.3);
cutOut(1,15.55);
punch(15.8,1.8); chip('#c3',15.8,18.1);
sweep(18.25);
cutIn(2,18.45);
scrollTo(2,7200,18.5,.01);
hl(2,465,400,19.0,20.6);
relabel(2,'DÍVIDA APÓS DÍVIDA','Você vai vencendo uma por uma',20.9);
hl(2,895,560,21.3,23.6);
cutOut(2,23.85);
tl.to('#sun',{opacity:1,duration:.6},24.0);
pop('#w1',24.1,27.2); punch(24.1,2.6);
tl.to('#flash',{opacity:.7,duration:.06},28.15).to('#flash',{opacity:0,duration:.4},28.21);
pop('#w2',28.2,29.3);
tl.to('#sun',{opacity:0,duration:.5},29.0);
tl.fromTo('#endcard',{opacity:0,y:120},{opacity:1,y:0,duration:.6,ease:'power3.out'},29.3);
"""

# ---------------- V4: Tá chovendo (21.5s, media start 1.2)
v4_body = """
<div id="hook" class="hook"><div class="tag">TERRA À VISTA</div><h1>Mar <em>agitado</em> de dívidas?</h1></div>
<div id="st" class="stamp">TERRA<span>À VISTA!</span></div>
<div id="c1" class="chip"><i>📣</i>Pense que notícia boa</div>
""" + phone(1, "CONHEÇA O APP", "Terra à Vista") + """
<div id="c2" class="chip"><i>🏝️</i>Rumo à terra firme</div>
""" + phone(2, "LIVRE DAS DÍVIDAS", "Veja em quanto tempo") + """
<div id="w1" class="word"><small>PROJETE O</small><b>PRÓXIMO ANO</b></div>
"""
v4_js = """
tl.set('#storm',{opacity:1},0).set('#rain',{opacity:.9},0);
tl.fromTo('#rain',{backgroundPosition:'0px 0px'},{backgroundPosition:'-160px 1500px',ease:'none',duration:5.6},0);
tl.to('#scrim',{opacity:1,duration:.3},0);
tl.fromTo('#hook',{opacity:0,y:40},{opacity:1,y:0,duration:.5,ease:'power3.out'},0.05);
tl.to('#hook',{opacity:0,y:-30,duration:.35},4.9);
tl.to('#scrim',{opacity:0,duration:.3},5.0);
punch(0.6,4.4);
tl.to('#flash',{opacity:.85,duration:.08},5.6).to('#flash',{opacity:0,duration:.5},5.68);
tl.set('#rain',{opacity:0},5.65).to('#storm',{opacity:0,duration:.6},5.65);
tl.to('#sun',{opacity:1,duration:.8},5.65).to('#sun',{opacity:.3,duration:1},6.8);
pop('#st',5.65,6.45);
chip('#c1',6.6,7.45);
sweep(7.4);
cutIn(1,7.6);
scrollTo(1,0,7.6,.01);
hl(1,720,420,8.3,9.6);
relabel(1,'COMECE GRÁTIS','terra.oceanosistemas.com.br',9.85);
hl(1,1190,150,10.1,12.1);
tl.to('#sun',{opacity:0,duration:.4},12.0);
cutOut(1,12.35);
punch(12.55,1.6); chip('#c2',12.55,14.35);
sweep(14.4);
cutIn(2,14.6);
scrollTo(2,2230,14.6,.01);
hl(2,40,980,15.2,17.0);
cutOut(2,17.3);
pop('#w1',17.5,19.5); punch(17.5,2.0);
tl.fromTo('#endcard',{opacity:0,y:120},{opacity:1,y:0,duration:.6,ease:'power3.out'},19.6);
"""

out = {
 'v2': build('Terra a Vista - Por que funciona', 31, None,
             'https://cdn.creativeclaw.co/u/7ff05181/videos/abaee52c-1b14-4cc5-b5bc-f068bfd1bbe8.mp4',
             'https://cdn.creativeclaw.co/u/7ff05181/audio/0826521e-2a67-4fa7-b964-1045624109e3-transcribe.m4a', v2_body, v2_js),
 'v4': build('Terra a Vista - Ta chovendo', 21.5, 1.2,
             'https://cdn.creativeclaw.co/u/7ff05181/videos/cc2a305f-5179-411d-9ed7-6d9bef69afba.mp4',
             'https://cdn.creativeclaw.co/u/7ff05181/audio/92e659d5-c849-43fb-90c9-f373a0114719-transcribe.m4a', v4_body, v4_js),
}
for k,v in out.items():
    open(k+'.html','w').write(v)
print({k:len(v) for k,v in out.items()})
