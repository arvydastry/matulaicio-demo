(function(){
var d=document,root=d.documentElement,calm=matchMedia('(prefers-reduced-motion: reduce)').matches,E='cubic-bezier(.2,.8,.2,1)';
var css=`
header.s45{position:sticky;top:0;transition:transform .4s,box-shadow .3s}
header.s45.stuck{box-shadow:0 8px 30px rgba(23,48,57,.14)}
header.s45.off{transform:translateY(-105%)}
#menu{max-height:calc(100dvh - 97px);overflow:auto}
.now{outline:3px solid #F5BE3D}
.now h3 span{float:right;background:#F5BE3D;color:#173039;font-size:14px;padding:2px 10px;border-radius:2px 10px 2px 10px}
.day>div{transition:opacity .25s,transform .25s}
.pick .day>div:not(.on){opacity:.3}
.pick .on{transform:scale(1.05)}
.fly{position:fixed;z-index:99;pointer-events:none;object-fit:cover;border-radius:4px 40px 4px 40px}
@media(prefers-reduced-motion:no-preference){
@view-transition{navigation:auto}
.rv{opacity:0}
.mv:not(.go) section:first-of-type h1,.mv:not(.go) .hero-photo{opacity:0}
section:first-of-type h1 span{display:inline-block}
@supports(animation-timeline:scroll()){.hero-photo img{animation:par linear both;animation-timeline:scroll();animation-range:0 800px}}
@keyframes par{to{transform:translateY(5%) scale(1.14)}}
#about:not([hidden]),#help:not([hidden]),#menu:not([hidden]){animation:drop .3s ${E}}
@keyframes drop{from{opacity:0;transform:translateY(-12px)}}
dialog{opacity:0;transition:opacity .35s,transform .4s ${E},overlay .4s allow-discrete,display .4s allow-discrete}
dialog::backdrop{opacity:0;transition:opacity .35s,overlay .4s allow-discrete,display .4s allow-discrete}
#item{transform:translateY(40px) scale(.96)}#cart{transform:translateX(100%)}
dialog[open]{opacity:1}#item[open],#cart[open]{transform:none}dialog[open]::backdrop{opacity:1}
@starting-style{dialog[open]{opacity:0}#item[open]{transform:translateY(40px) scale(.96)}#cart[open]{transform:translateX(100%)}dialog[open]::backdrop{opacity:0}}
article.lift:not(.good),.good .pic,#authors .pic,.s18,.s31,.s13>div:first-child,.s37,.s75,.day{transition:border-radius .5s ${E},transform .5s ${E},box-shadow .5s}
.lift img,#authors img{transition:transform .9s ${E}}
.btn,.s50,.s52,.s16,.x,.chips button,.qty button,a[style*="4px 22px"],#copy{transition:border-radius .35s ${E},transform .25s ${E},background-color .25s,color .25s,border-color .25s}
.s9,.s26,.s1,.s0{transition:transform .3s ${E}}
.s5{background:linear-gradient(#F5BE3D,#F5BE3D) 0 100%/0 3px no-repeat;transition:background-size .35s ${E}}
.s33,.s13 h3,.good h3 button{text-decoration:underline transparent 2px;text-underline-offset:4px;transition:text-decoration-color .3s}
.s16 svg{transition:transform .3s}.s16[aria-expanded=true] svg{transform:rotate(180deg)}
.btn:active,.s50:active,.s52:active,.chips button:active,.qty button:active,a[style*="4px 22px"]:active,#copy:active{transform:scale(.95)!important}
}
@media(hover:hover){
article.lift:not(.good):hover{border-radius:72px 4px 72px 4px!important;transform:translateY(-10px);box-shadow:0 26px 50px rgba(23,48,57,.25)}
.lift:hover img,#authors .pic:hover img{transform:scale(1.08)}
.good:hover .pic,#authors .pic:hover,.s13:hover .s18{border-radius:48px 4px 48px 4px}
.s13:hover>div:first-child:not(.s18){border-radius:72px 4px 72px 4px!important}
.s30:hover .s31{border-radius:32px 4px 32px 4px}
.s9:hover,.s26:hover{transform:translateX(10px)}
.s26:hover,.s14:hover,.s8:hover,.s69:hover{color:#fff}
.s1:hover,.s0:hover{transform:translateX(6px)}
.s5:hover{background-size:100% 3px}
.s30:hover .s33,.s13:hover h3,.good:hover h3 button{text-decoration-color:#F5BE3D}
.s37:hover,.s75:hover{border-radius:48px 4px 48px 4px;transform:translateY(-6px);box-shadow:0 18px 36px rgba(23,48,57,.16)}
.day:hover{border-radius:32px 4px 32px 4px;transform:translateY(-6px);box-shadow:0 18px 36px rgba(23,48,57,.12)}
.btn:hover,.s50:hover,.s52:hover{border-radius:18px 4px 18px 4px;transform:translateY(-3px)}
a[style*="4px 22px"]:hover,#copy:hover{border-radius:22px 4px 22px 4px!important;transform:translateY(-3px)}
.btn:hover,.s52:hover,#copy:hover,a[style*="background:#20414B"]:hover{background:#2F6070!important}
.s50:hover,a[style*="background:#F5BE3D"]:hover{background:#FFD566!important}
a[style*="border:2px solid #A2CFB8"]:hover{background:#A2CFB8;color:#173039!important}
.chips button[aria-pressed=false]:hover{background:#E4F1EA;border-color:#20414B;transform:translateY(-3px)}
.qty button:hover{background:#E4F1EA}.x:hover{transform:rotate(90deg);background:#E4F1EA}
.sw label:hover span{border-color:#20414B}
.s58:hover,.s36:hover,.s8:hover,.s73:hover,.s74:hover{text-decoration-thickness:3px}
}
@media(hover:hover) and (prefers-reduced-motion:no-preference){.cartb:hover svg,.s51:hover svg{animation:wig .5s}}
@keyframes wig{25%{transform:rotate(-12deg)}60%{transform:rotate(10deg)}}
`;
var st=d.createElement('style');st.textContent=css;d.head.appendChild(st);
if(!calm)root.classList.add('mv');
function up(e,delay,y){e.animate([{opacity:0,transform:'translateY('+(y||34)+'px)'},{opacity:1,transform:'none'}],{duration:800,delay:delay,easing:E,fill:'backwards'})}
var io=!calm&&'IntersectionObserver' in window&&new IntersectionObserver(function(L){
var n=0;L.forEach(function(x){if(!x.isIntersecting)return;var e=x.target;io.unobserve(e);e.classList.remove('rv');
if(e.classList.contains('tree'))e.animate([{clipPath:'inset(100% 0 0 0)'},{clipPath:'inset(0)'}],{duration:2000,easing:'cubic-bezier(.4,0,.2,1)'});
else up(e,Math.min(n++,8)*80)})},{rootMargin:'0px 0px -7% 0px'});
function watch(L){if(io)L.forEach(function(e){if(!e.parentElement.closest('.rv')){e.classList.add('rv');io.observe(e)}})}
d.addEventListener('DOMContentLoaded',function(){
var hd=d.querySelector('header.s45'),last=0;
addEventListener('scroll',function(){var y=scrollY;hd.classList.toggle('stuck',y>60);
if(Math.abs(y-last)>6){hd.classList.toggle('off',y>last&&y>400&&!hd.querySelector('[aria-expanded=true]')&&!hd.contains(d.activeElement));last=y}},{passive:true});
hd.addEventListener('focusin',function(){hd.classList.remove('off')});
var days=[].slice.call(d.querySelectorAll('.day')),t=days[new Date().getDay()-1];
if(t){t.classList.add('now');t.querySelector('h3').insertAdjacentHTML('beforeend','<span>Šiandien</span>')}
days.forEach(function(q){[].forEach.call(q.querySelectorAll('div'),function(p){
var k=p.querySelector('strong').textContent,box=q.parentElement;
p.onpointerenter=function(e){if(e.pointerType!='mouse')return;box.classList.add('pick');days.forEach(function(z){[].forEach.call(z.querySelectorAll('div'),function(w){w.classList.toggle('on',w.querySelector('strong').textContent==k)})})};
p.onpointerleave=function(){box.classList.remove('pick');[].forEach.call(box.querySelectorAll('.on'),function(w){w.classList.remove('on')})}})});
if(calm)return;
var h1=d.querySelector('section h1'),ph=d.querySelector('.hero-photo');
h1.innerHTML=h1.textContent.split(' ').map(function(w){return '<span>'+w+'</span>'}).join(' ');
root.classList.add('go');
[].forEach.call(h1.children,function(s,i){up(s,100+i*70,50)});
var s=h1,i=0;while(s=s.nextElementSibling)up(s,450+130*i++);
var r=getComputedStyle(ph).borderRadius;
ph.animate([{clipPath:'inset(100% 0 0 0 round '+r+')'},{clipPath:'inset(0 0 0 0 round '+r+')'}],{duration:1300,delay:150,easing:'cubic-bezier(.6,0,.1,1)',fill:'backwards'});
ph.firstElementChild.animate([{transform:'scale(1.3)'},{transform:'none'}],{duration:1900,delay:150,easing:E,fill:'backwards'});
watch([].slice.call(d.querySelectorAll('section:not(:first-of-type) h2,section:not(:first-of-type) h2~p,article,.day,.s34,.s4,.s13,.s30,.s37,.s75,.s72,aside,.tree,.chips,#authors>div,footer .s64>div')).concat([].map.call(d.querySelectorAll('.s7'),function(e){return e.parentElement})));
var g=d.getElementById('goods'),c=d.getElementById('cnt'),cb=d.getElementById('cartb');
if(!g)return;
new MutationObserver(function(){watch([].slice.call(g.children))}).observe(g,{childList:true});
new MutationObserver(function(){c.animate([{transform:'scale(1)'},{transform:'scale(1.6)'},{transform:'scale(1)'}],{duration:450,easing:E})}).observe(c,{childList:true});
g.addEventListener('click',function(e){var b=e.target.closest('[data-add]');if(!b)return;hd.classList.remove('off');
var im=b.closest('.good').querySelector('img'),a=im.getBoundingClientRect(),z=cb.getBoundingClientRect(),f=im.cloneNode();
f.className='fly';f.alt='';f.style.cssText='left:'+a.left+'px;top:'+a.top+'px;width:'+a.width+'px;height:'+a.height+'px';d.body.appendChild(f);
var x=z.left+z.width/2-a.left-a.width/2,y=Math.max(z.top,20)+z.height/2-a.top-a.height/2;
f.animate([{transform:'none',opacity:1},{transform:'translate('+x*.55+'px,'+(y*.55-70)+'px) scale(.5) rotate(-6deg)',opacity:1,offset:.55},{transform:'translate('+x+'px,'+y+'px) scale(.08)',opacity:.4}],{duration:800,easing:'ease-in-out'}).onfinish=function(){f.remove()}})
})})();
