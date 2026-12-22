import math, pathlib, shutil
ROOT = pathlib.Path('/home/user/my-first-project')
OUT = ROOT/'ads'/'src'
FONTS = ROOT/'node_modules/@fontsource'
shutil.copy(ROOT/'public/images/mascot/arty-main.webp', OUT/'arty.webp')
shutil.copy(ROOT/'public/images/brand/logo-oshm16.jpg', OUT/'logo.jpg')
PHONE='(048) 720-23-52'
def ff(fam,wt,sub,file,rng):
    return f"@font-face{{font-family:'{fam}';font-weight:{wt};src:url('file://{FONTS}/{file}') format('woff2');unicode-range:{rng};}}"
CY='U+0400-04FF,U+2116'; LA='U+0000-00FF,U+2013,U+2014,U+2019,U+00AB,U+00BB,U+2192'
fonts=''.join([
 ff('Manrope',400,'c','manrope/files/manrope-cyrillic-400-normal.woff2',CY),
 ff('Manrope',700,'c','manrope/files/manrope-cyrillic-700-normal.woff2',CY),
 ff('Manrope',800,'c','manrope/files/manrope-cyrillic-700-normal.woff2',CY),
 ff('Manrope',400,'l','manrope/files/manrope-latin-400-normal.woff2',LA),
 ff('Manrope',700,'l','manrope/files/manrope-latin-700-normal.woff2',LA),
 ff('Manrope',800,'l','manrope/files/manrope-latin-700-normal.woff2',LA),
 ff('Cormorant Garamond',600,'c','cormorant-garamond/files/cormorant-garamond-cyrillic-600-normal.woff2',CY),
 ff('Cormorant Garamond',600,'l','cormorant-garamond/files/cormorant-garamond-latin-600-normal.woff2',LA),
])
def harmono(w,h,seed,color='#A69ABF',op=.35,n=3):
    paths=''
    for k in range(n):
        a=3+k+seed%3; b=2+k*2+seed%2; d=(seed*0.7+k)
        pts=[]
        for i in range(0,721):
            t=i/720*2*math.pi*2
            x=w/2+ (w*.55)*math.sin(a*t+d)*math.exp(-t*.04)
            y=h/2+ (h*.55)*math.sin(b*t)*math.exp(-t*.04)
            pts.append(f"{x:.1f},{y:.1f}")
        paths+=f'<polyline points="{" ".join(pts)}" fill="none" stroke="{color}" stroke-width="1.6" opacity="{op}"/>'
    return f'<svg class="harm" width="{w}" height="{h}" viewBox="0 0 {w} {h}">{paths}</svg>'
CSS=fonts+"""
*{box-sizing:border-box;margin:0}body{font-family:Manrope,sans-serif;color:#281D35;overflow:hidden}
.canvas{position:relative;overflow:hidden}
.harm{position:absolute;inset:0;pointer-events:none}
h1,h2{font-family:'Cormorant Garamond',serif;font-weight:600;line-height:1.02;letter-spacing:-.01em}
.eyebrow{font-weight:800;letter-spacing:.18em;text-transform:uppercase;font-size:26px;opacity:.7}
.pill{display:inline-block;padding:18px 34px;border-radius:999px;font-weight:800}
.lime{background:#C5DB74;color:#281D35}.plum{background:#281D35;color:#F6F1EA}.glass{background:rgba(255,255,255,.7)}
.chip{display:inline-block;padding:14px 26px;border-radius:999px;font-weight:700;font-size:30px;margin:6px 6px 0 0}
.c1{background:#F3DFE8}.c2{background:#E3DBEF}.c3{background:#DFEAC0}
.brand{position:absolute;display:flex;align-items:center;gap:18px;font-family:'Cormorant Garamond',serif;font-weight:600;font-size:40px}
.brand img{width:64px;height:64px;border-radius:50%}
.arty{position:absolute;filter:drop-shadow(0 18px 30px rgba(40,29,53,.25))}
.card{border-radius:44px;padding:44px}
"""
def page(w,h,bg,inner,name,seed=1,hcol='#A69ABF',hop=.35):
    html=f"<!doctype html><meta charset=utf-8><style>{CSS}body{{width:{w}px;height:{h}px}}.canvas{{width:{w}px;height:{h}px;background:{bg}}}</style><div class=canvas>{harmono(w,h,seed,hcol,hop)}{inner}</div>"
    (OUT/f'{name}.html').write_text(html,encoding='utf-8')
brand=lambda x,y,dark=False:f'<div class=brand style="left:{x}px;top:{y}px;color:{"#F6F1EA" if dark else "#281D35"}"><img src="logo.jpg">ART SPACE 16</div>'
DIRS=['Фортепіано','Гітара','Укулеле','Баян та акордеон','Сольний спів','Образотворче мистецтво']
chips=''.join(f'<span class="chip c{i%3+1}">{d}</span>' for i,d in enumerate(DIRS))
# 1 post 1080x1350
page(1080,1350,'#F6F1EA',f'''{brand(70,64)}
<div style="position:absolute;left:70px;top:200px;width:620px"><div class=eyebrow>Одеська школа мистецтв №16</div>
<h1 style="font-size:112px;margin-top:22px">Знайомтеся: ART SPACE 16</h1>
<p style="font-size:38px;line-height:1.35;margin-top:34px;max-width:560px">Знайдіть напрям за 2 хвилини та запишіться на консультацію.</p></div>
<img class=arty src="arty.webp" style="right:-20px;top:300px;width:470px">
<div style="position:absolute;left:70px;top:900px;width:940px">{chips}</div>
<div style="position:absolute;left:70px;bottom:70px;right:70px;display:flex;justify-content:space-between;align-items:center">
<span class="pill lime" style="font-size:36px">Пройдіть тест ART DISCOVERY</span><span style="font-size:34px;font-weight:700">{PHONE}</span></div>''','1-post',1)
# carousel
def slide(n,bg,inner,dark=False,seed=2):
    page(1080,1350,bg,f'{brand(70,64,dark)}<div style="position:absolute;right:70px;top:76px;font-weight:800;font-size:30px;opacity:.6;color:{"#F6F1EA" if dark else "#281D35"}">{n}/4</div>{inner}',f'2-carousel-{n}',seed,'#F6F1EA' if dark else '#A69ABF',.18 if dark else .35)
slide(1,'#281D35','''<div style="position:absolute;left:70px;top:300px;width:900px;color:#F6F1EA"><div class=eyebrow style="color:#C5DB74;opacity:1">ART SPACE 16</div><h1 style="font-size:150px;margin-top:26px">Знайдіть напрям за 2 хвилини</h1></div>
<img class=arty src="arty.webp" style="right:30px;bottom:170px;width:520px">
<span class="pill lime" style="position:absolute;left:70px;bottom:90px;font-size:36px">Гортайте далі →</span>''',True,3)
slide(2,'#E3DBEF','''<div style="position:absolute;left:70px;top:260px;width:940px"><div class=eyebrow>Крок 1</div><h1 style="font-size:140px;margin-top:20px">Пройдіть тест ART DISCOVERY</h1>
<p style="font-size:40px;line-height:1.4;margin-top:44px;max-width:820px">Тест займе близько 2 хвилин і допоможе підібрати напрям за віком і характером дитини. Він працює на сайті школи.</p></div>
<div class="card glass" style="position:absolute;left:70px;right:70px;bottom:120px;font-size:34px;font-weight:700;display:flex;justify-content:space-between;align-items:center"><span>Тест — на сайті ART SPACE 16</span><span class="pill lime" style="font-size:30px;padding:16px 30px">Пройти тест</span></div>''',False,4)
slide(3,'#F3DFE8','''<div style="position:absolute;left:70px;top:230px;width:940px"><div class=eyebrow>Крок 2</div><h1 style="font-size:130px;margin-top:18px">Дізнайтеся вік вступу</h1></div>
<div class="card glass" style="position:absolute;left:70px;right:70px;top:640px;font-size:40px;line-height:1.55">
<div style="display:flex;justify-content:space-between"><b>Фортепіано</b><span>з 6 років</span></div>
<div style="display:flex;justify-content:space-between"><b>Сольний спів</b><span>з 6 років</span></div>
<div style="display:flex;justify-content:space-between"><b>Образотворче мистецтво</b><span>з 6 років</span></div>
<div style="display:flex;justify-content:space-between"><b>Укулеле</b><span>з 7 років</span></div>
<div style="display:flex;justify-content:space-between"><b>Баян та акордеон</b><span>8–9 років</span></div>
<div style="display:flex;justify-content:space-between"><b>Гітара</b><span>з 9 років</span></div></div>
<p style="position:absolute;left:70px;bottom:90px;font-size:30px;font-weight:700;opacity:.75">Вік дитини визначається на 1 вересня.</p>''',False,5)
slide(4,'#DFEAC0',f'''<div style="position:absolute;left:70px;top:230px;width:940px"><div class=eyebrow>Крок 3</div><h1 style="font-size:140px;margin-top:18px">Запишіться на консультацію</h1>
<p style="font-size:40px;line-height:1.4;margin-top:36px">Педагоги допоможуть обрати напрям і розкажуть про вступ.</p></div>
<div class="card plum" style="position:absolute;left:70px;right:70px;bottom:110px;font-size:36px;line-height:1.5"><div style="font-size:56px;font-weight:800;color:#C5DB74">{PHONE}</div>
<div>м. Одеса, площа Молоді, 17</div><div style="opacity:.8;margin-top:8px">Документи подаються особисто до адміністрації школи, кабінет 101.</div></div>
<img class=arty src="arty.webp" style="right:40px;top:640px;width:340px">''',False,6)
# 3 story 1080x1920
page(1080,1920,'linear-gradient(170deg,#281D35 0%,#3a2b50 60%,#281D35 100%)',f'''{brand(70,90,True)}
<div style="position:absolute;left:70px;top:300px;width:940px;color:#F6F1EA"><div class=eyebrow style="color:#C5DB74;opacity:1">Одеська школа мистецтв №16</div>
<h1 style="font-size:170px;margin-top:30px">Знайдіть напрям за 2 хвилини</h1></div>
<img class=arty src="arty.webp" style="left:230px;top:900px;width:620px">
<div style="position:absolute;left:70px;right:70px;bottom:120px;text-align:center">
<span class="pill lime" style="font-size:46px;padding:28px 54px">Пройдіть тест ART DISCOVERY</span>
<div style="color:#F6F1EA;font-size:40px;font-weight:700;margin-top:44px">або зателефонуйте: {PHONE}</div></div>''','3-story',7,'#F6F1EA',.16)
# 4 visual 1200x628
page(1200,628,'#F6F1EA',f'''{brand(56,40)}
<div style="position:absolute;left:56px;top:150px;width:680px"><div class=eyebrow style="font-size:20px">Вступ до школи мистецтв</div>
<h1 style="font-size:86px;margin-top:14px">Від тесту до консультації</h1>
<div style="margin-top:22px"><span class="chip c1" style="font-size:22px;padding:10px 20px">ART DISCOVERY</span><span class="chip c2" style="font-size:22px;padding:10px 20px">Документи</span><span class="chip c3" style="font-size:22px;padding:10px 20px">Консультація</span></div></div>
<div style="position:absolute;right:0;top:0;bottom:0;width:380px;background:#281D35"></div>
<img class=arty src="arty.webp" style="right:34px;top:70px;width:320px">
<div style="position:absolute;left:56px;bottom:40px;display:flex;gap:26px;align-items:center"><span class="pill lime" style="font-size:26px;padding:14px 28px">Записатися на консультацію</span><b style="font-size:26px">{PHONE}</b></div>''','4-visual',8)
# video frames 1080x1920
def vf(i,bg,inner,dark=True,seed=1): page(1080,1920,bg,f'{brand(70,90,dark)}{inner}',f'5-video-{i}',seed,'#F6F1EA' if dark else '#A69ABF',.16 if dark else .35)
vf(1,'#281D35','<div style="position:absolute;left:70px;top:520px;width:940px;color:#F6F1EA"><h1 style="font-size:190px">Знайдіть напрям за 2 хвилини</h1></div><img class=arty src="arty.webp" style="right:40px;bottom:160px;width:600px">')
vf(2,'#F6F1EA',f'<div style="position:absolute;left:70px;top:330px;width:940px"><div class=eyebrow>Шість напрямів</div><h1 style="font-size:130px;margin-top:20px">Музика й образотворче мистецтво</h1></div><div style="position:absolute;left:70px;top:1000px;width:940px">{chips.replace("30px","40px").replace("14px 26px","20px 34px")}</div>',False,2)
vf(3,'#E3DBEF','<div style="position:absolute;left:70px;top:420px;width:940px"><div class=eyebrow>ART DISCOVERY</div><h1 style="font-size:170px;margin-top:24px">Знайдіть напрям за 2 хвилини</h1><p style="font-size:52px;line-height:1.35;margin-top:50px">Пройдіть тест ART DISCOVERY на сайті школи: він підкаже напрям за віком і характером дитини.</p></div>',False,3)
vf(4,'#F3DFE8','<div style="position:absolute;left:70px;top:380px;width:940px"><div class=eyebrow>Вік вступу</div><h1 style="font-size:140px;margin-top:20px">Фортепіано, спів, образотворче — з 6 років</h1><p style="font-size:50px;line-height:1.4;margin-top:50px">Укулеле — з 7. Баян та акордеон — 8–9. Гітара — з 9. Вік на 1 вересня.</p></div>',False,4)
vf(5,'#281D35',f'<div style="position:absolute;left:70px;top:430px;width:940px;color:#F6F1EA"><h1 style="font-size:170px">Запишіться на консультацію</h1><div style="font-size:90px;font-weight:800;color:#C5DB74;margin-top:60px">{PHONE}</div><div style="font-size:46px;margin-top:20px">м. Одеса, площа Молоді, 17</div></div><img class=arty src="arty.webp" style="right:50px;bottom:140px;width:480px">',True,5)
print('ok')
