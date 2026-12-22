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
# ===== Реклама всього сайту =====
SECT=['Напрями','Вступ','ART DISCOVERY','Батькам','ART GALLERY','ART LAB','Події','Контакти']
schips=''.join(f'<span class="chip c{i%3+1}">{d}</span>' for i,d in enumerate(SECT))
page(1080,1350,'#F6F1EA',f"""{brand(70,64)}
<div style="position:absolute;left:70px;top:200px;width:640px"><div class=eyebrow>Одеська школа мистецтв №16</div>
<h1 style="font-size:108px;margin-top:22px">Уся школа мистецтв в одному місці</h1>
<p style="font-size:36px;line-height:1.35;margin-top:30px;max-width:560px">Напрями, вступ, тест ART DISCOVERY, галерея, події й контакти на сайті ART SPACE 16.</p></div>
<img class=arty src="arty.webp" style="right:-20px;top:300px;width:450px">
<div style="position:absolute;left:70px;top:930px;width:940px">{schips}</div>
<div style="position:absolute;left:70px;bottom:70px;right:70px;display:flex;justify-content:space-between;align-items:center">
<span class="pill lime" style="font-size:36px">Відкрийте сайт школи</span><span style="font-size:34px;font-weight:700">{PHONE}</span></div>""",'1-post',1)
def slide(n,bg,inner,dark=False,seed=2):
    page(1080,1350,bg,f'{brand(70,64,dark)}<div style="position:absolute;right:70px;top:76px;font-weight:800;font-size:30px;opacity:.6;color:{"#F6F1EA" if dark else "#281D35"}">{n}/4</div>{inner}',f'2-carousel-{n}',seed,'#F6F1EA' if dark else '#A69ABF',.18 if dark else .35)
def row(a,b): return f'<div style="display:flex;justify-content:space-between;gap:20px"><b>{a}</b><span>{b}</span></div>'
slide(1,'#281D35',"""<div style="position:absolute;left:70px;top:290px;width:900px;color:#F6F1EA"><div class=eyebrow style="color:#C5DB74;opacity:1">ART SPACE 16</div><h1 style="font-size:118px;margin-top:26px">Уся школа мистецтв на одному сайті</h1></div>
<img class=arty src="arty.webp" style="right:30px;bottom:150px;width:430px">
<span class="pill lime" style="position:absolute;left:70px;bottom:90px;font-size:36px">Гортайте далі →</span>""",True,3)
slide(2,'#E3DBEF',f"""<div style="position:absolute;left:70px;top:230px;width:940px"><div class=eyebrow>Напрями і вступ</div><h1 style="font-size:120px;margin-top:18px">Шість напрямів навчання</h1></div>
<div class="card glass" style="position:absolute;left:70px;right:70px;top:640px;font-size:38px;line-height:1.55">
{row('Фортепіано','з 6 років')}{row('Сольний спів','з 6 років')}{row('Образотворче мистецтво','з 6 років')}{row('Укулеле','з 7 років')}{row('Баян та акордеон','8–9 років')}{row('Гітара','з 9 років')}</div>
<p style="position:absolute;left:70px;bottom:80px;font-size:30px;font-weight:700;opacity:.75;width:940px">Вік визначається на 1 вересня. Умови вступу і документи — у розділі «Вступ до школи».</p>""",False,4)
slide(3,'#F3DFE8',f"""<div style="position:absolute;left:70px;top:230px;width:940px"><div class=eyebrow>Вибір і запис</div><h1 style="font-size:120px;margin-top:18px">Знайдіть напрям за 2 хвилини</h1></div>
<div class="card glass" style="position:absolute;left:70px;right:70px;top:700px;font-size:38px;line-height:1.45"><b>ART DISCOVERY</b> — тест, який підкаже напрям за віком і характером дитини.<br><br><b>Консультація</b> — педагоги допоможуть обрати напрям і розкажуть про вступ.</div>
<span class="pill lime" style="position:absolute;left:70px;bottom:90px;font-size:36px">Записатися: {PHONE}</span>""",False,5)
slide(4,'#DFEAC0',f"""<div style="position:absolute;left:70px;top:230px;width:940px"><div class=eyebrow>Життя школи</div><h1 style="font-size:120px;margin-top:18px">Галерея, лабораторія, події</h1></div>
<div class="card glass" style="position:absolute;left:70px;right:70px;top:640px;font-size:36px;line-height:1.5"><b>ART GALLERY</b> — галерея творчості<br><b>ART LAB</b> — лабораторії для дітей<br><b>Новини та події</b> — афіша й архів<br><b>Батькам</b> — навчальний рік</div>
<div class="card plum" style="position:absolute;left:70px;right:70px;bottom:90px;font-size:32px;line-height:1.4"><b style="color:#C5DB74;font-size:44px">{PHONE}</b><br>м. Одеса, площа Молоді, 17</div>""",False,6)
page(1080,1920,'linear-gradient(170deg,#281D35 0%,#3a2b50 60%,#281D35 100%)',f"""{brand(70,90,True)}
<div style="position:absolute;left:70px;top:290px;width:940px;color:#F6F1EA"><div class=eyebrow style="color:#C5DB74;opacity:1">Одеська школа мистецтв №16</div>
<h1 style="font-size:160px;margin-top:30px">Уся школа на одному сайті</h1></div>
<div style="position:absolute;left:70px;top:1010px;width:940px">{schips.replace('30px','40px').replace('14px 26px','18px 32px')}</div>
<img class=arty src="arty.webp" style="right:20px;top:1330px;width:400px">
<div style="position:absolute;left:70px;bottom:120px;width:560px">
<span class="pill lime" style="font-size:42px;padding:26px 46px">Відкрийте сайт</span>
<div style="color:#F6F1EA;font-size:36px;font-weight:700;margin-top:36px">{PHONE}</div></div>""",'3-story',7,'#F6F1EA',.16)
page(1200,628,'#F6F1EA',f"""{brand(56,40)}
<div style="position:absolute;left:56px;top:150px;width:700px"><div class=eyebrow style="font-size:20px">Одеська школа мистецтв №16</div>
<h1 style="font-size:78px;margin-top:14px">Усе про школу на одному сайті</h1>
<div style="margin-top:20px"><span class="chip c1" style="font-size:21px;padding:9px 18px">Напрями</span><span class="chip c2" style="font-size:21px;padding:9px 18px">Вступ</span><span class="chip c3" style="font-size:21px;padding:9px 18px">ART DISCOVERY</span><span class="chip c1" style="font-size:21px;padding:9px 18px">Галерея</span><span class="chip c2" style="font-size:21px;padding:9px 18px">Події</span></div></div>
<div style="position:absolute;right:0;top:0;bottom:0;width:380px;background:#281D35"></div>
<img class=arty src="arty.webp" style="right:34px;top:70px;width:320px">
<div style="position:absolute;left:56px;bottom:40px;display:flex;gap:26px;align-items:center"><span class="pill lime" style="font-size:26px;padding:14px 28px">Відкрийте сайт школи</span><b style="font-size:26px">{PHONE}</b></div>""",'4-visual',8)
def vf(i,bg,inner,dark=True,seed=1): page(1080,1920,bg,f'{brand(70,90,dark)}{inner}',f'5-video-{i}',seed,'#F6F1EA' if dark else '#A69ABF',.16 if dark else .35)
vf(1,'#281D35','<div style="position:absolute;left:70px;top:500px;width:940px;color:#F6F1EA"><div class=eyebrow style="color:#C5DB74;opacity:1">Одеська школа мистецтв №16</div><h1 style="font-size:170px;margin-top:30px">Уся школа мистецтв на одному сайті</h1></div><img class=arty src="arty.webp" style="right:40px;bottom:140px;width:520px">')
vf(2,'#F6F1EA',f'<div style="position:absolute;left:70px;top:330px;width:940px"><div class=eyebrow>Напрями навчання</div><h1 style="font-size:130px;margin-top:20px">Шість напрямів: музика й образотворче мистецтво</h1></div><div style="position:absolute;left:70px;top:1050px;width:940px">{chips.replace("30px","40px").replace("14px 26px","20px 34px")}</div>',False,2)
vf(3,'#E3DBEF','<div style="position:absolute;left:70px;top:380px;width:940px"><div class=eyebrow>Вступ і ART DISCOVERY</div><h1 style="font-size:140px;margin-top:24px">Умови вступу, документи та тест на 2 хвилини</h1><p style="font-size:50px;line-height:1.35;margin-top:50px">Тест підкаже напрям, а консультація допоможе з вступом.</p></div>',False,3)
vf(4,'#F3DFE8','<div style="position:absolute;left:70px;top:340px;width:940px"><div class=eyebrow>Життя школи</div><h1 style="font-size:140px;margin-top:20px">Галерея, лабораторія, події, розділ для батьків</h1><p style="font-size:48px;line-height:1.4;margin-top:50px">ART GALLERY, ART LAB, афіша та розділ «Батькам».</p></div>',False,4)
vf(5,'#281D35',f'<div style="position:absolute;left:70px;top:430px;width:940px;color:#F6F1EA"><h1 style="font-size:170px">Відкрийте сайт та запишіться</h1><div style="font-size:90px;font-weight:800;color:#C5DB74;margin-top:60px">{PHONE}</div><div style="font-size:46px;margin-top:20px">м. Одеса, площа Молоді, 17</div></div><img class=arty src="arty.webp" style="right:50px;bottom:140px;width:480px">',True,5)
print('ok')
