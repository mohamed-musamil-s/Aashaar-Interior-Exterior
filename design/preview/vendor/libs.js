var jy=Object.defineProperty;var Qy=(n,e)=>{for(var t in e)jy(n,t,{get:e[t],enumerable:!0})};var Nn=typeof window<"u",dl=Nn?window:null,is=Nn?document:null,yt={OBJECT:0,ATTRIBUTE:1,CSS:2,TRANSFORM:3,CSS_VAR:4},lt={NUMBER:0,UNIT:1,COLOR:2,COMPLEX:3},Pt={NONE:0,AUTO:1,FORCE:2},rn={NONE:0,TIMELINE:1,PERMANENT:2},ot={replace:0,none:1,blend:2,muted:3},mm={replace:ot.replace,none:ot.none,blend:ot.blend},Wn=Symbol(),Rr=Symbol(),ss=Symbol(),pl=Symbol(),Cr=Symbol(),Bh=Symbol(),rs=Symbol(),it=1e-7,Vh=5e-8,os=1e12,Fn=1e3,ml=240,Ii="",zh="var(",qo=[],gl=new Map([["x","translateX"],["y","translateY"],["z","translateZ"]]),gm=["perspective","translateX","translateY","translateZ","rotate","rotateX","rotateY","rotateZ","scale","scaleX","scaleY","scaleZ","skew","skewX","skewY"];var Mt=()=>{},_l=n=>n,_m=/\)\s*[-.\d]/,xm=/(^#([\da-f]{3}){1,2}$)|(^#([\da-f]{4}){1,2}$)/i,ym=/\(\s*([^\s,/]+)[\s,]+([^\s,/]+)[\s,]+([^\s,/)]+)(?:[\s,/]+([^\s,/)]+))?(?:[\s,/]+([^\s,/)]+))?/,kh=/[-+]?\d*\.?\d+(?:e[-+]?\d)?/gi,xl=/^([-+]?\d*\.?\d+(?:e[-+]?\d+)?)([a-z]+|%)$/i,vm=/([a-z])([A-Z])/g,Sm=/(\*=|\+=|-=)/,Mm=/var\(\s*(--[\w-]+)(?:\s*,\s*([^)]+))?\s*\)/,bm=/^[a-z]+$/i;var Ir={id:null,keyframes:null,playbackEase:null,playbackRate:1,frameRate:ml,loop:0,reversed:!1,alternate:!1,autoplay:!0,muted:!1,persist:!1,duration:Fn,delay:0,loopDelay:0,ease:"out(2)",composition:ot.replace,modifier:_l,onBegin:Mt,onBeforeUpdate:Mt,onUpdate:Mt,onLoop:Mt,onPause:Mt,onComplete:Mt,onRender:Mt},Yo={current:null,root:is},dt={defaults:Ir,precision:4,timeScale:1,tickThreshold:200,editor:null},zs=(n,e,t)=>function(){let i=t.apply(null,arguments),s=dt.editor;return s?s.createTweak(i,n,e,Array.prototype.slice.call(arguments)):i},ev="5.1.0",Gh={version:ev,engine:null};Nn&&(dl.AnimeJS||(dl.AnimeJS=[]),dl.AnimeJS.push(Gh));var Wh=n=>n.replace(vm,"$1-$2").toLowerCase(),dn=(n,e)=>n.indexOf(e)===0,as=performance.now.bind(performance),pn=Array.isArray,Xn=n=>n&&n.constructor===Object,mn=n=>typeof n=="number"&&!isNaN(n),Mn=n=>typeof n=="string",Ut=n=>typeof n=="function",He=n=>typeof n>"u",Zo=n=>n==null,Pr=n=>Nn&&n instanceof SVGElement,Xh=n=>xm.test(n),qh=n=>dn(n,"rgb"),Yh=n=>dn(n,"hsl"),Zh=n=>dn(n,"oklab("),$h=n=>dn(n,"oklch("),Kh=n=>dn(n,"color("),Tm=n=>Xh(n)||(qh(n)||Yh(n)||Zh(n)||$h(n)||Kh(n))&&(n[n.length-1]===")"||!_m.test(n)),$o=n=>!dt.defaults.hasOwnProperty(n),tv=["opacity","rotate","overflow","color"],Am=(n,e)=>{if(tv.includes(e))return!1;if(n.getAttribute(e)||e in n){if(e==="scale"){let t=n.parentNode;return t&&t.tagName==="filter"}return!0}},vl=n=>Mn(n)?parseFloat(n):n,Dr=Math.pow,ls=Math.sqrt,Sl=Math.sin,Ml=Math.cos,gn=Math.abs;var ks=Math.floor,Em=Math.asin,wm=Math.max,Pi=Math.min,Rm=Math.atan2,ci=Math.PI,Hh=Math.round,Dt=(n,e,t)=>n<e?e:n>t?t:n,nv=[1,10,100,1e3,1e4,1e5,1e6,1e7,1e8,1e9,1e10,1e11,1e12],st=(n,e)=>{if(e<0)return n;if(!e)return Hh(n);let t=nv[e]||10**e;return Hh(n*t)/t};var Di=(n,e,t)=>t===1?e:t===0?n:n+(e-n)*t,Cm=n=>n===1/0?os:n===-1/0?-os:n,on=n=>gn(n)<it?n:st(n,7),cs=n=>n<=0?it:Cm(on(n)),Lr=(n,e,t)=>Cm(t>1?st((n+e)*t-e,7):n)||it,Im=dt,Ot=n=>Hh(n*Im.timeScale*1e7)/1e7,Jt=n=>n/Im.timeScale,zt=n=>pn(n)?[...n]:n,bl=(n,e)=>{let t={...n};for(let i in e){let s=n[i];t[i]=He(s)?e[i]:s}return t},yl=null;function iv(n=_l){let e=this;return new Promise((t,i)=>{if(e.muted)return;let s=()=>{let r=yl;yl=e;try{t(n(e))}catch(o){i(o)}yl=r};if(e.completed)s();else{if(e._resolve===Mt){let r=[];e._resolve=o=>{if(Ut(o))r.push(o);else{o._resolve=Mt;for(let a=0,l=r.length;a<l;a++)r[a]()}}}e._resolve(s)}})}var Pm=n=>yl===n?null:iv,_t=(n,e,t)=>{let i=t?n._tail:n._head;for(;i;){let s=t?i._prev:i._next;e(i),i=s}},Gs=(n,e)=>{let t=e._prev,i=e._next;t?t._next=i:n._head=i,i?i._prev=t:n._tail=t,e._prev=null,e._next=null},us=(n,e,t)=>{let i=n._tail;for(;i&&t&&t(i,e);)i=i._prev;let s=i?i._next:n._head;i?i._next=e:n._head=e,s?s._prev=e:n._tail=e,e._prev=i,e._next=s};var Dm=(n,e,t)=>{let i=n.style.transform;if(i){let s=n[ss],r=0,o=i.length;for(;r<o;){for(;r<o&&i.charCodeAt(r)===32;)r++;if(r>=o)break;let l=r;for(;r<o&&i.charCodeAt(r)!==40;)r++;if(r>=o)break;let c=i.substring(l,r),u=1,f=r+1,h=-1,d=-1;for(r++;r<o&&u>0;){let m=i.charCodeAt(r);m===40?u++:m===41?u--:m===44&&u===1&&(h===-1?h=r:d===-1&&(d=r)),r++}let g=r-1,y=c==="translate"||c==="translate3d"?"translate":c==="scale"||c==="scale3d"?"scale":null;y?h===-1?s[y==="scale"?y:"translateX"]=i.substring(f,g).trim():(s[y+"X"]=i.substring(f,h).trim(),s[y+"Y"]=i.substring(h+1,d===-1?g:d).trim(),d!==-1&&(s[y+"Z"]=i.substring(d+1,g).trim())):s[c]=i.substring(f,g)}let a=s[e];if(!He(a))return t&&(t.value=a),a}return dn(e,"scale")?"1":dn(e,"rotate")||dn(e,"skew")?"0deg":"0px"},Ko=n=>{let e=Ii;n.perspective!==void 0&&(e+=`perspective(${n.perspective}) `);let t=n.translateX,i=n.translateY,s=n.translateZ;t!==void 0&&i!==void 0?e+=s!==void 0?`translate3d(${t},${i},${s}) `:`translate(${t},${i}) `:(t!==void 0&&(e+=`translateX(${t}) `),i!==void 0&&(e+=`translateY(${i}) `),s!==void 0&&(e+=`translateZ(${s}) `)),n.rotate!==void 0&&(e+=`rotate(${n.rotate}) `),n.rotateX!==void 0&&(e+=`rotateX(${n.rotateX}) `),n.rotateY!==void 0&&(e+=`rotateY(${n.rotateY}) `),n.rotateZ!==void 0&&(e+=`rotateZ(${n.rotateZ}) `),n.rotate3d!==void 0&&(e+=`rotate3d(${n.rotate3d}) `);let r=n.scale,o=n.scaleX,a=n.scaleY,l=n.scaleZ;return r!==void 0&&(e+=`scale(${r}) `),r===void 0&&o!==void 0&&a!==void 0?e+=l!==void 0?`scale3d(${o},${a},${l}) `:`scale(${o},${a}) `:(o!==void 0&&(e+=`scaleX(${o}) `),a!==void 0&&(e+=`scaleY(${a}) `),l!==void 0&&(e+=`scaleZ(${l}) `)),n.skew!==void 0&&(e+=`skew(${n.skew}) `),n.skewX!==void 0&&(e+=`skewX(${n.skewX}) `),n.skewY!==void 0&&(e+=`skewY(${n.skewY}) `),n.matrix!==void 0&&(e+=`matrix(${n.matrix}) `),n.matrix3d!==void 0&&(e+=`matrix3d(${n.matrix3d}) `),e};var Jh=[];function Tl(n,e){if(!n)return null;let t=Jh.length;e:for(let i=0;i<t;i++){let s=Jh[i];if(s.detect&&!s.detect(n))continue;let r=s.targetAdapters;for(let o=0,a=r.length;o<a;o++){let l=r[o];if(l.detect(n)){let c=l.props[e];if(c&&(!c.gate||c.gate(n)))return c;break e}}}for(let i=0;i<t;i++){let s=Jh[i];if(s.detect&&!s.detect(n))continue;let r=s.propertyResolvers;for(let o=0,a=r.length;o<a;o++){let l=r[o](n,e);if(l)return l}}return null}var sv=n=>{let e=n.length,t=e===4||e===5;return[+("0x"+n[1]+n[t?1:2]),+("0x"+n[t?2:3]+n[t?2:4]),+("0x"+n[t?3:5]+n[t?3:6]),e===5||e===9?+(+("0x"+n[t?4:7]+n[t?4:8])/255).toFixed(3):1]},jh=(n,e,t)=>(t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*(2/3-t)*6:n),rv=(n,e,t,i)=>{let s=t<.5?t*(1+e):t+e-t*e,r=2*t-s;return[st(jh(r,s,n+1/3)*255,0),st(jh(r,s,n)*255,0),st(jh(r,s,n-1/3)*255,0),i]},Al=n=>st(Dt(n,0,1)*255,0),Li=n=>{let e=Dt(n,0,1);return Al(e<=.0031308?12.92*e:1.055*e**(1/2.4)-.055)},Qh=n=>n<=.04045?n/12.92:((n+.055)/1.055)**2.4,Lm=(n,e,t,i)=>{let s=(n+.3963377774*e+.2158037573*t)**3,r=(n-.1055613458*e-.0638541728*t)**3,o=(n-.0894841775*e-1.291485548*t)**3;return[Li(4.0767416621*s-3.3077115913*r+.2309699292*o),Li(-1.2684380046*s+2.6097574011*r-.3413193965*o),Li(-.0041960863*s-.7034186147*r+1.707614701*o),i]},ui=(n,e)=>(n[n.length-1]==="%"?parseFloat(n)/100*e:parseFloat(n))||0,Nr=(n,e)=>Dt(ui(n,e),0,e),Nm=n=>ui(n,360)/(n.endsWith("turn")?1:n.endsWith("grad")?400:n.endsWith("rad")?2*ci:360),Fm=n=>{let e=ym.exec(n);if(!e)return Xh(n)?sv(n):[0,0,0,1];let t=Kh(n)?2:1,i=e[t],s=e[t+1],r=e[t+2],o=e[t+3],a=He(o)?1:Nr(o,1);if(qh(n))return[Nr(i,255),Nr(s,255),Nr(r,255),a];if(Yh(n))return rv(Nm(i),Nr(s,100)/100,Nr(r,100)/100,a);if(Zh(n))return Lm(ui(i,1),ui(s,.4),ui(r,.4),a);if($h(n)){let l=ui(s,.4),c=Nm(r)*2*ci;return Lm(ui(i,1),l*Ml(c),l*Sl(c),a)}if(t===2){let l=e[1],c=ui(i,1),u=ui(s,1),f=ui(r,1);if(l==="srgb")return[Al(c),Al(u),Al(f),a];if(l==="srgb-linear")return[Li(c),Li(u),Li(f),a];if(l==="display-p3"){let h=Qh(c),d=Qh(u),g=Qh(f);return[Li(1.2249401762805*h-.2249401762805*d),Li(-.042056954709*h+1.042056954709*d),Li(-.01963755459*h-.07863604555*d+1.09827360014*g),a]}}return[0,0,0,1]};var ef={deg:1,rad:180/ci,turn:360},Um={},Fr=(n,e,t,i,s,r=!1)=>{if(s===lt.UNIT&&t===i)return e;let o=e+t+i,a=Um[o];if(!He(a)&&!r)return a;{let l;if(t in ef)l=e*ef[t]/ef[i];else{let u=n.cloneNode(),f=n.parentNode,h=f&&f!==is?f:is.body;h.appendChild(u);let d=u.style;d.cssText+="display:block;padding:0;border:0;min-width:0;max-width:none;flex:none;",d.width=100+t;let g=u.offsetWidth||100;d.width=100+i;let y=u.offsetWidth||100,m=g/y;h.removeChild(u),l=m*e}return Um[o]=l,l}};var Gt={t:lt.NUMBER,n:0,u:null,o:null,d:null,s:null},wt=(n,e)=>He(n)?e:n,ov=(n,e)=>{let t=n.match(Mm),i=e[Wn]?e:document.documentElement,s=getComputedStyle(i)?.getPropertyValue(t[1]);return(!s||s.trim()===Ii)&&t[2]&&(s=t[2].trim()),s||0},hs=(n,e,t,i,s)=>{if(Ut(n)){let r=n(e,t,i,s);return isNaN(+r)?r||0:+r}return Mn(n)&&dn(n,zh)?ov(n,e):n},Jo=(n,e,t,i,s)=>Ut(n)||Mn(n)&&dn(n,zh)?()=>hs(n,e,t,i,s):null,tf=(n,e)=>n[Wn]?n[Rr]&&Am(n,e)?yt.ATTRIBUTE:gm.includes(e)||gl.get(e)?yt.TRANSFORM:dn(e,"--")?yt.CSS_VAR:e in n.style?yt.CSS:e in n?yt.OBJECT:yt.ATTRIBUTE:yt.OBJECT,Om=(n,e,t)=>{let i=n.style[e];i&&t&&(t.value=i);let s=i&&!bm.test(i)?i:getComputedStyle(n[pl]||n).getPropertyValue(e);return s==="auto"?globalThis.CSS?.supports(e,"1px")?"0px":"0":s},Ni=(n,e,t,i)=>{i&&(i.value=rs);let s=He(t)?tf(n,e):t,r=Tl(n,e);if(r){let o=r.get(n);return i&&(i.value=o),o??0}if(s===yt.OBJECT){let o=n[e];return i&&(i.value=o),o||0}if(s===yt.ATTRIBUTE){let o=n.getAttribute(e);return o&&i&&(i.value=o),o}return s===yt.TRANSFORM?Dm(n,e,i):s===yt.CSS_VAR?Om(n,e,i).trimStart():Om(n,e,i)},fs=(n,e,t)=>t==="-"?n-e:t==="+"?n+e:n*e,an=n=>{let e=lt.NUMBER,t=0,i=null,s=null,r=null,o=null;if(n){let a=+n;if(!isNaN(a))t=a;else{let l=n;l[1]==="="&&(s=l[0],l=l.slice(2));let c=l.includes(" ")?!1:xl.exec(l);if(c)e=lt.UNIT,t=+c[1],i=c[2];else if(s)t=+l;else if(Tm(l))e=lt.COLOR,r=Fm(l);else{let u=l.match(kh);e=lt.COMPLEX,r=u?u.map(Number):[],o=l.split(kh)}}}return Gt.t=e,Gt.n=t,Gt.u=i,Gt.o=s,Gt.d=r,Gt.s=o,Gt},El=(n,e)=>{let{t,n:i,u:s,o:r,d:o}=an(e);o&&(n._fromNumbers=n._toNumbers.map((l,c)=>He(o[c])?0:o[c]));let a=r?fs(an(Ni(n.target,n.property,n._tweenType)).n,i,r):i;n._fromNumber=s!==n._unit&&n.target[Wn]?Fr(n.target,a,s,n._unit,t,!0):a},nf=n=>(Gt.t=n._valueType,Gt.n=n._toNumber,Gt.u=n._unit,Gt.o=null,Gt.d=zt(n._toNumbers),Gt.s=zt(n._strings),Gt),jo=(n,e,t,i=!0)=>{let s=n._modifier,r=n._fromNumbers,o=n._toNumbers,a=n._numbers,l=o.length;for(let f=0;f<l;f++)a[f]=s(st(Di(r[f],o[f],e),t));if(!i)return;let c=n._strings,u=c[0];for(let f=0;f<l;f++){let h=a[f],d=c[f+1];u+=`${d?h+d:h}`}return u};var av=(n,e,t,i,s,r)=>{let o=0,a=NaN;for(;n;){let l=n._currentTime,c=n._changeDuration,u=n._startTime;if(t||(l!==c||e<=u+c)&&(l!==0||e>=u)){let f=Dt(e-u,0,c),h=s?a===a?a:a=n._ease(f/n._updateDuration):n._ease(f/n._updateDuration),d=n._modifier(Di(n._fromNumber,n._toNumber,h));n._composition!==ot.none&&(n._number=d),i?n._value=d:(n._currentTime=f,n._setter?n._setter(n.target,d,n,r):n.target[n.property]=d,o=1)}n=n._next}return o},Fi=(n,e,t,i,s)=>{let r=n.parent,o=n._duration,a=n.completed,l=n._iterationDuration,c=n.iterationCount,u=n._currentIteration,f=n._loopDelay,h=n._reversed,d=n._alternate,g=n._hasChildren,y=n._delay,m=n._currentTime,_=+e,T=y>0?-y:0,w=Dt(m,T,o),A=Dt(_,T,o),E=_-m,b=A>0,p=A>=o,S=o<=it,P=s===Pt.FORCE,R=0,N=_,U=0;if(c>1){let X=l+f,ue=(A+h*f)/X,ve=Pi(~~(ue+gn(ue)*1e-15),c-1);n._currentIteration=p?c-1:wm(ve,0),R=n._currentIteration%2,N=A-ve*X||0}let D=h^(d&&R),B=n._ease,V=p?D?0:o:D?l-N:N;B&&V>0&&V<l&&(V=l*B(V/l)||0);let J=(r?r.backwards:_<m)?!D:!!D;n._currentTime=_,n._iterationTime=V,n.backwards=J,b&&!n.began&&!(r&&!r.began)?(n.began=!0,!t&&!(r&&J)&&n.onBegin(n)):_<=0&&!g&&(n.began=!1),!t&&!g&&b&&n._currentIteration!==u&&n.onLoop(n);let O=r?T:0,te=_>m?_:m,G=_<m?_:m;if(P||(s===Pt.AUTO||p||!b&&w>0)&&te>=O&&G<=o){let X=n._skippedTime;n._skippedTime=0;let ue=b||w>0;if(ue&&(n._deltaTime=A-w+X,!t&&n.onBeforeUpdate!==Mt&&(n.onBeforeUpdate(n),r&&r.updateTakeovers(n._offset+(e+y)/n._speed))),!g){let ve=P||(J?E*-1:E)>=dt.tickThreshold,fe=n._head,q,se,W,K,H,re=0,Ve=n._hasSharedProgress;if(n._hasSimpleTweens)U=av(fe,V,ve,i,Ve,t);else{let ae=NaN;for(;fe;fe=fe._next){if(!i&&(fe._isOverridden||V<fe._keyStart||V>=fe._keyEnd)){fe._currentTime=NaN;continue}let Re=fe._composition,xe=Re!==ot.none,pe=V-fe._startTime,Ae=Dt(pe,0,fe._changeDuration);if(i||ve||Ae!==fe._currentTime||pe===0){i||(fe._currentTime=Ae);let Me=Ve?ae===ae?ae:ae=fe._ease(Ae/fe._updateDuration):fe._ease(Ae/fe._updateDuration),We=fe._modifier,Le=fe._valueType,et=fe._tweenType,ze=et===yt.OBJECT,Xe=Le===lt.NUMBER,Qe=Xe&&ze||Me===0||Me===1?-1:dt.precision,ke,C;if(Xe)ke=C=We(st(Di(fe._fromNumber,fe._toNumber,Me),Qe));else if(Le===lt.UNIT)C=We(st(Di(fe._fromNumber,fe._toNumber,Me),Qe)),ke=`${C}${fe._unit}`;else if(Le===lt.COLOR){let Ie=fe._numbers,Ne=fe._fromNumbers,Ye=fe._toNumbers,ie=1-Me,tt=Ne[0],Ee=Ne[1],ce=Ne[2],M=Ye[0],x=Ye[1],F=Ye[2];Ie[0]=We(Math.sqrt(tt*tt*ie+M*M*Me)),Ie[1]=We(Math.sqrt(Ee*Ee*ie+x*x*Me)),Ie[2]=We(Math.sqrt(ce*ce*ie+F*F*Me)),Ie[3]=We(Di(Ne[3],Ye[3],Me)),(!fe._setter||i)&&(ke=`rgba(${st(Ie[0],0)},${st(Ie[1],0)},${st(Ie[2],0)},${Ie[3]})`)}else Le===lt.COMPLEX&&(ke=jo(fe,Me,Qe,!fe._setter||!!i||Re===ot.blend));if(xe&&(fe._number=C),!i&&Re!==ot.blend){let Ie=fe.property;q=fe.target,fe._setter?fe._setter(q,C,fe,t):ze?q[Ie]=ke:et===yt.ATTRIBUTE?q.setAttribute(Ie,ke):(se=q.style,et===yt.TRANSFORM?(q!==W&&(re&&(H.transform=Ko(K),re=0),W=q,H=se,K=q[ss]),K[Ie]=ke,re=1):et===yt.CSS?se[Ie]=ke:et===yt.CSS_VAR&&se.setProperty(Ie,ke)),U=1}else fe._value=ke}}re&&(H.transform=Ko(K))}ue||(U=0),!t&&U&&n.onRender!==Mt&&n.onRender(n)}!t&&ue&&n.onUpdate!==Mt&&n.onUpdate(n)}else s===Pt.NONE&&(n._skippedTime=b?n._skippedTime+A-w:0);return r&&S?r.began&&a===J&&(J?_<=it:_>0)&&(t||n.onComplete(n),n.completed=!J):b&&p?c===1/0?n._startTime+=n._duration:n._currentIteration>=c-1&&(n.paused=!0,!a&&!g&&(n.completed=!0,!t&&!(r&&(J||!r.began))&&(n.onComplete(n),n._resolve(n)))):n.completed=!1,U},ds=(n,e,t,i,s)=>{let r=n._currentIteration;Fi(n,e,t,i,s),n._hasChildren&&n.renderChildren(e,t,i,s,r)},Bm=(n,e)=>{let t=n._modifier,i=n._valueType,s=i===lt.NUMBER,r=s&&n._tweenType===yt.OBJECT||e===0||e===1?-1:dt.precision;if(i===lt.COMPLEX)return n._value=jo(n,e,r);if(i===lt.COLOR){let a=n._fromNumbers,l=n._toNumbers,c=u=>st(t(Math.sqrt(a[u]*a[u]*(1-e)+l[u]*l[u]*e)),0);return n._value=`rgba(${c(0)},${c(1)},${c(2)},${t(Di(a[3],l[3],e))})`}let o=t(st(Di(n._fromNumber,n._toNumber,e),r));return n._value=s?o:`${o}${n._unit}`};var sf=new WeakMap,ps=n=>{let e=n[Cr];if(e!==!0&&e[Bh]===n)return e;let t=sf.get(n);return t||sf.set(n,t=Object.create(null)),t},lv=128;function Vm(n){let e=Mn(n)?Yo.root.querySelectorAll(n):n;if(e instanceof NodeList||e instanceof HTMLCollection)return e}function ms(n){if(Zo(n))return[];if(!Nn)return pn(n)&&n.flat(1/0)||[n];if(pn(n)){let t=n.flat(1/0),i=[],s=null;for(let r=0,o=t.length;r<o;r++){let a=t[r],l=Vm(a);for(let c=0,u=l?l.length:1;c<u;c++){let f=l?l[c]:a;Zo(f)||(s?s.has(f):i.includes(f))||(i.push(f),s?s.add(f):i.length>lv&&(s=new Set(i)))}}return i}let e=Vm(n);return e?Array.from(e):[n]}function wl(n){let e=ms(n);for(let t=0,i=e.length;t<i;t++){let s=e[t];if(!s[Cr]){let r=Object.create(null);r[Bh]=s,s[Cr]=r,s[Cr]!==r&&(s[Cr]=!0,sf.set(s,r));let o=Pr(s);(s.nodeType||o)&&(s[Wn]=!0,s[Rr]=o,s[ss]={})}}return e}var zm={},Rl=(n,e,t)=>{if(t===yt.TRANSFORM){let i=gl.get(n);return i||n}else return t===yt.CSS||t===yt.ATTRIBUTE&&Pr(e)&&n in e.style?zm[n]||(zm[n]=Wh(n)):n},Qo=(n,e=!1)=>{if(n._hasChildren)_t(n,t=>Qo(t,e),!0);else{let t=n;t.pause();let i=null;_t(t,s=>{if(s._composition===ot.muted)return;let r=s.property,o=s.target,a=!i||o!==i.target||r!==i.property;if(i=s,a){let l=s._tweenType,c=s._inlineValue,u=c===rs||Zo(c)||c===Ii;if(s._setter){if(!e&&!u){let{d:f,n:h}=an(c);if(f){let d=s._numbers;for(let g=0,y=f.length;g<y;g++)d[g]=f[g]}else s._number=h;s._setter(o,s._number,s,1)}}else if(l===yt.OBJECT)!e&&c!==rs&&(o[r]=c);else if(o[Wn])if(l===yt.ATTRIBUTE)e||(u?o.removeAttribute(r):o.setAttribute(r,c));else{let f=o.style;if(l===yt.TRANSFORM){let h=o[ss];u?delete h[r]:h[r]=c,Object.keys(h).length?f.transform=Ko(h):f.removeProperty("transform")}else u?f.removeProperty(Wh(r)):f[r]=c}}o[Wn]&&t._tail===s&&t.targets.forEach(l=>{l.getAttribute&&l.getAttribute("style")===Ii&&l.removeAttribute("style")})})}return n};var Ur=class{constructor(e=0){this._deltaTime=-0,this._deltaTime=0,this._currentTime=e,this._lastTickTime=e,this._startTime=e,this._skippedTime=-0,this._skippedTime=0,this._fps=ml,this._speed=1,this._hasChildren=!1,this._head=null,this._tail=null}get deltaTime(){return Jt(this._deltaTime)}get fps(){return this._fps}set fps(e){let t=+e,i=t<it?it:t;i>Ir.frameRate&&(Ir.frameRate=i),this._fps=i}get speed(){return this._speed}set speed(e){let t=+e;this._speed=t<it?it:t}requestTick(e,t=Fn/this._fps){let i=Fn/this._fps,s=e-this._lastTickTime,r=(t<i?t:i)*.5;if(s+r<i)return Pt.NONE;let o=Dt(i-s,0,i*.01),a=s<i+r*1.5;return this._lastTickTime=a?this._lastTickTime+i-o:e,Pt.AUTO}};var Cl=new Map,hi={animation:null,update:Mt},cv=()=>{let n=hi.animation;for(let e=n._head;e;e=e._next){let t=e._valueType,i=t===lt.COMPLEX||t===lt.COLOR?e._toNumbers:null;if(i){let r=e._fromNumbers;for(let o=0,a=i.length;o<a;o++)i[o]=r[o]}let s=e._fromNumber;for(let r=e._prevSibling;r;r=r._prevSibling)if(i)for(let o=0,a=r._numbers.length;o<a;o++)i[o]+=r._numbers[o];else s+=r._number;e._toNumber=s}Fi(n,1,1,0,Pt.FORCE)},km=n=>{let e=Cl.get(n.target);e||(e={},Cl.set(n.target,e)),hi.animation||(hi.animation={_duration:it,_offset:0,_delay:0,_head:null,_tail:null,_hasSharedProgress:!1,_hasSimpleTweens:!1});let t=hi.animation,i=e[n.property];i||(i={...n},i._composition=ot.replace,i._updateDuration=it,i._startTime=0,i._numbers=zt(n._fromNumbers),i._number=0,i._next=null,i._prev=null,e[n.property]=i,us(t,i));let s=n._toNumber;if(n._fromNumber=i._fromNumber-s,n._toNumber=0,n._numbers=zt(n._fromNumbers),n._number=0,i._fromNumber=s,n._toNumbers.length){let r=zt(n._toNumbers);r.forEach((o,a)=>{n._fromNumbers[a]=i._fromNumbers[a]-o,n._toNumbers[a]=0}),i._fromNumbers=r,i._toNumbers=zt(r)}n._prevSibling=i._prevSibling,i._prevSibling=n,hi.update=cv},Gm=n=>{let e=Cl.get(n.target),t=e&&e[n.property],i=t;for(;i&&i._prevSibling!==n;)i=i._prevSibling;i&&(i._prevSibling=n._prevSibling,n._prevSibling=null,t._prevSibling||(Gs(hi.animation,t),delete e[n.property],Object.keys(e).length||Cl.delete(n.target),hi.animation._head||(hi.update=Mt)))};var Hm=Nn?requestAnimationFrame:setTimeout,uv=Nn?cancelAnimationFrame:clearTimeout,rf=class extends Ur{constructor(e){super(e),this.useDefaultMainLoop=!0,this.pauseOnDocumentHidden=!0,this.defaults=Ir,this.paused=!1,this.reqId=0,this._lastTime=e,this._lastStartTime=e,this._ticking=!1}update(e=as()){let t=e-this._currentTime;if(this._currentTime=e,this.requestTick(e,t)){e<this._lastStartTime&&hv(e);let i=this._deltaTime=e-this._lastTime;this._lastTime=e;let s=this._fps;this._ticking=!0;let r=this._head;for(;r;){let o=r._next;r.paused?(Gs(this,r),this._hasChildren=!!this._tail,r._running=!1,r.completed&&!r._cancelled&&r.cancel()):ds(r,(e-r._startTime)*r._speed*this._speed,0,0,r._fps<s?r.requestTick(e,i):Pt.AUTO),r=o}hi.update(),this._ticking=!1}}wake(){return this.useDefaultMainLoop&&!this.reqId&&!this.paused&&(this.requestTick(this._currentTime=as()),this.reqId=Hm(fv)),this}pause(){return this.paused=!0,uv(this.reqId),this.reqId=0,this}resume(){return this.paused=!1,_t(this,e=>e.resetTime()),this.wake()}get speed(){return this._speed}set speed(e){let t=+e||it,i=this._speed;i!==t&&(this._speed=t,_t(this,s=>s._startTime+=s._currentTime*(1/i-1/t)/s._speed))}get timeUnit(){return dt.timeScale===1?"ms":"s"}set timeUnit(e){let t=e==="s"?Fn:1;dt.timeScale!==t&&(this.defaults.duration*=dt.timeScale/t,dt.timeScale=t)}get precision(){return dt.precision}set precision(e){dt.precision=e}},pt=(()=>{let n=new rf(as());return Nn&&(Gh.engine=n,is.addEventListener("visibilitychange",()=>{n.pauseOnDocumentHidden&&(is.hidden?n.pause():n.resume())})),n})(),hv=n=>{for(let e=pt._head;e;e=e._next){let t=e._currentTime/(e._speed*pt._speed);n<e._startTime+t&&(e._startTime=n-t)}},Wm=n=>{pt._head?(pt.reqId=Hm(Wm,Fn/pt._fps),pt.update(n)):pt.reqId=0},fv=(n=as())=>{n<pt._currentTime&&(n=pt._currentTime),pt._lastTickTime=-1/0,pt._lastTime=n-pt._deltaTime,Wm(n)};var Or=n=>{let e=n;for(let t=n._prev;t&&t.target===n.target&&t.property===n.property;t=t._prev)t._composition!==ot.muted&&(e=t);return e},of=n=>{n=Or(n);for(let t=n;t&&t.target===n.target&&t.property===n.property;t=t._next)t._isOverridden=rn.PERMANENT,t._changeDuration=t._currentTime=it;n.parent._hasSimpleTweens=!1;let e=n.parent.parent;e&&e.removeTakeover(n)},Il=(n,e,t,i)=>{let s=ps(n),r=s[e],o=t.parent;return!r||!o||r.parent.parent!==o?r:s[e]=o.getSiblingAtCut(r,t,i)},qm=n=>{let e=n._tail;for(;e;){if(n._hasChildren){if(qm(e))return!0}else if(e._isOverridden!==rn.PERMANENT)return!0;e=e._prev}return!1},Hs=(n,e=n._startTime)=>{let t=n._composition;if(t===ot.replace){let i=ps(n.target),s=i[n.property],r=n.parent;if(i[n.property]=n,s){let o=s.parent,a=r.parent;if(o===r)n._isOverridden=s._isOverridden;else if(a&&a===o.parent)a.addTakeover(n,s,e);else{let l=o.parent||o,c=l._offset+(l._delay+l._duration)/l._speed;st(c-(a||r)._offset,7)>0&&(of(s),qm(l)||l.cancel())}}}else t===ot.blend&&km(n)},af=n=>{let e=n._composition;if(e===ot.replace){let t=n.property,i=ps(n.target);i[t]===n&&(i[t]=null)}else e===ot.blend&&Gm(n)},Xm=(n,e,t)=>{let i=!1;return _t(e,s=>{let r=s.target;if(n.has(r)){let o=s.property,a=s._tweenType;(!t||Rl(t,r,a)===o)&&(Gs(e,s),af(s),i=!0)}},!0),i},lf=(n,e,t)=>{let i=n instanceof Set?n:new Set(n),s=e||pt,r;if(s._hasChildren){let o=0,a=!1;if(_t(s,l=>{if(l._hasChildren)l._head?lf(i,l,t):l._hasChildren=!1;else if(r=Xm(i,l,t),r&&(a=!0),r&&!l._head){l.cancel(),Gs(s,l);return}let c=l._offset+l._delay+l._duration;c>o&&(o=c)},!0),!He(s._iterationDuration)){let l=s;a?l.updateDurationAndTakeovers(o):l.updateDuration(o)}}else r=Xm(i,s,t),r&&s.parent&&s.parent.updateDurationAndTakeovers();r&&!s._head&&(s._hasChildren=!1,s.cancel&&s.cancel())};var Dl=(n,e,t=!1)=>{e&&(n._currentTime=Pi(n._currentTime,n._duration)),t&&(n._currentTime=n._duration),n.paused=!0,n.began=n.completed=t,n._deltaTime=0},Pl=n=>{n._cancelled&&(n._hasChildren?(_t(n,Pl),n.rebuildTakeovers()):_t(n,e=>{(e._composition!==ot.blend||e._currentTime>0&&e._currentTime<e._changeDuration)&&(e._currentTime=NaN),e._composition===ot.blend?Hs(e):e._composition===ot.replace&&!n.parent&&(e._isOverridden=rn.NONE,e._changeDuration=e._updateDuration,Hs(e))}),n._cancelled=0)},cf=(n,e,t,i)=>{Pl(n),e<n._duration&&(n.completed=!1);let s=n.paused;return n.paused=!0,n.parent&&!i&&n.parent.updateTakeovers(n._offset+(e+n._delay)/n._speed),ds(n,e,~~t,~~i,Pt.AUTO),s?n:n.resume()},ea=(n,e)=>{let t=n._duration,i=cs(e);if(t===i)return;let s=e/t,r=n.iterationCount;return n._duration=i,n._startTime-=n._currentTime*(s-1)/(n._speed*pt._speed),n._currentTime=n._currentTime/t*i,n._delay=on(n._delay*s),n._loopDelay=on(n._loopDelay*s),n._iterationDuration=r===1?i:cs(r>1&&r<1/0?(i+n._loopDelay)/r-n._loopDelay:n._iterationDuration*s),s},Ym=0,dv=(n,e)=>n._priority>e._priority,gs=class extends Ur{constructor(e={},t=null,i=0){super(-0),this._currentTime=0,++Ym;let{id:s,delay:r,duration:o,reversed:a,alternate:l,loop:c,loopDelay:u,autoplay:f,muted:h,frameRate:d,playbackRate:g,priority:y,onComplete:m,onLoop:_,onPause:T,onBegin:w,onBeforeUpdate:A,onUpdate:E}=e;Yo.current&&Yo.current.register(this);let b=t?0:pt._lastTickTime,p=t?t.defaults:dt.defaults,S=Ot(Ut(r)||He(r)?p.delay:+r),P=Ut(o)||He(o)?1/0:Ot(+o),R=wt(c,p.loop),N=Ot(wt(u,p.loopDelay)),U=R===!0||R===1/0||R<0?1/0:R+1;!t&&pt.useDefaultMainLoop&&!pt.reqId&&pt.requestTick(as()),this.id=He(s)?Ym:s,this.parent=t,this._duration=Lr(P,N,U),this.backwards=!1,this.paused=!0,this.muted=!!(t&&t.muted)||!!wt(h,p.muted),this.began=!1,this.completed=!1,this.onBegin=w||p.onBegin,this.onBeforeUpdate=A||p.onBeforeUpdate,this.onUpdate=E||p.onUpdate,this.onLoop=_||p.onLoop,this.onPause=T||p.onPause,this.onComplete=m||p.onComplete,this.muted&&(this.onBegin=this.onBeforeUpdate=this.onUpdate=this.onLoop=this.onPause=this.onComplete=Mt),this._iterationDuration=P,this.iterationCount=U,this._autoplay=t?!1:wt(f,p.autoplay),this._offset=t?i:pt._lastTickTime-pt._startTime,this._delay=S,this._loopDelay=N,this._iterationTime=-0,this._iterationTime=0,this._currentIteration=0,this._resolve=Mt,this._running=!1,this._reversed=+wt(a,p.reversed),this._reverse=this._reversed,this._cancelled=0,this._alternate=wt(l,p.alternate),this._prev=null,this._next=null,this._lastTickTime=b,this._startTime=b,this._fps=wt(d,p.frameRate),this._speed=wt(g,p.playbackRate),this._priority=+wt(y,1)}get cancelled(){return!!this._cancelled}set cancelled(e){e?this.cancel():this.reset(!0).play()}get duration(){return Jt(this._duration)}get iterationDuration(){return Jt(this._iterationDuration)}get currentTime(){return Jt(Dt(st(this._currentTime,0),Pi(-this._delay,0),this._duration))}set currentTime(e){this.seek(+e)}get iterationCurrentTime(){return Jt(Dt(st(this._iterationTime,0),0,this._iterationDuration))}set iterationCurrentTime(e){this.currentTime=Jt((this._iterationDuration+this._loopDelay)*this._currentIteration)+e}get progress(){return Dt(st(this._currentTime/this._duration,10),0,1)}set progress(e){this.currentTime=this.duration*e}get iterationProgress(){return Dt(st(this._iterationTime/this._iterationDuration,10),0,1)||0}set iterationProgress(e){this.iterationCurrentTime=this.iterationDuration*e}get currentIteration(){return this._currentIteration}set currentIteration(e){this.currentTime=Jt((this._iterationDuration+this._loopDelay)*Dt(+e,0,this.iterationCount-1))}get reversed(){return!!this._reversed}set reversed(e){e?this.reverse():this.play()}get speed(){return super.speed}set speed(e){let t=this._speed;super.speed=e,this._running&&(this._startTime+=this._currentTime*(1/t-1/this._speed)/pt._speed)}reset(e=!1){return Pl(this),this._reversed&&!this._reverse&&(this.reversed=!1),ds(this,0-this._delay,1,~~e,Pt.FORCE),Dl(this,e),this}init(e=!1){this.fps=this._fps,this.speed=this._speed,!e&&this._hasChildren&&ds(this,this._duration-this._delay,1,~~e,Pt.FORCE),this.reset(e);let t=this._autoplay;return t===!0?this.resume():t&&!He(t.linked)&&t.link(this),this}resetTime(){let e=1/(this._speed*pt._speed);return this._startTime=as()-this._currentTime*e,this}pause(){return this.paused?this:(this.paused=!0,this.onPause(this),this)}resume(){return this.paused?(Pl(this),this.paused=!1,this._duration<=it&&this._delay<=0&&!this._hasChildren?ds(this,it-this._delay,0,0,Pt.FORCE):(this._running||(us(pt,this,dv),pt._hasChildren=!0,this._running=!0),this.resetTime(),this._startTime-=12,pt._lastStartTime=this._startTime+this._currentTime/(this._speed*pt._speed),pt.wake()),this):this}restart(){return this.reset().resume()}seek(e,t=0,i=0){return cf(this,Ot(e),t,i)}alternate(){let e=this._reversed,t=this.iterationCount,i=this._iterationDuration,s=1/(this._speed*pt._speed),r=this._startTime+this._currentTime*s,o=t===1/0?ks(os/i):t;return this._reversed=+(this._alternate&&!(o%2)?e:!e),t===1/0?this.iterationProgress=this._reversed?1-this.iterationProgress:this.iterationProgress:(this._currentIteration=t-1-this._currentIteration,cf(this,this._duration-Pi(this._currentTime,this._duration),0,0)),this._startTime=r-this._currentTime*s,this}play(){return this._reversed&&this.alternate(),this.resume()}reverse(){return this._reversed||this.alternate(),this.resume()}cancel(){return this._cancelled?this.pause():(this._hasChildren?_t(this,e=>e.cancel(),!0):_t(this,af),this._cancelled=1,this.pause())}stretch(e){return!He(ea(this,cs(Ot(e))))&&this.parent&&this.parent.updateDurationAndTakeovers(),this}revert(e=!0){e&&ds(this,0-this._delay,1,0,Pt.AUTO);let t=this._autoplay;return t&&t.linked===this&&t.revert(),this.cancel()}complete(e=0){return cf(this,this._duration,e,0).cancel()}get then(){return Pm(this)}};var Ws=n=>n;var Zm=n=>e=>Dr(e,n),$m=n=>(Dr(2,10*n)-1)/1023,hf={in:n=>n,out:n=>e=>1-n(1-e),inOut:n=>e=>e<.5?n(e*2)/2:1-n(e*-2+2)/2,outIn:n=>e=>e<.5?(1-n(1-e*2))/2:(n(e*2-1)+1)/2},pv={in:n=>n,out:n=>e=>1-n(1-e),inOut:n=>e=>{let t=n(e<.5?e*2:e*-2+2);return e<.5?t/2:1-t/2},outIn:n=>e=>{let t=n(e<.5?1-e*2:e*2-1);return e<.5?(1-t)/2:(t+1)/2}},Km={Quad:2,Cubic:3,Quart:4,Quint:5},mv=ci/2,Jm=ci*2,jm={Sine:n=>1-Ml(n*mv),Circ:n=>1-ls(1-n*n),Expo:$m,Bounce:n=>{let e,t=4;for(;n<((e=Dr(2,--t))-1)/11&&t;);return 1/Dr(4,3-t)-7.5625*Dr((e*3-2)/22-n,2)},Back:(n=1.7)=>e=>(+n+1)*e*e*e-+n*e*e,Elastic:(n=1,e=.3)=>{let t=Dt(+n,1,10),i=Dt(+e,it,2),s=i/Jm*Em(1/t),r=Jm/i;return o=>-t*$m(o)*Sl((1-o-s)*r)}},Qm=(()=>{let n={linear:Ws,none:Ws};for(let e in hf){let t=pv[e];n[e]=zs("Ease",e,(i=1.68)=>t(Zm(+i)));for(let i in Km)n[e+i]=t(Zm(Km[i]));for(let i in jm){let s=jm[i],r=hf[e];n[e+i]=i==="Back"||i==="Elastic"?zs("Ease",e+i,(o,a)=>r(s(o,a))):r(s)}}return n})(),uf=Object.create(null),gv=n=>{if(uf[n])return uf[n];let e=n.slice(0,-1).split("("),t=e.length>1,i=t?e[0]:n,s=Object.hasOwn(Qm,i)&&Qm[i],r=hf[i]||i.includes("Back")||i.includes("Elastic");return!s||t&&!r?Ws:uf[n]=r?s(...t?e[1].split(","):[]):s},Xs=n=>Ut(n)?n:Mn(n)?gv(n):Ws;var Ui=Object.create(null);Ui.value=rs;var eg=0,_v=n=>n>=.5,xv=(n,e,t)=>{let i=n/t;return e<t-1?i:n-(t-1)*Jt(Ot(i))},yv=(n,e)=>{let t={};if(pn(n)){let i=n;for(let s=0,r=i.length;s<r;s++){let o=i[s];for(let a in o)$o(a)&&(t[a]=null)}for(let s in t){let r=i.map(o=>{let a={};for(let l in o){let c=o[l];$o(l)?l===s&&(a.to=c):a[l]=c}return a});t[s]=r}}else{let i=wt(e.duration,dt.defaults.duration);Object.keys(n).map(r=>({o:parseFloat(r)/100,p:n[r]})).sort((r,o)=>r.o-o.o).forEach(r=>{let o=r.o,a=r.p;for(let l in a)if($o(l)){let c=t[l];c||(c=t[l]=[]);let u=Jt(Ot(o*i)),f=c.length,h={to:a[l]},d=0;for(let g=0;g<f;g++)d+=c[g].duration;f===1&&(h.from=c[0].to),a.ease&&(h.ease=a.ease),h.duration=u-d,c.push(h)}});for(let r in t){let o=t[r],a;for(let l=0,c=o.length;l<c;l++){let u=o[l],f=u.ease;u.ease=a||void 0,a=f}o[0].duration||o.shift()}}return t},vv=(n,e)=>{let t=n._head,i=!!(t&&t._next&&t._ease!==Ws),s=!!t,r=null,o=t;for(;o;){let a=e-o._startTime;o._changeDuration===o._updateDuration&&gn(a-o._updateDuration)<=it&&(o._changeDuration=o._updateDuration=a),i&&(o._ease!==t._ease||o._startTime!==t._startTime||o._updateDuration!==t._updateDuration)&&(i=!1),s&&(o._valueType!==lt.NUMBER||o._tweenType!==yt.OBJECT||o._composition===ot.blend||o._isOverridden||r&&r.target===o.target&&r.property===o.property)&&(s=!1),r=o,o=o._next}n._hasSharedProgress=i,n._hasSimpleTweens=s},Ll=(n,e)=>{let t=ea(n,e);return He(t)||_t(n,i=>{let s=on(i._startTime*t);i._updateDuration=on((i._startTime+i._updateDuration)*t)-s||it,i._changeDuration=on((i._startTime+i._changeDuration)*t)-s||it,i._currentTime*=t,i._startTime=s,i._keyStart=on(i._keyStart*t),i._keyEnd=on(i._keyEnd*t)}),t},Nl=n=>{_t(n,e=>{let t=e._toFunc,i=e._fromFunc,s=i&&i!==Mt&&i!==t;if((t||s)&&(e._currentTime=NaN,El(e,s?i():Ni(e.target,e.property,e._tweenType)),t)){let r=t(),o=Xn(r)&&!He(r.to)?r.to:r;if(pn(o)){let{t:f,n:h,u:d,o:g,d:y}=an(o[0]),m=h;d!==e._unit&&e.target[Wn]&&(m=Fr(e.target,h,d,e._unit,f,!0)),e._fromNumbers=zt(y),e._fromNumber=g?fs(e._fromNumber,m,g):m,an(o[1])}else an(o);let{d:a,s:l,o:c,n:u}=Gt;e._toNumbers=zt(a),e._strings=zt(l),e._toNumber=c?fs(e._fromNumber,u,c):u,i===t&&(e._fromNumber=e._toNumber,e._fromNumbers=zt(e._toNumbers))}}),n._duration===it&&!(n.parent&&n._currentTime<0)&&n.reset(!0).resume()},Br=class extends gs{constructor(e,t,i,s,r=!1,o=0,a){super(t,i,s),this._head,this._tail,this._hasSharedProgress=!1,this._hasSimpleTweens=!1,++eg;let l=wl(e),c=l.length,u=t.keyframes,f=u?bl(yv(u,t),t):t,{id:h,delay:d,duration:g,ease:y,playbackEase:m,modifier:_,composition:T,onRender:w}=f,A=i?i.defaults:dt.defaults,E=wt(y,A.ease),b=wt(m,A.playbackEase),p=b?Xs(b):null;this._ease=p;let S=!He(E.ease),P=S?E.ease:wt(y,p?"linear":A.ease),R=S?E.settlingDuration:wt(g,A.duration),N=wt(d,A.delay),U=_||A.modifier,D=He(T)&&c>=Fn?ot.none:He(T)?A.composition:T;S&&(E.parent=this);let B=this.muted,V=NaN,J=NaN,O=0,te=a||l;for(let G=0;G<c;G++){let X=l[G],ue=o||G;for(let ve in f)if($o(ve)){let fe=tf(X,ve),q=Tl(X,ve),se=Rl(ve,X,fe),W=f[ve],K=pn(W),H=null,re,Ve,ae=!1,Re=r&&!K&&!Xn(W);if(Re&&(re=Ve=W,ae=!0),K){let Le=W.length,et=!Xn(W[0]);Le>2&&et?(H=[],W.forEach((ze,Xe)=>{Xe?(Xe===1&&(Ve=ze,ae=!0),H.push(ze)):re=ze})):(Le!==2||!et)&&(H=W)}let xe=null,pe=null,Ae=0,Me=0,We=null;for(let Le=H?H.length:1;Me<Le;Me++){let et=H?H[Me]:W,ze=!Me&&ae,Xe=!ze&&Xn(et)?et:null,Qe=hs(wt(Xe?.composition,D),X,ue,te,null),ke=mn(Qe)?Qe:mm[Qe],C=B||!!Xe?.muted;C&&(ke=ot.none);let Ie=ke!==ot.none?ps(X)[se]:null,Ne=i&&Ie&&Ie.parent.parent===i?Ie:xe,Ye=Ne&&Ne.parent!==this,ie=Ye?i.sampleAtCut(Ne,this,Ae):NaN,tt=Ot(hs(wt(Xe?.delay,Me?0:N),X,ue,te,Ne));Ye&&(ie=i.sampleAtCut(Ne,this,Ae+tt,ie));let Ee=ze?Ve:Xe?Xe.to:et,ce=ze?null:Jo(Ee,X,ue,te,Ne),M=ce?ce():Ee,x;!ze&&Xn(M)&&!He(M.to)?(tt=He(M.delay)&&He(Xe?.delay)?tt:Ot(hs(wt(M.delay,Me?0:N),X,ue,te,Ne)),Ye&&i.sampleAtCut(Ne,this,Ae+tt,ie)!==ie&&ce&&(M=ce()),Xe=M,x=M.to):x=M;let F=Xe?.from,ne=Jo(F,X,ue,te,Ne),j=ne?ne():F,he=Xe?.ease||P,de=hs(he,X,ue,te,Ne),Z=Ut(de)||Mn(de)?de:he,Q=!He(Z)&&!He(Z.ease),_e=Q?Z.ease:Z,Fe=Q?Z._settlingDuration:Ot(hs(wt(Xe?.duration,Le>1?xv(hs(R,X,ue,te,Ne),Me,Le):R),X,ue,te,Ne)),I=!He(j),ee=ze||!He(x),le=pn(x),me=ze||le||I&&ee,Se=Me?Ae+tt:tt;!O&&!C&&(I||le||ze)&&(O=1);let ge=xe;!xe&&ke!==ot.none&&(ge=Il(X,se,this,Se));let Ue,oe,Ze,Pe,ye,$e,At,tn,Xt,Nt,Qi,kn,es=rs,Sn=x;if(me){let Vt=ze?re:le?x[0]:j,kt=ze||le?Jo(Vt,X,ue,te,Ne):null;kt&&(ne=kt);let ts=kt?kt():Vt;({t:Ue,n:Ze,u:ye,o:At,d:Xt,s:Qi}=an(ts)),Sn=ze?Ve:le?x[1]:x;let wr=Re?kt:ze||le?Jo(Sn,X,ue,te,Ne):null;wr&&(ce=wr),Sn=Re?ts:wr?wr():Sn,{t:oe,n:Pe,u:$e,o:tn,d:Nt,s:kn}=an(Sn);let hl=xe?void 0:Ni(X,se,fe,Ui);xe||(es=Ui.value),Ue===lt.NUMBER&&(ge||an(hl),(ge?ge._valueType:Gt.t)===lt.UNIT&&(Ue=lt.UNIT,ye=ge?ge._unit:Gt.u))}else{if(ee)an(x);else if(xe)nf(xe);else{let Vt=i&&ge&&ge.parent.parent===i,kt=Vt?ge._value:Ni(X,se,fe,Ui);Vt||(es=Ui.value),an(kt)}if({t:oe,n:Pe,u:$e,o:tn,d:Nt,s:kn}=Gt,I)an(j);else if(xe)nf(xe);else{let Vt=i&&ge&&ge.parent.parent===i,kt=Vt?ge._value:Ni(X,se,fe,Ui);Vt||(es=Ui.value),an(kt)}({t:Ue,n:Ze,u:ye,o:At,d:Xt,s:Qi}=Gt)}if(At){let Vt;if(ge)Vt=ge._toNumber;else{let kt=Ni(X,se,fe,Ui);es=Ui.value,Vt=an(kt).n}Ze=fs(Vt,Ze,At)}tn&&(Pe=Re?Ze:fs(Ze,Pe,tn)),Ue!==oe&&(Ue===lt.COMPLEX||oe===lt.COMPLEX?(Ue===lt.COMPLEX?(kn=zt(Qi),Nt=Xt.map(()=>Pe)):(Qi=zt(kn),Xt=Nt.map(()=>Ze)),Ue=oe=lt.COMPLEX):Ue===lt.UNIT||oe===lt.UNIT?(Ue===lt.UNIT?$e=ye:ye=$e,Ue=oe=lt.UNIT):(Ue===lt.COLOR?Nt=[0,0,0,1]:Xt=[0,0,0,1],Ue=oe=lt.COLOR)),ye!==$e&&($e?(Ze=Fr(X,Ze,ye,$e,Ue),ye=$e):(Pe=Fr(X,Pe,$e,ye,oe),$e=ye)),Nt&&Xt&&Nt.length!==Xt.length&&(Xt.length>Nt.length?(Nt=Xt.map((Vt,kt)=>He(Nt[kt])?0:Nt[kt]),kn=zt(Qi)):(Xt=Nt.map((Vt,kt)=>He(Xt[kt])?0:Xt[kt]),Qi=zt(kn)));let Gn=Xe?.modifier||(typeof Sn=="boolean"&&(fe===yt.OBJECT||fe===yt.ATTRIBUTE)?_v:U),Er=Fe||it,ul=q?q.set:null;Ae=st(Se+Er,7);let qt={parent:this,property:se,target:X,_value:null,_toFunc:ce,_fromFunc:ne||(I||le||ze?Mt:null),_ease:Xs(_e),_fromNumbers:Xt?zt(Xt):qo,_toNumbers:Nt?zt(Nt):qo,_strings:kn?zt(kn):qo,_fromNumber:Ze,_toNumber:Pe,_numbers:Xt?zt(Xt):qo,_number:Ze,_unit:$e,_modifier:Gn,_currentTime:0,_startTime:Se,_updateDuration:Er,_changeDuration:Er,_tweenType:fe,_setter:ul,_valueType:oe,_composition:C?ot.muted:ke,_isOverridden:C?rn.PERMANENT:rn.NONE,_keyStart:pe&&ke!==ot.blend?Se:-1/0,_keyEnd:1/0,_prevSibling:null,_inlineValue:es,_prev:null,_next:null};if(ke!==ot.none&&Hs(qt),!C){let Vt=qt._valueType;Vt===lt.COMPLEX?qt._value=jo(qt,1,-1):Vt===lt.UNIT?qt._value=`${Gn(qt._toNumber)}${qt._unit}`:Vt===lt.COLOR?qt._value=`rgba(${st(Gn(Nt[0]),0)},${st(Gn(Nt[1]),0)},${st(Gn(Nt[2]),0)},${Gn(Nt[3])})`:qt._value=Gn(qt._toNumber)}We||(We=qt),C||(xe=qt,ke!==ot.blend&&(pe&&(pe._keyEnd=Se),pe=qt)),us(this,qt)}We&&(isNaN(J)||We._startTime<J)&&(J=We._startTime),(isNaN(V)||Ae>V)&&(V=Ae)}}c||console.warn("No target found. Make sure the element you're trying to animate is accessible before creating your animation."),J&&(_t(this,G=>{G._startTime-=J,G._keyStart-=J,G._keyEnd-=J}),V=st(V-J,7)),V||(V=it,this.iterationCount=0),this.targets=l,this.id=He(h)?eg:h,this._duration=V===it?it:Lr(V,this._loopDelay,this.iterationCount),this.onRender=B?Mt:w||A.onRender,vv(this,V),this._delay=J||0,this._iterationDuration=V,!this._autoplay&&O&&this.onRender(this)}refresh(){return Nl(this),this.parent&&this.parent.refreshTakeovers(),this}stretch(e){return!He(Ll(this,cs(Ot(e))))&&this.parent&&this.parent.updateDurationAndTakeovers(),this}revert(e=!0){return super.revert(e),Qo(this)}},tg=(n,e)=>dt.editor?dt.editor.addAnimation(n,e):new Br(n,e).init();var Vr=(n,e)=>{if(He(e)){e=0;for(let t=n._head;t;t=t._next){let i=t._offset+t._delay+t._duration;i>e&&(e=i)}}n._iterationDuration=e=on(e),n._duration=Lr(e,n._loopDelay,n.iterationCount),n.parent&&Vr(n.parent)},Sv=(n,e)=>{if(dn(e,"<")){let t=n._tail;return t?st(t._offset+t._delay+(e[1]==="<"?0:t._duration),7):0}},qs=(n,e)=>{let t=n._iterationDuration;if(t===it&&(t=0),He(e))return t;if(mn(+e))return Ot(+e);let i=e,s=Sv(n,i),r=Sm.exec(i),o=r?i.split(r[0]):[i],a=o[0]?n.labels[o[0]]:void 0,l=He(s)?He(a)?t:Ot(a):s;if(!r)return l;let c=r[0][0];return st(fs(l,c==="*"?+o[1]:Ot(+o[1]),c),7)};var Fl=(n,e)=>{for(let t=n;t&&t.target===n.target&&t.property===n.property;t=t._next)t._isOverridden=e,t._currentTime=NaN},ta=(n,e)=>{let t=n._takeovers,i=n._takeoverIndex;for(;i<t.length&&t[i].time<=e;){let s=t[i++].tween;Fl(s._prevSibling,rn.TIMELINE),Fl(s,rn.NONE),n._changedOwners.push(s)}for(;i&&t[i-1].time>e;){let s=t[--i].tween;Fl(s,rn.TIMELINE),Fl(s._prevSibling,rn.NONE),n._changedOwners.push(s._prevSibling)}n._takeoverIndex=i},na=(n,e)=>n._offset+(n._reverse||n._ease?Math.min(e,0):e)/n._speed,Ul=(n,e,t)=>{let i=n.parent,s=i._duration,r=i._iterationDuration,o=r+i._loopDelay,a=(e-i._offset)*i._speed-i._delay,l=s<=it&&a>0?s:Dt(a,0,s),c=l===s,u=(l+i._reversed*i._loopDelay)/o,f=Math.min(~~(u+gn(u)*1e-15),i.iterationCount-1),h=c?s:l-f*o,d=i._reversed^(i._alternate&&f%2)?r-h:h;i._ease&&d>0&&d<r&&(d=r*i._ease(d/r)||0);let g=Or(n);for(;g._keyEnd<=d&&g._next&&g._next.target===g.target&&g._next.property===g.property;)g=g._next;return t||(n._value=Bm(g,g._ease(Dt(d-g._startTime,0,g._changeDuration)/g._updateDuration))),g},ng=n=>{let e=n.parent.parent,t=e._takeovers;for(let i=t.length;i--;){let s=t[i];s.tween===n?(t.splice(i,1),i<e._takeoverIndex&&e._takeoverIndex--):s.tween._prevSibling===n&&(s.tween._prevSibling=n._prevSibling)}},ig=(n,e)=>{let t=n;for(;n;){let i=Or(n),s=i.parent,r=s._offset+(s._delay+i._startTime)/s._speed;if(st(e-r,7)>=(i._fromFunc?0:it))break;n=i._prevSibling,of(i)}return n&&Ul(n,e,n===t)},sg=(n,e,t)=>{let i=n.parent,s=i.parent,r=s._takeovers,o=st(n._fromFunc?i._offset+t/i._speed:na(i,t),7),a=r.length;for(;a&&r[a-1].time>o;)a--;ta(s,-1/0),r.splice(a,0,{time:o,tween:n}),n._prevSibling=Or(e),n._isOverridden=rn.TIMELINE,i._hasSimpleTweens=e.parent._hasSimpleTweens=!1},rg=(n,e)=>{let t=n._changedOwners,i=0;for(;t.length;){let s=t.pop(),r=s.parent;isNaN(s._currentTime)&&!s._isOverridden&&(i+=Fi(r,r._currentTime,e,0,Pt.FORCE))}return i},Mv=n=>{if(n._composition===ot.replace&&!n._isOverridden){let e=n.parent,t=e._delay+n._startTime,i=Or(n)===n?Il(n.target,n.property,e,t):null;Hs(n,t),i&&n._prevSibling&&!n._fromFunc&&El(n,Ul(i,na(e,t))._value)}},bv=n=>{if(n._composition===ot.replace){let e=ps(n.target),t=e[n.property];t&&t.parent.parent===n.parent.parent&&(e[n.property]=null),n._isOverridden=t&&t.parent.parent!==n.parent.parent&&!n.parent.parent._cancelled?rn.PERMANENT:rn.NONE,n._changeDuration=n._updateDuration,n._prevSibling=null,n._currentTime=NaN}},ff=n=>{n._takeovers.length=n._takeoverIndex=0,_t(n,e=>_t(e,bv)),_t(n,e=>_t(e,Mv))};var lg=n=>{for(let e=n._head;e;e=e._next)if(e._fromFunc&&!e._isOverridden&&e._keyStart===-1/0){Fi(n,0,1,0,Pt.FORCE);break}},Tv=(n,e,t,i)=>{n.seek(e,i)};function pf(n,e,t,i,s,r){let a=mn(n.duration)&&Ot(n.duration)<=it?Math.max(t,0)-it:t,l=i?new Br(i,n,e,a,!1,s,r):new gs(n,e,a);return("currentTime"in n||"keyframes"in n)&&_t(l,c=>{c.property==="currentTime"&&c.target instanceof gs&&(c._setter=Tv)}),l._iterationDuration<=it&&(l._iterationDuration=0),e.composition&&l.init(!0),l._currentTime=Pi(l._currentTime,0),lg(l),Dl(l,!1,!!e._reversed),us(e,l),Vr(e,Math.max(e._iterationDuration,l._offset+l._delay+l._duration)),l}function Ol(n,e){n.composition&&(n.began||n._head===e)&&n.init(!0)}function mf(n,e,t,i,s){let r=Ut(i)?i:null;if(r){let o=ms(e),a=n._duration,l=n._iterationDuration,c=t.id,u=0,f=null;return o.forEach(h=>{let d={...t};n._duration=a,n._iterationDuration=l,He(c)||(d.id=c+"-"+u);let g=qs(n,r(h,u,o,null,n)),y=pf(d,n,g,h,u,o);s&&s.push(y),u||(f=y),u++}),Vr(n),f}else{let o=i&&i.type?i.defaultValue:i,a=pf(t,n,qs(n,o),e);return s&&s.push(a),a}}function og(n,e,t,i,s,r){if(He(e)||e&&He(e.pause))return;i=n.muted||wt(i,n.defaults.muted),i||e.pause();let o=e.effect,a=o?+o.getTiming().duration:e.duration;!i&&!He(e.persist)&&(e.persist=!0),n._hasChildren=!0,Ol(n,mf(n,e,{id:s,muted:i,currentTime:[0,a],duration:o?Jt(a):a,delay:0,ease:"linear",playbackEase:"linear"},t,r))}function df(n,e,t){n._hasChildren=!0;let i=pf(e,n,qs(n,t));return Ol(n,i),i}var Av=n=>{n.began=!1},ag=0,Bl=class extends gs{constructor(e={}){super(e,null,0),this._head,this._tail,++ag,this.id=He(e.id)?ag:e.id,this._duration=0,this.labels=Object.create(null);let t=e.defaults,i=dt.defaults;this.defaults=t?bl(t,i):i,this.composition=wt(e.composition,!0),this.onRender=this.muted?Mt:e.onRender||i.onRender;let s=wt(e.playbackEase,i.playbackEase);this._ease=s?Xs(s):null,this._takeovers=[],this._takeoverIndex=0,this._changedOwners=[],this._iterationDuration=0}add(e,t,i){let s=Xn(t),r=Xn(e);if(s||r){if(this._hasChildren=!0,s){let o=t,a=dt.editor&&dt.editor.addTimelineChild;if(a&&a(this,e,o,i,(l,c,u)=>{let f=[];return Ol(this,mf(this,l,c,u,f)),f}))return this;Ol(this,mf(this,e,o,i))}else{let o=dt.editor&&dt.editor.addTimelineTimer,a=t;o?o(e,a,this,(l,c=a)=>[df(this,l,c)]):df(this,e,a)}return this}}sync(e,t){let i=Xn(e)&&Object.hasOwn(e,"target")&&!Ut(e.pause)?e:{target:e},s=i.target,r=pn(s);if(He(s)||!r&&s&&He(s.pause))return this;let o=(c,u=i)=>{let f=[];if(r){let h=s;for(let d=0,g=h.length;d<g;d++){let y=h[d],m=Ut(c)?c(y,d,h,null,this):c;og(this,y,m,u.muted,void 0,f)}}else og(this,s,c,u.muted,u.id,f);return f},a=dt.editor,l=a&&a.addTimelineSync;return l?l(s,i,t,this,o):o(t),this}set(e,t,i){return He(t)?this:(t.duration=0,t.composition=ot.replace,this.add(e,t,i))}call(e,t){let i=Xn(e)?e:{},s=Ut(e)?e:i.callback;if(!Ut(s))return this;let r=(a,l=i)=>[df(this,{id:l.id,muted:l.muted,duration:0,delay:0,onComplete:()=>s(this)},a)],o=dt.editor;return o&&o.addTimelineCall?o.addTimelineCall(s,i,t,this,r):r(t),this}label(e,t){if(He(e)||e&&!Mn(e))return this;let i=dt.editor;return i&&i.addTimelineLabel&&(t=i.addTimelineLabel(e,t,this)),this.labels[e]=Jt(qs(this,t)),this}remove(e,t){return lf(ms(e),this,t),this}stretch(e){let t=e>0&&ea(this,cs(Ot(e)));if(!t)return this;let i=this.labels;_t(this,s=>{let r=on((s._offset+s._delay+s._duration)*t);Ll(s,s._iterationDuration?s._duration*t:it),s._offset=r-s._delay-s._duration});for(let s in i)i[s]=Jt(on(i[s]*dt.timeScale*t));for(let s=0,r=this._takeovers,o=r.length;s<o;s++)r[s].time=on(r[s].time*t);return this}renderChildren(e,t,i,s,r){let o=this.backwards,a=i?e:this._iterationTime,l=0;if(!i&&this._currentIteration!==r){let f=this._iterationDuration,h=!!(this._alternate&&this._currentIteration-r&1),d=this.backwards=h!==o;_t(this,g=>{let y=g._duration<=it,m=g._offset+g._delay+g._duration;g.completed===d&&(y||!d)&&Fi(g,d?-os:os,t,0,Pt.FORCE);let _=h&&y&&(d?m<=0:m>=f);g.began=g.completed=_?!o:o},d),this.backwards=o,t||this.onLoop(this)}!i&&this._takeovers.length&&ta(this,a);let c=this._takeoverIndex,u=o?this._tail:this._head;for(;u;){let f=o?u._prev:u._next,h=(a-u._offset)*u._speed-u._delay,d=h>0&&gn(h-u._duration)<Vh?u._duration:gn(h)<Vh?0:h,g=u._fps<this._fps&&s!==Pt.FORCE&&pt._ticking?u.requestTick(pt._currentTime,pt._deltaTime):s;this._takeoverIndex!==c&&ta(this,a),l+=Fi(u,d,t,i,g),u=f}l+=rg(this,t),!t&&l&&this.onRender(this),e<=0&&(this.began=!1,_t(this,Av)),this._currentTime>=this._duration&&(this.paused=!0,this.completed||(this.completed=!0,t||(this.onComplete(this),this._resolve(this))))}updateTakeovers(e){ta(this,e)}getSiblingAtCut(e,t,i){return ig(e,na(t,i))}sampleAtCut(e,t,i,s){let r=na(t,i);return r!==s&&Ul(e,r),r}addTakeover(e,t,i){sg(e,t,i)}removeTakeover(e){ng(e)}rebuildTakeovers(){_t(this,e=>{e._currentTime=Pi(e._currentTime,e._duration)}),ff(this),_t(this,e=>{e._currentTime<0&&lg(e)})}refreshTakeovers(){this._takeovers.length&&ff(this)}updateDuration(e){Vr(this,e)}updateDurationAndTakeovers(e){Vr(this,e),this._takeovers.length&&this.rebuildTakeovers()}refresh(){return _t(this,e=>{e.refresh&&Nl(e)}),this.refreshTakeovers(),this}reset(e=!1){return super.reset(e),_t(this,t=>Dl(t,e,!!this._reversed)),this}revert(e=!0){return super.revert(e),Qo(this)}},cg=n=>dt.editor?dt.editor.addTimeline(n):new Bl(n).init();var Ev=0,ug=(n=0,e=1,t=0)=>{let i=10**t;return Math.floor((Math.random()*(e-n+1/i)+n)*i)/i},gf=(n,e=0,t=1,i=0)=>{let s=n===void 0?Ev++:n,r=(a,l,c)=>{s+=1831565813,s=Math.imul(s^s>>>15,s|1),s^=s+Math.imul(s^s>>>7,s|61);let u=10**c;return Math.floor((((s^s>>>14)>>>0)/4294967296*(l-a+1/u)+a)*u)/u};function o(a=e,l=t,c=i){if(a!==null&&typeof a=="object"){let u=a,f=u.min==null?e:u.min,h=u.max==null?t:u.max,d=u.decimals==null?i:u.decimals;return u.perTarget?()=>r(f,h,d):r(f,h,d)}return r(a,l,c)}return o},wv=n=>{let e=n.min==null?0:n.min,t=n.max==null?1:n.max,i=n.decimals==null?0:n.decimals;if(n.seed===void 0||n.seed===!1)return()=>ug(e,t,i);let s=gf(n.seed,e,t,i);return()=>s()},Rv=n=>{let e=wv(n);return n.perTarget?e:e()},Cv=zs("Random","random",Rv);function _f(n=0,e=1,t=0){return n!==null&&typeof n=="object"?Cv(n):ug(n,e,t)}var hg=(n,e=_f)=>{let t=n.length,i,s;for(;t;)s=e(0,--t),i=n[t],n[t]=n[s],n[s]=i;return n};var Iv=(n,e={})=>{let t=[],i=0,s,r,o=null,a=e.from,l=e.reversed,c=e.ease,u=!He(c),h=u&&!He(c.ease)?c.ease:u?Xs(c):null,d=e.grid,g=d===!0,y=e.axis,m=e.total,_=He(a)||a===0||a==="first",T=a==="center",w=a==="last",A=a==="random",E=pn(a),b=pn(n),p=e.use,S=b?vl(n[0]):vl(n),P=b?vl(n[1]):0,R=xl.exec((b?n[1]:n)+Ii),N=e.start||0,U=e.seed,B=!He(U)&&U!==!1?gf(U===!0?0:U):_f,V=e.jitter,J=!He(V),O=pn(V),te=O?V[0]:V||0,G=O?V[1]:V||0,X=_?0:mn(a)?a:0;return(ue,ve,fe,q,se)=>{let[W]=wl(ue),K=He(m)?fe.length:m,H=He(p)?!1:Ut(p)?p(W,ve,K):Ni(W,p),re=mn(H)||Mn(H)&&mn(+H)?+H:ve,Ve=re>=0&&re<K?re:ve;if(T&&(X=(K-1)/2),w&&(X=K-1),!t.length){if(g){let xe=!0,pe=!1,Ae=1/0,Me=1/0,We=1/0,Le=-1/0,et=-1/0,ze=-1/0,Xe=[],Qe=[],ke=[];for(let C=0;C<K;C++){let Ie=fe[C],Ne=0,Ye=0,ie=0,tt=!1;if(Ie&&Ut(Ie.getBoundingClientRect)){let Ee=Ie.getBoundingClientRect();Ne=Ee.left+Ee.width/2,Ye=Ee.top+Ee.height/2,tt=!0}else{let Ee=Ie;Ee&&mn(Ee.x)&&mn(Ee.y)&&(Ne=Ee.x,Ye=Ee.y,mn(Ee.z)&&(ie=Ee.z,pe=!0),tt=!0)}if(!tt){xe=!1;break}Xe.push(Ne),Qe.push(Ye),ke.push(ie),Ne<Ae&&(Ae=Ne),Ye<Me&&(Me=Ye),ie<We&&(We=ie),Ne>Le&&(Le=Ne),Ye>et&&(et=Ye),ie>ze&&(ze=ie)}if(xe){let C=Xe[0],Ie=Qe[0],Ne=ke[0];E?(C=Ae+a[0]*(Le-Ae),Ie=Me+a[1]*(et-Me),Ne=pe?We+(a.length>=3?a[2]:.5)*(ze-We):0):T?(C=(Ae+Le)/2,Ie=(Me+et)/2,Ne=(We+ze)/2):w?(C=Xe[K-1],Ie=Qe[K-1],Ne=ke[K-1]):mn(a)&&(C=Xe[a],Ie=Qe[a],Ne=ke[a]);for(let ie=0;ie<K;ie++){let tt=C-Xe[ie],Ee=Ie-Qe[ie],ce=Ne-ke[ie],M=ls(tt*tt+Ee*Ee+(pe?ce*ce:0));y==="x"&&(M=-tt),y==="y"&&(M=-Ee),y==="z"&&(M=-ce),t.push(M)}let Ye=1/0;for(let ie=0;ie<K;ie++){let tt=gn(t[ie]);tt>0&&tt<Ye&&(Ye=tt)}if(Ye>0&&Ye<1/0)for(let ie=0;ie<K;ie++)t[ie]=t[ie]/Ye}else for(let C=0;C<K;C++)t.push(gn(X-C))}else for(let xe=0;xe<K;xe++)if(!d)t.push(gn(X-xe));else{let pe=d.length===3,Ae=d[0]*d[1],Me,We,Le;E?(Me=a[0]*(d[0]-1),We=a[1]*(d[1]-1),Le=pe?(a.length>=3?a[2]:.5)*(d[2]-1):0):T?(Me=(d[0]-1)/2,We=(d[1]-1)/2,Le=pe?(d[2]-1)/2:0):(Me=X%d[0],We=ks(X/d[0])%d[1],Le=pe?ks(X/Ae):0);let et=xe%d[0],ze=ks(xe/d[0])%d[1],Xe=pe?ks(xe/Ae):0,Qe=Me-et,ke=We-ze,C=Le-Xe,Ie=ls(Qe*Qe+ke*ke+(pe?C*C:0));y==="x"&&(Ie=-Qe),y==="y"&&(Ie=-ke),y==="z"&&(Ie=-C),t.push(Ie)}i=t[0];for(let xe=1;xe<K;xe++)t[xe]>i&&(i=t[xe]);if(h||l)for(let xe=0;xe<K;xe++){let pe=t[xe];h&&(pe=h(pe/i)*i),l&&(pe=y?-pe:gn(i-pe)),t[xe]=pe}if(J){o=new Array(K);for(let xe=0;xe<K;xe++)o[xe]=B(-1,1,4)}A&&(t=hg(t,B))}let ae=b?(P-S)/i:S;if(He(s)){let xe=se&&!mn(e.start);r=xe?qs(se,e.start):0,s=xe?0:N,b&&(s+=S)}let Re=s+(ae*st(t[Ve],2)||0);if(J){let xe=i?t[Ve]/i:0,pe=te+(G-te)*xe;Re=Re+o[Ve]*pe}return Re=st(Re,7),r&&(Re=Jt(r+Ot(Re))),e.modifier&&(Re=e.modifier(Re)),R&&(Re=`${Re}${R[2]}`),Re}},fg=zs("Stagger","stagger",Iv);var vf={};Qy(vf,{createDrawable:()=>pg,createMotionPath:()=>dg,morphTo:()=>mg});var Vl=n=>{let t=ms(n)[0];return!t||!Pr(t)?console.warn(`${n} is not a valid SVGGeometryElement`):t};var xf=(n,e,t,i)=>{let s=e+t;return i?Math.max(0,Math.min(s,n)):(s%n+n)%n},yf=(n,e,t,i)=>s=>{let r=+n.getTotalLength(),o=s[Rr],a=n.getCTM(),l=t===0;return{from:0,to:r,modifier:c=>{let u=t*r,f=c+u;if(e==="a"){let h=n.getPointAtLength(xf(r,f,-1,l)),d=n.getPointAtLength(xf(r,f,1,l));return Rm(d.y-h.y,d.x-h.x)*180/ci}else{let h=xf(r,f,0,l);e==="x"&&(i.length=h,i.point=n.getPointAtLength(h));let d=h===i.length?i.point:n.getPointAtLength(h);return e==="x"?o||!a?d.x:d.x*a.a+d.y*a.c+a.e:o||!a?d.y:d.x*a.b+d.y*a.d+a.f}}}},dg=(n,e=0)=>{let t=Vl(n);if(!t)return;let i={length:NaN,point:null};return{translateX:yf(t,"x",e,i),translateY:yf(t,"y",e,i),rotate:yf(t,"a",e,i)}};var Pv=n=>{let e=1;if(n&&n.getCTM){let t=n.getCTM();if(t){let i=ls(t.a*t.a+t.b*t.b),s=ls(t.c*t.c+t.d*t.d);e=(i+s)/2}}return e},Dv=(n,e,t)=>{let i=Fn,s=getComputedStyle(n),r=s.strokeLinecap,o=s.vectorEffect==="non-scaling-stroke"?n:null,a=r,l=new Proxy(n,{get(c,u){let f=c[u];return u===pl?c:u==="setAttribute"?(...h)=>{if(h[0]==="draw"){let g=h[1].split(" "),y=+g[0],m=+g[1],_=Pv(o),T=y*-i*_,w=m*i*_+T,A=i*_+(y===0&&m===1||y===1&&m===0?0:10*_)-w;if(r!=="butt"){let E=y===m?"butt":r;a!==E&&(c.style.strokeLinecap=`${E}`,a=E)}c.setAttribute("stroke-dashoffset",`${T}`),c.setAttribute("stroke-dasharray",`${w} ${A}`)}return Reflect.apply(f,c,h)}:Ut(f)?(...h)=>Reflect.apply(f,c,h):f}});return n.getAttribute("pathLength")!==`${i}`&&(n.setAttribute("pathLength",`${i}`),l.setAttribute("draw",`${e} ${t}`)),l},pg=(n,e=0,t=0)=>ms(n).map(s=>Dv(s,e,t));var mg=(n,e=.33)=>(t,i,s,r)=>{if(!(t.tagName||"").toLowerCase().match(/^(path|polygon|polyline)$/))throw new Error(`Can't morph a <${t.tagName}> SVG element. Use <path>, <polygon> or <polyline>.`);let a=Vl(n);if(!a)throw new Error("Can't morph to an invalid target. 'path2' must resolve to an existing <path>, <polygon> or <polyline> SVG element.");if(!(a.tagName||"").toLowerCase().match(/^(path|polygon|polyline)$/))throw new Error(`Can't morph a <${a.tagName}> SVG element. Use <path>, <polygon> or <polyline>.`);let c=t.tagName==="path",u=c?" ":",",f=r?r._value:null;f&&t.setAttribute(c?"d":"points",f);let h="",d="";if(!e)h=t.getAttribute(c?"d":"points"),d=a.getAttribute(c?"d":"points");else{let g=t.getTotalLength(),y=a.getTotalLength(),m=Math.max(Math.ceil(g*e),Math.ceil(y*e));for(let _=0;_<m;_++){let T=_/(m-1),w=t.getPointAtLength(g*T),A=a.getPointAtLength(y*T),E=c?_===0?"M":"L":"";h+=E+st(w.x,3)+u+w.y+" ",d+=E+st(A.x,3)+u+A.y+" "}}return[h,d]};var zl=class{constructor(e){this.stop=()=>{for(let i of this.animations)i.stop()};let t=new Set;for(let i of e)i&&t.add(i.grouped||i);this.animations=[...t]}get finished(){return Promise.all(this.animations.map(e=>e.finished))}getAll(e){return this.animations[0][e]}attachTimeline(e){let t=this.animations.map(i=>i.attachTimeline(e));return()=>{t.forEach((i,s)=>{i&&i(),this.animations[s].stop()})}}get time(){return this.getAll("time")}set time(e){for(let t of this.animations)t.time=e}get speed(){return this.getAll("speed")}set speed(e){for(let t of this.animations)t.speed=e}get state(){return this.getAll("state")}get startTime(){return this.getAll("startTime")}get duration(){return gg(this.animations,"duration")}get iterationDuration(){return gg(this.animations,"iterationDuration")}play(){for(let e of this.animations)e.play()}pause(){for(let e of this.animations)e.pause()}cancel(){for(let e of this.animations)e.cancel()}complete(){for(let e of this.animations)e.complete()}};function gg(n,e){let t=0;for(let i=0;i<n.length;i++){let s=n[i][e];s!==null&&s>t&&(t=s)}return t}var zr=class extends zl{then(e,t){return this.finished.finally(e).then(()=>{})}};function Sf(n,e){n.indexOf(e)===-1&&n.push(e)}function Oi(n,e){let t=n.indexOf(e);t>-1&&n.splice(t,1)}var jt=(n,e,t)=>t>e?e:t<n?n:t;var Qt={};var ia=n=>/^-?(?:\d+(?:\.\d+)?|\.\d+)(?:e[-+]?\d+)?$/iu.test(n);var Ys=n=>typeof n=="object"&&n!==null;var sa=n=>/^0[^.\s]+$/u.test(n);function Mf(n){let e;return()=>(e===void 0&&(e=n()),e)}var Tn=n=>n;var ra=(...n)=>n.reduce((e,t)=>i=>t(e(i)));var qn=(n,e,t)=>{let i=e-n;return i?(t-n)/i:1};var kr=class{constructor(){this.subscriptions=[]}add(e){return Sf(this.subscriptions,e),()=>this.remove(e)}remove(e){Oi(this.subscriptions,e)}notify(e,t,i){let s=this.subscriptions.length;if(s)if(s===1)this.subscriptions[0](e,t,i);else for(let r=0;r<s;r++){let o=this.subscriptions[r];o&&o(e,t,i)}}getSize(){return this.subscriptions.length}clear(){this.subscriptions.length=0}};var en=n=>n*1e3,An=n=>n/1e3;var oa=(n,e)=>e?n*(1e3/e):0;var _g=(n,e,t)=>{let i=e-n;return((t-n)%i+i)%i+n};var bf=(n,e,t)=>n*(3*(1-n)*((1-n)*e+n*t)+n*n);function _s(n,e,t,i){return n===e&&t===i?Tn:s=>{let r=0,o=1,a=s;for(let l=0;;l++){a>=r&&a<=o||(a=(r+o)/2);let c=bf(a,n,t)-s;if(c*c<1e-28||l===40)break;c>0?o=a:r=a,a-=c*1e-7/(bf(a+1e-7,n,t)-s-c)}return bf(a,e,i)}}var kl=n=>e=>e<=.5?n(2*e)/2:(2-n(2*(1-e)))/2;var Zs=n=>e=>1-n(1-e);var Tf=_s(.33,1.53,.69,.99),aa=Zs(Tf),xg=kl(aa);var yg=n=>n>=1?1:(n*=2)<1?.5*aa(n):.5*(2-Math.pow(2,-10*(n-1)));var Gl=n=>1-Math.sin(Math.acos(n)),vg=Zs(Gl),Sg=kl(Gl);var Af=_s(.42,0,1,1),Ef=_s(0,0,.58,1),Gr=_s(.42,0,.58,1);var Bi=n=>Array.isArray(n)&&typeof n[0]!="number";function la(n,e){return Bi(n)?n[_g(0,n.length,e)]:n}var $s=n=>Array.isArray(n)&&typeof n[0]=="number";var Lv={linear:Tn,easeIn:Af,easeInOut:Gr,easeOut:Ef,circIn:Gl,circInOut:Sg,circOut:vg,backIn:aa,backInOut:xg,backOut:Tf,anticipate:yg},Nv=n=>typeof n=="string",Vi=n=>{if($s(n)){typeof process<"u";let[e,t,i,s]=n;return _s(e,t,i,s)}else if(Nv(n))return typeof process<"u",Lv[n];return n};var Ht={delta:0,timestamp:0,isProcessing:!1};var Hl;function Fv(){Hl=void 0}var Rt={now:()=>(Hl===void 0&&Rt.set(Ht.isProcessing||Qt.useManualTiming?Ht.timestamp:performance.now()),Hl),set:n=>{Hl=n,queueMicrotask(Fv)}};var Ks=n=>n.startsWith("--");function Js(n,e,t){Ks(e)?n.style.setProperty(e,t):n.style[e]=t}var Mg=(n,e,t)=>n.animate(e,t),bg=(n,e,t)=>new Animation(new KeyframeEffect(n,e,t));function Hr(n,{repeat:e,repeatType:t="loop"},i,s=1){let r,o,a=0;for(let u=0;u<n.length;u++){let f=n[u];f!==null&&(a++||(r=f),o=f)}let c=s<0||e&&t!=="loop"&&e%2===1?0:a-1;return!c||i===void 0?c?o:r:i}var js=(n,e,t=10)=>{let i="",s=Math.max(Math.round(e/t),2);for(let r=0;r<s;r++)i+=Math.round(n(r/(s-1))*1e4)/1e4+", ";return`linear(${i.substring(0,i.length-2)})`};function Wr(n,e=50,t=2e4,i){let s=0,r=n.next(s);for(i?.push(r.value);!r.done&&s<t;)s+=e,r=n.next(s),i?.push(r.value);return s>=t?1/0:s}function Qs(n,e=100,t){let{keyframes:i,velocity:s}=n,r=i&&i[i.length-1]-i[0],o=t({...n,velocity:s&&r?s*e/r:s,keyframes:[0,e]}),a=Math.min(Wr(o),2e4);return{type:"keyframes",ease:l=>o.next(a*l).value/e,duration:An(a)}}var Tg=100,Ag=10,Uv=1,Ov=800,Rg=.3,Bv=.3,Vv=.01,zv=2,kv=.005,Gv=.5,Hv=.01,Wv=10,Eg=.05,Cg=n=>n<0?1/Math.max(1+n,Eg):Math.max(1-n,Eg);function Ig(n,e){if(!(n>1))return 1;let t=Math.sqrt(n*n-1),i=n-t,s=n+t,r=2*t*Math.exp(-e)*(1+e);return Pg(o=>s*Math.exp(-i*o)-i*Math.exp(-s*o)-r,o=>Math.exp(-s*o)-Math.exp(-i*o),e)/e}function If(n,e){return n*Math.sqrt(1-e*e)}var Xv=12;function Pg(n,e,t){let i=t;for(let s=1;s<Xv;s++)i=i-n(i)/e(i);return i}var Rf=.001;function qv({duration:n=Ov,bounce:e=Rg}){let t,i,s=Cg(e);n=jt(Hv,Wv,An(n)),s<1?(t=c=>{let u=c*s,f=u*n,h=If(c,s),d=Math.exp(-f);return Rf-u/h*d},i=c=>{let f=c*s*n,h=s*s*c*c*n,d=Math.exp(-f),g=If(c*c,s);return(-t(c)+Rf>0?-1:1)*-h*d/g}):(t=c=>{let u=Math.exp(-c*n),f=c*n+1;return-Rf+u*f},i=c=>{let u=Math.exp(-c*n),f=-c*(n*n);return u*f});let r=5/n,o=Pg(t,i,r),a=o*Ig(s,o*n),l=a*a;return{stiffness:l,damping:s*2*Math.sqrt(l),duration:en(n)}}var Pf=(n,e)=>(e?n>=0:n>0)&&n<1/0;function Cf(n,e){if(Pf(n,e))return n}function Dg(n){let e=Cf(n.stiffness),t=Cf(n.damping,!0),i=Cf(n.mass),s={...n,stiffness:e??Tg,damping:t??Ag,mass:i??Uv,isResolvedFromDuration:!1,isTimeDefined:(e??t??i)===void 0&&(n.duration!==void 0||n.bounce!==void 0)};if(s.isTimeDefined){if(n.visualDuration){let r=Cg(n.bounce||0),o=2*Math.PI/(n.visualDuration*1.2)*Ig(r,2*Math.PI/1.2);s.stiffness=o*o,s.damping=2*r*Math.sqrt(s.stiffness)}else Object.assign(s,qv(s)),s.isResolvedFromDuration=!0;(!Pf(s.stiffness)||!Pf(s.damping,!0))&&(s.stiffness=Tg,s.damping=Ag)}return s}function wg(n=Bv,e=Rg){let t=typeof n!="object"?{visualDuration:n,keyframes:[0,1],bounce:e}:n,i=t.keyframes[0],s=t.keyframes[t.keyframes.length-1],r={done:!1,value:i},{stiffness:o,damping:a,mass:l,duration:c,isResolvedFromDuration:u,isTimeDefined:f}=Dg(t),h=p=>u?0:-An(p),d=a/(2*Math.sqrt(o*l)),g=An(Math.sqrt(o/l)),y=d*g,m={target:s,delta:s-i,velocity:h(t.velocity)||0,restSpeed:0,restDelta:0},_=()=>{let p=Math.abs(m.delta)<5;m.restSpeed=t.restSpeed||(p?Vv:zv),m.restDelta=t.restDelta||(p?kv:Gv)};_();let T,w,A;if(d<1){let p=If(g,d),S={A:0,sinC:0,cosC:0,t:-1,env:0,sin:0,cos:0};A=()=>{S.A=(m.velocity+y*m.delta)/p,S.sinC=y*S.A+m.delta*p,S.cosC=y*m.delta-S.A*p};let P=R=>{R!==S.t&&(S.t=R,S.env=Math.exp(-y*R),S.sin=Math.sin(p*R),S.cos=Math.cos(p*R))};T=R=>(P(R),m.target-S.env*(S.A*S.sin+m.delta*S.cos)),w=R=>(P(R),S.env*(S.sinC*S.sin+S.cosC*S.cos))}else if(d===1){let p={C:0};A=()=>{p.C=m.velocity+g*m.delta},T=S=>m.target-Math.exp(-g*S)*(m.delta+p.C*S),w=S=>Math.exp(-g*S)*(g*p.C*S-m.velocity)}else{let p=g*Math.sqrt(d*d-1),S=y-p,P=y+p,R=p<1||f?1/0:300/p,N=(D,B)=>Math.exp(B>R?(y-D)*R-y*B:-D*B),U={S:0,F:0};A=()=>{let D=(m.velocity+y*m.delta)/p;U.S=(m.delta+D)/2,U.F=(m.delta-D)/2},T=D=>m.target-U.S*N(S,D)-U.F*N(P,D),w=D=>S*U.S*N(S,D)+P*U.F*N(P,D)}A();let E=u&&c||null,b={calculatedDuration:E,retarget:(p,S)=>{m.target=p[p.length-1],m.delta=m.target-p[0],m.velocity=h(S),t.restSpeed&&t.restDelta||_(),b.calculatedDuration=E,r.done=!1,A()},velocity:p=>en(w(p)),next:p=>{let S=T(p);if(u)r.done=p>=c;else{let P=en(w(p));r.done=Math.abs(P)<=m.restSpeed&&Math.abs(m.target-S)<=m.restDelta}return r.value=r.done?m.target:S,r},toString:()=>{let p=Math.min(Wr(b),2e4),S=js(P=>b.next(p*P).value,p,30);return p+"ms "+S}};return b}var fi=Object.assign(wg,{applyToOptions:n=>{let e=Qs(n,100,wg);return n.ease=e.ease,n.duration=en(e.duration),n.type="keyframes",n}});function er({keyframes:n,velocity:e=0,power:t=.8,timeConstant:i=325,bounceDamping:s=10,bounceStiffness:r=500,modifyTarget:o,min:a,max:l,restDelta:c=.5,restSpeed:u}){let f=n[0],h={done:!1,value:f},d=p=>p<a||p>l,g=p=>a===void 0?l:l===void 0||Math.abs(a-p)<Math.abs(l-p)?a:l,y=t*e,m=f+y,_=o?o(m):m;_!==m&&(y=_-f);let T=p=>-y*Math.exp(-p/i),w=p=>{let S=T(p);h.done=Math.abs(S)<=c,h.value=h.done?_:p?_+S:f},A,E,b=p=>{d(h.value)&&(A=p,E=fi({keyframes:[h.value,g(h.value)],velocity:-T(p)/i*1e3,damping:s,stiffness:r,restDelta:c,restSpeed:u}))};return b(0),{calculatedDuration:null,next:p=>{let S=!1;return!E&&A===void 0&&(S=!0,w(p),b(p)),A!==void 0&&p>=A?E.next(p-A):(!S&&w(p),h)}}}var Wl=["setup","read","resolveKeyframes","preUpdate","update","preRender","render","postRender"];function Lg(n){let e=new Set,t=new Set,i=!1,s=!1,r,o=new Set,a;function l(u){o.has(u)&&(t.add(u),n());try{(r=u)(a)}catch(f){queueMicrotask(()=>{throw f})}}let c={schedule:(u,f=!1,h=!1)=>{let d=h&&i,g=d?e:t;return f&&o.add(u),d&&u!==r&&g.delete(u),g.add(u),u},cancel:u=>{t.delete(u),o.delete(u)},process:u=>{if(a=u,i){s=!0;return}i=!0;let f=e;e=t,t=f,e.forEach(l),e.clear(),r=void 0,i=!1,s&&(s=!1,c.process(u))}};return c}var Yv=40;function Ng(n,e,t={delta:0,timestamp:0,isProcessing:!1}){let i=!1,s=!0,r=()=>i=!0,o={},a={};for(let w of Wl){let A=o[w]=Lg(r);a[w]=(E,b=!1,p=!1)=>(i||_(),A.schedule(E,b,p))}let{setup:l,read:c,resolveKeyframes:u,preUpdate:f,update:h,preRender:d,render:g,postRender:y}=o,m=()=>{let w=Qt.useManualTiming,A=w?t.timestamp:performance.now();i=!1,w||(t.delta=s?1e3/60:Math.max(Math.min(A-t.timestamp,Yv),1)),t.timestamp=A,t.isProcessing=!0,l.process(t),c.process(t),u.process(t),f.process(t),h.process(t),d.process(t),g.process(t),y.process(t),t.isProcessing=!1,i&&e&&(s=!1,n(m))},_=()=>{i=!0,s=!0,t.isProcessing||n(m)};return{schedule:a,cancel:w=>{for(let A=0;A<Wl.length;A++)o[Wl[A]].cancel(w)},state:t,steps:o}}var Fg=Ng(typeof requestAnimationFrame<"u"?requestAnimationFrame:Tn,!0,Ht),Tt=Fg.schedule,Xr=Fg.cancel;var Ug=n=>{let e=({timestamp:t})=>n(t);return{start:(t=!0)=>Tt.update(e,t),stop:()=>Xr(e),now:()=>Ht.isProcessing?Ht.timestamp:Rt.now()}};var di=n=>Math.round(n*1e5)/1e5;var Zv=n=>e=>typeof e=="string"&&e.startsWith(n);var $v=Zv("var(--"),qr=n=>$v(n)?Kv.test(n.split("/*")[0].trim()):!1,Kv=/var\(--(?:[\w-]+\s*|[\w-]+\s*,(?:\s*[^)(\s]|\s*\((?:[^)(]|\([^)(]*\))*\))+\s*)\)$/iu;function Xl(n){return typeof n!="string"?!1:n.split("/*")[0].includes("var(--")}var Df=n=>typeof n=="number",ql={test:Df,parse:parseFloat,transform:n=>n},zi={test:Df,parse:parseFloat,transform:n=>jt(0,1,n)},ca={test:Df,parse:parseFloat,transform:n=>n,default:1};var Yl=/-?(?:\d+(?:\.\d+)?|\.\d+)(?:e[-+]?\d+)?/giu;var Og=/^(?:#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+(?:e[-+]?\d+)?%?[,\s]+){2}-?[\d.]+(?:e[-+]?\d+)?%?\s*(?:[,/]\s*)?(?:(?:\b\d+(?:\.\d+)?|\.\d+)(?:e[-+]?\d+)?)?%?\))$/iu;var Yr=(n,e)=>t=>!!(typeof t=="string"&&Og.test(t)&&t.startsWith(n)||e&&t!=null&&Object.prototype.hasOwnProperty.call(t,e)),Zl=(n,e,t)=>i=>{if(typeof i!="string")return i;let[s,r,o,a]=i.match(Yl);return{[n]:parseFloat(s),[e]:parseFloat(r),[t]:parseFloat(o),alpha:a!==void 0?parseFloat(a):1}};var Lf={test:n=>typeof n=="number",parse:parseFloat,transform:n=>Math.round(jt(0,255,n))},Nf=({red:n,green:e,blue:t,alpha:i=1})=>"rgba("+Lf.transform(n)+", "+Lf.transform(e)+", "+Lf.transform(t)+", "+di(zi.transform(i))+")",xs={test:Yr("rgb","red"),parse:Zl("red","green","blue"),transform:Nf};var $l=(n,e,t)=>{let i=n.substring(1+e*t,1+(e+1)*t);return t>1?i:i+i};function Jv(n){let e=n.length>5?2:1,t=$l(n,3,e);return{red:parseInt($l(n,0,e),16),green:parseInt($l(n,1,e),16),blue:parseInt($l(n,2,e),16),alpha:t?parseInt(t,16)/255:1}}var ua={test:Yr("#"),parse:Jv,transform:Nf};var ha=n=>({test:e=>typeof e=="string"&&e.endsWith(n)&&e.split(" ").length===1,parse:parseFloat,transform:e=>`${e}${n}`}),Yn=ha("deg"),ys=ha("%"),De=ha("px"),Bg=ha("vh"),Vg=ha("vw"),Ff={...ys,parse:n=>ys.parse(n)/100,transform:n=>ys.transform(n*100)};var vs={test:Yr("hsl","hue"),parse:Zl("hue","saturation","lightness"),transform:({hue:n,saturation:e,lightness:t,alpha:i=1})=>"hsla("+Math.round(n)+", "+ys.transform(di(e))+", "+ys.transform(di(t))+", "+di(zi.transform(i))+")"};var Zn={test:n=>xs.test(n)||ua.test(n)||vs.test(n),parse:n=>xs.test(n)?xs.parse(n):vs.test(n)?vs.parse(n):ua.parse(n),transform:n=>typeof n=="string"?n:n.hasOwnProperty("red")?xs.transform(n):vs.transform(n),getAnimatableNone:n=>{let e=Zn.parse(n);return e.alpha=0,Zn.transform(e)}};var jv=/-?(?:\d+(?:\.\d+)?|\.\d+)(?:e[-+]?\d+)?/,Qv=/(?:#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+(?:e[-+]?\d+)?%?[,\s]+){2}-?[\d.]+(?:e[-+]?\d+)?%?\s*(?:[,/]\s*)?(?:(?:\b\d+(?:\.\d+)?|\.\d+)(?:e[-+]?\d+)?)?%?\))/i;function eS(n){return isNaN(n)&&typeof n=="string"&&Uf(n)}var kg="number",Gg="color",tS="var",nS="var(",zg="${}",iS=/var\s*\(\s*--(?:[\w-]+\s*|[\w-]+\s*,(?:\s*[^)(\s]|\s*\((?:[^)(]|\([^)(]*\))*\))+\s*)\)|#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+(?:e[-+]?\d+)?%?[,\s]+){2}-?[\d.]+(?:e[-+]?\d+)?%?\s*(?:[,/]\s*)?(?:(?:\b\d+(?:\.\d+)?|\.\d+)(?:e[-+]?\d+)?)?%?\)|-?(?:\d+(?:\.\d+)?|\.\d+)(?:e[-+]?\d+)?(?![a-z]*\()/giu;function Uf(n){let e=n.toString();return jv.test(e)||Qv.test(e)}function Zr(n){let e=n.toString(),t=[],i={color:[],number:[],var:[]},s=[],r=0,a=e.replace(iS,l=>(Zn.test(l)?(i.color.push(r),s.push(Gg),t.push(Zn.parse(l))):l.startsWith(nS)?(i.var.push(r),s.push(tS),t.push(l)):(i.number.push(r),s.push(kg),t.push(parseFloat(l))),++r,zg)).split(zg);return{values:t,split:a,indexes:i,types:s}}function sS(n){return Zr(n).values}function Kl({split:n,types:e}){let t=n.length;return i=>{let s="";for(let r=0;r<t;r++)if(s+=n[r],i[r]!==void 0){let o=e[r];o===kg?s+=di(i[r]):o===Gg?s+=Zn.transform(i[r]):s+=i[r]}return s}}function rS(n){return Kl(Zr(n))}var oS=(n,e)=>typeof n=="number"?e?.trim().endsWith("/")?n:0:Zn.test(n)?Zn.getAnimatableNone(n):n;function aS(n){let e=Zr(n);return Kl(e)(e.values.map((i,s)=>oS(i,e.split[s])))}var En={test:eS,parse:sS,createTransformer:rS,getAnimatableNone:aS};function Of(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*(2/3-t)*6:n}function Hg({hue:n,saturation:e,lightness:t,alpha:i}){n/=360,e/=100,t/=100;let s=0,r=0,o=0;if(!e)s=r=o=t;else{let a=t<.5?t*(1+e):t+e-t*e,l=2*t-a;s=Of(l,a,n+1/3),r=Of(l,a,n),o=Of(l,a,n-1/3)}return{red:Math.round(s*255),green:Math.round(r*255),blue:Math.round(o*255),alpha:i}}function $r(n,e){return t=>t>0?e:n}var $n=(n,e,t)=>n+(e-n)*t,Bf=(n,e)=>t=>$n(n,e,t);var Vf=(n,e,t)=>{let i=n*n,s=t*(e*e-i)+i;return s<0?0:Math.sqrt(s)},lS=[ua,xs,vs],cS=n=>lS.find(e=>e.test(n));function Wg(n){let e=cS(n);if(!e)return!1;let t=e.parse(n);return e===vs&&(t=Hg(t)),t}var zf=(n,e)=>{let t=Wg(n),i=Wg(e);if(!t||!i)return $r(n,e);let s={...t};return r=>(s.red=Vf(t.red,i.red,r),s.green=Vf(t.green,i.green,r),s.blue=Vf(t.blue,i.blue,r),s.alpha=$n(t.alpha,i.alpha,r),xs.transform(s))};var Jl=new Set(["none","hidden"]);function Xg(n,e){return Jl.has(n)?t=>t<=0?n:e:t=>t>=1?e:n}function jl(n){return typeof n=="number"?Bf:typeof n=="string"?qr(n)?$r:Zn.test(n)?zf:fS:Array.isArray(n)?qg:typeof n=="object"?Zn.test(n)?zf:uS:$r}function qg(n,e){let t=[...n],i=t.length,s=n.map((r,o)=>jl(r)(r,e[o]));return r=>{for(let o=0;o<i;o++)t[o]=s[o](r);return t}}function uS(n,e){let t={...n,...e},i={};for(let s in t)n[s]!==void 0&&e[s]!==void 0&&(i[s]=jl(n[s])(n[s],e[s]));return s=>{for(let r in i)t[r]=i[r](s);return t}}function hS(n,e){let t=[],i={color:0,var:0,number:0};for(let s=0;s<e.values.length;s++){let r=e.types[s],o=n.indexes[r][i[r]],a=n.values[o]??0;t[s]=a,i[r]++}return t}var fS=(n,e)=>{let t=Zr(n),i=Zr(e);return t.indexes.var.length===i.indexes.var.length&&t.indexes.color.length===i.indexes.color.length&&t.indexes.number.length>=i.indexes.number.length?Jl.has(n)&&!i.values.length||Jl.has(e)&&!t.values.length?Xg(n,e):ra(qg(hS(t,i),i.values),Kl(i)):$r(n,e)};var Yg=/^(-?(?:\d+(?:\.\d*)?|\.\d+))([a-z%]*)$/iu;function dS(n,e){let t=Yg.exec(n);if(!t)return;let i=Yg.exec(e);if(!i||t[2]!==i[2])return;let s=t[2],r=parseFloat(t[1]),o=parseFloat(i[1]);return a=>di($n(r,o,a))+s}function Kr(n,e,t){if(typeof n=="number"&&typeof e=="number"&&typeof t=="number")return $n(n,e,t);if(typeof n=="string"&&typeof e=="string"){let s=dS(n,e);if(s)return s}return jl(n)(n,e)}function pS(n,e,t){let i=[],s=Qt.mix||Kr,r=n.length-1;for(let o=0;o<r;o++){let a=t?.(n[o],n[o+1])||s(n[o],n[o+1]);if(e){let l=Array.isArray(e)?e[o]||Tn:e;a=ra(l,a)}i.push(a)}return i}function Zg(n,e,{clamp:t=!0,ease:i,mixer:s}={}){let r=n.length;if(r===1)return()=>e[0];if(r===2&&e[0]===e[1])return()=>e[1];let o=n[0]===n[1];n[0]>n[r-1]&&(n=[...n].reverse(),e=[...e].reverse());let a=pS(e,i,s),l=a.length,c=u=>{if(o&&u<n[0])return e[0];let f=0;if(l>1)for(;f<n.length-2&&!(u<n[f+1]);f++);let h=qn(n[f],n[f+1],u);return a[f](h)};return t?u=>c(jt(n[0],n[r-1],u)):c}function tr(n){let e=[0],t=n.length-1;for(let i=1;i<=t;i++)e.push(i/t);return e}function $g(n,e){return n.map(t=>t*e)}function mS(n,e){return n.map(()=>e||Gr).splice(0,n.length-1)}function Un(n){return gS(n,Kr,Zg)}function gS({duration:n=300,keyframes:e,times:t,ease:i="easeInOut",mixer:s},r,o){let a=typeof e[0]=="number"?void 0:s,l=Bi(i)?i.map(Vi):Vi(i)||Gr,c={done:!1,value:e[0]},u=o?-1:0;if(o&&!a){for(let g=1;g<e.length;g++)if(e[g]!==e[g-1]){if(u>=0){u=-2;break}u=g-1}}let f=t&&t.length===e.length?t:tr(e);if(u>=0||!o){let g=f[u]*n,y=f[u+1]*n,m=e[u],_=e[u+1],T=Array.isArray(l)?l[u]:l,w=(Qt.mix||r)(m,_),A=e.length-2;return{calculatedDuration:n,next:E=>(c.value=u&&E<g?w(0):u<A&&(E>=y||!n)?typeof _=="number"?_:w(1):w(T(E>=y||!n?1:E<=g?0:(E-g)/(y-g))),c.done=E>=n,c)}}let h=$g(f,n),d=o(h,e,{ease:Array.isArray(l)?l:mS(e,l),mixer:a});return{calculatedDuration:n,next:g=>(c.value=d(g),c.done=g>=n,c)}}var _S={decay:er,inertia:er,spring:fi};function Ql(n,e){let{type:t}=n;typeof t=="string"&&(n.type=t==="tween"||t==="keyframes"?e:_S[t])}function nr(n,e){let{options:t}=n;Ql(t,Un);let{type:i,repeat:s=0,repeatDelay:r=0,repeatType:o,velocity:a=0}=t,{keyframes:l}=t,c=i||Un;if(e&&c===Un&&o!=="mirror"){Kg(n,t.duration??300,s,r),n.generator=void 0,n.mixKeyframes=void 0;return}if(n.mixKeyframes=void 0,c!==Un&&typeof l[0]!="number"){let f=t.mixer?.(l[0],l[1])||Kr(l[0],l[1]);n.mixKeyframes=h=>f(h/100),l=[0,100]}let u=c(l===t.keyframes?t:{...t,keyframes:l});o==="mirror"&&(n.mirroredGenerator=c({...t,keyframes:[...l].reverse(),velocity:-a})),u.calculatedDuration===null&&(u.calculatedDuration=Wr(u)),Kg(n,u.calculatedDuration,s,r),n.generator=u}function Kg(n,e,t,i){n.calculatedDuration=e,n.resolvedDuration=e+i,n.totalDuration=n.resolvedDuration*(t+1)-i}function kf(n,e,t){let{generator:i,totalDuration:s,mixKeyframes:r,mirroredGenerator:o,resolvedDuration:a}=n,{keyframes:l,repeat:c,repeatType:u,repeatDelay:f}=n.options;if(t){let y=n.delayState||(n.delayState={done:!1,value:void 0});return y.value=l[0],y}let h=e,d=i;if(c){let y=Math.min(e,s)/a,m=Math.floor(y),_=y%1;!_&&y>=1&&(_=1),_===1&&m--,m=Math.min(m,c+1),m%2&&(u==="reverse"?(_=1-_,f&&(_-=f/a)):u==="mirror"&&(d=o)),h=jt(0,1,_)*a}let g=d.next(h);return r&&(g.value=r(g.value)),g}var xS=40,Jg=(n,e)=>e-n>xS&&!Qt.useManualTiming?e:n;function yS(n,e){return{kind:n,animation:e,timestamp:Rt.now(),frameTimestamp:Ht.timestamp,frameIsProcessing:Ht.isProcessing}}function jg(n,e,t){let i=globalThis.__MOTION_INSPECT__;if(i)try{i({...yS("animation-start",n),options:t?{...e,...t}:e})}catch{}}var fa=class{constructor(){this.isResolved=!1}get finished(){return this._finished||(this._finished=this.isResolved?Promise.resolve():new Promise(e=>{this._resolve=e}))}updateFinished(){this._finished=this._resolve=void 0,this.isResolved=!1}notifyFinished(){this.isResolved=!0,this._resolve?.()}then(e,t){return this.finished.then(e,t)}};var Jr=new WeakMap,ec={};var da=new Set,vS=0,xa=(n,e)=>{e?da.add(n):da.delete(n),vS=da.size},SS=6,pa=new Map,ki=new Map,Qg=n=>n.size>=SS,n0=()=>Qg(ki)||Qg(pa);var nc=new Set,sr=1e3/60,ma=sr,ic=0,sc=0,ir=0,ga=0,tc=0,Hf=0,_a=0,Gf,MS=()=>ga=performance.now(),Wf=4,i0=()=>{let n=performance.now();if(!ir||n-ga>500)return _a=0;Hf+=Math.max(n-_a-Wf-1,0),_a=n,setTimeout(i0,Wf)},rc={computer:2e3,touch:100,max:500},e0,s0=()=>typeof matchMedia<"u"&&(e0||(e0=matchMedia("(pointer:coarse)"))).matches,Xf=n=>Math.max(ki.size,pa.size)>n,r0=()=>Xf(s0()?rc.touch:rc.computer),t0=n=>ma>sr*n&&ic>(Xf(rc.max)&&s0()?Xf(rc.max*2)?1/0:sr:Math.max(sr,sc)/4),ac=!1,oc=0,qf=0,Yf=30,bS=n=>n.schedule(!0),Zf=n=>{ac=n,oc=12,qf=0,n?(nc.forEach(bS),nc.clear()):da.forEach(o0)},TS=()=>{let{timestamp:n}=Ht;if(ir&&n-ir<500&&(ma+=(Math.min(n-ir,100)-ma)*.1,ic+=(Math.max(Hf-tc,0)-ic)*.1,sc+=(tc-sc)*.1,sr=Math.max(4,Math.min(sr,ma))),ir=n,Hf=0,tc=(ga=performance.now())-n,!Gf&&typeof MessageChannel<"u"&&typeof requestAnimationFrame<"u"){let e=new MessageChannel;Gf=e.port2,e.port1.onmessage=()=>{tc+=performance.now()-ga,requestAnimationFrame(MS)}}_a||(_a=ga,setTimeout(i0,Wf)),Gf?.postMessage(0),!(oc&&--oc)&&(ac?t0(1.1)?qf=0:++qf>=Yf&&(Yf*=2,Zf(!1)):t0(1.25)?Zf(!0):da.forEach(o0))},ya=n=>!!(ec.mark=$f)&&n0()&&!ac&&r0()&&!!nc.add(n),o0=n=>n.isScrolling||ya(n)&&n.demote(!0),jr=n=>nc.delete(n),a0=()=>{pa=ki,ki=new Map,pa.forEach((n,e)=>n?.animation?.state==="running"&&ki.set(e,n)),n0()&&r0()?TS():(Zf(!0),ac=!1,oc=ir=ic=sc=0,ma=sr=1e3/60,Yf=30),pa.size?Tt.postRender(a0):ir=0},$f=(n,e)=>{if(ki.has(n)){e&&ki.set(n,e);return}ki.size||Tt.postRender(a0),ki.set(n,e)};var va=class extends fa{constructor(e,t,i,s,r){super(),this.parent=e,this.options=t,this.value=i,this.plan=s,this.onDone=r,this.name=t.name,this.calculatedDuration=this.resolvedDuration=this.totalDuration=0,this.stop=()=>AS(this)}update(e){this.value.set(e),this.plan.transition.onUpdate?.(e)}init(){this.resolver=void 0,!this.isStopped&&(this.isReady=!0,this.composition&&(this.canAccelerate=this.composition.canAccelerate(this.options)),nr(this,this.canAccelerate),this.parent.onTrackReady(this),this.composition&&this.parent.state==="running"&&c0(this))}at(e){return(this.scrollTimeline&&this.group?.scrollTime(this))??p0(this.parent,this,ES(this.parent,e))}sampleAt(e,t){return this.sampleTime(this.at(e),t)}sampleTime(e,t,i){this.generator||nr(this);let{options:s,totalDuration:r}=this;return e-=s.delay||0,!i&&e>=r&&s.type!==er?Hr(s.keyframes,s,t?void 0:s.finalKeyframe):kf(this,Math.max(e,0),e<0).value}isAccelerated(){let{group:e}=this;return e&&!e.isJS&&this.canAccelerate&&!this.isDone&&e.tracks.has(this)}demote(){let{parent:e}=this;this.native&&(g0(e,this),this.generator||nr(this),e.state==="running"&&e.driver?.start())}schedule(){let{parent:e,pooled:t}=this;if(!(this.native||this.isDone||this.isStopped||e.isStopped||e.isCancelled||e.unfollow||!t))try{let i=h0(this,...t);i.playbackRate=e.playbackSpeed,Sa(e,i)}catch{}}sync(){f0(this,e=>this.sampleAt(e,!0))}get grouped(){return this.parent}liveValue(){return this.native&&!this.isDone||this.isAccelerated()?this.sampleAt(Rt.now()):void 0}get state(){return this.isDone?"finished":this.isStopped?"idle":this.parent.state}get startTime(){return this.parent.startTime}get speed(){return this.parent.playbackSpeed}set speed(e){this.parent.speed=e}complete(){this.isDone||(this.update(this.options.type===er?this.sampleAt(Rt.now()):Jf(this)),Kf(this))}};function c0(n){jf(n.parent,Rt.now());let e=n.group=n.composition.join(n);e.isJS||e.schedule(!1)}function Kf(n){let{parent:e,group:t}=n;n.isDone||e.numDone++,n.isDone=!0,n.notifyFinished(),n.onDone(),n.pooled&&jr(n),n.plan.transition.onComplete?.(),t&&!t.isFinishing&&t.release(n),(n.native||t)&&_0(e)}function Jf(n){let{options:e}=n;return Hr(e.keyframes,e,e.finalKeyframe,n.parent.playbackSpeed)}function AS(n){n.isStopped||(n.parent.state==="idle"||n.options.onStop?.(),n.isStopped=!0,n.resolver?.cancel(),x0(n),RS(n.parent,n))}var cc={},Qr=class extends fa{constructor(e){super(),this.state="idle",this.playbackSpeed=1,this.tracks=[],this.startTime=this.holdTime=null,this.calculatedDuration=this.totalDuration=this.currentTime=this.numPending=this.numDone=this.numOut=0,this.options={driver:e},this.stop=()=>this.stopAnimation()}updateTime(e){this.currentTime=this.holdTime??Math.round(e-this.startTime)*this.playbackSpeed}add(e,t,i,s){let r=new va(this,e,t,i,s);return this.tracks.push(r),this.numPending++,r}onTrackReady(e,t=e){jg(t,e.options),this.numPending--,this.js?.start();let{calculatedDuration:i,totalDuration:s,options:r}=e;i>this.calculatedDuration&&(this.calculatedDuration=i);let o=s+(r.delay||0);o>this.totalDuration&&(this.totalDuration=o)}start(){Qf(this),this.options.autoplay===!1?ed(this):to(this,!1,!0),Ss(this,e=>Sa(this,e))}pool(e,t,i){if(e.name==="transform"&&!i[0].pseudoElement&&(e.pooled=[t,i],ya(e)))return e.init();e.resolver=void 0;let s=wS(e,i),r;s&&Kn?.[0]===this&&Kn[1]===t&&Kn[2]===s?(Kn[4][e.name]=e.options.keyframes,r=Kn[3],lc.set(r,(lc.get(r)||1)+1),r.effect.setKeyframes(Kn[4]),pi(e.native=r,e)):(r=h0(e,t,i),s&&r.effect.setKeyframes&&(Kn||queueMicrotask(()=>Kn=void 0),Kn=[this,t,s,r,u0]));let{duration:o,iterations:a}=i[0];e.calculatedDuration=e.resolvedDuration=o,e.totalDuration=o*a,e.isReady=!0,this.onTrackReady(e),Sa(this,r)}get js(){return this.isOffloaded?this.driver:void 0}tick(e){if(this.startTime===null)return;jf(this,e);let{playbackSpeed:t,holdTime:i,totalDuration:s,tracks:r}=this;t&&(this.startTime=Math.min(this.startTime,t>0?e:e-s/t)),this.updateTime(e);let o=this.currentTime,a=t>=0,l=i===null,c=this.state==="finished"&&l,u=this.state==="running"&&l,f=m0(this),h=this.numPending,d=0,g=!1;for(let y=0;y<r.length;y++){let m=r[y];if(m.isDone||m.isStopped||!m.isReady)continue;let{options:_}=m,T=_.delay||0,w=m.totalDuration,A=p0(this,m,o,f)-(a?T:-T),E=a?A<0:A>w,b=c?w:Math.max(A,0);if(g||(g=!0,this.currentTime=b),m.native||!c&&!this.isCancelling&&m.isAccelerated()){h++,d++;continue}if(E&&!c&&m.value.get?.()===_.keyframes[0]&&!m.plan.transition.onUpdate&&!m.value.passiveEffect){h++;continue}m.generator||nr(m);let p=kf(m,b,E),{value:S}=p,P=!E&&(a?m.calculatedDuration<1/0?b>=w:p.done:b<=0),R=c||u&&P;R&&_.type!==er&&(S=Jf(m)),m.update(S),R?Kf(m):h++}this.numOut&&(this.tracks=r.filter(y=>!y.isStopped),this.numOut=0),this.isOffloaded=h>0&&h===d,!h&&(u||c)&&this.finish()}finish(){eo(this,"finished"),_0(this)}stopAnimation(){for(let e of this.tracks)e.isStopped||y0(this,e);this.isStopped=!0,td(this),this.state!=="idle"&&(eo(this),uc(this,"onStop")),nd(this)}};function ES(n,e){return n.holdTime??Math.round((e-n.startTime)*n.playbackSpeed*1e4)/1e4}function uc(n,e){for(let t of n.tracks)t.isStopped||t.options[e]?.()}var Kn,u0,wS=({name:n,plan:e,options:{delay:t,times:i,keyframes:s}},[r,o])=>n!=="transform"&&n!=="opacity"||r.pseudoElement||o||i?"":[r.duration,r.easing,r.iterations,r.direction,t,s.length,e.base.allowFlatten]+"",lc=new WeakMap;function h0(n,e,[t,i]){let{name:s,keyframes:r,times:o,delay:a}=n.options,l=u0={[s]:r};o&&(l.offset=o),i&&(l.easing=i);let c=Mg(e,l,{...t,delay:a});return pi(n.native=c,n),c}function Sa(n,e){if(n.isCancelled)return e.cancel();n.startTime!==null&&(n.state==="paused"?(e.pause(),e.currentTime=n.holdTime??0):(e.startTime=jf(n,Rt.now()),n.holdTime===null||(e.currentTime=n.holdTime)))}function jf(n,e){return n.startTime===n.pendingStartTime&&(n.startTime=Jg(n.startTime,e)),n.pendingStartTime=void 0,n.startTime}function Ss(n,e,t){for(let i of n.tracks){let{native:s}=i;s&&!i.isStopped&&(t||!i.isScrolling)&&e(s,i)}}function f0(n,e){let t=Rt.now(),{state:i,playbackSpeed:s}=n.parent,r=e(t);return n.value.setWithVelocity(i==="running"&&s?e(t-10):r,r,10),r}var d0=(n,e)=>n.sampleTime(n.at(e),!1,!0);function p0(n,{calculatedDuration:e,options:t},i,s=m0(n)){return s?i*(e+(t.delay||0))/s:i}function m0(n){return n.unfollow&&en(n.iterationDuration)}function g0(n,e){let t=e.native,i=e.options.pseudoElement;e.native=void 0,pi(t,e,!1),Kn?.[3]===t&&(Kn=void 0);let s=(lc.get(t)||1)-1,r=s>0;if(r&&lc.set(t,s),r&&t.effect.setKeyframes(t.effect.getKeyframes().map(({[e.name]:o,...a})=>a)),!e.isDone&&n.startTime!==null){let o=f0(e,a=>d0(e,a));i||v0(e,o)}i||r||t.cancel()}function _0(n){n.numDone<n.tracks.length-n.numOut||(n.startTime!==null&&(n.currentTime=n.playbackSpeed<0?0:n.totalDuration,eo(n,"finished")),n.isInterrupted||n.notifyFinished())}function Qf(n){let{driver:e=Ug,startTime:t}=n.options;n.driver||(n.driver=e(s=>{n.tick(s),n.isOffloaded&&n.driver?.stop()})),uc(n,"onPlay");let i=n.driver.now();n.state==="finished"?(n.updateFinished(),n.startTime=i+(n.playbackSpeed<0?n.calculatedDuration:0)):n.holdTime!==null?n.startTime=i-n.holdTime/(n.playbackSpeed||1):n.startTime||(n.startTime=t??(n.pendingStartTime=i)),n.holdTime=null,n.state="running",n.driver.start()}function ed(n){n.state="paused",n.updateTime(Rt.now()),n.holdTime=n.currentTime}function to(n,e,t){for(let i of n.tracks){let{group:s}=i;!i.composition||!i.isReady||i.isStopped||i.isDone||i.scrollTimeline||(t?c0(i):s&&!s.isJS&&s.schedule(!1,e))}}function x0(n){let{value:e}=n;e.animation===n&&(e.animation=void 0)}function td(n){n.tracks.forEach(x0)}function nd(n){for(let e of n.tracks)e.group?.release(e)}function eo(n,e="idle"){n.state=e,n.driver?.stop(),n.driver=void 0,n.startTime=n.holdTime=null}function y0(n,e){if(e.pooled&&jr(e),e.native)g0(n,e);else if(e.isAccelerated())e.sync();else{let t=Rt.now();e.isReady&&!e.isDone&&n.startTime!==null&&e.value.updatedAt!==t&&(e.value.updatedAt=t,e.update(d0(e,t)))}}function RS(n,e){y0(n,e),e.group?.release(e),e.isReady||n.numPending--,e.isDone&&(e.isDone=!1,n.numDone--),n.isInterrupted=!0,n.numOut++,n.numOut===n.tracks.length&&eo(n)}function CS(){let n=this.tracks;if(pi(this),!n[0].options.pseudoElement){for(let e of n){let t=Jf(e);e.update(t),v0(e,t)}this.cancel()}n.forEach(e=>e.isStopped||Kf(e))}var v0=(n,e)=>{let t=n.value.owner.current;t&&Js(t,n.name,e)};function pi(n,e,t=!0){let i=n.tracks||[];for(let s of e?[e]:i)s.pooled&&xa(s,!!e&&t);i=e?i.filter(s=>s!==e).concat(t?e:[]):[],n.tracks=i.length?i:void 0,n.onfinish=i.length?CS:null}var S0={};function Ma(n,e){let t=Mf(n);return()=>S0[e]??t()}var ba=Ma(()=>window.ScrollTimeline!==void 0,"scrollTimeline"),id=Ma(()=>window.ViewTimeline!==void 0,"viewTimeline");var rr=n=>n*180/Math.PI,sd=n=>{let e=rr(Math.atan2(n[1],n[0]));return rd(e)},IS={x:4,y:5,translateX:4,translateY:5,scaleX:0,scaleY:3,scaleZ:()=>1,scale:n=>(Math.abs(n[0])+Math.abs(n[3]))/2,rotate:sd,rotateZ:sd,skewX:n=>rr(Math.atan(n[1])),skewY:n=>rr(Math.atan(n[2])),skew:n=>(Math.abs(n[1])+Math.abs(n[2]))/2},rd=n=>(n=n%360,n<0&&(n+=360),n),M0=sd,b0=n=>Math.hypot(n[0],n[1]),T0=n=>Math.hypot(n[4],n[5]),PS={x:12,y:13,z:14,translateX:12,translateY:13,translateZ:14,scaleX:b0,scaleY:T0,scaleZ:n=>Math.hypot(n[8],n[9],n[10]),scale:n=>(b0(n)+T0(n))/2,rotateX:n=>rd(rr(Math.atan2(n[6],n[5]))),rotateY:n=>rd(rr(Math.atan2(-n[2],n[0]))),rotateZ:M0,rotate:M0,skewX:n=>rr(Math.atan(n[4])),skewY:n=>rr(Math.atan(n[1])),skew:n=>(Math.abs(n[1])+Math.abs(n[4]))/2};function hc(n){return n.includes("scale")?1:0}function fc(n,e){if(!n||n==="none")return hc(e);let t=n.match(/^matrix(3d)?\(([-\d.e\s,]+)\)$/u);if(!t)return hc(e);let i=(t[1]?PS:IS)[e],s=t[2].split(",").map(r=>parseFloat(r));return typeof i=="function"?i(s):s[i]}var od=!1,ad,ld;function A0(n){od=!0;try{n()}finally{od=!1,ad=ld=void 0}}var E0=(n,e)=>((!od||n!==ad)&&(ad=n,ld=getComputedStyle(n).transform||"none"),fc(ld,e));var DS=new Set(["brightness","contrast","saturate","opacity"]);function LS(n){let[e,t]=n.slice(0,-1).split("(");if(e==="drop-shadow")return n;let[i]=t.match(Yl)||[];if(!i)return n;let s=t.replace(i,""),r=DS.has(e)?1:0;return i!==t&&(r*=100),e+"("+r+s+")"}var NS=/\b([a-z-]*)\(.*?\)/gu,w0=Object.assign({},En,{getAnimatableNone:n=>{let e=n.match(NS);return e?e.map(LS).join(" "):n}});var R0=Object.assign({},En,{getAnimatableNone:n=>{let e=En.parse(n);return En.createTransformer(n)(e.map(i=>typeof i=="number"?0:typeof i=="object"?{...i,alpha:1}:i))}});var C0,I0,cd;function dc(n,e){return n===C0&&e===I0||(cd=(n==="filter"||n==="WebkitFilter"?w0:n==="mask"||n==="WebkitMask"?R0:En).getAnimatableNone(e),C0=n,I0=e),cd}function pc(n){for(let e=1;e<n.length;e++)n[e]??(n[e]=n[e-1])}var wn=["transformPerspective","x","y","z","translateX","translateY","translateZ","scale","scaleX","scaleY","scaleZ","rotate","rotateX","rotateY","rotateZ","skew","skewX","skewY"],_n=new Set([...wn,"pathRotation"]);var ud=n=>n===ql||n===De,FS=new Set(["x","y","z"]),US=wn.filter(n=>!FS.has(n));function N0(n){let e=[];return US.forEach(t=>{let i=n.getValue(t);if(i!==void 0){let s=i.get(),r=hc(t);if(s===r)return;e.push([t,s]),i.set(r)}}),e}var F0=new Set(["bottom","right"]);function P0(n,e,t,i,s,r){let o=parseFloat(n);if(!isNaN(o))return o;let{min:a,max:l}=e()[t],c=l-a;return r==="border-box"?c:c-parseFloat(i)-parseFloat(s)}var D0=({transform:n})=>fc(n,"x"),L0=({transform:n})=>fc(n,"y"),mc={width:({width:n,paddingLeft:e="0",paddingRight:t="0",boxSizing:i},s)=>P0(n,s,"x",e,t,i),height:({height:n,paddingTop:e="0",paddingBottom:t="0",boxSizing:i},s)=>P0(n,s,"y",e,t,i),top:({top:n})=>parseFloat(n),left:({left:n})=>parseFloat(n),bottom:({top:n},e)=>{let{y:t}=e();return parseFloat(n)+(t.max-t.min)},right:({left:n},e)=>{let{x:t}=e();return parseFloat(n)+(t.max-t.min)},x:D0,y:L0,translateX:D0,translateY:L0};var or=new Set,hd=!1,fd=!1,dd=!1;function U0(){if(fd){let n=[],e=new Set,t=new Set;or.forEach(s=>{s.needsMeasurement&&(n.push(s),e.add(s.element),F0.has(s.name)&&t.add(s.element))});let i=new Map;t.forEach(s=>{let r=N0(s);r.length&&(i.set(s,r),s.render())}),n.forEach(s=>s.measureInitialState()),e.forEach(s=>{s.render();let r=i.get(s);r&&r.forEach(([o,a])=>{s.getValue(o)?.set(a)})}),n.forEach(s=>s.measureEndState()),n.forEach(s=>{s.suspendedScrollY!==void 0&&window.scrollTo(0,s.suspendedScrollY)})}fd=!1,hd=!1,or.forEach(n=>n.complete(dd)),or.clear()}function O0(){A0(()=>or.forEach(n=>{n.readKeyframes(),n.needsMeasurement&&(fd=!0)}))}function io(){dd=!0,O0(),U0(),dd=!1}function OS(n,e,t){if(typeof n=="string"){if(ia(n)||sa(n))return parseFloat(n);if(!En.test(n)&&En.test(t))return dc(e,t)}return n??void 0}function BS(n,e,t,i){n.setCurrent(e),i&&t?.latestValues&&(t.latestValues[i]=e)}var no=class{constructor(e,t,i,s,r,o=!1){this.state="pending",this.needsMeasurement=!1,this.unresolvedKeyframes=[...e],this.onComplete=t,this.name=i,this.motionValue=s,this.element=r,this.isAsync=o}scheduleResolve(){this.state="scheduled",this.isAsync?(or.add(this),hd||(hd=!0,Tt.read(O0),Tt.resolveKeyframes(U0))):(this.readKeyframes(),this.complete())}readKeyframes(){let{unresolvedKeyframes:e,name:t,element:i,motionValue:s}=this;if(e[0]===null){let r=s?.get(),o=e[e.length-1];if(r!==void 0)e[0]=r;else if(i&&t){let a=OS(i.readValue(t,o),t,o);a!==void 0&&(e[0]=a)}if(e[0]===void 0&&(e[0]=o),s&&r===void 0){let a=e[0];e.some(l=>l!==null&&l!==a)?BS(s,a,i,t):s.set(a)}}pc(e)}measureInitialState(){}measureEndState(){}complete(e=!1){this.state="complete",this.onComplete(this.unresolvedKeyframes,this.finalKeyframe,e),or.delete(this)}cancel(){this.state==="scheduled"&&(or.delete(this),this.state="pending")}resume(){this.state==="pending"&&this.scheduleResolve()}};function VS(n,e){n.numPending&&io();let t=e.timeline&&ba(),i=!1;for(let s of n.tracks){let{options:r}=s;if(s.isStopped)continue;t&&s.schedule();let{native:o}=s;s.plan.base.allowFlatten&&(o?o.effect?.updateTiming({easing:"linear"}):(r.type="keyframes",r.ease="linear",r.duration=s.plan.base.duration,s.isReady&&nr(s))),o&&t&&(pi(o),s.isScrolling=!0,o.timeline=e.timeline,e.onAttach?.(o)),s.composition&&(t&&s.canAccelerate?s.scrollTimeline=e:s.observe(),s.group?.schedule(!0)),!s.isScrolling&&!s.scrollTimeline&&(i=!0)}return i&&n.follow(e),()=>n.unfollow?.()}var pd=()=>{cc.attach=VS};var Ms=(n,e)=>e&&typeof n=="number"?e.transform(n):n;var md={test:n=>typeof n=="number",parse:parseFloat,transform:Math.round};var gc={rotate:Yn,pathRotation:Yn,rotateX:Yn,rotateY:Yn,rotateZ:Yn,scale:ca,scaleX:ca,scaleY:ca,scaleZ:ca,skew:Yn,skewX:Yn,skewY:Yn,distance:De,translateX:De,translateY:De,translateZ:De,x:De,y:De,z:De,perspective:De,transformPerspective:De,opacity:zi,originX:Ff,originY:Ff,originZ:De};var mi=Object.assign({borderWidth:De,borderTopWidth:De,borderRightWidth:De,borderBottomWidth:De,borderLeftWidth:De,borderRadius:De,borderTopLeftRadius:De,borderTopRightRadius:De,borderBottomRightRadius:De,borderBottomLeftRadius:De,width:De,maxWidth:De,height:De,maxHeight:De,top:De,right:De,bottom:De,left:De,inset:De,insetBlock:De,insetBlockStart:De,insetBlockEnd:De,insetInline:De,insetInlineStart:De,insetInlineEnd:De,padding:De,paddingTop:De,paddingRight:De,paddingBottom:De,paddingLeft:De,paddingBlock:De,paddingBlockStart:De,paddingBlockEnd:De,paddingInline:De,paddingInlineStart:De,paddingInlineEnd:De,margin:De,marginTop:De,marginRight:De,marginBottom:De,marginLeft:De,marginBlock:De,marginBlockStart:De,marginBlockEnd:De,marginInline:De,marginInlineStart:De,marginInlineEnd:De,fontSize:De,backgroundPositionX:De,backgroundPositionY:De},gc,{zIndex:md,fillOpacity:zi,strokeOpacity:zi,numOctaves:md});var zS={x:"translateX",y:"translateY",z:"translateZ",transformPerspective:"perspective"},B0={},_c=(n,e,t=Ms(e,gc[n]))=>(B0[n]||(B0[n]=(zS[n]||n)+"("))+t+")",gd=(n,e)=>(typeof e=="number"?e:parseFloat(e))===(n.startsWith("scale")?1:0);function xc(n,e,t,i=wn){let s="";for(let o=0;o<i.length;o++){let a=i[o],l=n[a];if(l===void 0)continue;let c=t&&(e[a]=Ms(l,mi[a]));gd(a,l)||(s+=(s&&" ")+_c(a,l,c||void 0))}let r=n.pathRotation;return r&&(s+=(s&&" ")+_c("rotate",r)),t?t(e,s):s||"none"}var Gi=([n,e,t,i])=>`cubic-bezier(${n}, ${e}, ${t}, ${i})`;var Ta={linear:"linear",ease:"ease",easeIn:"ease-in",easeOut:"ease-out",easeInOut:"ease-in-out",circIn:Gi([0,.65,.55,1]),circOut:Gi([.55,0,1,.45]),backIn:Gi([.31,.01,.66,-.59]),backOut:Gi([.33,1.53,.69,.99])};var bs=new Set(["opacity","clipPath","filter","transform"]);var kS=/^(?:oklch|oklab|lab|lch|color|color-mix|light-dark)\(/,V0=n=>n.some(e=>typeof e=="string"&&kS.test(e));var z0=({mixer:n,keyframes:e})=>n&&typeof e[0]!="number"&&e.some((t,i)=>i&&n(e[i-1],t));var GS=new Set(["color","backgroundColor","outlineColor","fill","stroke","borderColor","borderTopColor","borderRightColor","borderBottomColor","borderLeftColor"]),_d=()=>!Qt.useManualTiming&&Object.hasOwnProperty.call(Element.prototype,"animate");function xd(n,e){let{onUpdate:t,transformTemplate:i}=n.motionValue.owner.getProps();return!t&&!n.hasOnUpdate&&(!e||!i)&&n.type!=="inertia"&&!z0(n)}function k0(n){let{motionValue:e,name:t,repeatDelay:i,repeatType:s,damping:r,keyframes:o}=n,a=!!(t&&bs.has(t));if(!a&&!(t&&GS.has(t)))return!1;let l=e?.owner?.current;return!(l instanceof HTMLElement)&&!(l instanceof SVGElement)?!1:_d()&&(a||V0(o))&&!i&&s!=="mirror"&&r!==0&&xd(n,t==="transform")}var so=Ma(()=>{try{document.createElement("div").animate({opacity:0},{easing:"linear(0, 1)"})}catch{return!1}return!0},"linearEasing");var Ad={},Td=50,yd=new Map,HS=(n,e,t)=>{n=Math.ceil(n);let i=yd.get(n);if(!i){let s=i=new Set;yd.set(n,i),setTimeout(()=>{yd.delete(n),s.forEach(r=>r())},n-e)}return i.add(t),()=>i.delete(t)},G0=16,WS=100,H0=new WeakMap,XS=(n,e)=>{let t=H0.get(n);return t?.[0]!==e&&H0.set(n,t=[e,js(n,e+1,1)]),t[1]},qS=(n,e)=>{if($s(n))return Gi(n);let t=typeof n=="string"&&Ta[n];return t&&t[0]!=="c"?t:XS(Vi(n),e)},W0=(n,e)=>n-e,X0=n=>n.motionValue.owner,q0=n=>Jr.get(n),vd=({state:n})=>n==="idle"||n==="finished",Jn=n=>!n.scrollTimeline&&(n.parent.holdTime!==null||!n.speed),Sd=n=>n.startTime+((n.options.delay||0)+n.totalDuration)/n.speed,ar=(n,e)=>{let t=n.getValue(e);return t?t.get():n.latestValues?.[e]},Md=n=>{let e="";for(let t in n)e+=_c(t,n[t])+" ";return e||"none"},YS={canAccelerate:ZS,join:jS},Y0=(n,e,t)=>(n!=="pathRotation"&&_n.has(n)||t&&n!=="transform"&&bs.has(n))&&e.owner?.current instanceof HTMLElement&&_d()&&so()?YS:void 0;function ZS(n){let e=X0(n);return(ar(e,"transform")||"none")==="none"&&!ar(e,"pathRotation")&&!e.projection?.isProjecting()&&xd(n,!0)}function $S(n,e){let{startTime:t,calculatedDuration:i,resolvedDuration:s,totalDuration:r,options:o}=n,{speed:a}=n,{keyframes:l,repeat:c,repeatType:u,repeatDelay:f,type:h,delay:d}=o,g=jt(2,Td,Math.ceil(i/10)),{ease:y,times:m}=o,_=m||tr(l),T;if(!(s<1/0)||!a||u==="mirror"||e&&c||_.length!==l.length||_[0]||_[_.length-1]!==1||_.some((P,R)=>R&&P<=_[R-1]))return;if(h===Un)y??(y="easeInOut"),T=_.slice(1).map((P,R)=>qS(Bi(y)?y[R]||"linear":y,g));else{let P=parseFloat(l[0]),R=parseFloat(l[1])-P;if(!(Math.abs(R)>0))return;_=[0,1],T=[js(N=>(parseFloat(n.sampleTime(d+N*i,!0))-P)/R,g+1,1)]}let w=l,A=t+d/a,E=c?s:r,b=c+1,p=u==="reverse",S=()=>{_.unshift(0),w=[w[0],...w],T.unshift("linear")};if(e){if(d){let P=r/(d+r);_=_.map(R=>1-P+R*P),S()}A=E=0,b=a=1}else if(c&&f){let P=i/s,R=p?(1-P)/2:0;_=[..._.map(N=>R+N*P),1],w=[...w,w[w.length-1]],T.push("linear"),p&&(S(),A-=R*s/a),b-=1-P-R}return[A,E,b,c&&p?"alternate":"normal",a,_,w,T]}var ro,KS=(n,e)=>n.length===e.length&&n.every((t,i)=>t===e[i]),Aa,bd=100,JS=n=>{Aa||queueMicrotask(()=>{let e=Aa;Aa=void 0,e.forEach(t=>t())}),(Aa||(Aa=[])).push(n)};function jS(n){let e=X0(n.options),t=q0(e.current)||QS(e);return t.tracks.add(n),t}function QS(n){let e=n.current,t=new Set,i={},s=[],r=[],o=new Set,a=new Map,l,c=()=>fe(!0),u=W=>{clearTimeout(l),W===void 0||(l=setTimeout(c,W))},f,h,d,g=0,y=0,m=!1,_=!1,T,w=!1,A=!1,E=!1,b=!1,p=!1,S=-1/0,P=W=>{for(let K of t)if(K.name===W)return!0},R=()=>{let W={},K;for(let H of wn){let re=ar(n,H);re!==void 0&&(K=W[H]=re)}o.forEach(H=>{let re=ar(n,H);re!==void 0&&Js(e,H,re)}),K!==void 0&&Js(e,"transform",xc(W,{}))},N=(W=!0)=>{W&&R(),clearTimeout(l),T?.(),f=void 0,h&&(h.onfinish=h.oncancel=null,h.cancel(),h=d=void 0,se.isScrolling=!1,xa(se,!1))},U=W=>{let K={};i={},r=[];for(let H of t){let{name:re}=H;K[re]=H,_n.has(re)||(r.push(re),o.add(re),Jn(H)&&(i[re]=H.sampleAt(W)))}return s=wn.filter(H=>{let re=K[H];if(re&&!Jn(re))return!0;let Ve=i[H]=re?re.sampleAt(W):ar(n,H);return Ve!==void 0&&!gd(H,Ve)}),K},D=()=>{let W=s.length?{transform:[]}:{};for(let K of r)W[K]=[];return W},B=(W,K)=>{let H=bg(e,W,K);return H.oncancel=()=>h===H&&q(),h||xa(se,!0),h=H},V=(W,K)=>{let H={},re,Ve=!1,ae=[],Re=s.concat(r),xe={};for(let ce of Re){let M=W[ce];if(!M||Jn(M))continue;let x=$S(M,K);if(!x)return;H[ce]=x;let{curve:F}=M.options;F&&!(xe[F]?.[1]>=x[1])&&(xe[F]=x)}for(let ce in H){let M=H[ce],x=xe[W[ce].options.curve];if(x&&(M[1]=x[1],M[7]=x[7]),re){if(M[2]!==re[2]||M[3]!==re[3]||M[4]!==re[4])return;Ve||(Ve=Math.abs(M[0]-re[0])>1||Math.abs(M[1]-re[1])>1)}re||(re=M)}if(!re)return null;let{0:pe,1:Ae,2:Me,3:We,4:Le}=re,et=Object.values(H);if(Ve){if(Me!==1||!(Le>0))return;pe=Math.min(...et.map(M=>M[0])),Ae=Math.max(...et.map(([M,x])=>(M-pe)*Le+x));let ce=pe;for(let[M,x]of[...et].sort((F,ne)=>F[0]-ne[0])){if(M>ce+1)return;ce=Math.max(ce,M+x/Le)}for(let M of et){let x=(M[0]-pe)*Le;M[5]=M[5].map(F=>(x+F*M[1])/Ae)}}for(let ce of et)for(let M of ce[5])ae.includes(M)||ae.push(M);if(ae.sort(W0),et.every(ce=>ce[5].length===ae.length)){let ce=[],M=D(),x=!0;for(let F=0;F<ae.length;F++){let ne={},j;for(let he of Re){let de=H[he],Z=de?de[6][F]:i[he];de&&Z!==de[6][F+1]&&(j&&j!==de[7][F]&&(x=!1),j=de[7][F]),M[he]?M[he].push(Z):ne[he]=Z}M.transform?.push(Md(ne)),F<ae.length-1&&ce.push(j||"linear")}if(x)return[pe,Ae,Me,We,Le,ae,M,ce]}let ze=Me===1&&!K,Xe=ce=>pe+ce*Ae/Le,Qe=(ce,M)=>{let x=ce.length-1,F=ce.indexOf(M);return F>=0||M>ce[x]?F>=0?F:x:ce.findIndex(ne=>ne>M)-1},ke=(ce,M)=>M>=0&&M<ce.length-1&&ce[M]!==ce[M+1],C=ae.slice(1).map((ce,M)=>{let x="linear",F,ne=!0;for(let j in H){let{5:he,6:de,7:Z}=H[j],Q=Qe(he,ae[M]);if(!ke(de,Q))continue;let _e=Z[Q];((he[Q]!==ae[M]||he[Q+1]!==ce)&&(K||_e!=="linear")||F&&F!==_e)&&(ne=!1),x=F=_e}if(ne)return x}),Ie=0;if(C.forEach((ce,M)=>ce===void 0&&(Ie+=ae[M+1]-ae[M])),Ie&&!ze)return;let Ne=Math.max(2*G0*Le/Ae,2*Ie/Td),Ye=[],ie=[],tt=D(),Ee=(ce,M,x)=>{let F={};for(let ne of Re){let j=i[ne];if(H[ne]){let{5:he,6:de}=H[ne],Z=Qe(he,ae[M]);if(j=de[Math.max(Z,0)],ke(de,Z)&&(x||he[Z]!==ce)){let Q=j;if(j=W[ne].sampleAt(Xe(ce)),typeof j!=typeof Q)return!0}}tt[ne]?tt[ne].push(j):F[ne]=j}tt.transform?.push(Md(F)),Ye.push(ce)};for(let ce=0;ce<ae.length;ce++){if(Ee(ae[ce],ce))return;if(ce<C.length){let M=C[ce];if(M===void 0){for(let x=ae[ce]+Ne;x<ae[ce+1]-Ne/2;x+=Ne)if(ie.push("linear"),Ee(x,ce,!0))return}ie.push(M||"linear")}}return w=Ve,[pe,Ae,Me,We,Le,Ye,tt,ie]},J=(W,K)=>{let H=[K,s+"",r+""];for(let ae of s.concat(r)){let Re=W[ae];if(Re&&!Jn(Re)){let{delay:xe,velocity:pe,times:Ae,keyframes:Me}=Re.options;H.push(Re.plan,Re.startTime,Re.speed,xe,pe,Ae+"",Me.length,...Me)}else H.push(i[ae])}let re;if(ro&&KS(ro[0],H))[,re,w]=ro;else{if(re=V(W),!re)return re;ro||Tt.postRender(()=>ro=void 0),ro=[H,re,w]}let Ve=[...re];return Ve[6]={...re[6]},Ve},O=(W,K)=>{let H=1/0,re=[],Ve=[];for(let Ae of t){if(Ae.speed<0)return;Jn(Ae)||(Ve.push(Ae),H=Math.min(H,Sd(Ae)))}if(!(H<1/0))return;let ae=H-K,Re=Math.max(G0,ae/Td);for(let Ae=K;Ae<H;Ae+=Re)re.push(Ae);re.push(H);for(let Ae of Ve){let{startTime:Me,speed:We,resolvedDuration:Le,options:et}=Ae,{delay:ze,repeat:Xe,repeatType:Qe}=et;if(!Xe||Qe!=="loop")continue;let ke=Me+ze/We,C=Le/We;for(let Ie=ke+C*Math.ceil((K-ke)/C);Ie<H;Ie+=C)Ie>K&&re.push(Ie,Ie+.01)}re.sort(W0);let xe=(Ae,Me)=>{let We=W[Ae];return We&&!Jn(We)?We.sampleAt(Me):i[Ae]},pe=D();for(let Ae of re){let Me={};for(let We of s)Me[We]=xe(We,Ae);pe.transform?.push(Md(Me));for(let We of r)pe[We].push(xe(We,Ae))}return[K,ae,1,"normal",1,re.map(Ae=>(Ae-K)/ae),pe]},te=W=>{E=!1,a.clear();for(let Xe of t)a.set(Xe,[Xe.at(W),Xe.speed,Jn(Xe)]);let K=U(W);w=!1;let H=J(K,W);if(H===void 0&&(H=O(K,W)),N(!1),H===null)return R(),!0;if(!H)return;let[re,Ve,ae,Re,xe,pe,Ae,Me]=H,We=0;if(ae===1&&xe>0){let Xe=Object.values(Ae),Qe=Ie=>Xe.map(Ne=>Ne[Ie])+"",ke=0,C=pe.length-1;for(;ke<C&&Qe(ke+1)===Qe(ke);)ke++;for(;C>ke&&Qe(C-1)===Qe(C);)C--;if(ke<C){let Ie=pe[ke],Ne=pe[C]-Ie;re+=Ie*Ve/xe,We=(1-pe[C])*Ve,Ve*=Ne,pe=pe.slice(ke,C+1).map(ie=>(ie-Ie)/Ne);for(let ie in Ae)Ae[ie]=Ae[ie].slice(ke,C+1);Me&&(Me=Me.slice(ke,C));let Ye=Math.floor((re-bd)/bd)*bd-W;if(Ye>0)return t.forEach(ie=>ie.sync()),u(f=Ye),!0}}let Le=null,et=!1;for(let Xe in Ae){let Qe=Ae[Xe];Qe.some(ke=>ke!==Qe[0])?(Le||(Le={}))[Xe]=Qe:et=!0}et&&R(),Le&&pe.length>2&&(Le.offset=pe,Me?.some(Xe=>Xe!=="linear")&&(Le.easing=Me)),g=re-W,y=Ve*ae+We;let ze=B(Le,{duration:Ve,iterations:ae,direction:Re,endDelay:We,easing:pe.length>2?"linear":Me?.[0]||"linear",fill:"both"});return xe!==1&&(ze.playbackRate=xe),ze.startTime=Rt.now()+g,ae<1/0&&(ze.onfinish=c),!0},G=W=>{a.clear();let K=V(U(Rt.now()),!0);if(N(!1),!K)return K===null?R():q(!0);let H=K[6];H.offset=K[5],H.easing=K[7];let re=B(H,{duration:1e3,fill:"both"});re.timeline=W.timeline,W.onAttach?W.onAttach(re):re.play(),d=re,se.isScrolling=!0,jr(se)},X=()=>t.size?!1:(b=!0,jr(se),q0(e)===se&&Jr.delete(e),se.isJS||N(),!0),ue=()=>{let W=Rt.now();if(se.isJS||(se.isFinishing=!0,t.forEach(ae=>{if(ae.state!=="running"||ae.scrollTimeline)return;let{speed:Re}=ae;(Re>0?Sd(ae)<=W+1:Re<0&&ae.at(W)<=1)&&(ae.complete(),i[ae.name]=ar(n,ae.name),a.has(ae)||(m=!0))}),se.isFinishing=!1),_=!1,b||(t.forEach(ae=>vd(ae)&&t.delete(ae)),X()))return;let K=!1;for(let ae of t){let{scrollTimeline:Re}=ae;if(!ae.canAccelerate||K!==!1&&Re!==K)return q(!0);K=Re}if(!K&&ya(se))return q(!0);se.isJS&&(se.isJS=!1,m=!0);let H=m,re=p,Ve=A&&h;if(m=p=A=!1,K)return G(K);if(E||(E=!!Ve),!Ve&&(H||E||!Ad.retime?.(t,a,h,f,g,y,u,W,re))){if(re){if(W-S<WS)return q();S=W}if(!te(W))return q(!0)}else if(f!==void 0&&!re)return;ve(W),t.forEach(ae=>Jn(ae)&&ae.sync())},ve=W=>{if(T?.(),!h||!w)return;let K=1/0,H=0;for(let re of t){if(Jn(re)||re.speed<=0)continue;let Ve=Sd(re);Ve>W+1&&(K=Math.min(K,Ve)),H=Math.max(H,Ve)}K<H-1&&(T=HS(K,W,()=>{let re=_;fe(!1),A=!re}))},fe=(W,K)=>{b||(A=!1,m||(m=W),p||(p=!!K),_||(_=!0,Ht.isProcessing?Tt.render(ue,!1,!0):JS(ue)))},q=W=>{if(!(se.isJS||b))return t.forEach(K=>{K.isAccelerated()&&K.sync(),W||(K.canAccelerate=!1)}),se.isJS=!0,a.clear(),N(),t.forEach(K=>vd(K)||K.parent.js?.start()),t.forEach(K=>K.scrollTimeline&&K.observe()),!0},se={tracks:t,isJS:!1,isFinishing:!1,schedule:fe,demote:q,scrollTime(W){let K=!se.isJS&&d?.effect?.getComputedTiming().progress;return typeof K=="number"?K*W.iterationDuration*1e3:void 0},release(W){vd(W)&&t.delete(W),X()||fe(!0)},check(){if(!se.isJS){for(let W in i)if(ar(n,W)!==i[W]&&!P(W))return fe(!0,!0)}}};return Jr.set(e,se),se}var Z0=(n,e,t,i,s,r,o,a,l)=>{let c,u=0,f;for(let d of n){f=d;let g=e.get(d);if(!g)return!1;let[y,m,_]=g,T=d.at(a),w=Jn(d);if(_){if(w&&(T===y||!t))continue;return!1}let A=(T-y)/m,E=w?0:d.speed/m;if(c===void 0)c=A,u=E;else if(Math.abs(A-c)>1||E!==u)return!1}if(i!==void 0){if(c===void 0||l&&u)return!1;if(o(),u<0)o(f.at(a)/-f.speed+16);else if(u){let d=(i-c)/u;if(d<1)return!1;o(d)}return!0}if(c===void 0||!t)return!0;let h=c-s;return h<0&&(l||s<=0)||h>=r?!1:(u?t.updatePlaybackRate&&t.playState==="running"&&Math.abs(Number(t.currentTime)-h)<20?t.playbackRate!==u&&t.updatePlaybackRate(u):(t.playbackRate!==u&&(t.playbackRate=u),t.startTime=a-h/u):(t.startTime=null,t.currentTime=h),!0)};function j0(n){for(let e of n.tracks)e.isDone&&(e.isDone=!1,n.numDone--,e.updateFinished())}function $0(n,e,t){j0(n),n.state==="finished"&&n.updateFinished(),n.currentTime=e;let{driver:i,playbackSpeed:s}=n;i?(n.startTime===null||n.holdTime!==null||!s?n.holdTime=e:n.startTime=i.now()-e/s,i.start(!1)):(n.startTime=0,n.state="paused",n.holdTime=e,n.tick(e)),Ss(n,(r,o)=>{pi(r,o),r.currentTime=e,n.holdTime===null&&r.play()}),t&&to(n,!0)}var eM={get duration(){return this.numPending&&io(),An(this.calculatedDuration)},get iterationDuration(){this.numPending&&io();let n=0;for(let{calculatedDuration:e,options:t}of this.tracks)n=Math.max(n,e+(t.delay||0));return An(n)},play(){this.isStopped||(this.state==="finished"&&j0(this),this.isCancelled=!1,Qf(this),Ss(this,(n,e)=>{pi(n,e),n.play()}),to(this,!1,!0))},pause(){ed(this),Ss(this,n=>Sa(this,n)),to(this)},complete(){this.state!=="running"&&this.play(),this.state="finished",this.holdTime=null,this.js?.start(),Ss(this,n=>n.finish())},cancel(){this.isCancelling=this.isCancelled=!0,this.holdTime=null,this.startTime=0,this.tick(0),eo(this),uc(this,"onCancel"),td(this),this.isCancelling=!1,Ss(this,n=>{pi(n),n.cancel()},!0),nd(this)},get time(){return this.isOffloaded&&this.tick(Rt.now()),An(this.currentTime)},set time(n){$0(this,en(n),!0)},get speed(){return this.playbackSpeed},set speed(n){let e=this.playbackSpeed!==n&&this.driver;e&&this.updateTime(Rt.now()),this.playbackSpeed=n,e&&$0(this,this.currentTime),Ss(this,t=>t.playbackRate=n),to(this)},attachTimeline(n){return cc.attach(this,n)},follow(n){this.unfollow||(this.unfollow=(this.driver?.stop(),n.observe(this)))}},tM={observe(){let n=this.scrollTimeline;this.scrollTimeline=void 0,this.canAccelerate=!1,n&&this.parent.follow(n)},get duration(){return this.isReady||io(),An(this.calculatedDuration)},get iterationDuration(){return this.duration+An(this.options.delay||0)},get time(){return this.parent.time},set time(n){this.parent.time=n},play(){this.parent.play()},pause(){this.parent.pause()},cancel(){this.parent.cancel()},attachTimeline(n){return this.parent.attachTimeline(n)}},K0=(n,e)=>{let t=Object.getOwnPropertyDescriptors(e);for(let i in t)t[i].enumerable=!1;Object.defineProperties(n,t)},J0,lr=()=>{J0||(J0=!0,K0(Qr.prototype,eM),K0(va.prototype,tM),Ad.retime=Z0)};function Ed(n,e){if(n)return typeof n=="function"?so()?js(n,e):"ease-out":$s(n)?Gi(n):Array.isArray(n)?n.map(t=>Ed(t,e)||Ta.easeOut):Ta[n]}function cr(n){return typeof n=="function"&&"applyToOptions"in n}var Q0=30,e_=n=>!isNaN(parseFloat(n)),t_={current:void 0},yc=class{constructor(e,t={}){this.canTrackVelocity=null,this.hasAnimated=!1,this.setCurrent(e),this.owner=t.owner}setCurrent(e){this.current=e,this.updatedAt=Rt.now(),this.canTrackVelocity===null&&e!==void 0&&(this.canTrackVelocity=e_(this.current))}setPrevFrameValue(e=this.current){this.prevFrameValue=e,this.prevUpdatedAt=this.updatedAt}onChange(e){return this.on("change",e)}on(e,t){var i;return e==="change"?(this.addChangeSubscriber(t),()=>this.removeChangeSubscriber(t)):((i=this.events||(this.events={}))[e]||(i[e]=new kr)).add(t)}addChangeSubscriber(e){var t;if(!this.events?.change&&!this.changeSubscriber)this.changeSubscriber=e;else{let s=(t=this.events||(this.events={})).change||(t.change=new kr);this.changeSubscriber&&(s.add(this.changeSubscriber),this.changeSubscriber=void 0),s.add(e)}}removeChangeSubscriber(e){this.changeSubscriber===e?this.changeSubscriber=void 0:this.events?.change?.remove(e),this.stopIfUnobserved()}stopIfUnobserved(){Tt.read(()=>{!this.changeSubscriber&&!this.events?.change?.getSize()&&this.stop()})}clearListeners(){this.changeSubscriber=void 0;for(let e in this.events)this.events[e].clear()}attach(e,t){this.passiveEffect=e,this.stopPassiveEffect=t}set(e){this.passiveEffect?this.passiveEffect(e,this.boundUpdateAndNotify||(this.boundUpdateAndNotify=t=>this.updateAndNotify(t))):this.updateAndNotify(e)}setWithVelocity(e,t,i){this.set(t),this.prev=void 0,this.prevFrameValue=e,this.prevUpdatedAt=this.updatedAt-i}jump(e,t=!0){t&&(this.updatedAt=Rt.now(),this.stop()),this.updateAndNotify(e),this.prev=e,this.prevUpdatedAt=this.prevFrameValue=void 0,this.stopPassiveEffect?.()}dirty(){let{current:e,changeSubscriber:t}=this;t?t(e):this.events?.change?.notify(e)}addDependent(e){(this.dependents||(this.dependents=new Set)).add(e)}removeDependent(e){this.dependents?.delete(e)}updateAndNotify(e){let t=Rt.now(),i=this.prev=this.current;if(this.updatedAt!==t&&(this.prevFrameValue=i,this.prevUpdatedAt=this.updatedAt),this.current=e,this.updatedAt=t,this.canTrackVelocity===null&&e!==void 0&&(this.canTrackVelocity=e_(e)),e!==i&&(this.dirty(),this.dependents))for(let s of this.dependents)s.dirty()}get(){t_.current?.push(this);let e=this.animation?.liveValue?.();return e===void 0?this.current:e}getCurrent(){return this.current}getPrevious(){return this.prev}getVelocity(){let e=Rt.now();if(!this.canTrackVelocity||this.prevFrameValue===void 0||e-this.updatedAt>Q0)return 0;let t=Math.min(this.updatedAt-this.prevUpdatedAt,Q0),{current:i,prevFrameValue:s}=this;return oa(typeof i=="number"&&typeof s=="number"?i-s:parseFloat(i)-parseFloat(s),t)}start(e){return new Promise(t=>this.run(e,t))}run(e,t){this.stop(),this.hasAnimated=!0;let i=!1,s;s=e(()=>{i=!0,this.events?.animationComplete?.notify(),this.animation===s&&(this.animation=void 0),t?.()}),i||(this.animation=s),this.events?.animationStart?.notify()}stop(){this.animation&&(this.animation.stop(),this.events?.animationCancel?.notify()),this.animation=void 0}isAnimating(){return!!this.animation}destroy(){this.dependents?.clear(),this.events?.destroy?.notify(),this.clearListeners(),this.stop(),this.stopPassiveEffect?.()}};function Hi(n,e){return new yc(n,e)}var wd=(n,e)=>e==="zIndex"?!1:!!(typeof n=="number"||Array.isArray(n)||typeof n=="string"&&(En.test(n)||n==="0")&&!n.startsWith("url("));function nM(n){let e=n[0];if(n.length===1)return!0;for(let t=0;t<n.length;t++)if(n[t]!==e)return!0}function n_(n,e,t,i){let s=n[0];if(s===null)return!1;if(e==="display"||e==="visibility")return!0;let r=n[n.length-1],o=wd(s,e),a=wd(r,e);return!o||!a?!1:nM(n)||(t==="spring"||cr(t))&&i}var iM={type:"spring",stiffness:500,damping:25,restSpeed:10},sM=n=>({type:"spring",stiffness:550,damping:n===0?2*Math.sqrt(550):30,restSpeed:10}),rM={type:"keyframes",duration:.8},oM={type:"keyframes",ease:[.25,.1,.35,1],duration:.3},i_=(n,{keyframes:e})=>e.length>2?rM:_n.has(n)?n.startsWith("scale")?sM(e[1]):iM:oM;function s_(n,e){if(n?.inherit&&e){let{inherit:t,...i}=n;return{...e,...i}}return n}function r_(n,e){let t=n?.[e]??n?.default??n;return t!==n?s_(t,n):t}var aM=new Set(["when","delay","delayChildren","staggerChildren","staggerDirection","repeat","repeatType","repeatDelay","from","elapsed","out","mixer"]);function o_(n){for(let e in n)if(!aM.has(e))return!0;return!1}function Rd(n){n.duration=0,n.type="keyframes"}function a_(n){n.autoplay??(n.autoplay=!0),n.delay??(n.delay=0),n.type??(n.type="keyframes"),n.repeat??(n.repeat=0),n.repeatDelay??(n.repeatDelay=0),n.repeatType??(n.repeatType="loop")}function lM(n,e){if(n===e)return!0;let t=0;for(let i in n){if(i!=="delay"&&i!=="times"&&!cM(n[i],e[i]))return!1;t++}for(let i in e)t--;return t===0}var cM=(n,e)=>n===e||Array.isArray(n)&&Array.isArray(e)&&n.length===e.length&&n.every((t,i)=>t===e[i]);function uM(n,e,t,i){let s={ease:"easeOut",...e,name:n,element:i,hasOnUpdate:!!e.onUpdate};s.onUpdate=s.onComplete=s.velocity=void 0,o_(e)||Object.assign(s,i_(n,{keyframes:t})),s.duration&&(s.duration=en(s.duration)),s.repeatDelay&&(s.repeatDelay=en(s.repeatDelay));let r=s.type===!1||s.duration===0&&!s.repeatDelay,o=!!(Qt.instantAnimations||Qt.skipAnimations||i?.shouldSkipAnimations||e.skipAnimations);return(r||o)&&Rd(s),s.allowFlatten=!e.type&&!e.ease,a_(s),{transition:e,base:s,isInstant:r,isSkipped:o,isLong:t.length>2,target:t[1]}}function hM(n){if(!("ease"in n)){let{ease:e}=n.base;n.ease=Bi(e)?e:Vi(e)}return n.ease}function fM(n,e,t,i,s){let r=n.plans||(n.plans={}),o=r[e];return(!o||!lM(o.transition,t)||o.isLong!==i.length>2||o.target!==i[1]&&(o.target===0||i[1]===0)||o.base.element?.shouldSkipAnimations!==s?.shouldSkipAnimations)&&(o=r[e]=uM(e,t,i,s)),o}function l_(n,e){let{type:t,repeat:i=0,repeatType:s,pseudoElement:r}=n,{duration:o=300}=n;if(cr(t))so()&&({duration:o,ease:e}=t.applyToOptions({...n}));else if(t!==Un)return!1;let a=Ed(e==="anticipate"||e==="backInOut"||e==="circInOut"?Vi(e):e,o),l=Array.isArray(a);return[{duration:o,easing:l?"linear":a,fill:"both",iterations:i+1,direction:s==="reverse"?"alternate":"normal",pseudoElement:r},l?a:void 0]}function dM(n,e){let t=[...n];if(t[0]===null){let i=e.get();t[0]=i??t[t.length-1],i===void 0&&e.set(t[0])}return pc(t),t}function pM(n,e){let{keyframes:t}=n,i=Math.abs(parseFloat(t[1])-parseFloat(t[0]))||100,s=[n.stiffness,n.damping,n.mass,n.duration,n.bounce,n.visualDuration,n.restDelta,n.restSpeed]+"",r=s+i;if(!e[r]){let o=Qs(n,i,fi);e[r]={ease:o.ease,duration:en(o.duration),type:Un,curve:s}}Object.assign(n,e[r])}function mM(n,e,t,i,s){let{options:r}=n,o=(l,c)=>{let{name:u,type:f,velocity:h,delay:d}=r,g=n_(l,u,f,h);if(g||((Qt.instantAnimations||!d)&&n.update(Hr(l,r,c)),l[0]=l[l.length-1],Rd(r),r.repeat=0),r.finalKeyframe=c,r.keyframes=l,s&&g&&pM(r,s),g&&!n.composition&&k0(r)){Ql(r,Un);let{plan:y}=n,m=r.type===Un?y.waapi??(y.waapi=l_(r,y.base.ease)):l_(r,y.base.ease);if(n.isStopped||e.isStopped)return;if(m)try{return e.pool(n,t.owner.current,m)}catch{}}n.init()},a=i&&(i.KeyframeResolver||no);if(a){let l=new a(r.keyframes,o,r.name,t,i);n.resolver=l,l.scheduleResolve()}else o(dM(r.keyframes,t))}var vc=(n,e,t,i,s={},r,o,a,l)=>c=>{let u=n||{},f=r_(s,e)||{},h=Array.isArray(i)?i:[null,i],d=fM(u,e,f,h,o),{base:g}=d,y=d.isSkipped?0:-((s.elapsed||0)-en(f.delay||s.delay||0));if(g.from!==void 0&&(h[0]=g.from),(d.isSkipped||d.isInstant&&!y)&&!l&&t.get()!==void 0){let P=Hr(h,f);if(P!==void 0){Tt.update(()=>{t.set(P),f.onUpdate?.(P),c(),f.onComplete?.()});return}}let m="velocity"in f?f.velocity:t.getVelocity(),_=r?.(e,t,a),T=u.animation||(u.animation=new Qr(g.driver)),w=T.options;g.autoplay===!1&&(w.autoplay=!1),w.startTime??(w.startTime=g.startTime);let A=l||g.isSync?void 0:o,E={...g,element:A,ease:_?g.ease:hM(d),keyframes:h,times:f.times,delay:y,velocity:m,motionValue:t},{type:b}=E,p=_&&(b==="spring"||b===fi)&&!m&&(u.springs||(u.springs={})),S=T.add(E,t,d,c);return S.composition=_,mM(S,T,t,A,p),n||T.start(),S};var gM=/^var\(--(?:([\w-]+)|([\w-]+), ?([a-zA-Z\d ()%#.,-]+))\)/u;function _M(n){let e=gM.exec(n);if(!e)return[,];let[,t,i,s]=e;return[`--${t??i}`,s]}function Cd(n,e,t=1){let[i,s]=_M(n);if(!i)return;let r=window.getComputedStyle(e).getPropertyValue(i);if(r){let o=r.trim();return ia(o)?parseFloat(o):o}return qr(s)?Cd(s,e,t+1):s}var Sc=new Set(["width","height","top","left","right","bottom",...wn]);var ur=n=>!!(n&&n.getVelocity);var c_={test:n=>n==="auto",parse:n=>n};var u_=n=>e=>e.test(n);var xM=[ql,De,ys,Yn,Vg,Bg,c_],Id=n=>xM.find(u_(n));function h_(n){return typeof n=="number"?n===0:n!==null?n==="none"||n==="0"||sa(n):!0}var yM=new Set(["auto","none","0"]);function f_(n,e,t){let i=0,s;for(;i<n.length&&!s;){let r=n[i];typeof r=="string"&&!yM.has(r)&&Uf(r)&&(s=n[i]),i++}if(s&&t)for(let r of e)n[r]!==s&&(n[r]=dc(t,s))}var Mc=class extends no{constructor(e,t,i,s,r){super(e,t,i,s,r,!0)}scheduleResolve(){if(this.canReadNow()&&(this.readKeyframes(),!this.needsMeasurement))return this.complete();super.scheduleResolve()}canReadNow(){let{unresolvedKeyframes:e,element:t,motionValue:i}=this,s=e[0]??i?.get();if(!t?.current||s===void 0)return!1;for(let r=0;r<e.length;r++)if(Xl(r?e[r]:s))return!1;return!0}readKeyframes(){let{unresolvedKeyframes:e,element:t,name:i}=this;if(!t?.current)return;super.readKeyframes();for(let u=0;u<e.length;u++){let f=e[u];if(typeof f=="string"&&(f=f.trim(),qr(f))){let h=Cd(f,t.current);h!==void 0&&(e[u]=h),u===e.length-1&&(this.finalKeyframe=f)}}if(this.resolveNoneKeyframes(),!Sc.has(i)||e.length!==2)return;let[s,r]=e;if(typeof s=="number"&&typeof r=="number")return;let o=Id(s),a=Id(r),l=Xl(s),c=Xl(r);if(l!==c&&mc[i]){this.needsMeasurement=!0;return}if(o!==a)if(ud(o)&&ud(a))for(let u=0;u<e.length;u++){let f=e[u];typeof f=="string"&&(e[u]=parseFloat(f))}else mc[i]&&(this.needsMeasurement=!0)}resolveNoneKeyframes(){let{unresolvedKeyframes:e,name:t}=this,i=[];for(let s=0;s<e.length;s++)(e[s]===null||h_(e[s]))&&i.push(s);i.length&&f_(e,i,t)}measure(){let{element:e,name:t}=this;return mc[t](window.getComputedStyle(e.current),()=>e.measureViewportBox())}measureInitialState(){let{element:e,unresolvedKeyframes:t,name:i}=this;if(!e?.current)return;i==="height"&&(this.suspendedScrollY=window.pageYOffset),this.measuredOrigin=this.measure(),t[0]=this.measuredOrigin;let s=t[t.length-1];s!==void 0&&this.motionValue?.jump(s,!1)}measureEndState(){let{element:e,unresolvedKeyframes:t}=this;if(!e?.current)return;this.motionValue?.jump(this.measuredOrigin,!1);let i=t.length-1,s=t[i];t[i]=this.measure(),s!==null&&this.finalKeyframe===void 0&&(this.finalKeyframe=s),this.resolveNoneKeyframes()}};function Pd(n,e){let t=n[n.length-1];for(let i=1;i<=e;i++){let s=qn(0,e,i);n.push($n(t,1,s))}}var Dd=[];function Ld(n){bc(n),Dd.unshift(n)}function bc(n){Oi(Dd,n)}function Nd(n){return Dd.find(e=>e.test(n))}function Tc(n,e,t={},i,s){lr();let r=[],{velocity:o,path:a}=t,l=s||{},c=t.reduceMotion??i?.shouldReduceMotion;a?.animateValues&&i&&(e={...e},a.animateValues(n,e,t,0,r));let u=!1,f=i?.current instanceof HTMLElement;if(f)for(let d in e)u||(u=_n.has(d));for(let d in e){if(d==="transition"||d==="transitionEnd")continue;let g=e[d];if(g===void 0)continue;let y=n(d),m=y.get();if(m!==void 0&&!y.isAnimating()&&!Array.isArray(g)&&g===m&&!o){Tt.update(()=>y.set(g));continue}y.run(vc(l,d,y,g,c&&Sc.has(d)?{type:!1}:t,Y0,i,u)),y.animation&&r.push(y.animation),f&&!(_n.has(d)||bs.has(d)||d.startsWith("origin")||d.startsWith("transition"))&&$f(i.current,y)}s||l.animation?.start();let{transitionEnd:h}=e;if(h){let d=()=>Tt.update(()=>{for(let g in h)n(g).set(h[g])});r.length?Promise.all(r).then(d):d()}return r}function d_(n,e,t,i,s){return Tc(r=>{let o=n.getValue(r);if(!o){let a=e[r],l=vM(a)??n.readValue(r,a);o=n.getValue(r,l)}return o},e,t,i,s)}var Fd=(n,e,t,i,s,r)=>d_(n.node(e),t,i,s,r);function vM(n){let e=Array.isArray(n)?n[0]:void 0;return e===null?void 0:e}var oo=new WeakMap;function Ea(n){return Ys(n)&&"offsetHeight"in n&&!("ownerSVGElement"in n)}function hr(n){return Ys(n)&&"ownerSVGElement"in n}var xn={};function Ts(n){return xn.current?.add(n),n}var wa=n=>xn.current?xn.current.bind(n):n;function fr(n,e,t){if(n==null)return[];if(n instanceof EventTarget)return[n];if(typeof n=="string"){let i=e?e.current:xn.current?.root||document,s=t?.[n]??i.querySelectorAll(n);return s?Array.from(s):[]}return Array.from(n).filter(i=>i!=null)}var p_=()=>({min:0,max:0}),m_=()=>({x:p_(),y:p_()});var SM={},g_=new Map;function MM(n){let e=g_.get(n);if(!e){let t={nodes:[],flush:()=>{let{nodes:i}=t;t.nodes=[];for(let s=0;s<i.length;s++)i[s].flush();t.nodes.length&&n(t.flush)}};g_.set(n,e=t)}return e}var Ac=class{constructor(e=Tt.render,t){this.step=e,this.isSync=t,this.current=null,this.latestValues={},this.values=new Map,this.bindings={},this.pending=[],this.numPending=0,this.batch=MM(e)}set(e,t,i){this.unbind(e);let{latestValues:s,isSync:r,onChange:o}=this,a={render:i,value:t,onChange:void 0};if(this.bindings[e]=a,t){this.values.set(e,t);let l=t.get();l!==void 0&&(s[e]=l,i&&!this.isSilent&&this.schedule(i)),t.addChangeSubscriber(a.onChange=c=>{r&&Ht.isProcessing?i?.(c):(s[e]=c,o?.call(this,e),i&&this.schedule(i))})}else i&&this.schedule(i);return()=>{this.bindings[e]===a&&(this.unbind(e),this.values.delete(e))}}unbind(e){let t=this.bindings[e];if(!t)return;let{render:i}=t;if(this.stop(t),i)if(i.shared)this.schedule(i);else{let{pending:s}=this;for(let r=0;r<this.numPending;r++)s[r]===i&&(s[r]=s[--this.numPending])}this.bindings[e]=void 0}stop({value:e,onChange:t,stop:i}){t&&e.removeChangeSubscriber(t),i?.()}bindValue(e,t){this.bind?this.bind(this.current,this,e,t):this.set(e,t)}addValue(e,t){if(t===this.values.get(e))return;if(this.current)return this.bindValue(e,t);this.unbind(e),this.values.set(e,t);let i=t.get();i!==void 0&&(this.latestValues[e]=i)}removeValue(e){this.unbind(e),this.values.delete(e),delete this.latestValues[e]}getValue(e,t){let i=this.values.get(e);return!i&&t!==void 0&&(i=Hi(t??this.getDefaultValue?.(e),{owner:this}),this.addValue(e,i)),i}readValue(e,t){return this.latestValues[e]??(this.current&&this.read?.(this.current,e,t))}queue(e){let{pending:t,numPending:i}=this;for(let s=0;s<i;s++)if(t[s]===e)return;t[this.numPending++]=e}requestFlush(){if(this.isScheduled)return;this.isScheduled=!0;let{batch:e}=this;e.nodes.length||this.step(e.flush,!1,!0),e.nodes.push(this)}schedule(e){this.requestFlush(),this.queue(e)}flush(){this.isScheduled=!1,this.isAllPending&&(this.isAllPending=!1,this.queueAll());let{pending:e,numPending:t}=this;this.numPending=0;for(let i=0;i<t;i++)e[i]()}queueAll(e){let{bindings:t,latestValues:i}=this;for(let s in t){let r=t[s]?.render;r&&i[s]!==void 0&&(!e||e(s))&&this.queue(r)}}render(){this.current&&(this.isAllPending=!0,this.flush())}measureViewportBox(){return m_()}getProps(){return SM}};function ao(n,{step:e,sync:t,nodes:i,...s}={}){let r=new WeakMap,o=c=>{let u=i?.get(c);return u?.bind===n?u:r.get(c)},a=c=>{let u=o(c);return u||(u=new Ac(e,t),u.current=c,u.bind=n,u.read=s.read,(i&&!i.has(c)?i:r).set(c,u)),u};return Object.assign((c,u)=>{let f=a(c),h=[];for(let d in u)h.push(n(c,f,d,u[d]));return()=>{for(let d of h)d()}},s,{get:(c,u)=>o(c)?.getValue(u),flush:c=>o(c)?.flush(),state:o,node:a})}var wc=(n,e,t)=>{let i=n.shared||(n.shared={});return i[e]||(i[e]=Object.assign(t(),{shared:!0}))},bM=/^(c[xy]|r[xy]?)$/,Ec=(n,e)=>Ms(n.latestValues[e],mi[e]||(bM.test(e)?De:void 0)),TM={},AM=(n,e,t)=>{let i=wc(e,"transform",()=>{let o=[],a=h=>e.values?.get(h)?.isAnimating(),l=e.scheduleRender?void 0:o,{style:c}=n,u=n.ownerSVGElement!==void 0&&n.tagName!=="svg",f=()=>{Jr.get(n)?.check();let{latestValues:h}=e;if(h.transform)return;let{transformTemplate:d}=e.getProps(),g=xc(h,d?{}:TM,d,l),y=g==="none"&&c.transform&&c.transform!=="none"&&o.some(a);c.transform=y?"translateX(0px)":g,y&&e.schedule?.(f),u&&(c.transformOrigin||(c.transformOrigin="50% 50%"),c.transformBox||(c.transformBox=h.transformBox||e.getProps().style?.transformBox||"fill-box"))};return Object.assign(f,{keys:o})}),{keys:s}=i,r=t?wn.indexOf(t):-1;if(r>=0&&!s.includes(t)){let o=s.length;for(;o&&wn.indexOf(s[o-1])>r;)o--;s.splice(o,0,t)}return i},Ud=(n,e,t)=>_n.has(t)?AM(n,e,t):t.startsWith("origin")?wc(e,"origin",()=>()=>{n.style.transformOrigin=`${Ec(e,"originX")??"50%"} ${Ec(e,"originY")??"50%"} ${Ec(e,"originZ")??0}`}):EM(n,e,t),EM=(n,e,t)=>{let i=bs.has(t);return()=>{if(!i){let s=e.values?.get(t);s?.isAnimating()&&ec.mark?.(n,s)}Js(n,t,Ec(e,t))}},wM=(n,e,t,i)=>e.set(t,i,Ud(n,e,t)),__=n=>Ea(n)||hr(n),Rc=(n,e)=>{if(_n.has(e))return E0(n,e);let t=getComputedStyle(n),i=Ks(e)?t.getPropertyValue(e):t[e];return typeof i=="string"&&i.trim()||0},Od=ao(wM,{nodes:oo});function Ra(n){return n.replace(/([A-Z])/g,e=>`-${e.toLowerCase()}`)}var x_=["transform","opacity","clipPath","filter","offsetDistance","offsetPath","offsetRotate","offsetAnchor"];function RM(n,e){if(!(e in n))return!1;let t=Object.getOwnPropertyDescriptor(Object.getPrototypeOf(n),e)||Object.getOwnPropertyDescriptor(n,e);return t&&typeof t.set=="function"}var Bd=(n,{latestValues:e},t,i=t)=>{let s=RM(n,i);!s&&(i.startsWith("data")||i.startsWith("aria"))&&(i=Ra(i));let r=mi[t]||mi[i];return s?()=>{n[i]=Ms(e[t],mi[t])}:()=>{let o=Ms(e[t],r);o==null?n.removeAttribute(i):n.setAttribute(i,String(o))}};var CM=n=>_n.has(n)||n.startsWith("origin")||Ks(n),IM=(n,e,t)=>{let{latestValues:i}=e;return t.startsWith("path")&&!_n.has(t)?t==="pathOffset"?()=>{n.setAttribute("pathLength","1"),n.setAttribute("stroke-dashoffset",`${-i.pathOffset}`)}:wc(e,"dash",()=>()=>{let{pathLength:s=1,pathSpacing:r}=i;n.setAttribute("pathLength","1"),n.setAttribute("stroke-dasharray",`${s} ${r??1-Number(s)}`)}):t.startsWith("attr")?Bd(n,e,t,v_(t)):t==="d"?()=>{let s=i.d?.replace(/path\(|["')]/g,"");s===void 0?n.removeAttribute(t):n.setAttribute(t,s)}:(CM(t)||t in n.style&&!(t==="offset"&&n.tagName==="stop")?Ud:Bd)(n,e,t)},PM=(n,e,t,i)=>e.set(t,i,IM(n,e,t)),y_=(n,e)=>_n.has(e)?mi[e]?.default||0:Ks(e)||x_.includes(e)?Rc(n,e)||n.getAttribute(Ra(e))||0:(e=v_(e),n.getAttribute(Ra(e))??n.getAttribute(e)??void 0),Vd=ao(PM,{nodes:oo});function v_(n){return n.replace(/^attr([A-Z])/,(e,t)=>t.toLowerCase())}function S_({top:n,left:e,right:t,bottom:i}){return{x:{min:e,max:t},y:{min:n,max:i}}}function M_(n,e){if(!e)return n;let t=e({x:n.left,y:n.top}),i=e({x:n.right,y:n.bottom});return{top:t.y,left:t.x,bottom:i.y,right:i.x}}function b_(n,e){return S_(M_(n.getBoundingClientRect(),e))}var DM=()=>(Object.assign(Od,{test:__,read:Rc}),Object.assign(Vd,{test:hr,read:y_}),[Od,Vd]),LM=DM();function NM(){return b_(this.current)}function T_(n){let e=LM[hr(n)?1:0],t=oo.get(n)||e.node(n);return t.KeyframeResolver||(t.KeyframeResolver=Mc,t.measureViewportBox=NM,t.read||(t.read=e.read)),t}function zd(n,e,t,i=T_(n),s){return xn.current?.track(n),Tc(r=>i.getValue(r,null),e,t,i,s)}var kd=ao((n,e,t,i)=>e.set(t,i,(s=i.get())=>{n[t]=s}),{test:n=>Ys(n),read:(n,e)=>{let t=n[e];return typeof t=="string"||typeof t=="number"?t:void 0},sync:!0});var Cc=new WeakMap,Ic,A_=(n,e,t)=>(i,s)=>s&&s[0]?s[0][n+"Size"]:hr(i)&&"getBBox"in i?i.getBBox()[e]:i[t],FM=A_("inline","width","offsetWidth"),UM=A_("block","height","offsetHeight");function OM({target:n,borderBoxSize:e}){Cc.get(n)?.forEach(t=>{t(n,{get width(){return FM(n,e)},get height(){return UM(n,e)}})})}function BM(n){n.forEach(OM)}function VM(){typeof ResizeObserver>"u"||(Ic=new ResizeObserver(BM))}function E_(n,e){Ic||VM();let t=fr(n);return t.forEach(i=>{let s=Cc.get(i);s||(s=new Set,Cc.set(i,s)),s.add(e),Ic?.observe(i)}),()=>{t.forEach(i=>{let s=Cc.get(i);s?.delete(e),s?.size||Ic?.unobserve(i)})}}var Pc=new Set,lo;function zM(){lo=()=>{let n={get width(){return window.innerWidth},get height(){return window.innerHeight}};Pc.forEach(e=>e(n))},window.addEventListener("resize",lo)}function w_(n){return Pc.add(n),lo||zM(),()=>{Pc.delete(n),!Pc.size&&typeof lo=="function"&&(window.removeEventListener("resize",lo),lo=void 0)}}function co(n,e){return Ts(typeof n=="function"?w_(n):E_(n,e))}function Ca(n,e,t){lr();let i=ur(n)?n:Hi(n);return i.run(vc(void 0,"",i,e,t)),i.animation}function Ia(n){return typeof n=="object"&&!Array.isArray(n)}function Dc(n,e,t,i){return n==null?[]:typeof n=="string"&&Ia(e)?fr(n,t,i):n instanceof NodeList?Array.from(n):Array.isArray(n)?n.filter(s=>s!=null):[n]}function R_(n,e,t){return n*(e+1)+t*e}function Gd(n,e){if(e.has(n))return e.get(n);let[,t,i]=n.match(/^(.+?)([+-][\d.]+)$/)||[];return e.has(t)?Math.max(0,e.get(t)+parseFloat(i)):void 0}function C_(n,e,t,i){return typeof e=="number"?e:e.startsWith("-")||e.startsWith("+")?Math.max(0,n+parseFloat(e)):e==="<"?t:e.startsWith("<")?Math.max(0,t+parseFloat(e.slice(1))):Gd(e,i)??n}function kM(n,e,t){for(let i=0;i<n.length;i++){let s=n[i];s.at>e&&s.at<t&&(Oi(n,s),i--)}}function P_(n,e,t,i,s,r){let o=I_.get(n);if(o===void 0){o=-1/0;for(let{at:a}of n)a>o&&(o=a)}o>s&&kM(n,s,r);for(let a=0;a<e.length;a++){let l=$n(s,r,i[a]);l>o&&(o=l),n.push({value:e[a],at:l,easing:la(t,a)})}I_.set(n,o)}var I_=new WeakMap;function D_(n,e,t=0){let i=e+1+e*t;for(let s=0;s<n.length;s++)n[s]=n[s]/i}function L_(n,e){return n.at===e.at?n.value===null?1:e.value===null?-1:0:n.at-e.at}var GM="easeInOut",HM=20;function U_(n,{defaultTransition:e={},...t}={},i,s,r){let o=e.duration||.3,a=new Map,l=new Map,c={},u=new Map,f=0,h=0,d=0,g=(_,T)=>{let w=T,A=E=>typeof E=="number"?T+E:C_(h,E,f,u);for(let E=0;E<_.length;E++){let b=_[E];if(typeof b=="string"){u.set(b,h);continue}else if(!Array.isArray(b)){let U=b.at===void 0?h:A(b.at);"sequence"in b?(f=h=U,h=g(b.sequence,U),f=U,w=Math.max(w,h)):u.set(b.name,U);continue}let[p,S,P={}]=b;P.at!==void 0&&(h=A(P.at));let R=0,N=(U,D,B,V=0,J=0)=>{let O=WM(U),{delay:te=0,times:G=tr(O),type:X=e.type||"keyframes",repeat:ue,repeatType:ve,repeatDelay:fe=0,...q}=D,{ease:se=e.ease||"easeOut",duration:W}=D;B.mixer||(B.mixer=D.mixer);let K=typeof te=="function"?te(V,J):te,H=O.length,re=cr(X)?X:s?.[X||"keyframes"];if(H<=2&&re){let xe=100;if(H===2&&YM(O)){let Me=O[1]-O[0];xe=Math.abs(Me)}let pe={...e,...q};W!==void 0&&(pe.duration=en(W));let Ae=Qs(pe,xe,re);se=Ae.ease,W=Ae.duration}W??(W=o);let Ve=h+K;G.length===1&&G[0]===0&&(G[1]=1);let ae=G.length-O.length;if(ae>0&&Pd(G,ae),O.length===1&&O.unshift(null),ue&&typeof process<"u",ue&&ue<HM){let xe=W>0?fe/W:0;W=R_(W,ue,fe);let pe=[...O],Ae=[...G];se=Array.isArray(se)?[...se]:[se];let Me=[...se],We=ve==="reverse"||ve==="mirror",Le=pe,et=Me;We&&(Le=[...pe].reverse(),ve==="reverse"&&(et=[...Me].reverse().map(ze=>typeof ze=="function"?Zs(ze):ze)));for(let ze=0;ze<ue;ze++){let Xe=We&&ze%2===0,Qe=Xe?Le:pe,ke=Xe?et:Me,C=(ze+1)*(1+xe);xe>0&&(O.push(O[O.length-1]),G.push(C),se.push("linear")),O.push(...Qe);for(let Ie=0;Ie<Qe.length;Ie++)G.push(Ae[Ie]+C),se.push(Ie===0?"linear":la(ke,Ie-1))}D_(G,ue,xe)}let Re=Ve+W;P_(B,O,se,G,Ve,Re),R=Math.max(K+W,R),d=Math.max(Re,d)};if(ur(p)){let U=N_(p,l);N(S,P,F_("default",U))}else{let U=Dc(p,S,i,c),D=U.length;for(let B=0;B<D;B++){S=S,P=P;let V=U[B],J=N_(V,l);for(let O in S)N(S[O],XM(P,O),F_(O,J),B,D)}}f=h,h+=R,w=Math.max(w,h)}return w};g(n,0),r&&(r.duration=d,r.labels=u);let{type:y,...m}=e;return l.forEach((_,T)=>{for(let w in _){let A=_[w];A.sort(L_);let E=[],b=[],p=[];for(let P=0;P<A.length;P++){let{at:R,value:N,easing:U}=A[P];E.push(N),b.push(qn(0,d,R)),p.push(U||"easeOut")}b[0]!==0&&(b.unshift(0),E.unshift(E[0]),p.unshift(GM)),b[b.length-1]!==1&&(b.push(1),E.push(null)),a.has(T)||a.set(T,{keyframes:{},transition:{}});let S=a.get(T);S.keyframes[w]=E,S.transition[w]={...m,duration:d,ease:p,times:b,mixer:A.mixer||e.mixer,...t}}}),a}function N_(n,e){return!e.has(n)&&e.set(n,{}),e.get(n)}function F_(n,e){return e[n]||(e[n]=[]),e[n]}function WM(n){return Array.isArray(n)?n:[n]}function XM(n,e){return n&&n[e]?{...n,...n[e]}:{...n}}var qM=n=>typeof n=="number",YM=n=>n.every(qM);function ZM(n,e){return ur(n)||typeof n=="number"||typeof n=="string"&&!Ia(e)}function Lc(n,e,t,i,s){let r=[];if(ZM(n,e))r.push(Ca(n,Ia(e)&&e.default||e,t&&(t.default||t)));else{if(n==null)return r;let o=Dc(n,e,i),a=o.length,l=s||{};for(let c=0;c<a;c++){let u=o[c],f=typeof t?.delay=="function"?{...t,delay:t.delay(c,a)}:t;u instanceof Element?r.push(...zd(u,e,f,void 0,l)):r.push(...Fd(Nd(u)??kd,u,e,f,void 0,l))}s||l.animation?.start()}return r}function O_(n,e,t,i){let s=[],r=n.map(c=>{if(Array.isArray(c)&&typeof c[0]=="function"){let u=c[0],f=Hi(0);return f.on("change",u),c.length===1?[f,[0,1]]:c.length===2?[f,[0,1],c[1]]:[f,c[1],c[2]]}return c}),o=U_(r,e,t,{spring:fi},i),a=e?.reduceMotion??e?.defaultTransition?.reduceMotion,l={};return o.forEach(({keyframes:c,transition:u},f)=>{s.push(...Lc(f,c,{...u,reduceMotion:a},void 0,l))}),l.animation?.start(),s}var B_=0;function uo({repeat:n=0,repeatDelay:e=0,repeatType:t="loop",delay:i=0},s,r,o){let a=s+e,l=o===void 0;if(l){let c=Math.max(0,r-i);o=a&&c>0?Math.min(n,Math.ceil(c/a-1e-9)-1):0,r=Math.min(c-o*a,s)}return t!=="loop"&&o%2&&(r=s-r),[o,l?r:i+o*a+r]}function $M(n,e){let t=[...n],i=typeof t[0]=="function"?Math.max(1,t.length-1):2;return t[i]={...t[i],at:e},t}var V_=(n,e)=>e===void 0?n:{name:n,at:e};function z_(n){n.pause(),n.time=0,n.stop()}var Pa=class n{constructor(e=[],t={},i){this.options=t,this.entries=[],this.repeatIndex=0,this.prevTime=0,this.markers=[],this.labels=new Map,this.totalDuration=0,this.isDirty=!1,this.isDone=!1,this.isRebuilding=!1,this.playbackSpeed=1,this.motionScope=xn.current,this.isKilled=!1,this.isWrapped=!1,this.stop=()=>{this.flush(),this.group?.stop()},lr(),this.isPaused=t.autoplay===!1,this.newFinished(),e.forEach(s=>this.add(s)),i?(this.isDirty=!1,this.isWrapped=!0,this.group=new zr(i),this.watch()):(this.invalidate(),this.flush())}add(e,t){return e instanceof n&&e.adopt(this),this.push({item:e,at:t})}call(e,t){return this.push({item:e,at:t,marker:{name:"_m"+B_++,time:0,callback:e}})}addPause(e,t){return this.push({item:t||{},at:e,marker:{name:"_m"+B_++,time:0,callback:t,pause:!0}})}move(e,t){return this.entries.forEach(i=>{i.item===e&&(i.at=t)}),this.invalidate()}remove(e){return e instanceof n&&(e.parent=void 0),this.entries=this.entries.filter(t=>t.item!==e),this.invalidate()}clear(){return this.entries=[],this.invalidate()}getLabelTime(e){return this.flush(),this.labels.get(e)}seek(e){return this.time=this.resolve(e),this}playTo(e){let t=this.resolve(e),i=this.iterationDuration,s=this.time,[r]=uo(this.options,i,s),o=uo(this.options,i,t,r)[1],a=Math.abs(this.speed);return this.speed=o<s?-a:a,this.stopAt=t,this.clock||this.invalidate(),this.play(),this}reverse(){return this.speed=-this.speed,this.play(),this}get progress(){return this.duration?this.time/this.duration:0}set progress(e){this.time=e*this.duration}get time(){return this.active()?.time??0}set time(e){this.flush(),this.prevTime=e,this.group&&(this.group.time=e),this.repeatIndex=this.currentRepeat()}get speed(){return this.playbackSpeed}set speed(e){this.playbackSpeed=e,this.group&&(this.group.speed=e)}get duration(){return this.flush(),this.isWrapped?this.group.duration:this.totalDuration}get iterationDuration(){return this.flush(),this.isWrapped?this.group.iterationDuration:this.totalDuration}get state(){return this.active()?.state??"idle"}get startTime(){return this.active()?.startTime??null}play(){this.flush(),this.isPaused=!1,this.group?.play(),this.isDone&&(this.newFinished(),this.watch())}pause(){this.flush(),this.isPaused=!0,this.group?.pause()}cancel(){this.flush(),this.group?.cancel()}complete(){this.flush(),this.group?.complete()}attachTimeline(e){return pd(),this.flush(),this.scrollTimeline=e,this.detachScroll=this.group?.attachTimeline(e),()=>{this.scrollTimeline=void 0,this.detachScroll?.()}}then(e,t){return this.finished.then(e,t)}active(){return this.flush(),this.group?.animations.length?this.group:void 0}push(e){return this.entries.push(e),this.invalidate()}invalidate(){return this.parent?this.parent.invalidate():this.isDirty||(this.isDirty=!0,queueMicrotask(()=>this.flush())),this}flush(){this.isDirty&&!this.parent&&!this.isKilled&&this.build()}adopt(e){this.group&&(z_(this.group),this.group=void 0),this.isDirty=!1,this.parent=e}build(){let e=this.isWrapped?this.group.iterationDuration:this.totalDuration;this.isDirty=!1,this.isWrapped=!1;let t=this.group,i=0;t&&(this.isRebuilding=!0,this.scrollTimeline?(this.detachScroll?.(),t.cancel()):(i=t.animations.length?t.time:0,z_(t)),this.isRebuilding=!1);let{defaultTransition:s,onComplete:r,onUpdate:o,onRepeat:a,onReverseComplete:l,autoplay:c,scope:u,...f}=this.options,h={};u?.reduceMotion!==void 0&&(h.reduceMotion=u.reduceMotion),u?.skipAnimations!==void 0&&(h.skipAnimations=u.skipAnimations),Object.assign(h,f);let d=new Map,g={},y=xn.current;xn.current=this.motionScope;let m;try{m=O_(this.toSequence(d),{defaultTransition:s,...h},u,g)}finally{xn.current=y}let _=g.labels,T=h.duration??g.duration,w=g.duration?T/g.duration:1;if(_.forEach((R,N)=>_.set(N,R*w)),this.markers=[],d.forEach((R,N)=>{R.time=_.get(N),_.delete(N),T=Math.max(T,R.time),this.markers.push(R)}),this.markers.sort((R,N)=>R.time-N.time),this.labels=_,this.totalDuration=T,this.clock=this.clockAnimation=void 0,this.markers.length||this.stopAt!==void 0||o||a){let R=this.clock=Hi(0);R.on("change",N=>R===this.clock&&this.onClock(N)),m.unshift(this.clockAnimation=Ca(R,[0,T],{...h,duration:T,ease:"linear"}))}let A=this.group=new zr(m),{delay:E=0,repeat:b=0,repeatDelay:p=0}=this.options,[S,P]=uo(this.options,e,i);i>E&&(i=uo(this.options,T,Math.min(P,T),S)[1]),this.isDone&&i<E+(b+1)*(T+p)-p&&this.newFinished(),this.scrollTimeline?this.detachScroll=A.attachTimeline(this.scrollTimeline):(A.speed=this.playbackSpeed,this.isPaused&&A.pause(),i&&(A.time=i)),this.repeatIndex=this.currentRepeat(),this.prevTime=i||-1,this.watch()}toSequence(e){return this.entries.map(({item:t,at:i,marker:s})=>s?(e.set(s.name,s),V_(s.name,i)):t instanceof n?{sequence:t.toSequence(e),at:i}:typeof t=="string"?V_(t,i):i===void 0?t:Array.isArray(t)?$M(t,i):{...t,at:i})}resolve(e){return this.flush(),typeof e=="number"?e:Gd(e,this.labels)??this.time}currentRepeat(){return uo(this.options,this.totalDuration,this.clockAnimation?.time??0)[0]}onClock(e){let t=this.prevTime;if(this.prevTime=e,this.isRebuilding)return;let{onUpdate:i,onRepeat:s,repeatType:r="loop"}=this.options;i?.(e);let o=this.currentRepeat(),a=o>this.repeatIndex?1:-1;for(;o!==this.repeatIndex;){let l=this.speed>0==(r==="loop"||!(this.repeatIndex%2)),c=l?this.totalDuration:0;if(this.cross(t,c))return;this.repeatIndex+=a,s?.(),t=r==="loop"?l?-1:1/0:c}this.cross(t,e)}cross(e,t){if(e===t)return;let i=t>e,s=o=>i?o>e&&o<=t:o<e&&o>=t;this.stopAt!==void 0&&s(this.stopAt)&&(t=this.stopAt);let r=i?this.markers:[...this.markers].reverse();for(let o of r)if(s(o.time)&&(o.callback?.(i?1:-1),o.pause))return this.pauseAt(o.time);if(this.stopAt!==void 0&&s(this.stopAt))return this.pauseAt(this.stopAt),this.stopAt=void 0,!0}pauseAt(e){return this.pause(),this.time=uo(this.options,this.totalDuration,e,this.repeatIndex)[1],!0}watch(){let e=this.group;e.finished.then(()=>{if(e!==this.group||this.isDone)return;this.isDone=!0;let{onComplete:t,onReverseComplete:i}=this.options,s=this.speed<0&&i||t,r=this.resolveFinished;s?.(),r()})}newFinished(){this.isDone=!1,this.finished=new Promise(i=>{this.resolveFinished=i});let{scope:e}=this.options,t=this.motionScope?.add(()=>{this.isKilled=!0,this.stop()});e?.animations.push(this),this.finished.then(()=>{t?.(),e&&Oi(e.animations,this)})}};function KM(n){return Array.isArray(n)&&n.some(e=>Array.isArray(e)||e?.sequence)}function k_(n={}){let{scope:e,reduceMotion:t,skipAnimations:i}=n;function s(r,o,a){let l=xn.current?.transition,c={};t!==void 0&&(c.reduceMotion=t),i!==void 0&&(c.skipAnimations=i);let u;if(KM(r)){let f={...c,...o,scope:e};l&&(f.defaultTransition={...l,...f.defaultTransition}),f.reduceMotion=o?.reduceMotion??f.defaultTransition?.reduceMotion??t,u=new Pa(r,f)}else{let{onComplete:f,...h}=a||{},d={...c,...l,...h},{onUpdate:g}=h,y=typeof r=="number"||typeof r=="string"&&(typeof o=="string"||Array.isArray(o))?[g||(()=>{}),Array.isArray(o)?o:[r,o],{...d,onUpdate:void 0}]:[r,o,d];u=new Pa([y],{...c,onComplete:f,scope:e},Lc(r,o,d,e))}return u}return s}var G_=Object.assign(k_(),{addEffect:Ld,removeEffect:bc});var JM=50,H_=()=>({current:0,offset:[],progress:0,scrollLength:0,targetOffset:0,targetLength:0,containerLength:0,velocity:0}),Hd=()=>({time:0,x:H_(),y:H_()}),ho={x:{length:"Width",position:"Left"},y:{length:"Height",position:"Top"}},W_=new WeakMap;function jM(n,e){let t=n===document.scrollingElement,i=t&&document.body||n,s=W_.get(i);s||W_.set(i,s=getComputedStyle(i));let{writingMode:r,flexDirection:o}=s,a=e==="x"!==/^[vs]/.test(r);return(a?s.direction==="rtl"!=(r==="sideways-lr"):r.endsWith("rl"))!==(!t&&s.display.includes("flex")&&(a!==(o[0]==="c")?o:s.flexWrap).endsWith("reverse"))}function QM(n,e,t,i){let s=t[e],{length:r,position:o}=ho[e],a=s.current,l=t.time,c=n[`scroll${o}`];s.current=jM(n,e)?-c||0:c,s.containerLength=n[`client${r}`],s.targetLength=n[`scroll${r}`],s.scrollLength=s.targetLength-s.containerLength,s.offset.length=0,s.offset[0]=0,s.offset[1]=s.scrollLength,s.progress=jt(0,1,qn(0,s.scrollLength,s.current));let u=i-l;s.velocity=u>JM?0:oa(s.current-a,u)}function X_(n,e,t){for(let i in ho)QM(n,i,e,t);e.time=t}var Nc={start:0,center:.5,end:1};function Wd(n,e,t=0){let i=0;if(n in Nc&&(n=Nc[n]),typeof n=="string"){let s=parseFloat(n);n.endsWith("px")?i=s:n.endsWith("%")?n=s/100:n.endsWith("vw")?i=s/100*document.documentElement.clientWidth:n.endsWith("vh")?i=s/100*document.documentElement.clientHeight:n=s}return typeof n=="number"&&(i=e*n),t+i}var eb=[0,0];function fo(n,e,t,i){let s=Array.isArray(n)?n:eb,r=0,o=0;return typeof n=="number"?s=[n,n]:typeof n=="string"&&(n=n.trim(),n.includes(" ")?s=n.split(" "):s=[n,Nc[n]?n:"0"]),r=Wd(s[0],t,i),o=Wd(s[1],e),r-o}var Fc={All:[[0,0],[1,1]]};function tb(n,e){let t=n.length-1;if(t<1)return 0;let i=n[0]>n[t],s=a=>n[i?t-a:a];if(n[0]===n[1]&&e<s(0))return i?1:0;let r=0;for(;r<t-1&&e>=s(r+1);)r++;let o=(r+qn(s(r),s(r+1),e))/t;return i?1-o:o}function q_(n,{offset:e=Fc.All}){for(let t in ho){let i=n[t];i.offset.length=0;for(let s=0;s<e.length;s++)i.offset[s]=fo(e[s],i.containerLength,i.targetLength,i.targetOffset);i.progress=jt(0,1,tb(i.offset,i.current))}}function Y_(n,e){let t={x:0,y:0},i=n;for(;i&&i!==e;)if(Ea(i))t.x+=i.offsetLeft,t.y+=i.offsetTop,i=i.offsetParent;else if(i.tagName==="svg"){let s=i.getBoundingClientRect();i=i.parentElement;let r=i.getBoundingClientRect();t.x+=s.left-r.left,t.y+=s.top-r.top}else if(i instanceof SVGGraphicsElement){let{x:s,y:r}=i.getBBox();t.x+=s,t.y+=r;let o=null,a=i.parentNode;for(;!o;)a.tagName==="svg"&&(o=a),a=i.parentNode;i=o}else break;return t}function nb(n){return"getBBox"in n&&n.tagName!=="svg"?n.getBBox():{width:n.clientWidth,height:n.clientHeight}}function Z_(n,e,t,i={}){let{target:s}=i,r=s||i.offset;return{measure:o=>{if(r){t.time=o.time;for(let a in ho){let l=a,{offset:c}=t[l];Object.assign(t[l],o[l]),t[l].offset=c}if(s&&s!==n){let a=Y_(s,n),l=nb(s);t.x.targetOffset=a.x,t.y.targetOffset=a.y,t.x.targetLength=l.width,t.y.targetLength=l.height}q_(t,i)}},notify:o=>e(r?t:o)}}var po=new WeakMap,$_=new WeakMap,Uc=new WeakMap,Oc=new WeakMap,K_=n=>n===document.scrollingElement?window:n;function Bc(n,{container:e=document.scrollingElement,trackContentSize:t=!1,...i}={}){if(!e)return Tn;let s=Uc.get(e);s||(s=new Set,Uc.set(e,s));let r=Hd(),o=Z_(e,n,r,i);if(s.add(o),!po.has(e)){let c=Hd(),u=()=>{X_(e,c,Ht.timestamp);for(let g of s)g.measure(c);Tt.preUpdate(f)},f=()=>{for(let g of s)g.notify(c)},h=()=>Tt.read(u);po.set(e,h);let d=K_(e);window.addEventListener("resize",h),e!==document.documentElement&&$_.set(e,co(e,h)),d.addEventListener("scroll",h),h()}let a=t&&Oc.get(e);if(a&&a[1]++,t&&!a){let c=po.get(e),u={width:e.scrollWidth,height:e.scrollHeight},f=()=>{let h=e.scrollWidth,d=e.scrollHeight;(u.width!==h||u.height!==d)&&(c(),u.width=h,u.height=d)};Oc.set(e,[Tt.read(f,!0),1])}let l=po.get(e);return Tt.read(l,!1,!0),()=>{Xr(l);let c=Uc.get(e);if(!c)return;c.delete(o);let u=t&&Oc.get(e);if(u&&!--u[1]&&(Xr(u[0]),Oc.delete(e)),c.size)return;Uc.delete(e);let f=po.get(e);po.delete(e),f&&(K_(e).removeEventListener("scroll",f),$_.get(e)?.(),window.removeEventListener("resize",f))}}function J_(n){return typeof window>"u"?!1:n?id():ba()}var j_=new Map;function Q_({container:n,target:e,axis:t}){let i=j_.get(n);i||(i=new Map,j_.set(n,i));let s=e??"self",r=i.get(s);return r||(r={},i.set(s,r)),r[t]||(r[t]=e?new ViewTimeline({subject:e,axis:t}):new ScrollTimeline({source:n,axis:t}))}var ib=n=>{if(/v/u.test(n))return[];let e=fo(n,0,0,0);return[fo(n,0,1,0)-e,e-fo(n,1,0,0),e]},ex=([n,e,t])=>!t&&(e===0||e===1)&&`${e?"entry":"exit"}-crossing ${n*100}%`;function tx(n=Fc.All){if(n.length!==2)return;let[e,t]=n.map(ib),i=[ex(e),ex(t)],s=t[0]-e[0],r=e[1]-t[1];if(i[0]&&i[1]&&(s||r))return{points:i,a:s,b:r,cover:!e[0]&&s===1&&r===1}}function nx(n,e){let{target:t,container:i,axis:s}=e,r=t&&tx(e.offset),o=J_(t)&&(t?!!r:!e.offset),a=new Map,l=new Set,c,u=!1,f=(d,g)=>{let[y,m]=r.points;g.effect.updateTiming({direction:u?d==="normal"?"reverse":"alternate-reverse":d}),Object.assign(g,{rangeStart:u?m:y,rangeEnd:u?y:m}),g.play()},h=[n.attachTimeline({get timeline(){return o?Q_(e):void 0},onAttach:r&&(d=>{let g=d.effect.getTiming().direction;a.set(d,g),f(g,d)}),observe:d=>(d.pause(),l.add(d),c||(c=Bc(g=>{l.forEach(y=>{y.time=y.iterationDuration*g[s].progress})},e)),()=>l.delete(d))})];if(o&&r){let{a:d,b:g}=r,y=s==="y"?"clientHeight":"clientWidth",m=()=>{u!==(u=d*t[y]+g*i[y]<0)&&a.forEach(f)};m(),d*g<0&&h.push(co(m),co([t,i],m))}return()=>{h.forEach(d=>d()),c?.()}}function ix(n,{axis:e="y",source:t,container:i=document.scrollingElement,...s}={}){if(!i)return Tn;let r={axis:e,container:t||i,...s};if(typeof n=="function"){let o=wa(n);return Ts(Bc(a=>o(a[e].progress,a),r))}return Ts(nx(n,r))}var sb={some:0,all:1};function sx(n,e,{root:t,margin:i,amount:s="some"}={}){let r=fr(n);e=wa(e);let o=new WeakMap,a=c=>{c.forEach(u=>{let f=o.get(u.target);if(u.isIntersecting!==!!f)if(u.isIntersecting){let h=e(u.target,u);typeof h=="function"?o.set(u.target,h):l.unobserve(u.target)}else typeof f=="function"&&(f(u),o.delete(u.target))})},l=new IntersectionObserver(a,{root:t,rootMargin:i,threshold:typeof s=="number"?s:sb[s]});return r.forEach(c=>l.observe(c)),Ts(()=>l.disconnect())}var Ix=0,vp=1,Px=2;var Ja=1,Dx=2,zo=3,Fs=0,vn=1,Ai=2,Sr=0,ko=1,Sp=2,Mp=3,bp=4,Lx=5;var Mr=100,Nx=101,Fx=102,Ux=103,Ox=104,Bx=200,Vx=201,zx=202,kx=203,Tp=204,Ap=205,Gx=206,Hx=207,Wx=208,Xx=209,qx=210,Yx=211,Zx=212,$x=213,Kx=214,du=0,pu=1,mu=2,Io=3,gu=4,_u=5,xu=6,yu=7,Ep=0,Jx=1,jx=2,Ei=0,wp=1,Rp=2,Cp=3,Ip=4,Pp=5,Dp=6,Lp=7;var Np=300,Ji=301,Us=302,ja=303,Qa=304,vu=1e3,xi=1001,Su=1002,Lt=1003,Yu=1004;var Fp=1005;var un=1006,Qx=1007;var br=1008;var Ln=1009,Up=1010,Op=1011,Go=1012,Zu=1013,ri=1014,zn=1015,oi=1016,$u=1017,Ku=1018,Tr=1020,Bp=35902,Vp=35899,zp=1021,kp=1022,ai=1023,Si=1026,wi=1027,Gp=1028,Ju=1029,Os=1030,ju=1031;var Qu=1033,el=33776,tl=33777,nl=33778,il=33779,eh=35840,th=35841,nh=35842,ih=35843,sh=36196,rh=37492,oh=37496,ah=37488,lh=37489,sl=37490,ch=37491,uh=37808,hh=37809,fh=37810,dh=37811,ph=37812,mh=37813,gh=37814,_h=37815,xh=37816,yh=37817,vh=37818,Sh=37819,Mh=37820,bh=37821,Th=36492,Ah=36494,Eh=36495,wh=36283,Rh=36284,rl=36285,Ch=36286;var Ua=2300,Mu=2301,uu=2302,pp=2303,mp=2400,gp=2401,_p=2402;var ey=3200;var Hp=0,ty=1,ji="",bn="srgb",Oa="srgb-linear",Ba="linear",vt="srgb";var hu=7680;var ny=519,iy=512,sy=513,ry=514,Wp=515,oy=516,ay=517,Xp=518,qp=519,ly=35044;var Yp="300 es",Bn=2e3,Va=2001;function rb(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}var ob={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(ob.Float16Array=Float16Array);function ab(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function Po(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function cy(){let n=Po("canvas");return n.style.display="block",n}var rx={},Do=null;function Zp(...n){let e="THREE."+n.shift();Do?Do("log",e,...n):console.log(e,...n)}function uy(n){let e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function je(...n){n=uy(n);let e="THREE."+n.shift();if(Do)Do("warn",e,...n);else{let t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function Ke(...n){n=uy(n);let e="THREE."+n.shift();if(Do)Do("error",e,...n);else{let t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function yi(...n){let e=n.join(" ");e in rx||(rx[e]=!0,je(...n))}function hy(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}var fy={[du]:du,[mu]:xu,[gu]:gu,[Io]:_u,[pu]:pu,[xu]:mu,[yu]:yu,[_u]:Io},Mi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let s=i[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},ln=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Xd=Math.PI/180,bu=180/Math.PI;function ol(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(ln[n&255]+ln[n>>8&255]+ln[n>>16&255]+ln[n>>24&255]+"-"+ln[e&255]+ln[e>>8&255]+"-"+ln[e>>16&15|64]+ln[e>>24&255]+"-"+ln[t&63|128]+ln[t>>8&255]+"-"+ln[t>>16&255]+ln[t>>24&255]+ln[i&255]+ln[i>>8&255]+ln[i>>16&255]+ln[i>>24&255]).toLowerCase()}function ht(n,e,t){return Math.max(e,Math.min(t,n))}function lb(n,e){return(n%e+e)%e}function qd(n,e,t){return(1-t)*n+t*e}function Ih(n){return Math.pow(2,Math.floor(Math.log2(n)))}function $p(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function cb(n,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return n;let t=$p(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function ub(n,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return n;let t=$p(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}var ft=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ht(this.x,e.x,t.x),this.y=ht(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ht(this.x,e,t),this.y=ht(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ht(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(ht(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*i-o*s+e.x,this.y=r*s+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},bi=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,o,a){let l=i[s+0],c=i[s+1],u=i[s+2],f=i[s+3],h=r[o+0],d=r[o+1],g=r[o+2],y=r[o+3];if(f!==y||l!==h||c!==d||u!==g){let m=l*h+c*d+u*g+f*y;m<0&&(h=-h,d=-d,g=-g,y=-y,m=-m);let _=1-a;if(m<.9995){let T=Math.acos(m),w=Math.sin(T);_=Math.sin(_*T)/w,a=Math.sin(a*T)/w,l=l*_+h*a,c=c*_+d*a,u=u*_+g*a,f=f*_+y*a}else{l=l*_+h*a,c=c*_+d*a,u=u*_+g*a,f=f*_+y*a;let T=1/Math.sqrt(l*l+c*c+u*u+f*f);l*=T,c*=T,u*=T,f*=T}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=f}static multiplyQuaternionsFlat(e,t,i,s,r,o){let a=i[s],l=i[s+1],c=i[s+2],u=i[s+3],f=r[o],h=r[o+1],d=r[o+2],g=r[o+3];return e[t]=a*g+u*f+l*d-c*h,e[t+1]=l*g+u*h+c*f-a*d,e[t+2]=c*g+u*d+a*h-l*f,e[t+3]=u*g-a*f-l*h-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(i/2),u=a(s/2),f=a(r/2),h=l(i/2),d=l(s/2),g=l(r/2);switch(o){case"XYZ":this._x=h*u*f+c*d*g,this._y=c*d*f-h*u*g,this._z=c*u*g+h*d*f,this._w=c*u*f-h*d*g;break;case"YXZ":this._x=h*u*f+c*d*g,this._y=c*d*f-h*u*g,this._z=c*u*g-h*d*f,this._w=c*u*f+h*d*g;break;case"ZXY":this._x=h*u*f-c*d*g,this._y=c*d*f+h*u*g,this._z=c*u*g+h*d*f,this._w=c*u*f-h*d*g;break;case"ZYX":this._x=h*u*f-c*d*g,this._y=c*d*f+h*u*g,this._z=c*u*g-h*d*f,this._w=c*u*f+h*d*g;break;case"YZX":this._x=h*u*f+c*d*g,this._y=c*d*f+h*u*g,this._z=c*u*g-h*d*f,this._w=c*u*f-h*d*g;break;case"XZY":this._x=h*u*f-c*d*g,this._y=c*d*f-h*u*g,this._z=c*u*g+h*d*f,this._w=c*u*f+h*d*g;break;default:je("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],u=t[6],f=t[10],h=i+a+f;if(h>0){let d=.5/Math.sqrt(h+1);this._w=.25/d,this._x=(u-l)*d,this._y=(r-c)*d,this._z=(o-s)*d}else if(i>a&&i>f){let d=2*Math.sqrt(1+i-a-f);this._w=(u-l)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+c)/d}else if(a>f){let d=2*Math.sqrt(1+a-i-f);this._w=(r-c)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(l+u)/d}else{let d=2*Math.sqrt(1+f-i-a);this._w=(o-s)/d,this._x=(r+c)/d,this._y=(l+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ht(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,u=t._w;return this._x=i*u+o*a+s*c-r*l,this._y=s*u+o*l+r*a-i*c,this._z=r*u+o*c+i*l-s*a,this._w=o*u-i*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let i=e._x,s=e._y,r=e._z,o=e._w,a=this.dot(e);a<0&&(i=-i,s=-s,r=-r,o=-o,a=-a);let l=1-t;if(a<.9995){let c=Math.acos(a),u=Math.sin(c);l=Math.sin(l*c)/u,t=Math.sin(t*c)/u,this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},$=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(ox.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(ox.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*i),u=2*(a*t-r*s),f=2*(r*i-o*t);return this.x=t+l*c+o*f-a*u,this.y=i+l*u+a*c-r*f,this.z=s+l*f+r*u-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ht(this.x,e.x,t.x),this.y=ht(this.y,e.y,t.y),this.z=ht(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ht(this.x,e,t),this.y=ht(this.y,e,t),this.z=ht(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ht(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Yd.copy(this).projectOnVector(e),this.sub(Yd)}reflect(e){return this.sub(Yd.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(ht(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Yd=new $,ox=new bi,nt=class{static{this.prototype.isMatrix3=!0}constructor(e,t,i,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,l,c)}set(e,t,i,s,r,o,a,l,c){let u=this.elements;return u[0]=e,u[1]=s,u[2]=a,u[3]=t,u[4]=r,u[5]=l,u[6]=i,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],u=i[4],f=i[7],h=i[2],d=i[5],g=i[8],y=s[0],m=s[3],_=s[6],T=s[1],w=s[4],A=s[7],E=s[2],b=s[5],p=s[8];return r[0]=o*y+a*T+l*E,r[3]=o*m+a*w+l*b,r[6]=o*_+a*A+l*p,r[1]=c*y+u*T+f*E,r[4]=c*m+u*w+f*b,r[7]=c*_+u*A+f*p,r[2]=h*y+d*T+g*E,r[5]=h*m+d*w+g*b,r[8]=h*_+d*A+g*p,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8];return t*o*u-t*a*c-i*r*u+i*a*l+s*r*c-s*o*l}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],f=u*o-a*c,h=a*l-u*r,d=c*r-o*l,g=t*f+i*h+s*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/g;return e[0]=f*y,e[1]=(s*c-u*i)*y,e[2]=(a*i-s*o)*y,e[3]=h*y,e[4]=(u*t-s*l)*y,e[5]=(s*r-a*t)*y,e[6]=d*y,e[7]=(i*l-c*t)*y,e[8]=(o*t-i*r)*y,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return yi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Zd.makeScale(e,t)),this}rotate(e){return yi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Zd.makeRotation(-e)),this}translate(e,t){return yi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Zd.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Zd=new nt,ax=new nt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),lx=new nt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function hb(){let n={enabled:!0,workingColorSpace:Oa,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===vt&&(s.r=$i(s.r),s.g=$i(s.g),s.b=$i(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===vt&&(s.r=Co(s.r),s.g=Co(s.g),s.b=Co(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ji?Ba:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Oa]:{primaries:e,whitePoint:i,transfer:Ba,toXYZ:ax,fromXYZ:lx,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:bn},outputColorSpaceConfig:{drawingBufferColorSpace:bn}},[bn]:{primaries:e,whitePoint:i,transfer:vt,toXYZ:ax,fromXYZ:lx,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:bn}}}),n}var ut=hb();function $i(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Co(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var mo,Tu=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{mo===void 0&&(mo=Po("canvas")),mo.width=e.width,mo.height=e.height;let s=mo.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=mo}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Po("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=$i(r[o]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor($i(t[i]/255)*255):t[i]=$i(t[i]);return{data:t,width:e.width,height:e.height}}else return je("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},fb=0,Lo=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:fb++}),this.uuid=ol(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push($d(s[o].image)):r.push($d(s[o]))}else r=$d(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function $d(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Tu.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(je("Texture: Unable to serialize Texture."),{})}var db=0,Kd=new $,yn=class n extends Mi{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=xi,s=xi,r=un,o=br,a=ai,l=Ln,c=n.DEFAULT_ANISOTROPY,u=ji){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:db++}),this.uuid=ol(),this.name="",this.source=new Lo(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new ft(0,0),this.repeat=new ft(1,1),this.center=new ft(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new nt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Kd).x}get height(){return this.source.getSize(Kd).y}get depth(){return this.source.getSize(Kd).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){je(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){je(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Np)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case vu:e.x=e.x-Math.floor(e.x);break;case xi:e.x=e.x<0?0:1;break;case Su:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case vu:e.y=e.y-Math.floor(e.y);break;case xi:e.y=e.y<0?0:1;break;case Su:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};yn.DEFAULT_IMAGE=null;yn.DEFAULT_MAPPING=Np;yn.DEFAULT_ANISOTROPY=1;var It=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,i=0,s=1){this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*i+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=ht(e.w,-1,1);this.w=2*Math.acos(t);let i=Math.sqrt(1-t*t);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/i,this.y=e.y/i,this.z=e.z/i),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,l=e.elements,c=l[0],u=l[4],f=l[8],h=l[1],d=l[5],g=l[9],y=l[2],m=l[6],_=l[10];if(Math.abs(u-h)<.01&&Math.abs(f-y)<.01&&Math.abs(g-m)<.01){if(Math.abs(u+h)<.1&&Math.abs(f+y)<.1&&Math.abs(g+m)<.1&&Math.abs(c+d+_-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let w=(c+1)/2,A=(d+1)/2,E=(_+1)/2,b=(u+h)/4,p=(f+y)/4,S=(g+m)/4;return w>A&&w>E?w<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(w),s=b/i,r=p/i):A>E?A<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(A),i=b/s,r=S/s):E<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(E),i=p/r,s=S/r),this.set(i,s,r,t),this}let T=Math.sqrt((m-g)*(m-g)+(f-y)*(f-y)+(h-u)*(h-u));return Math.abs(T)<.001&&(T=1),this.x=(m-g)/T,this.y=(f-y)/T,this.z=(h-u)/T,this.w=Math.acos((c+d+_-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ht(this.x,e.x,t.x),this.y=ht(this.y,e.y,t.y),this.z=ht(this.z,e.z,t.z),this.w=ht(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ht(this.x,e,t),this.y=ht(this.y,e,t),this.z=ht(this.z,e,t),this.w=ht(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ht(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Au=class extends Mi{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:un,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new It(0,0,e,t),this.scissorTest=!1,this.viewport=new It(0,0,e,t),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new yn({width:e,height:t,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:un,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,o=this.textures.length;r<o;r++){let a=this.textures[r],l=a.images?a.images[0]:a.image;l.width=e,l.height=t,l.depth=i,a.isData3DTexture!==!0&&(a.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=i),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Lo(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Pn=class extends Au{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},za=class extends yn{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Lt,this.minFilter=Lt,this.wrapR=xi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Eu=class extends yn{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Lt,this.minFilter=Lt,this.wrapR=xi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Bt=class n{static{this.prototype.isMatrix4=!0}constructor(e,t,i,s,r,o,a,l,c,u,f,h,d,g,y,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,l,c,u,f,h,d,g,y,m)}set(e,t,i,s,r,o,a,l,c,u,f,h,d,g,y,m){let _=this.elements;return _[0]=e,_[4]=t,_[8]=i,_[12]=s,_[1]=r,_[5]=o,_[9]=a,_[13]=l,_[2]=c,_[6]=u,_[10]=f,_[14]=h,_[3]=d,_[7]=g,_[11]=y,_[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,i=e.elements,s=1/go.setFromMatrixColumn(e,0).length(),r=1/go.setFromMatrixColumn(e,1).length(),o=1/go.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),f=Math.sin(r);if(e.order==="XYZ"){let h=o*u,d=o*f,g=a*u,y=a*f;t[0]=l*u,t[4]=-l*f,t[8]=c,t[1]=d+g*c,t[5]=h-y*c,t[9]=-a*l,t[2]=y-h*c,t[6]=g+d*c,t[10]=o*l}else if(e.order==="YXZ"){let h=l*u,d=l*f,g=c*u,y=c*f;t[0]=h+y*a,t[4]=g*a-d,t[8]=o*c,t[1]=o*f,t[5]=o*u,t[9]=-a,t[2]=d*a-g,t[6]=y+h*a,t[10]=o*l}else if(e.order==="ZXY"){let h=l*u,d=l*f,g=c*u,y=c*f;t[0]=h-y*a,t[4]=-o*f,t[8]=g+d*a,t[1]=d+g*a,t[5]=o*u,t[9]=y-h*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let h=o*u,d=o*f,g=a*u,y=a*f;t[0]=l*u,t[4]=g*c-d,t[8]=h*c+y,t[1]=l*f,t[5]=y*c+h,t[9]=d*c-g,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let h=o*l,d=o*c,g=a*l,y=a*c;t[0]=l*u,t[4]=y-h*f,t[8]=g*f+d,t[1]=f,t[5]=o*u,t[9]=-a*u,t[2]=-c*u,t[6]=d*f+g,t[10]=h-y*f}else if(e.order==="XZY"){let h=o*l,d=o*c,g=a*l,y=a*c;t[0]=l*u,t[4]=-f,t[8]=c*u,t[1]=h*f+y,t[5]=o*u,t[9]=d*f-g,t[2]=g*f-d,t[6]=a*u,t[10]=y*f+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(pb,e,mb)}lookAt(e,t,i){let s=this.elements;return Rn.subVectors(e,t),Rn.lengthSq()===0&&(Rn.z=1),Rn.normalize(),As.crossVectors(i,Rn),As.lengthSq()===0&&(Math.abs(i.z)===1?Rn.x+=1e-4:Rn.z+=1e-4,Rn.normalize(),As.crossVectors(i,Rn)),As.normalize(),Vc.crossVectors(Rn,As),s[0]=As.x,s[4]=Vc.x,s[8]=Rn.x,s[1]=As.y,s[5]=Vc.y,s[9]=Rn.y,s[2]=As.z,s[6]=Vc.z,s[10]=Rn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],u=i[1],f=i[5],h=i[9],d=i[13],g=i[2],y=i[6],m=i[10],_=i[14],T=i[3],w=i[7],A=i[11],E=i[15],b=s[0],p=s[4],S=s[8],P=s[12],R=s[1],N=s[5],U=s[9],D=s[13],B=s[2],V=s[6],J=s[10],O=s[14],te=s[3],G=s[7],X=s[11],ue=s[15];return r[0]=o*b+a*R+l*B+c*te,r[4]=o*p+a*N+l*V+c*G,r[8]=o*S+a*U+l*J+c*X,r[12]=o*P+a*D+l*O+c*ue,r[1]=u*b+f*R+h*B+d*te,r[5]=u*p+f*N+h*V+d*G,r[9]=u*S+f*U+h*J+d*X,r[13]=u*P+f*D+h*O+d*ue,r[2]=g*b+y*R+m*B+_*te,r[6]=g*p+y*N+m*V+_*G,r[10]=g*S+y*U+m*J+_*X,r[14]=g*P+y*D+m*O+_*ue,r[3]=T*b+w*R+A*B+E*te,r[7]=T*p+w*N+A*V+E*G,r[11]=T*S+w*U+A*J+E*X,r[15]=T*P+w*D+A*O+E*ue,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],u=e[2],f=e[6],h=e[10],d=e[14],g=e[3],y=e[7],m=e[11],_=e[15],T=l*d-c*h,w=a*d-c*f,A=a*h-l*f,E=o*d-c*u,b=o*h-l*u,p=o*f-a*u;return t*(y*T-m*w+_*A)-i*(g*T-m*E+_*b)+s*(g*w-y*E+_*p)-r*(g*A-y*b+m*p)}determinantAffine(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[1],o=e[5],a=e[9],l=e[2],c=e[6],u=e[10];return t*(o*u-a*c)-i*(r*u-a*l)+s*(r*c-o*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],f=e[9],h=e[10],d=e[11],g=e[12],y=e[13],m=e[14],_=e[15],T=t*a-i*o,w=t*l-s*o,A=t*c-r*o,E=i*l-s*a,b=i*c-r*a,p=s*c-r*l,S=u*y-f*g,P=u*m-h*g,R=u*_-d*g,N=f*m-h*y,U=f*_-d*y,D=h*_-d*m,B=T*D-w*U+A*N+E*R-b*P+p*S;if(B===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let V=1/B;return e[0]=(a*D-l*U+c*N)*V,e[1]=(s*U-i*D-r*N)*V,e[2]=(y*p-m*b+_*E)*V,e[3]=(h*b-f*p-d*E)*V,e[4]=(l*R-o*D-c*P)*V,e[5]=(t*D-s*R+r*P)*V,e[6]=(m*A-g*p-_*w)*V,e[7]=(u*p-h*A+d*w)*V,e[8]=(o*U-a*R+c*S)*V,e[9]=(i*R-t*U-r*S)*V,e[10]=(g*b-y*A+_*T)*V,e[11]=(f*A-u*b-d*T)*V,e[12]=(a*P-o*N-l*S)*V,e[13]=(t*N-i*P+s*S)*V,e[14]=(y*w-g*E-m*T)*V,e[15]=(u*E-f*w+h*T)*V,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,o=e.x,a=e.y,l=e.z,c=r*o,u=r*a;return this.set(c*o+i,c*a-s*l,c*l+s*a,0,c*a+s*l,u*a+i,u*l-s*o,0,c*l-s*a,u*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,o){return this.set(1,i,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,u=o+o,f=a+a,h=r*c,d=r*u,g=r*f,y=o*u,m=o*f,_=a*f,T=l*c,w=l*u,A=l*f,E=i.x,b=i.y,p=i.z;return s[0]=(1-(y+_))*E,s[1]=(d+A)*E,s[2]=(g-w)*E,s[3]=0,s[4]=(d-A)*b,s[5]=(1-(h+_))*b,s[6]=(m+T)*b,s[7]=0,s[8]=(g+w)*p,s[9]=(m-T)*p,s[10]=(1-(h+y))*p,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),t.identity(),this;let o=go.set(s[0],s[1],s[2]).length(),a=go.set(s[4],s[5],s[6]).length(),l=go.set(s[8],s[9],s[10]).length();r<0&&(o=-o),jn.copy(this);let c=1/o,u=1/a,f=1/l;return jn.elements[0]*=c,jn.elements[1]*=c,jn.elements[2]*=c,jn.elements[4]*=u,jn.elements[5]*=u,jn.elements[6]*=u,jn.elements[8]*=f,jn.elements[9]*=f,jn.elements[10]*=f,t.setFromRotationMatrix(jn),i.x=o,i.y=a,i.z=l,this}makePerspective(e,t,i,s,r,o,a=Bn,l=!1){let c=this.elements,u=2*r/(t-e),f=2*r/(i-s),h=(t+e)/(t-e),d=(i+s)/(i-s),g,y;if(l)g=r/(o-r),y=o*r/(o-r);else if(a===Bn)g=-(o+r)/(o-r),y=-2*o*r/(o-r);else if(a===Va)g=-o/(o-r),y=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=f,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=y,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,s,r,o,a=Bn,l=!1){let c=this.elements,u=2/(t-e),f=2/(i-s),h=-(t+e)/(t-e),d=-(i+s)/(i-s),g,y;if(l)g=1/(o-r),y=o/(o-r);else if(a===Bn)g=-2/(o-r),y=-(o+r)/(o-r);else if(a===Va)g=-1/(o-r),y=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=0,c[12]=h,c[1]=0,c[5]=f,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=g,c[14]=y,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},go=new $,jn=new Bt,pb=new $(0,0,0),mb=new $(1,1,1),As=new $,Vc=new $,Rn=new $,cx=new Bt,ux=new bi,Cs=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],u=s[9],f=s[2],h=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(ht(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ht(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(ht(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ht(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(h,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(ht(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-ht(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,d),this._y=0);break;default:je("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return cx.makeRotationFromQuaternion(e),this.setFromRotationMatrix(cx,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return ux.setFromEuler(this),this.setFromQuaternion(ux,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Cs.DEFAULT_ORDER="XYZ";var ka=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},gb=0,hx=new $,_o=new bi,Wi=new Bt,zc=new $,Da=new $,_b=new $,xb=new bi,fx=new $(1,0,0),dx=new $(0,1,0),px=new $(0,0,1),mx={type:"added"},yb={type:"removed"},xo={type:"childadded",child:null},Jd={type:"childremoved",child:null},jd=!0,Qd=!0,Ti=class n extends Mi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:gb++}),this.uuid=ol(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new $,t=new Cs,i=new bi,s=new $(1,1,1);function r(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Bt},normalMatrix:{value:new nt}}),this.matrix=new Bt,this.matrixWorld=new Bt,this.matrixAutoUpdate=jd,this.matrixWorldAutoUpdate=Qd,this.matrixWorldNeedsUpdate=!1,this.layers=new ka,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return _o.setFromAxisAngle(e,t),this.quaternion.multiply(_o),this}rotateOnWorldAxis(e,t){return _o.setFromAxisAngle(e,t),this.quaternion.premultiply(_o),this}rotateX(e){return this.rotateOnAxis(fx,e)}rotateY(e){return this.rotateOnAxis(dx,e)}rotateZ(e){return this.rotateOnAxis(px,e)}translateOnAxis(e,t){return hx.copy(e).applyQuaternion(this.quaternion),this.position.add(hx.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(fx,e)}translateY(e){return this.translateOnAxis(dx,e)}translateZ(e){return this.translateOnAxis(px,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Wi.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?zc.copy(e):zc.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Da.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Wi.lookAt(Da,zc,this.up):Wi.lookAt(zc,Da,this.up),this.quaternion.setFromRotationMatrix(Wi),s&&(Wi.extractRotation(s.matrixWorld),_o.setFromRotationMatrix(Wi),this.quaternion.premultiply(_o.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Ke("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(mx),xo.child=e,this.dispatchEvent(xo),xo.child=null):Ke("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(yb),Jd.child=e,this.dispatchEvent(Jd),Jd.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Wi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Wi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Wi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(mx),xo.child=e,this.dispatchEvent(xo),xo.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Da,e,_b),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Da,xb,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,i=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*i-r[8]*s,r[13]+=i-r[1]*t-r[5]*i-r[9]*s,r[14]+=s-r[2]*t-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,i)}return i}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let f=l[c];r(e.shapes,f)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),u=o(e.images),f=o(e.shapes),h=o(e.skeletons),d=o(e.animations),g=o(e.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),f.length>0&&(i.shapes=f),h.length>0&&(i.skeletons=h),d.length>0&&(i.animations=d),g.length>0&&(i.nodes=g)}return i.object=s,i;function o(a){let l=[];for(let c in a){let u=a[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return yi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),jd}static set DEFAULT_MATRIX_AUTO_UPDATE(e){yi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),jd=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return yi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Qd}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){yi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Qd=e}};Ti.DEFAULT_UP=new $(0,1,0);var xr=class extends Ti{constructor(){super(),this.isGroup=!0,this.type="Group"}},vb={type:"move"},No=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new xr,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new xr,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new $,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new $),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new xr,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new $,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new $,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let y of e.hand.values()){let m=t.getJointPose(y,i),_=this._getHandJoint(c,y);m!==null&&(_.matrix.fromArray(m.transform.matrix),_.matrix.decompose(_.position,_.quaternion,_.scale),_.matrixWorldNeedsUpdate=!0,_.jointRadius=m.radius),_.visible=m!==null}let u=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],h=u.position.distanceTo(f.position),d=.02,g=.005;c.inputState.pinching&&h>d+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&h<=d-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(vb)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new xr;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},dy={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Qn={h:0,s:0,l:0},dr={h:0,s:0,l:0};function ep(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var gt=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=bn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ut.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=ut.workingColorSpace){return this.r=e,this.g=t,this.b=i,ut.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=ut.workingColorSpace){if(e=lb(e,1),t=ht(t,0,1),i=ht(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,o=2*i-r;this.r=ep(o,r,e+1/3),this.g=ep(o,r,e),this.b=ep(o,r,e-1/3)}return ut.colorSpaceToWorking(this,s),this}setStyle(e,t=bn){function i(r){r!==void 0&&parseFloat(r)<1&&je("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:je("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);je("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=bn){let i=dy[e.toLowerCase()];return i!==void 0?this.setHex(i,t):je("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=$i(e.r),this.g=$i(e.g),this.b=$i(e.b),this}copyLinearToSRGB(e){return this.r=Co(e.r),this.g=Co(e.g),this.b=Co(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=bn){return ut.workingToColorSpace(cn.copy(this),e),Math.round(ht(cn.r*255,0,255))*65536+Math.round(ht(cn.g*255,0,255))*256+Math.round(ht(cn.b*255,0,255))}getHexString(e=bn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ut.workingColorSpace){ut.workingToColorSpace(cn.copy(this),t);let i=cn.r,s=cn.g,r=cn.b,o=Math.max(i,s,r),a=Math.min(i,s,r),l,c,u=(a+o)/2;if(a===o)l=0,c=0;else{let f=o-a;switch(c=u<=.5?f/(o+a):f/(2-o-a),o){case i:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-i)/f+2;break;case r:l=(i-s)/f+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=ut.workingColorSpace){return ut.workingToColorSpace(cn.copy(this),t),e.r=cn.r,e.g=cn.g,e.b=cn.b,e}getStyle(e=bn){ut.workingToColorSpace(cn.copy(this),e);let t=cn.r,i=cn.g,s=cn.b;return e!==bn?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(Qn),this.setHSL(Qn.h+e,Qn.s+t,Qn.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Qn),e.getHSL(dr),Qn.s===0&&(Qn.h=dr.h),dr.s===0&&(dr.h=Qn.h);let i=qd(Qn.h,dr.h,t),s=qd(Qn.s,dr.s,t),r=qd(Qn.l,dr.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},cn=new gt;gt.NAMES=dy;var wu=class extends Ti{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Cs,this.environmentIntensity=1,this.environmentRotation=new Cs,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},ei=new $,Xi=new $,tp=new $,qi=new $,yo=new $,vo=new $,gx=new $,np=new $,ip=new $,sp=new $,rp=new It,op=new It,ap=new It,Ga=class n{constructor(e=new $,t=new $,i=new $){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),ei.subVectors(e,t),s.cross(ei);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){ei.subVectors(s,t),Xi.subVectors(i,t),tp.subVectors(e,t);let o=ei.dot(ei),a=ei.dot(Xi),l=ei.dot(tp),c=Xi.dot(Xi),u=Xi.dot(tp),f=o*c-a*a;if(f===0)return r.set(0,0,0),null;let h=1/f,d=(c*l-a*u)*h,g=(o*u-a*l)*h;return r.set(1-d-g,g,d)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,qi)===null?!1:qi.x>=0&&qi.y>=0&&qi.x+qi.y<=1}static getInterpolation(e,t,i,s,r,o,a,l){return this.getBarycoord(e,t,i,s,qi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,qi.x),l.addScaledVector(o,qi.y),l.addScaledVector(a,qi.z),l)}static getInterpolatedAttribute(e,t,i,s,r,o){return rp.setScalar(0),op.setScalar(0),ap.setScalar(0),rp.fromBufferAttribute(e,t),op.fromBufferAttribute(e,i),ap.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(rp,r.x),o.addScaledVector(op,r.y),o.addScaledVector(ap,r.z),o}static isFrontFacing(e,t,i,s){return ei.subVectors(i,t),Xi.subVectors(e,t),ei.cross(Xi).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ei.subVectors(this.c,this.b),Xi.subVectors(this.a,this.b),ei.cross(Xi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,o,a;yo.subVectors(s,i),vo.subVectors(r,i),np.subVectors(e,i);let l=yo.dot(np),c=vo.dot(np);if(l<=0&&c<=0)return t.copy(i);ip.subVectors(e,s);let u=yo.dot(ip),f=vo.dot(ip);if(u>=0&&f<=u)return t.copy(s);let h=l*f-u*c;if(h<=0&&l>=0&&u<=0&&l-u>0)return o=l/(l-u),t.copy(i).addScaledVector(yo,o);sp.subVectors(e,r);let d=yo.dot(sp),g=vo.dot(sp);if(g>=0&&d<=g)return t.copy(r);let y=d*c-l*g;if(y<=0&&c>=0&&g<=0)return a=c/(c-g),t.copy(i).addScaledVector(vo,a);let m=u*g-d*f;if(m<=0&&f-u>=0&&d-g>=0)return gx.subVectors(r,s),a=(f-u)/(f-u+(d-g)),t.copy(s).addScaledVector(gx,a);let _=1/(m+y+h);return o=y*_,a=h*_,t.copy(i).addScaledVector(yo,o).addScaledVector(vo,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Is=class{constructor(e=new $(1/0,1/0,1/0),t=new $(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(ti.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(ti.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=ti.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,ti):ti.fromBufferAttribute(r,o),ti.applyMatrix4(e.matrixWorld),this.expandByPoint(ti);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),kc.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),kc.copy(i.boundingBox)),kc.applyMatrix4(e.matrixWorld),this.union(kc)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,ti),ti.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(La),Gc.subVectors(this.max,La),So.subVectors(e.a,La),Mo.subVectors(e.b,La),bo.subVectors(e.c,La),!lp(Sb,So,Mo,bo,Gc)))return!1;Es.subVectors(Mo,So),ws.subVectors(bo,Mo),pr.subVectors(So,bo);let t=[0,-Es.z,Es.y,0,-ws.z,ws.y,0,-pr.z,pr.y,Es.z,0,-Es.x,ws.z,0,-ws.x,pr.z,0,-pr.x,-Es.y,Es.x,0,-ws.y,ws.x,0,-pr.y,pr.x,0];return lp(t,So,Mo,bo,Gc)?(Hc.crossVectors(Es,ws),t=[Hc.x,Hc.y,Hc.z],lp(t,So,Mo,bo,Gc)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ti).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ti).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Yi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Yi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Yi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Yi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Yi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Yi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Yi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Yi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Yi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Yi=[new $,new $,new $,new $,new $,new $,new $,new $],ti=new $,kc=new Is,So=new $,Mo=new $,bo=new $,Es=new $,ws=new $,pr=new $,La=new $,Gc=new $,Hc=new $,mr=new $,Sb=[1,0,0,0,1,0,0,0,1];function lp(n,e,t,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){mr.fromArray(n,r);let a=s.x*Math.abs(mr.x)+s.y*Math.abs(mr.y)+s.z*Math.abs(mr.z),l=e.dot(mr),c=t.dot(mr),u=i.dot(mr);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}var Wt=new $,Wc=new ft,Mb=0,vi=class extends Mi{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Mb++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=ly,this.updateRanges=[],this.gpuType=zn,this.version=0,this._normalizationScale=e!==void 0?$p(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Wc.fromBufferAttribute(this,t),Wc.applyMatrix3(e),this.setXY(t,Wc.x,Wc.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Wt.fromBufferAttribute(this,t),Wt.applyMatrix3(e),this.setXYZ(t,Wt.x,Wt.y,Wt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Wt.fromBufferAttribute(this,t),Wt.applyMatrix4(e),this.setXYZ(t,Wt.x,Wt.y,Wt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Wt.fromBufferAttribute(this,t),Wt.applyNormalMatrix(e),this.setXYZ(t,Wt.x,Wt.y,Wt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Wt.fromBufferAttribute(this,t),Wt.transformDirection(e),this.setXYZ(t,Wt.x,Wt.y,Wt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):cb(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):ub(e,this.array)}};var Ha=class extends vi{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var Wa=class extends vi{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var Vn=class extends vi{constructor(e,t,i){super(new Float32Array(e),t,i)}},bb=new Is,Na=new $,cp=new $,Fo=class{constructor(e=new $,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):bb.setFromPoints(e).getCenter(i);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Na.subVectors(e,this.center);let t=Na.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(Na,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(cp.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Na.copy(e.center).add(cp)),this.expandByPoint(Na.copy(e.center).sub(cp))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Tb=0,On=new Bt,up=new Ti,To=new $,Cn=new Is,Fa=new Is,gi=new $,Xc=new $,qc=new $,Ps=class n extends Mi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Tb++}),this.uuid=ol(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(rb(e)?Wa:Ha)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new nt().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return On.makeRotationFromQuaternion(e),this.applyMatrix4(On),this}rotateX(e){return On.makeRotationX(e),this.applyMatrix4(On),this}rotateY(e){return On.makeRotationY(e),this.applyMatrix4(On),this}rotateZ(e){return On.makeRotationZ(e),this.applyMatrix4(On),this}translate(e,t,i){return On.makeTranslation(e,t,i),this.applyMatrix4(On),this}scale(e,t,i){return On.makeScale(e,t,i),this.applyMatrix4(On),this}lookAt(e){return up.lookAt(e),up.updateMatrix(),this.applyMatrix4(up.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(To).negate(),this.translate(To.x,To.y,To.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Vn(i,3))}else{let i=Math.min(e.length,t.count);for(let s=0;s<i;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&je("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Is);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ke("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new $(-1/0,-1/0,-1/0),new $(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];Cn.setFromBufferAttribute(r),this.morphTargetsRelative?(Xc.addVectors(this.boundingBox.min,Cn.min),qc.addVectors(this.boundingBox.max,Cn.max),this.boundingBox.expandByPoint(Xc),this.boundingBox.expandByPoint(qc)):(this.boundingBox.expandByPoint(Cn.min),this.boundingBox.expandByPoint(Cn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ke('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Fo);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ke("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new $,1/0);return}if(e){let i=this.boundingSphere.center;if(Cn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];Fa.setFromBufferAttribute(a),this.morphTargetsRelative?(Xc.addVectors(Cn.min,Fa.min),qc.addVectors(Cn.max,Fa.max),Cn.expandByPoint(Xc),Cn.expandByPoint(qc)):(Cn.expandByPoint(Fa.min),Cn.expandByPoint(Fa.max))}Cn.getCenter(i);let s=0;for(let r=0,o=e.count;r<o;r++)gi.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(gi));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)gi.fromBufferAttribute(a,c),l&&(To.fromBufferAttribute(e,c),gi.add(To)),s=Math.max(s,i.distanceToSquared(gi))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Ke('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Ke("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==i.count)&&(o=new vi(new Float32Array(4*i.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(i.count);for(let P=0;P<i.count;P++)a[P]=new $,l[P]=new $;let u=new $,f=new $,h=new $,d=new ft,g=new ft,y=new ft,m=new $,_=new $;function T(P,R,N){c[P]=c[R]=c[N]=1,u.fromBufferAttribute(i,P),f.fromBufferAttribute(i,R),h.fromBufferAttribute(i,N),d.fromBufferAttribute(r,P),g.fromBufferAttribute(r,R),y.fromBufferAttribute(r,N),f.sub(u),h.sub(u),g.sub(d),y.sub(d);let U=1/(g.x*y.y-y.x*g.y);isFinite(U)&&(m.copy(f).multiplyScalar(y.y).addScaledVector(h,-g.y).multiplyScalar(U),_.copy(h).multiplyScalar(g.x).addScaledVector(f,-y.x).multiplyScalar(U),a[P].add(m),a[R].add(m),a[N].add(m),l[P].add(_),l[R].add(_),l[N].add(_))}let w=this.groups;w.length===0&&(w=[{start:0,count:e.count}]);for(let P=0,R=w.length;P<R;++P){let N=w[P],U=N.start,D=N.count;for(let B=U,V=Math.min(e.count,U+D);B<V;B+=3)T(e.getX(B+0),e.getX(B+1),e.getX(B+2))}let A=new $,E=new $,b=new $,p=new $;function S(P){b.fromBufferAttribute(s,P),p.copy(b);let R=a[P];A.copy(R),A.sub(b.multiplyScalar(b.dot(R))).normalize(),A.lengthSq()===0&&(Math.abs(p.x)<.9?A.set(1,0,0):A.set(0,1,0),A.crossVectors(p,A).normalize()),E.crossVectors(p,R);let U=E.dot(l[P])<0?-1:1;o.setXYZW(P,A.x,A.y,A.z,U)}for(let P=0,R=i.count;P<R;++P)c[P]&&S(P);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new vi(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let h=0,d=i.count;h<d;h++)i.setXYZ(h,0,0,0);let s=new $,r=new $,o=new $,a=new $,l=new $,c=new $,u=new $,f=new $;if(e)for(let h=0,d=e.count;h<d;h+=3){let g=e.getX(h+0),y=e.getX(h+1),m=e.getX(h+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,y),o.fromBufferAttribute(t,m),u.subVectors(o,r),f.subVectors(s,r),u.cross(f),a.fromBufferAttribute(i,g),l.fromBufferAttribute(i,y),c.fromBufferAttribute(i,m),a.add(u),l.add(u),c.add(u),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(y,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let h=0,d=t.count;h<d;h+=3)s.fromBufferAttribute(t,h+0),r.fromBufferAttribute(t,h+1),o.fromBufferAttribute(t,h+2),u.subVectors(o,r),f.subVectors(s,r),u.cross(f),i.setXYZ(h+0,u.x,u.y,u.z),i.setXYZ(h+1,u.x,u.y,u.z),i.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)gi.fromBufferAttribute(e,t),gi.normalize(),e.setXYZ(t,gi.x,gi.y,gi.z)}toNonIndexed(){function e(a,l){let c=a.array,u=a.itemSize,f=a.normalized,h=new c.constructor(l.length*u),d=0,g=0;for(let y=0,m=l.length;y<m;y++){a.isInterleavedBufferAttribute?d=l[y]*a.data.stride+a.offset:d=l[y]*u;for(let _=0;_<u;_++)h[g++]=c[d++]}return new vi(h,u,f)}if(this.index===null)return je("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=e(l,i);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let u=0,f=c.length;u<f;u++){let h=c[u],d=e(h,i);l.push(d)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let f=0,h=c.length;f<h;f++){let d=c[f];u.push(d.toJSON(e.data))}u.length>0&&(s[l]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let s=e.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(t))}let r=e.morphAttributes;for(let c in r){let u=[],f=r[c];for(let h=0,d=f.length;h<d;h++)u.push(f[h].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,u=o.length;c<u;c++){let f=o[c];this.addGroup(f.start,f.count,f.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var hp=new $,Ab=new $,Eb=new nt,ni=class{constructor(e=new $(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=hp.subVectors(i,t).cross(Ab.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let s=e.delta(hp),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/r;return i===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(s,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||Eb.getNormalMatrix(e),s=this.coplanarPoint(hp).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},wb=0,yr=class extends Mi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:wb++}),this.uuid=ol(),this.name="",this.type="Material",this.blending=ko,this.side=Fs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Tp,this.blendDst=Ap,this.blendEquation=Mr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new gt(0,0,0),this.blendAlpha=0,this.depthFunc=Io,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ny,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=hu,this.stencilZFail=hu,this.stencilZPass=hu,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){je(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){je(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new gt().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new ni().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new ft().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ft().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var Zi=new $,fp=new $,Yc=new $,Zc=new $,Ru=class{constructor(e=new $,t=new $(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Zi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Zi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Zi.copy(this.origin).addScaledVector(this.direction,t),Zi.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){fp.copy(e).add(t).multiplyScalar(.5),Yc.copy(t).sub(e).normalize(),Zc.copy(this.origin).sub(fp);let r=e.distanceTo(t)*.5,o=-this.direction.dot(Yc),a=Zc.dot(this.direction),l=-Zc.dot(Yc),c=Zc.lengthSq(),u=Math.abs(1-o*o),f,h,d,g;if(u>0)if(f=o*l-a,h=o*a-l,g=r*u,f>=0)if(h>=-g)if(h<=g){let y=1/u;f*=y,h*=y,d=f*(f+o*h+2*a)+h*(o*f+h+2*l)+c}else h=r,f=Math.max(0,-(o*h+a)),d=-f*f+h*(h+2*l)+c;else h=-r,f=Math.max(0,-(o*h+a)),d=-f*f+h*(h+2*l)+c;else h<=-g?(f=Math.max(0,-(-o*r+a)),h=f>0?-r:Math.min(Math.max(-r,-l),r),d=-f*f+h*(h+2*l)+c):h<=g?(f=0,h=Math.min(Math.max(-r,-l),r),d=h*(h+2*l)+c):(f=Math.max(0,-(o*r+a)),h=f>0?r:Math.min(Math.max(-r,-l),r),d=-f*f+h*(h+2*l)+c);else h=o>0?-r:r,f=Math.max(0,-(o*h+a)),d=-f*f+h*(h+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(fp).addScaledVector(Yc,h),d}intersectSphere(e,t){if(e.radius<0)return null;Zi.subVectors(e.center,this.origin);let i=Zi.dot(this.direction),s=Zi.dot(Zi)-i*i,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,o,a,l,c=1/this.direction.x,u=1/this.direction.y,f=1/this.direction.z,h=this.origin;return c>=0?(i=(e.min.x-h.x)*c,s=(e.max.x-h.x)*c):(i=(e.max.x-h.x)*c,s=(e.min.x-h.x)*c),u>=0?(r=(e.min.y-h.y)*u,o=(e.max.y-h.y)*u):(r=(e.max.y-h.y)*u,o=(e.min.y-h.y)*u),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),f>=0?(a=(e.min.z-h.z)*f,l=(e.max.z-h.z)*f):(a=(e.max.z-h.z)*f,l=(e.min.z-h.z)*f),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,Zi)!==null}intersectTriangle(e,t,i,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,u=a.z,f=e.x-o.x,h=e.y-o.y,d=e.z-o.z,g=t.x-o.x,y=t.y-o.y,m=t.z-o.z,_=i.x-o.x,T=i.y-o.y,w=i.z-o.z,A=Math.abs(l),E=Math.abs(c),b=Math.abs(u),p,S,P,R,N,U,D,B,V,J,O,te;if(A>=E&&A>=b?(P=l,U=f,V=g,te=_,l>=0?(p=c,S=u,R=h,N=d,D=y,B=m,J=T,O=w):(p=u,S=c,R=d,N=h,D=m,B=y,J=w,O=T)):E>=b?(P=c,U=h,V=y,te=T,c>=0?(p=u,S=l,R=d,N=f,D=m,B=g,J=w,O=_):(p=l,S=u,R=f,N=d,D=g,B=m,J=_,O=w)):(P=u,U=d,V=m,te=w,u>=0?(p=l,S=c,R=f,N=h,D=g,B=y,J=_,O=T):(p=c,S=l,R=h,N=f,D=y,B=g,J=T,O=_)),P===0)return null;let G=p/P,X=S/P,ue=1/P,ve=R-G*U,fe=N-X*U,q=D-G*V,se=B-X*V,W=J-G*te,K=O-X*te,H=W*se-K*q,re=ve*K-fe*W,Ve=q*fe-se*ve;if(s){if(H<0||re<0||Ve<0)return null}else if((H<0||re<0||Ve<0)&&(H>0||re>0||Ve>0))return null;let ae=H+re+Ve;if(ae===0)return null;let Re=ue*(H*U+re*V+Ve*te);return(ae>0?Re<0:Re>0)?null:this.at(Re/ae,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Cu=class extends yr{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new gt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Cs,this.combine=Ep,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},_x=new Bt,gr=new Ru,$c=new Fo,xx=new $,Kc=new $,Jc=new $,jc=new $,yx=new $,vx=new $,Sx=new $,Qc=new ft,eu=new ft,tu=new ft,dp=new It,nu=new It,Mx=new $,iu=new $,ii=class extends Ti{constructor(e=new Ps,t=new Cu){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,i){let s=this.geometry,r=s.attributes[e],o=s.morphAttributes[e],a=s.morphTargetsRelative;i.fromBufferAttribute(r,t);let l=this.morphTargetInfluences;if(o&&l){nu.setScalar(0);for(let c=0,u=o.length;c<u;c++){let f=l[c];f!==0&&(dp.fromBufferAttribute(o[c],t),a?nu.addScaledVector(dp,f):nu.addScaledVector(dp.sub(i),f))}i.add(nu)}return i}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),$c.copy(i.boundingSphere),$c.applyMatrix4(r),gr.copy(e.ray).recast(e.near),!($c.containsPoint(gr.origin)===!1&&(gr.intersectSphere($c,xx)===null||gr.origin.distanceToSquared(xx)>(e.far-e.near)**2))&&(_x.copy(r).invert(),gr.copy(e.ray).applyMatrix4(_x),!(i.boundingBox!==null&&gr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,gr)))}_computeIntersections(e,t,i){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,f=r.attributes.normal,h=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,y=h.length;g<y;g++){let m=h[g],_=o[m.materialIndex],T=Math.max(m.start,d.start),w=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let A=T,E=w;A<E;A+=3){let b=a.getX(A),p=a.getX(A+1),S=a.getX(A+2);s=su(this,_,e,i,c,u,f,b,p,S),s&&(s.faceIndex=Math.floor(A/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,d.start),y=Math.min(a.count,d.start+d.count);for(let m=g,_=y;m<_;m+=3){let T=a.getX(m),w=a.getX(m+1),A=a.getX(m+2);s=su(this,o,e,i,c,u,f,T,w,A),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,y=h.length;g<y;g++){let m=h[g],_=o[m.materialIndex],T=Math.max(m.start,d.start),w=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let A=T,E=w;A<E;A+=3){let b=A,p=A+1,S=A+2;s=su(this,_,e,i,c,u,f,b,p,S),s&&(s.faceIndex=Math.floor(A/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,d.start),y=Math.min(l.count,d.start+d.count);for(let m=g,_=y;m<_;m+=3){let T=m,w=m+1,A=m+2;s=su(this,o,e,i,c,u,f,T,w,A),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function Rb(n,e,t,i,s,r,o,a){let l;if(e.side===vn?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,e.side===Fs,a),l===null)return null;iu.copy(a),iu.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(iu);return c<t.near||c>t.far?null:{distance:c,point:iu.clone(),object:n}}function su(n,e,t,i,s,r,o,a,l,c){n.getVertexAttribute("position",a,Kc),n.getVertexAttribute("position",l,Jc),n.getVertexAttribute("position",c,jc);let u=Rb(n,e,t,i,Kc,Jc,jc,Mx);if(u){let f=new $;Ga.getBarycoord(Mx,Kc,Jc,jc,f),s&&(n.getVertexAttribute("uv",a,Qc),n.getVertexAttribute("uv",l,eu),n.getVertexAttribute("uv",c,tu),u.uv=new ft().addScaledVector(Qc,f.x).addScaledVector(eu,f.y).addScaledVector(tu,f.z)),r&&(n.getVertexAttribute("uv1",a,Qc),n.getVertexAttribute("uv1",l,eu),n.getVertexAttribute("uv1",c,tu),u.uv1=new ft().addScaledVector(Qc,f.x).addScaledVector(eu,f.y).addScaledVector(tu,f.z)),o&&(n.getVertexAttribute("normal",a,yx),n.getVertexAttribute("normal",l,vx),n.getVertexAttribute("normal",c,Sx),u.normal=new $().addScaledVector(yx,f.x).addScaledVector(vx,f.y).addScaledVector(Sx,f.z),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let h={a,b:l,c,normal:new $,materialIndex:0};Ga.getNormal(Kc,Jc,jc,h.normal),u.face=h,u.barycoord=f}return u}var Iu=class extends yn{constructor(e=null,t=1,i=1,s,r,o,a,l,c=Lt,u=Lt,f,h){super(null,o,a,l,c,u,s,r,f,h),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var _r=new Fo,Cb=new ft(.5,.5),ru=new $,vr=class{constructor(e=new ni,t=new ni,i=new ni,s=new ni,r=new ni,o=new ni){this.planes=[e,t,i,s,r,o]}set(e,t,i,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Bn,i=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],l=r[2],c=r[3],u=r[4],f=r[5],h=r[6],d=r[7],g=r[8],y=r[9],m=r[10],_=r[11],T=r[12],w=r[13],A=r[14],E=r[15];if(s[0].setComponents(c-o,d-u,_-g,E-T).normalize(),s[1].setComponents(c+o,d+u,_+g,E+T).normalize(),s[2].setComponents(c+a,d+f,_+y,E+w).normalize(),s[3].setComponents(c-a,d-f,_-y,E-w).normalize(),i)s[4].setComponents(l,h,m,A).normalize(),s[5].setComponents(c-l,d-h,_-m,E-A).normalize();else if(s[4].setComponents(c-l,d-h,_-m,E-A).normalize(),t===Bn)s[5].setComponents(c+l,d+h,_+m,E+A).normalize();else if(t===Va)s[5].setComponents(l,h,m,A).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),_r.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),_r.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(_r)}intersectsSprite(e){_r.center.set(0,0,0);let t=Cb.distanceTo(e.center);return _r.radius=.7071067811865476+t,_r.applyMatrix4(e.matrixWorld),this.intersectsSphere(_r)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(ru.x=s.normal.x>0?e.max.x:e.min.x,ru.y=s.normal.y>0?e.max.y:e.min.y,ru.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(ru)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},bx=new Bt,Pu=class n{constructor(){this.coordinateSystem=Bn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,i=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];bx.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new vr),i[s].setFromProjectionMatrix(bx,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,i=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new vr),t[s].copy(i[s]);return this._count=e._count,this}clone(){return new n().copy(this)}};var Xa=class extends yn{constructor(e=[],t=Ji,i,s,r,o,a,l,c,u){super(e,t,i,s,r,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}};var Ki=class extends yn{constructor(e,t,i=ri,s,r,o,a=Lt,l=Lt,c,u=Si,f=1){if(u!==Si&&u!==wi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:e,height:t,depth:f};super(h,s,r,o,a,l,u,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Lo(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},qa=class extends Ki{constructor(e,t=ri,i=Ji,s,r,o=Lt,a=Lt,l,c=Si){let u={width:e,height:e,depth:1},f=[u,u,u,u,u,u];super(e,e,t,i,s,r,o,a,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Ya=class extends yn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Uo=class n extends Ps{constructor(e=1,t=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],u=[],f=[],h=0,d=0;g("z","y","x",-1,-1,i,t,e,o,r,0),g("z","y","x",1,-1,i,t,-e,o,r,1),g("x","z","y",1,1,e,i,t,s,o,2),g("x","z","y",1,-1,e,i,-t,s,o,3),g("x","y","z",1,-1,e,t,i,s,r,4),g("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new Vn(c,3)),this.setAttribute("normal",new Vn(u,3)),this.setAttribute("uv",new Vn(f,2));function g(y,m,_,T,w,A,E,b,p,S,P){let R=A/p,N=E/S,U=A/2,D=E/2,B=b/2,V=p+1,J=S+1,O=0,te=0,G=new $;for(let X=0;X<J;X++){let ue=X*N-D;for(let ve=0;ve<V;ve++){let fe=ve*R-U;G[y]=fe*T,G[m]=ue*w,G[_]=B,c.push(G.x,G.y,G.z),G[y]=0,G[m]=0,G[_]=b>0?1:-1,u.push(G.x,G.y,G.z),f.push(ve/p),f.push(1-X/S),O+=1}}for(let X=0;X<S;X++)for(let ue=0;ue<p;ue++){let ve=h+ue+V*X,fe=h+ue+V*(X+1),q=h+(ue+1)+V*(X+1),se=h+(ue+1)+V*X;l.push(ve,fe,se),l.push(fe,q,se),te+=6}a.addGroup(d,te,P),d+=te,h+=O}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var Oo=class n extends Ps{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(i),l=Math.floor(s),c=a+1,u=l+1,f=e/a,h=t/l,d=[],g=[],y=[],m=[];for(let _=0;_<u;_++){let T=_*h-o;for(let w=0;w<c;w++){let A=w*f-r;g.push(A,-T,0),y.push(0,0,1),m.push(w/a),m.push(1-_/l)}}for(let _=0;_<l;_++)for(let T=0;T<a;T++){let w=T+c*_,A=T+c*(_+1),E=T+1+c*(_+1),b=T+1+c*_;d.push(w,A,b),d.push(A,E,b)}this.setIndex(d),this.setAttribute("position",new Vn(g,3)),this.setAttribute("normal",new Vn(y,3)),this.setAttribute("uv",new Vn(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}};function Ar(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];if(Tx(s))s.isRenderTargetTexture?(je("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone();else if(Array.isArray(s))if(Tx(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();e[t][i]=r}else e[t][i]=s.slice();else e[t][i]=s}}return e}function hn(n){let e={};for(let t=0;t<n.length;t++){let i=Ar(n[t]);for(let s in i)e[s]=i[s]}return e}function Tx(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function Ib(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Kp(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ut.workingColorSpace}var py={clone:Ar,merge:hn},Pb=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Db=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,si=class extends yr{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Pb,this.fragmentShader=Db,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ar(e.uniforms),this.uniformsGroups=Ib(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let s=e.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=t[s.value]||null;break;case"c":this.uniforms[i].value=new gt().setHex(s.value);break;case"v2":this.uniforms[i].value=new ft().fromArray(s.value);break;case"v3":this.uniforms[i].value=new $().fromArray(s.value);break;case"v4":this.uniforms[i].value=new It().fromArray(s.value);break;case"m3":this.uniforms[i].value=new nt().fromArray(s.value);break;case"m4":this.uniforms[i].value=new Bt().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Du=class extends si{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var Lu=class extends yr{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=ey,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Nu=class extends yr{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Ao(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function ou(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var Ds=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];e:{t:{let o;n:{i:if(!(e<s)){for(let a=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=t[++i],e<s)break t}o=t.length;break n}if(!(e>=r)){let a=t[1];e<a&&(i=2,r=a);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=t[--i-1],e>=r)break t}o=i,i=0;break n}break e}for(;i<o;){let a=i+o>>>1;e<t[a]?o=a:i=a+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=i[r+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Fu=class extends Ds{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:mp,endingEnd:mp}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case gp:r=e,a=2*t-i;break;case _p:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case gp:o=e,l=2*i-t;break;case _p:o=1,l=i+s[1]-s[0];break;default:o=e-1,l=t}let c=(i-t)*.5,u=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-i),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=this._offsetPrev,f=this._offsetNext,h=this._weightPrev,d=this._weightNext,g=(i-t)/(s-t),y=g*g,m=y*g,_=-h*m+2*h*y-h*g,T=(1+h)*m+(-1.5-2*h)*y+(-.5+h)*g+1,w=(-1-d)*m+(1.5+d)*y+.5*g,A=d*m-d*y;for(let E=0;E!==a;++E)r[E]=_*o[u+E]+T*o[c+E]+w*o[l+E]+A*o[f+E];return r}},Uu=class extends Ds{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=(i-t)/(s-t),f=1-u;for(let h=0;h!==a;++h)r[h]=o[c+h]*f+o[l+h]*u;return r}},Ou=class extends Ds{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Bu=class extends Ds{interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=this.inTangents,f=this.outTangents;if(!u||!f){let g=(i-t)/(s-t),y=1-g;for(let m=0;m!==a;++m)r[m]=o[c+m]*y+o[l+m]*g;return r}let h=a*2,d=e-1;for(let g=0;g!==a;++g){let y=o[c+g],m=o[l+g],_=d*h+g*2,T=f[_],w=f[_+1],A=e*h+g*2,E=u[A],b=u[A+1],p=Nb(i,t,T,E,s);r[g]=my(p,y,w,b,m)}return r}};function my(n,e,t,i,s){let r=1-n;return r*r*r*e+3*r*r*n*t+3*r*n*n*i+n*n*n*s}function Lb(n,e,t,i,s){let r=1-n;return 3*r*r*(t-e)+6*r*n*(i-t)+3*n*n*(s-i)}function Nb(n,e,t,i,s){let r=(n-e)/(s-e);for(let o=0;o<8;o++){let a=my(r,e,t,i,s)-n;if(Math.abs(a)<1e-10)break;let l=Lb(r,e,t,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var Dn=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ao(t,this.TimeBufferType),this.values=Ao(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:Ao(e.times,Array),values:Ao(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s),ou(e.settings)&&(i.settings={inTangents:Ao(e.settings.inTangents,Array),outTangents:Ao(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Ou(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Uu(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Fu(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Bu(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Ua:t=this.InterpolantFactoryMethodDiscrete;break;case Mu:t=this.InterpolantFactoryMethodLinear;break;case uu:t=this.InterpolantFactoryMethodSmooth;break;case pp:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return je("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ua;case this.InterpolantFactoryMethodLinear:return Mu;case this.InterpolantFactoryMethodSmooth:return uu;case this.InterpolantFactoryMethodBezier:return pp}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e;ou(this.settings)&&(Ax(this.settings.inTangents,e),Ax(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e;ou(this.settings)&&(Ex(this.settings.inTangents,e),Ex(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<e;)++r;for(;o!==-1&&i[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Ke("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(Ke("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){Ke("KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){Ke("KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&ab(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){Ke("KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===uu,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],u=e[a+1];if(c!==u&&(a!==1||c!==e[0]))if(s)l=!0;else{let f=a*i,h=f-i,d=f+i;for(let g=0;g!==i;++g){let y=t[f+g];if(y!==t[h+g]||y!==t[d+g]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let f=a*i,h=o*i;for(let d=0;d!==i;++d)t[h+d]=t[f+d]}++o}}if(r>0){e[o]=e[r];for(let a=r*i,l=o*i,c=0;c!==i;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,ou(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Ax(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]+=e}function Ex(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]*=e}Dn.prototype.ValueTypeName="";Dn.prototype.TimeBufferType=Float32Array;Dn.prototype.ValueBufferType=Float32Array;Dn.prototype.DefaultInterpolation=Mu;var Ls=class extends Dn{constructor(e,t,i){super(e,t,i)}};Ls.prototype.ValueTypeName="bool";Ls.prototype.ValueBufferType=Array;Ls.prototype.DefaultInterpolation=Ua;Ls.prototype.InterpolantFactoryMethodLinear=void 0;Ls.prototype.InterpolantFactoryMethodSmooth=void 0;var Vu=class extends Dn{constructor(e,t,i,s){super(e,t,i,s)}};Vu.prototype.ValueTypeName="color";var zu=class extends Dn{constructor(e,t,i,s){super(e,t,i,s)}};zu.prototype.ValueTypeName="number";var ku=class extends Ds{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-t)/(s-t),c=e*a;for(let u=c+a;c!==u;c+=4)bi.slerpFlat(r,0,o,c-a,o,c,l);return r}},Za=class extends Dn{constructor(e,t,i,s){super(e,t,i,s)}InterpolantFactoryMethodLinear(e){return new ku(this.times,this.values,this.getValueSize(),e)}};Za.prototype.ValueTypeName="quaternion";Za.prototype.InterpolantFactoryMethodSmooth=void 0;var Ns=class extends Dn{constructor(e,t,i){super(e,t,i)}};Ns.prototype.ValueTypeName="string";Ns.prototype.ValueBufferType=Array;Ns.prototype.DefaultInterpolation=Ua;Ns.prototype.InterpolantFactoryMethodLinear=void 0;Ns.prototype.InterpolantFactoryMethodSmooth=void 0;var Gu=class extends Dn{constructor(e,t,i,s){super(e,t,i,s)}};Gu.prototype.ValueTypeName="vector";var fu={enabled:!1,files:{},add:function(n,e){this.enabled!==!1&&(wx(n)||(this.files[n]=e))},get:function(n){if(this.enabled!==!1&&!wx(n))return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}};function wx(n){try{let e=n.slice(n.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var Hu=class{constructor(e,t,i){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,f){return c.push(u,f),this},this.removeHandler=function(u){let f=c.indexOf(u);return f!==-1&&c.splice(f,2),this},this.getHandler=function(u){for(let f=0,h=c.length;f<h;f+=2){let d=c[f],g=c[f+1];if(d.global&&(d.lastIndex=0),d.test(u))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},gy=new Hu,Bo=class{constructor(e){this.manager=e!==void 0?e:gy,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Bo.DEFAULT_MATERIAL_NAME="__DEFAULT";var Eo=new WeakMap,Wu=class extends Bo{constructor(e){super(e)}load(e,t,i,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=fu.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let f=Eo.get(o);f===void 0&&(f=[],Eo.set(o,f)),f.push({onLoad:t,onError:s})}return o}let a=Po("img");function l(){u(),t&&t(this);let f=Eo.get(this)||[];for(let h=0;h<f.length;h++){let d=f[h];d.onLoad&&d.onLoad(this)}Eo.delete(this),r.manager.itemEnd(e)}function c(f){u(),s&&s(f),fu.remove(`image:${e}`);let h=Eo.get(this)||[];for(let d=0;d<h.length;d++){let g=h[d];g.onError&&g.onError(f)}Eo.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function u(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),fu.add(`image:${e}`,a),r.manager.itemStart(e),a.fetchPriority=this.priority,a.src=e,a}};var Xu=class extends Bo{constructor(e){super(e)}load(e,t,i,s){let r=new yn,o=new Wu(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},i,s),r}};var au=new $,lu=new bi,_i=new $,$a=class extends Ti{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Bt,this.projectionMatrix=new Bt,this.projectionMatrixInverse=new Bt,this.coordinateSystem=Bn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(au,lu,_i),_i.x===1&&_i.y===1&&_i.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(au,lu,_i.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){let s=super.updateWorldMatrix(e,t,i);return this.matrixWorld.decompose(au,lu,_i),_i.x===1&&_i.y===1&&_i.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(au,lu,_i.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Rs=new $,Rx=new ft,Cx=new ft,In=class extends $a{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=bu*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Xd*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return bu*2*Math.atan(Math.tan(Xd*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Rs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Rs.x,Rs.y).multiplyScalar(-e/Rs.z),Rs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Rs.x,Rs.y).multiplyScalar(-e/Rs.z)}getViewSize(e,t){return this.getViewBounds(e,Rx,Cx),t.subVectors(Cx,Rx)}setViewOffset(e,t,i,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Xd*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*i/c,s*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var Ka=class extends $a{constructor(e=-1,t=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,o=i+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};var wo=-90,Ro=1,Vo=class extends Ti{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new In(wo,Ro,e,t);s.layers=this.layers,this.add(s);let r=new In(wo,Ro,e,t);r.layers=this.layers,this.add(r);let o=new In(wo,Ro,e,t);o.layers=this.layers,this.add(o);let a=new In(wo,Ro,e,t);a.layers=this.layers,this.add(a);let l=new In(wo,Ro,e,t);l.layers=this.layers,this.add(l);let c=new In(wo,Ro,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===Bn)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Va)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,u]=this.children,f=e.getRenderTarget(),h=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let y=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(i,0,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(i,1,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,2,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,3,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,4,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),i.texture.mipmapsAutoUpdate=y,e.setRenderTarget(i,5,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(f,h,d),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},qu=class extends In{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var Jp="\\[\\]\\.:\\/",Fb=new RegExp("["+Jp+"]","g"),jp="[^"+Jp+"]",Ub="[^"+Jp.replace("\\.","")+"]",Ob=/((?:WC+[\/:])*)/.source.replace("WC",jp),Bb=/(WCOD+)?/.source.replace("WCOD",Ub),Vb=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",jp),zb=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",jp),kb=new RegExp("^"+Ob+Bb+Vb+zb+"$"),Gb=["material","materials","bones","map"],cu=["__proto__","constructor","prototype"],xp=class{constructor(e,t,i){let s=i||Ct.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},Ct=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Fb,"")}static parseTrackName(e){let t=kb.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);Gb.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=i(a.children);if(l)return l}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){je("PropertyBinding: No target node found for track: "+this.path+".");return}if(cu.includes(i)||cu.includes(t.objectIndex)||cu.includes(s)||cu.includes(r)){Ke("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){Ke("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Ke("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Ke("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Ke("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Ke("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){Ke("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){Ke("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;Ke("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){Ke("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Ke("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(o[r]===void 0){Ke("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ct.Composite=xp;Ct.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ct.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ct.prototype.GetterByBindingType=[Ct.prototype._getValue_direct,Ct.prototype._getValue_array,Ct.prototype._getValue_arrayElement,Ct.prototype._getValue_toArray];Ct.prototype.SetterByBindingTypeAndVersioning=[[Ct.prototype._setValue_direct,Ct.prototype._setValue_direct_setNeedsUpdate,Ct.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ct.prototype._setValue_array,Ct.prototype._setValue_array_setNeedsUpdate,Ct.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ct.prototype._setValue_arrayElement,Ct.prototype._setValue_arrayElement_setNeedsUpdate,Ct.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ct.prototype._setValue_fromArray,Ct.prototype._setValue_fromArray_setNeedsUpdate,Ct.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var qB=new Float32Array(1);var yp=class{static{this.prototype.isMatrix2=!0}constructor(e,t,i,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=i,r[3]=s,this}};function Qp(n,e,t,i){let s=Hb(i);switch(t){case zp:return n*e;case Gp:return n*e/s.components*s.byteLength;case Ju:return n*e/s.components*s.byteLength;case Os:return n*e*2/s.components*s.byteLength;case ju:return n*e*2/s.components*s.byteLength;case kp:return n*e*3/s.components*s.byteLength;case ai:return n*e*4/s.components*s.byteLength;case Qu:return n*e*4/s.components*s.byteLength;case el:case tl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case nl:case il:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case th:case ih:return Math.max(n,16)*Math.max(e,8)/4;case eh:case nh:return Math.max(n,8)*Math.max(e,8)/2;case sh:case rh:case ah:case lh:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case oh:case sl:case ch:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case uh:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case hh:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case fh:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case dh:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case ph:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case mh:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case gh:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case _h:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case xh:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case yh:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case vh:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Sh:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Mh:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case bh:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Th:case Ah:case Eh:return Math.ceil(n/4)*Math.ceil(e/4)*16;case wh:case Rh:return Math.ceil(n/4)*Math.ceil(e/4)*8;case rl:case Ch:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Hb(n){switch(n){case Ln:case Up:return{byteLength:1,components:1};case Go:case Op:case oi:return{byteLength:2,components:1};case $u:case Ku:return{byteLength:2,components:4};case ri:case Zu:case zn:return{byteLength:4,components:1};case Bp:case Vp:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?je("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function By(){let n=null,e=!1,t=null,i=null;function s(r,o){i=n.requestAnimationFrame(s),t(r,o)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function Xb(n){let e=new WeakMap;function t(l,c){let u=l.array,f=l.usage,h=u.byteLength,d=n.createBuffer();n.bindBuffer(c,d),n.bufferData(c,u,f),l.onUploadCallback();let g;if(u instanceof Float32Array)g=n.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)g=n.HALF_FLOAT;else if(u instanceof Uint16Array)g=n.UNSIGNED_SHORT;else if(u instanceof Int16Array)g=n.SHORT;else if(u instanceof Uint32Array)g=n.UNSIGNED_INT;else if(u instanceof Int32Array)g=n.INT;else if(u instanceof Int8Array)g=n.BYTE;else if(u instanceof Uint8Array)g=n.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)g=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:d,type:g,bytesPerElement:u.BYTES_PER_ELEMENT,version:l.version,size:h}}function i(l,c,u){let f=c.array,h=c.updateRanges;if(n.bindBuffer(u,l),h.length===0)n.bufferSubData(u,0,f);else{h.sort(s);let d=0;for(let g=1;g<h.length;g++){let y=h[d],m=h[g];m.start<=y.start+y.count+1?y.count=Math.max(y.count,m.start+m.count-y.start):(++d,h[d]=m)}h.length=d+1;for(let g=0,y=h.length;g<y;g++){let m=h[g];n.bufferSubData(u,m.start*f.BYTES_PER_ELEMENT,f,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function o(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=e.get(l);c&&(n.deleteBuffer(c.buffer),e.delete(l))}function a(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let f=e.get(l);(!f||f.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let u=e.get(l);if(u===void 0)e.set(l,t(l,c));else if(u.version<l.version){if(u.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(u.buffer,l,c),u.version=l.version}}return{get:r,remove:o,update:a}}var qb=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Yb=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,Zb=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,$b=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Kb=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Jb=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,jb=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,Qb=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,eT=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,tT=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,nT=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,iT=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,sT=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,rT=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,oT=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,aT=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,lT=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,cT=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,uT=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,hT=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,fT=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,dT=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,pT=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,mT=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,gT=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,_T=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,xT=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,yT=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,vT=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,ST="gl_FragColor = linearToOutputTexel( gl_FragColor );",MT=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,bT=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,TT=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,AT=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,ET=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,wT=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,RT=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,CT=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,IT=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,PT=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,DT=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,LT=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,NT=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,FT=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,UT=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,OT=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,BT=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,VT=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,zT=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,kT=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,GT=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,HT=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,WT=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,XT=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,qT=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,YT=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,ZT=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,$T=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,KT=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,JT=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,jT=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,QT=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,eA=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,tA=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,nA=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,iA=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,sA=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,rA=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,oA=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,aA=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,lA=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,cA=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,uA=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,hA=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,fA=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,dA=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,pA=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,mA=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,gA=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,_A=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,xA=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,yA=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,vA=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,SA=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,MA=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,bA=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,TA=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,AA=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,EA=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,wA=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,RA=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,CA=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,IA=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,PA=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,DA=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,LA=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,NA=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,FA=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,UA=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,OA=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,BA=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,VA=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,zA=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,kA=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,GA=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,HA=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,WA=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,XA=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,qA=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,YA=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ZA=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,$A=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,KA=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,JA=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,jA=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,QA=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,eE=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,tE=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,nE=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,iE=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,sE=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,rE=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,oE=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,aE=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,lE=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,cE=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,uE=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,hE=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,fE=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,dE=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,pE=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,mE=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,gE=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,_E=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,xE=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,yE=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,vE=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,SE=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,ME=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,bE=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,TE=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,rt={alphahash_fragment:qb,alphahash_pars_fragment:Yb,alphamap_fragment:Zb,alphamap_pars_fragment:$b,alphatest_fragment:Kb,alphatest_pars_fragment:Jb,aomap_fragment:jb,aomap_pars_fragment:Qb,batching_pars_vertex:eT,batching_vertex:tT,begin_vertex:nT,beginnormal_vertex:iT,bsdfs:sT,iridescence_fragment:rT,bumpmap_pars_fragment:oT,clipping_planes_fragment:aT,clipping_planes_pars_fragment:lT,clipping_planes_pars_vertex:cT,clipping_planes_vertex:uT,color_fragment:hT,color_pars_fragment:fT,color_pars_vertex:dT,color_vertex:pT,common:mT,defaultnormal_vertex:gT,displacementmap_pars_vertex:_T,displacementmap_vertex:xT,emissivemap_fragment:yT,emissivemap_pars_fragment:vT,colorspace_fragment:ST,colorspace_pars_fragment:MT,envmap_fragment:bT,envmap_common_pars_fragment:TT,envmap_pars_fragment:AT,envmap_pars_vertex:ET,envmap_physical_pars_fragment:OT,envmap_vertex:wT,fog_vertex:RT,fog_pars_vertex:CT,fog_fragment:IT,fog_pars_fragment:PT,gradientmap_pars_fragment:DT,lightmap_pars_fragment:LT,lights_lambert_fragment:NT,lights_lambert_pars_fragment:FT,lights_pars_begin:UT,lights_toon_fragment:BT,lights_toon_pars_fragment:VT,lights_phong_fragment:zT,lights_phong_pars_fragment:kT,lights_physical_fragment:GT,lights_physical_pars_fragment:HT,lights_fragment_begin:WT,lights_fragment_maps:XT,lights_fragment_end:qT,lightprobes_pars_fragment:YT,logdepthbuf_fragment:ZT,logdepthbuf_pars_fragment:$T,logdepthbuf_pars_vertex:KT,logdepthbuf_vertex:JT,map_fragment:jT,map_pars_fragment:QT,map_particle_fragment:eA,map_particle_pars_fragment:tA,metalnessmap_fragment:nA,metalnessmap_pars_fragment:iA,morphinstance_vertex:sA,morphcolor_vertex:rA,morphnormal_vertex:oA,morphtarget_pars_vertex:aA,morphtarget_vertex:lA,normal_fragment_begin:cA,normal_fragment_maps:uA,normal_pars_fragment:hA,normal_pars_vertex:fA,normal_vertex:dA,normalmap_pars_fragment:pA,clearcoat_normal_fragment_begin:mA,clearcoat_normal_fragment_maps:gA,clearcoat_pars_fragment:_A,iridescence_pars_fragment:xA,opaque_fragment:yA,packing:vA,premultiplied_alpha_fragment:SA,project_vertex:MA,dithering_fragment:bA,dithering_pars_fragment:TA,roughnessmap_fragment:AA,roughnessmap_pars_fragment:EA,shadowmap_pars_fragment:wA,shadowmap_pars_vertex:RA,shadowmap_vertex:CA,shadowmask_pars_fragment:IA,skinbase_vertex:PA,skinning_pars_vertex:DA,skinning_vertex:LA,skinnormal_vertex:NA,specularmap_fragment:FA,specularmap_pars_fragment:UA,tonemapping_fragment:OA,tonemapping_pars_fragment:BA,transmission_fragment:VA,transmission_pars_fragment:zA,uv_pars_fragment:kA,uv_pars_vertex:GA,uv_vertex:HA,worldpos_vertex:WA,background_vert:XA,background_frag:qA,backgroundCube_vert:YA,backgroundCube_frag:ZA,cube_vert:$A,cube_frag:KA,depth_vert:JA,depth_frag:jA,distance_vert:QA,distance_frag:eE,equirect_vert:tE,equirect_frag:nE,linedashed_vert:iE,linedashed_frag:sE,meshbasic_vert:rE,meshbasic_frag:oE,meshlambert_vert:aE,meshlambert_frag:lE,meshmatcap_vert:cE,meshmatcap_frag:uE,meshnormal_vert:hE,meshnormal_frag:fE,meshphong_vert:dE,meshphong_frag:pE,meshphysical_vert:mE,meshphysical_frag:gE,meshtoon_vert:_E,meshtoon_frag:xE,points_vert:yE,points_frag:vE,shadow_vert:SE,shadow_frag:ME,sprite_vert:bE,sprite_frag:TE},cl=class extends Pn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new Xa(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new Uo(5,5,5),r=new si({name:"CubemapFromEquirect",uniforms:Ar(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:vn,blending:Sr});r.uniforms.tEquirect.value=t;let o=new ii(s,r),a=t.minFilter;return t.minFilter===br&&(t.minFilter=un),new Vo(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,s);e.setRenderTarget(r)}},Lh=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Vo(1,10,null),this._boxMesh=new ii(new Uo(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let i;return e.mapping===Ji||e.mapping===Us?(this._cubemapMaterial===null&&(this._cubemapMaterial=xy(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=_y(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=e,this.render(t,0,i),t}render(e,t,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=e,r.activeMipmapLevel=t;let o=e.width>>t;e.viewport.set(0,0,o,o),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=xy(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=_y(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Nh(n,e,t){return new cl(n,{minFilter:br,generateMipmaps:e,type:oi,colorSpace:Oa,depthBuffer:t})}function Wo(n,e,t){return new si({name:n,uniforms:e,vertexShader:rt.cube_vert,fragmentShader:t,side:vn,blending:Sr,depthTest:!1,depthWrite:!1})}function _y(n){return Wo(n+"EquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function xy(n){return Wo(n+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var AE=256,yy=256,EE=512,nm=class{constructor(e){this._cubeMapGenerator=new Lh(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,i=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,o=Math.min(Math.max(Ih(6/r),16),AE),a=Math.min(2*o,yy),l=2/a,c=2/o,u=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);i!==null&&i.width!==o&&(i.dispose(),i=null),i===null&&(i=Nh(o,!1,!1),i.texture.minFilter=un);let f=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=wE());let h=this._blurMaterial.uniforms;return h.envMap.value=f.texture,h.falloff.value=-.5/(u*u),h.level.value=Math.log2(f.width/a),h.sourceSize.value=a,h.radius.value=o>16?Math.ceil(4*u/l):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===Ji||e.mapping===Us?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(Ih(s),yy),EE);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Nh(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function wE(){return Wo("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}var we={common:{diffuse:{value:new gt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new nt},alphaMap:{value:null},alphaMapTransform:{value:new nt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new nt}},envmap:{envMap:{value:null},envMapRotation:{value:new nt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new nt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new nt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new nt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new nt},normalScale:{value:new ft(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new nt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new nt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new nt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new nt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new gt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new gt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new nt},alphaTest:{value:0},uvTransform:{value:new nt}},sprite:{diffuse:{value:new gt(16777215)},opacity:{value:1},center:{value:new ft(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new nt},alphaMap:{value:null},alphaMapTransform:{value:new nt},alphaTest:{value:0}}},Ci={basic:{uniforms:hn([we.common,we.specularmap,we.envmap,we.aomap,we.lightmap,we.fog]),vertexShader:rt.meshbasic_vert,fragmentShader:rt.meshbasic_frag},lambert:{uniforms:hn([we.common,we.specularmap,we.envmap,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.fog,we.lights,{emissive:{value:new gt(0)},envMapIntensity:{value:1}}]),vertexShader:rt.meshlambert_vert,fragmentShader:rt.meshlambert_frag},phong:{uniforms:hn([we.common,we.specularmap,we.envmap,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.fog,we.lights,{emissive:{value:new gt(0)},specular:{value:new gt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:rt.meshphong_vert,fragmentShader:rt.meshphong_frag},standard:{uniforms:hn([we.common,we.envmap,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.roughnessmap,we.metalnessmap,we.fog,we.lights,{emissive:{value:new gt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:rt.meshphysical_vert,fragmentShader:rt.meshphysical_frag},toon:{uniforms:hn([we.common,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.gradientmap,we.fog,we.lights,{emissive:{value:new gt(0)}}]),vertexShader:rt.meshtoon_vert,fragmentShader:rt.meshtoon_frag},matcap:{uniforms:hn([we.common,we.bumpmap,we.normalmap,we.displacementmap,we.fog,{matcap:{value:null}}]),vertexShader:rt.meshmatcap_vert,fragmentShader:rt.meshmatcap_frag},points:{uniforms:hn([we.points,we.fog]),vertexShader:rt.points_vert,fragmentShader:rt.points_frag},dashed:{uniforms:hn([we.common,we.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:rt.linedashed_vert,fragmentShader:rt.linedashed_frag},depth:{uniforms:hn([we.common,we.displacementmap]),vertexShader:rt.depth_vert,fragmentShader:rt.depth_frag},normal:{uniforms:hn([we.common,we.bumpmap,we.normalmap,we.displacementmap,{opacity:{value:1}}]),vertexShader:rt.meshnormal_vert,fragmentShader:rt.meshnormal_frag},sprite:{uniforms:hn([we.sprite,we.fog]),vertexShader:rt.sprite_vert,fragmentShader:rt.sprite_frag},background:{uniforms:{uvTransform:{value:new nt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:rt.background_vert,fragmentShader:rt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new nt}},vertexShader:rt.backgroundCube_vert,fragmentShader:rt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:rt.cube_vert,fragmentShader:rt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:rt.equirect_vert,fragmentShader:rt.equirect_frag},distance:{uniforms:hn([we.common,we.displacementmap,{referencePosition:{value:new $},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:rt.distance_vert,fragmentShader:rt.distance_frag},shadow:{uniforms:hn([we.lights,we.fog,{color:{value:new gt(0)},opacity:{value:1}}]),vertexShader:rt.shadow_vert,fragmentShader:rt.shadow_frag}};Ci.physical={uniforms:hn([Ci.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new nt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new nt},clearcoatNormalScale:{value:new ft(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new nt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new nt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new nt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new nt},sheen:{value:0},sheenColor:{value:new gt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new nt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new nt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new nt},transmissionSamplerSize:{value:new ft},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new nt},attenuationDistance:{value:0},attenuationColor:{value:new gt(0)},specularColor:{value:new gt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new nt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new nt},anisotropyVector:{value:new ft},anisotropyMap:{value:null},anisotropyMapTransform:{value:new nt}}]),vertexShader:rt.meshphysical_vert,fragmentShader:rt.meshphysical_frag};var Ph={r:0,b:0,g:0},RE=new Bt,Vy=new nt;Vy.set(-1,0,0,0,1,0,0,0,1);function CE(n,e,t,i,s,r){let o=new gt(0),a=s===!0?0:1,l,c,u=null,f=0,h=null,d=new WeakMap,g=null;function y(E){let b=E.isScene===!0?E.background:null;if(b&&b.isTexture){let p=b.mapping;(p===Ji||p===Us||p===ja||p===Qa)&&E.backgroundBlurriness>0&&b.isPMREMTexture===!1?b=m(E):b=e.get(b)}return b}function m(E){let b=E.background,p=d.get(E);p===void 0&&(p={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){p.texture.removeEventListener("dispose",p.onTextureDispose),p.texture=null,p.renderTarget.dispose(),p.renderTarget=null}},d.set(E,p));let S=E.backgroundBlurriness;if(p.texture!==b||p.version!==b.pmremVersion||p.blurriness!==S){let P=b.image;if(!(P&&(b.isCubeTexture===!0?P.length===6&&P.includes(void 0)===!1:P.height>0)))return null;g===null&&(g=new nm(n)),p.renderTarget=g.fromTexture(b,S,p.renderTarget),p.texture!==b&&(p.texture!==null&&p.texture.removeEventListener("dispose",p.onTextureDispose),b.addEventListener("dispose",p.onTextureDispose),p.texture=b),p.version=b.pmremVersion,p.blurriness=S}return p.renderTarget.texture}function _(E){let b=!1,p=y(E);p===null?w(o,a):p&&p.isColor&&(w(p,1),b=!0);let S=n.xr.getEnvironmentBlendMode();S==="additive"?t.buffers.color.setClear(0,0,0,1,r):S==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(n.autoClear||b)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function T(E,b){let p=y(b);p&&p.isCubeTexture?(c===void 0&&(c=new ii(new Uo(1,1,1),new si({name:"BackgroundCubeMaterial",uniforms:Ar(Ci.backgroundCube.uniforms),vertexShader:Ci.backgroundCube.vertexShader,fragmentShader:Ci.backgroundCube.fragmentShader,side:vn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(S,P,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=p,c.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(RE.makeRotationFromEuler(b.backgroundRotation)).transpose(),p.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Vy),c.material.toneMapped=ut.getTransfer(p.colorSpace)!==vt,(u!==p||f!==p.version||h!==n.toneMapping)&&(c.material.needsUpdate=!0,u=p,f=p.version,h=n.toneMapping),c.layers.enableAll(),E.unshift(c,c.geometry,c.material,0,0,null)):p&&p.isTexture&&(l===void 0&&(l=new ii(new Oo(2,2),new si({name:"BackgroundMaterial",uniforms:Ar(Ci.background.uniforms),vertexShader:Ci.background.vertexShader,fragmentShader:Ci.background.fragmentShader,side:Fs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=p,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.toneMapped=ut.getTransfer(p.colorSpace)!==vt,p.matrixAutoUpdate===!0&&p.updateMatrix(),l.material.uniforms.uvTransform.value.copy(p.matrix),(u!==p||f!==p.version||h!==n.toneMapping)&&(l.material.needsUpdate=!0,u=p,f=p.version,h=n.toneMapping),l.layers.enableAll(),E.unshift(l,l.geometry,l.material,0,0,null))}function w(E,b){E.getRGB(Ph,Kp(n)),t.buffers.color.setClear(Ph.r,Ph.g,Ph.b,b,r)}function A(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),d=new WeakMap,g!==null&&(g.dispose(),g=null)}return{getClearColor:function(){return o},setClearColor:function(E,b=1){o.set(E),a=b,w(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(E){a=E,w(o,a)},render:_,addToRenderList:T,dispose:A}}function IE(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=h(null),r=s,o=!1;function a(N,U,D,B,V){let J=!1,O=f(N,B,D,U);r!==O&&(r=O,c(r.object)),J=d(N,B,D,V),J&&g(N,B,D,V),V!==null&&e.update(V,n.ELEMENT_ARRAY_BUFFER),(J||o)&&(o=!1,A(N,U,D,B),V!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(V).buffer))}function l(){return n.createVertexArray()}function c(N){return n.bindVertexArray(N)}function u(N){return n.deleteVertexArray(N)}function f(N,U,D,B){let V=B.wireframe===!0,J=i[U.id];J===void 0&&(J={},i[U.id]=J);let O=N.isInstancedMesh===!0?N.id:0,te=J[O];te===void 0&&(te={},J[O]=te);let G=te[D.id];G===void 0&&(G={},te[D.id]=G);let X=G[V];return X===void 0&&(X=h(l()),G[V]=X),X}function h(N){let U=[],D=[],B=[];for(let V=0;V<t;V++)U[V]=0,D[V]=0,B[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:U,enabledAttributes:D,attributeDivisors:B,object:N,attributes:{},index:null}}function d(N,U,D,B){let V=r.attributes,J=U.attributes,O=0,te=D.getAttributes();for(let G in te)if(te[G].location>=0){let ue=V[G],ve=J[G];if(ve===void 0&&(G==="instanceMatrix"&&N.instanceMatrix&&(ve=N.instanceMatrix),G==="instanceColor"&&N.instanceColor&&(ve=N.instanceColor)),ue===void 0||ue.attribute!==ve||ve&&ue.data!==ve.data)return!0;O++}return r.attributesNum!==O||r.index!==B}function g(N,U,D,B){let V={},J=U.attributes,O=0,te=D.getAttributes();for(let G in te)if(te[G].location>=0){let ue=J[G];ue===void 0&&(G==="instanceMatrix"&&N.instanceMatrix&&(ue=N.instanceMatrix),G==="instanceColor"&&N.instanceColor&&(ue=N.instanceColor));let ve={};ve.attribute=ue,ue&&ue.data&&(ve.data=ue.data),V[G]=ve,O++}r.attributes=V,r.attributesNum=O,r.index=B}function y(){let N=r.newAttributes;for(let U=0,D=N.length;U<D;U++)N[U]=0}function m(N){_(N,0)}function _(N,U){let D=r.newAttributes,B=r.enabledAttributes,V=r.attributeDivisors;D[N]=1,B[N]===0&&(n.enableVertexAttribArray(N),B[N]=1),V[N]!==U&&(n.vertexAttribDivisor(N,U),V[N]=U)}function T(){let N=r.newAttributes,U=r.enabledAttributes;for(let D=0,B=U.length;D<B;D++)U[D]!==N[D]&&(n.disableVertexAttribArray(D),U[D]=0)}function w(N,U,D,B,V,J,O){O===!0?n.vertexAttribIPointer(N,U,D,V,J):n.vertexAttribPointer(N,U,D,B,V,J)}function A(N,U,D,B){y();let V=B.attributes,J=D.getAttributes(),O=U.defaultAttributeValues;for(let te in J){let G=J[te];if(G.location>=0){let X=V[te];if(X===void 0&&(te==="instanceMatrix"&&N.instanceMatrix&&(X=N.instanceMatrix),te==="instanceColor"&&N.instanceColor&&(X=N.instanceColor)),X!==void 0){let ue=X.normalized,ve=X.itemSize,fe=e.get(X);if(fe===void 0)continue;let q=fe.buffer,se=fe.type,W=fe.bytesPerElement,K=se===n.INT||se===n.UNSIGNED_INT||X.gpuType===Zu;if(X.isInterleavedBufferAttribute){let H=X.data,re=H.isInterleavedBuffer===!0?H.stride:H.itemSize,Ve=X.offset;if(H.isInstancedInterleavedBuffer||H.isInstancedBufferAttribute){for(let ae=0;ae<G.locationSize;ae++)_(G.location+ae,H.meshPerAttribute);N.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=H.meshPerAttribute*H.count)}else for(let ae=0;ae<G.locationSize;ae++)m(G.location+ae);n.bindBuffer(n.ARRAY_BUFFER,q);for(let ae=0;ae<G.locationSize;ae++)w(G.location+ae,ve/G.locationSize,se,ue,re*W,(Ve+ve/G.locationSize*ae)*W,K)}else{if(X.isInstancedBufferAttribute){for(let H=0;H<G.locationSize;H++)_(G.location+H,X.meshPerAttribute);N.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=X.meshPerAttribute*X.count)}else for(let H=0;H<G.locationSize;H++)m(G.location+H);n.bindBuffer(n.ARRAY_BUFFER,q);for(let H=0;H<G.locationSize;H++)w(G.location+H,ve/G.locationSize,se,ue,ve*W,ve/G.locationSize*H*W,K)}}else if(O!==void 0){let ue=O[te];if(ue!==void 0)switch(ue.length){case 2:n.vertexAttrib2fv(G.location,ue);break;case 3:n.vertexAttrib3fv(G.location,ue);break;case 4:n.vertexAttrib4fv(G.location,ue);break;default:n.vertexAttrib1fv(G.location,ue)}}}}T()}function E(){P();for(let N in i){let U=i[N];for(let D in U){let B=U[D];for(let V in B){let J=B[V];for(let O in J)u(J[O].object),delete J[O];delete B[V]}}delete i[N]}}function b(N){if(i[N.id]===void 0)return;let U=i[N.id];for(let D in U){let B=U[D];for(let V in B){let J=B[V];for(let O in J)u(J[O].object),delete J[O];delete B[V]}}delete i[N.id]}function p(N){for(let U in i){let D=i[U];for(let B in D){let V=D[B];if(V[N.id]===void 0)continue;let J=V[N.id];for(let O in J)u(J[O].object),delete J[O];delete V[N.id]}}}function S(N){for(let U in i){let D=i[U],B=N.isInstancedMesh===!0?N.id:0,V=D[B];if(V!==void 0){for(let J in V){let O=V[J];for(let te in O)u(O[te].object),delete O[te];delete V[J]}delete D[B],Object.keys(D).length===0&&delete i[U]}}}function P(){R(),o=!0,r!==s&&(r=s,c(r.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:P,resetDefaultState:R,dispose:E,releaseStatesOfGeometry:b,releaseStatesOfObject:S,releaseStatesOfProgram:p,initAttributes:y,enableAttribute:m,disableUnusedAttributes:T}}function PE(n,e,t){let i;function s(l){i=l}function r(l,c){n.drawArrays(i,l,c),t.update(c,i,1)}function o(l,c,u){u!==0&&(n.drawArraysInstanced(i,l,c,u),t.update(c,i,u))}function a(l,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,u);let h=0;for(let d=0;d<u;d++)h+=c[d];t.update(h,i,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function DE(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let p=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(p.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(p){return!(p!==ai&&i.convert(p)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(p){let S=p===oi&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(p!==Ln&&p!==zn&&!S&&i.convert(p)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(p){if(p==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";p="mediump"}return p==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=l(c);u!==c&&(je("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),h=t.logarithmicDepthBuffer===!0&&f===!1;t.reversedDepthBuffer===!0&&f===!1&&je("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&f===!0&&je("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),_=n.getParameter(n.MAX_VERTEX_ATTRIBS),T=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),w=n.getParameter(n.MAX_VARYING_VECTORS),A=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),E=n.getParameter(n.MAX_SAMPLES),b=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:g,maxTextureSize:y,maxCubemapSize:m,maxAttributes:_,maxVertexUniforms:T,maxVaryings:w,maxFragmentUniforms:A,maxSamples:E,samples:b}}function LE(n){let e=this,t=null,i=0,s=!1,r=!1,o=new ni,a=new nt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,h){let d=f.length!==0||h||i!==0||s;return s=h,i=f.length,d},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,h){t=u(f,h,0)},this.setState=function(f,h,d){let g=f.clippingPlanes,y=f.clipIntersection,m=f.clipShadows,_=n.get(f);if(!s||g===null||g.length===0||r&&!m)r?u(null):c();else{let T=r?0:i,w=T*4,A=_.clippingState||null;l.value=A,A=u(g,h,w,d);for(let E=0;E!==w;++E)A[E]=t[E];_.clippingState=A,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=T}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(f,h,d,g){let y=f!==null?f.length:0,m=null;if(y!==0){if(m=l.value,g!==!0||m===null){let _=d+y*4,T=h.matrixWorldInverse;a.getNormalMatrix(T),(m===null||m.length<_)&&(m=new Float32Array(_));for(let w=0,A=d;w!==y;++w,A+=4)o.copy(f[w]).applyMatrix4(T,a),o.normal.toArray(m,A),m[A+3]=o.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=y,e.numIntersection=0,m}}var vy=256,NE=3,FE=20,zy=256,ky=16,UE=3,OE=new $,BE=new gt,Fh=class n{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Lh(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,s=100,r={}){let{size:o=256,position:a=OE}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);let f=l.autoClear,h=l.autoClearColor,d=l.autoClearDepth,g=l.autoClearStencil,y=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,y===null&&(e.background=l.getClearColor(BE));let m=new Vo(i,s,u);return m.position.copy(a),m.update(l,e),l.autoClear=f,l.autoClearColor=h,l.autoClearDepth=d,l.autoClearStencil=g,e.background=y,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(vy,Ih(e))}_fromTexture(e,t){e.mapping===Ji||e.mapping===Us?this._setSize(e.image.length===0?vy:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let i=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let e=this._cubeSize,t=Nh(e,!1,!1),i=Math.log2(e)-NE;for(let s=0;s<=i;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Nh(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=VE(),this._integrationMaterial=zE());let t=this._cubeSize,i=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/ky);for(let o=0;o<=i;o++){let a=n.lodToRoughness(o,i);if(o>i-UE)r.roughness.value=a,this._cubeMapGenerator.render(e,o,this._integrationMaterial);else{let l=a>0?Math.log2(t)+.5*Math.log2(6/(zy*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._cubeMapGenerator.render(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=kE());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,i),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,i)}};function VE(){return Wo("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${zy}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function zE(){return Wo("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:ky}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function kE(){return Wo("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${FE}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function GE(n){let e=new WeakMap,t=new WeakMap,i=null;function s(h,d=!1){return h==null?null:d?o(h):r(h)}function r(h){if(h&&h.isTexture){let d=h.mapping;if(d===ja||d===Qa)if(e.has(h)){let g=e.get(h).texture;return a(g,h.mapping)}else{let g=h.image;if(g&&g.height>0){let y=new cl(g.height);return y.fromEquirectangularTexture(n,h),e.set(h,y),h.addEventListener("dispose",c),a(y.texture,h.mapping)}else return null}}return h}function o(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){let d=h.mapping,g=d===ja||d===Qa,y=d===Ji||d===Us;if(g||y){let m=t.get(h),_=m!==void 0?m.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==_)return i===null&&(i=new Fh(n)),m=g?i.fromEquirectangular(h,m):i.fromCubemap(h,m),m.texture.pmremVersion=h.pmremVersion,t.set(h,m),m.texture;if(m!==void 0)return m.texture;{let T=h.image;return g&&T&&T.height>0||y&&T&&l(T)?(i===null&&(i=new Fh(n)),m=g?i.fromEquirectangular(h):i.fromCubemap(h),m.texture.pmremVersion=h.pmremVersion,t.set(h,m),h.addEventListener("dispose",u),m.texture):null}}}return h}function a(h,d){return d===ja?h.mapping=Ji:d===Qa&&(h.mapping=Us),h}function l(h){let d=0,g=6;for(let y=0;y<g;y++)h[y]!==void 0&&d++;return d===g}function c(h){let d=h.target;d.removeEventListener("dispose",c);let g=e.get(d);g!==void 0&&(e.delete(d),g.dispose())}function u(h){let d=h.target;d.removeEventListener("dispose",u);let g=t.get(d);g!==void 0&&(t.delete(d),g.dispose())}function f(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:f}}function HE(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s=n.getExtension(i);return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&yi("WebGLRenderer: "+i+" extension not supported."),s}}}function WE(n,e,t,i){let s={},r=new WeakMap,o=new FinalizationRegistry(g=>delete s[g]);function a(g){l(g.target)}function l(g){g.index!==null&&e.remove(g.index);for(let m in g.attributes)e.remove(g.attributes[m]);g.removeEventListener("dispose",a),delete s[g.id],o.unregister(g);let y=r.get(g);y&&(e.remove(y),r.delete(g)),i.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,t.memory.geometries--}function c(g,y){return s[y.id]!==void 0||(y.addEventListener("dispose",a),s[y.id]=new WeakRef(y),o.register(y,y.id,y),t.memory.geometries++),y}function u(g){let y=g.attributes;for(let m in y)e.update(y[m],n.ARRAY_BUFFER)}function f(g){let y=g.index,m=g.attributes.position,_=0;if(m===void 0)return;let T=y!==null?y.count:m.count-1,w=m.count>=65535?Wa:Ha,A=new w(Math.ceil(T/3)*6,1),E=A.array;if(y!==null){let p=y.array;_=y.version;for(let S=0,P=0;S<T;S+=3){let R=p[S+0],N=p[S+1],U=p[S+2];E[P++]=R,E[P++]=N,E[P++]=N,E[P++]=U,E[P++]=U,E[P++]=R}}else{_=m.version;for(let p=0,S=0;p<T;p+=3){let P=p+0,R=p+1,N=p+2;E[S++]=P,E[S++]=R,E[S++]=R,E[S++]=N,E[S++]=N,E[S++]=P}}A.version=_;let b=r.get(g);b&&e.remove(b),r.set(g,A)}function h(g){let y=r.get(g);if(y){let m=g.index;m!==null&&y.version<m.version&&f(g)}else f(g);return r.get(g)}function d(){for(let g in s){let y=s[g].deref();y!==void 0&&l(y)}}return{get:c,update:u,getWireframeAttribute:h,dispose:d}}function XE(n,e,t){let i;function s(f){i=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function l(f,h){n.drawElements(i,h,r,f*o),t.update(h,i,1)}function c(f,h,d){d!==0&&(n.drawElementsInstanced(i,h,r,f*o,d),t.update(h,i,d))}function u(f,h,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,h,0,r,f,0,d);let y=0;for(let m=0;m<d;m++)y+=h[m];t.update(y,i,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function qE(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(r/3);break;case n.LINES:t.lines+=a*(r/2);break;case n.LINE_STRIP:t.lines+=a*(r-1);break;case n.LINE_LOOP:t.lines+=a*r;break;case n.POINTS:t.points+=a*r;break;default:Ke("WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function YE(n,e,t){let i=new WeakMap,s=new It;function r(o,a,l){let c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=u!==void 0?u.length:0,h=i.get(a);if(h===void 0||h.count!==f){let P=function(){p.dispose(),i.delete(a),a.removeEventListener("dispose",P)};h!==void 0&&h.texture.dispose();let d=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,y=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],_=a.morphAttributes.normal||[],T=a.morphAttributes.color||[],w=0;d===!0&&(w=1),g===!0&&(w=2),y===!0&&(w=3);let A=a.attributes.position.count*w,E=1;A>e.maxTextureSize&&(E=Math.ceil(A/e.maxTextureSize),A=e.maxTextureSize);let b=new Float32Array(A*E*4*f),p=new za(b,A,E,f);p.type=zn,p.needsUpdate=!0;let S=w*4;for(let R=0;R<f;R++){let N=m[R],U=_[R],D=T[R],B=A*E*4*R;for(let V=0;V<N.count;V++){let J=V*S;d===!0&&(s.fromBufferAttribute(N,V),b[B+J+0]=s.x,b[B+J+1]=s.y,b[B+J+2]=s.z,b[B+J+3]=0),g===!0&&(s.fromBufferAttribute(U,V),b[B+J+4]=s.x,b[B+J+5]=s.y,b[B+J+6]=s.z,b[B+J+7]=0),y===!0&&(s.fromBufferAttribute(D,V),b[B+J+8]=s.x,b[B+J+9]=s.y,b[B+J+10]=s.z,b[B+J+11]=D.itemSize===4?s.w:1)}}h={count:f,texture:p,size:new ft(A,E)},i.set(a,h),a.addEventListener("dispose",P)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let d=0;for(let y=0;y<c.length;y++)d+=c[y];let g=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(n,"morphTargetBaseInfluence",g),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",h.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",h.size)}return{update:r}}function ZE(n,e,t,i,s){let r=new WeakMap;function o(c){let u=s.render.frame,f=c.geometry,h=e.get(c,f);if(r.get(h)!==u&&(e.update(h),r.set(h,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==u&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==u&&(d.update(),r.set(d,u))}return h}function a(){r=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),i.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:o,dispose:a}}var $E={[wp]:"LINEAR_TONE_MAPPING",[Rp]:"REINHARD_TONE_MAPPING",[Cp]:"CINEON_TONE_MAPPING",[Ip]:"ACES_FILMIC_TONE_MAPPING",[Dp]:"AGX_TONE_MAPPING",[Lp]:"NEUTRAL_TONE_MAPPING",[Pp]:"CUSTOM_TONE_MAPPING"};function KE(n,e,t,i,s,r){let o=new Pn(e,t,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,u=new Ps;u.setAttribute("position",new Vn([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new Vn([0,2,0,0,2,0],2));let f=new Du({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),h=new ii(u,f),d=new Ka(-1,1,1,-1,0,1),g=null,y=null,m=!1,_,T=null,w=[],A=!1,E=performance.now();this.setSize=function(b,p){o.setSize(b,p),a!==null&&a.setSize(b,p),l!==null&&l.setSize(b,p);for(let S=0;S<w.length;S++){let P=w[S];P.setSize&&P.setSize(b,p)}},this.setEffects=function(b){w=b,A=w.length>0&&w[0].isRenderPass===!0;let p=o.width,S=o.height;w.length>0&&a===null&&(a=new Pn(p,S,{type:oi,depthBuffer:!1,stencilBuffer:!1}),l=new Pn(p,S,{type:oi,depthBuffer:!1,stencilBuffer:!1}));let P=s===!0&&w.some(R=>R.needsDepthTexture===!0);P!==(o.depthTexture!==null)&&(P===!0&&c===null&&(c=new Ki(p,S),r===!0&&(c.format=wi,c.type=Tr)),o.dispose(),o.depthTexture=P?c:null,o.resolveDepthBuffer=P,o.storeMultisampledDepthBuffer=P);for(let R=0;R<w.length;R++){let N=w[R];N.setSize&&N.setSize(p,S),P&&N.needsDepthTexture===!0&&N.setDepthTexture&&N.setDepthTexture(c)}},this.begin=function(b,p){if(m||b.toneMapping===Ei&&w.length===0)return!1;if(T=p,p!==null){let S=p.width,P=p.height;(o.width!==S||o.height!==P)&&this.setSize(S,P)}return A===!1&&b.setRenderTarget(o),_=b.toneMapping,b.toneMapping=Ei,!0},this.hasRenderPass=function(){return A},this.end=function(b){b.toneMapping=_,m=!0;let p=performance.now(),S=(p-E)/1e3;E=p;let P=o,R=a;for(let N=0;N<w.length;N++){let U=w[N];U.enabled!==!1&&(U.render(b,R,P,S),U.needsSwap!==!1&&(P=R,R=R===a?l:a))}if(g!==b.outputColorSpace||y!==b.toneMapping){g=b.outputColorSpace,y=b.toneMapping,f.defines={},ut.getTransfer(g)===vt&&(f.defines.SRGB_TRANSFER="");let N=$E[y];N&&(f.defines[N]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=P.texture,b.setRenderTarget(T),b.render(h,d),T=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),u.dispose(),f.dispose()}}var Gy=new yn,Hy=new Ki(1,1),Wy=new qa(1),Xy=new za,qy=new Eu,Yy=new Xa,Sy=[],My=[],by=new Float32Array(16),Ty=new Float32Array(9),Ay=new Float32Array(4);function Xo(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=Sy[s];if(r===void 0&&(r=new Float32Array(s),Sy[s]=r),e!==0){i.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(r,a)}return r}function Zt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function $t(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Uh(n,e){let t=My[e];t===void 0&&(t=new Int32Array(e),My[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function JE(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function jE(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Zt(t,e))return;n.uniform2fv(this.addr,e),$t(t,e)}}function QE(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Zt(t,e))return;n.uniform3fv(this.addr,e),$t(t,e)}}function ew(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Zt(t,e))return;n.uniform4fv(this.addr,e),$t(t,e)}}function tw(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Zt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),$t(t,e)}else{if(Zt(t,i))return;Ay.set(i),n.uniformMatrix2fv(this.addr,!1,Ay),$t(t,i)}}function nw(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Zt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),$t(t,e)}else{if(Zt(t,i))return;Ty.set(i),n.uniformMatrix3fv(this.addr,!1,Ty),$t(t,i)}}function iw(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Zt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),$t(t,e)}else{if(Zt(t,i))return;by.set(i),n.uniformMatrix4fv(this.addr,!1,by),$t(t,i)}}function sw(n,e){let t=this.cache;e=Number(e),t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function rw(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Zt(t,e))return;n.uniform2iv(this.addr,e),$t(t,e)}}function ow(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Zt(t,e))return;n.uniform3iv(this.addr,e),$t(t,e)}}function aw(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Zt(t,e))return;n.uniform4iv(this.addr,e),$t(t,e)}}function lw(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function cw(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Zt(t,e))return;n.uniform2uiv(this.addr,e),$t(t,e)}}function uw(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Zt(t,e))return;n.uniform3uiv(this.addr,e),$t(t,e)}}function hw(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Zt(t,e))return;n.uniform4uiv(this.addr,e),$t(t,e)}}function Oh(n){return n.version===0&&(n.compareFunction=qp,n.needsUpdate=!0),n}function fw(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=Oh(Hy):r=Gy,t.setTexture2D(e||r,s)}function dw(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||qy,s)}function pw(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=Oh(Wy):r=Yy,t.setTextureCube(e||r,s)}function mw(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||Xy,s)}function gw(n){switch(n){case 5126:return JE;case 35664:return jE;case 35665:return QE;case 35666:return ew;case 35674:return tw;case 35675:return nw;case 35676:return iw;case 5124:case 35670:return sw;case 35667:case 35671:return rw;case 35668:case 35672:return ow;case 35669:case 35673:return aw;case 5125:return lw;case 36294:return cw;case 36295:return uw;case 36296:return hw;case 35678:case 36198:case 36298:case 36306:case 35682:return fw;case 35679:case 36299:case 36307:return dw;case 35680:case 36300:case 36308:case 36293:return pw;case 36289:case 36303:case 36311:case 36292:return mw}}function _w(n,e){n.uniform1fv(this.addr,e)}function xw(n,e){let t=Xo(e,this.size,2);n.uniform2fv(this.addr,t)}function yw(n,e){let t=Xo(e,this.size,3);n.uniform3fv(this.addr,t)}function vw(n,e){let t=Xo(e,this.size,4);n.uniform4fv(this.addr,t)}function Sw(n,e){let t=Xo(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function Mw(n,e){let t=Xo(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function bw(n,e){let t=Xo(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function Tw(n,e){n.uniform1iv(this.addr,e)}function Aw(n,e){n.uniform2iv(this.addr,e)}function Ew(n,e){n.uniform3iv(this.addr,e)}function ww(n,e){n.uniform4iv(this.addr,e)}function Rw(n,e){n.uniform1uiv(this.addr,e)}function Cw(n,e){n.uniform2uiv(this.addr,e)}function Iw(n,e){n.uniform3uiv(this.addr,e)}function Pw(n,e){n.uniform4uiv(this.addr,e)}function Dw(n,e,t){let i=this.cache,s=e.length,r=Uh(t,s);Zt(i,r)||(n.uniform1iv(this.addr,r),$t(i,r));let o;this.type===n.SAMPLER_2D_SHADOW?o=Oh(Hy):o=Gy;for(let a=0;a!==s;++a)t.setTexture2D(e[a]||o,r[a])}function Lw(n,e,t){let i=this.cache,s=e.length,r=Uh(t,s);Zt(i,r)||(n.uniform1iv(this.addr,r),$t(i,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||qy,r[o])}function Nw(n,e,t){let i=this.cache,s=e.length,r=Uh(t,s);Zt(i,r)||(n.uniform1iv(this.addr,r),$t(i,r));let o;this.type===n.SAMPLER_CUBE_SHADOW?o=Oh(Wy):o=Yy;for(let a=0;a!==s;++a)t.setTextureCube(e[a]||o,r[a])}function Fw(n,e,t){let i=this.cache,s=e.length,r=Uh(t,s);Zt(i,r)||(n.uniform1iv(this.addr,r),$t(i,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||Xy,r[o])}function Uw(n){switch(n){case 5126:return _w;case 35664:return xw;case 35665:return yw;case 35666:return vw;case 35674:return Sw;case 35675:return Mw;case 35676:return bw;case 5124:case 35670:return Tw;case 35667:case 35671:return Aw;case 35668:case 35672:return Ew;case 35669:case 35673:return ww;case 5125:return Rw;case 36294:return Cw;case 36295:return Iw;case 36296:return Pw;case 35678:case 36198:case 36298:case 36306:case 35682:return Dw;case 35679:case 36299:case 36307:return Lw;case 35680:case 36300:case 36308:case 36293:return Nw;case 36289:case 36303:case 36311:case 36292:return Fw}}var im=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=gw(t.type)}},sm=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Uw(t.type)}},rm=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],i)}}},em=/(\w+)(\])?(\[|\.)?/g;function Ey(n,e){n.seq.push(e),n.map[e.id]=e}function Ow(n,e,t){let i=n.name,s=i.length;for(em.lastIndex=0;;){let r=em.exec(i),o=em.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Ey(t,c===void 0?new im(a,n,e):new sm(a,n,e));break}else{let f=t.map[a];f===void 0&&(f=new rm(a),Ey(t,f)),t=f}}}var Ho=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){let a=e.getActiveUniform(t,o),l=e.getUniformLocation(t,a.name);Ow(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&i.push(o)}return i}};function wy(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var Bw=37297,Vw=0;function zw(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}var Ry=new nt;function kw(n){ut._getMatrix(Ry,ut.workingColorSpace,n);let e=`mat3( ${Ry.elements.map(t=>t.toFixed(4))} )`;switch(ut.getTransfer(n)){case Ba:return[e,"LinearTransferOETF"];case vt:return[e,"sRGBTransferOETF"];default:return je("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function Cy(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+zw(n.getShaderSource(e),a)}else return r}function Gw(n,e){let t=kw(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Hw={[wp]:"Linear",[Rp]:"Reinhard",[Cp]:"Cineon",[Ip]:"ACESFilmic",[Dp]:"AgX",[Lp]:"Neutral",[Pp]:"Custom"};function Ww(n,e){let t=Hw[e];return t===void 0?(je("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Dh=new $;function Xw(){ut.getLuminanceCoefficients(Dh);let n=Dh.x.toFixed(4),e=Dh.y.toFixed(4),t=Dh.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function qw(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ll).join(`
`)}function Yw(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function Zw(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function ll(n){return n!==""}function Iy(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Py(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var $w=/^[ \t]*#include +<([\w\d./]+)>/gm;function om(n){return n.replace($w,Kw)}function Kw(n,e){let t=rt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return om(t)}var Jw=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Dy(n){return n.replace(Jw,jw)}function jw(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Ly(n){let e=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var Qw={[Ja]:"SHADOWMAP_TYPE_PCF",[zo]:"SHADOWMAP_TYPE_VSM"};function e1(n){return Qw[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var t1={[Us]:"ENVMAP_MODE_REFRACTION"};function n1(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":t1[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var i1={[Ep]:"ENVMAP_BLENDING_MULTIPLY",[Jx]:"ENVMAP_BLENDING_MIX",[jx]:"ENVMAP_BLENDING_ADD"};function s1(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":i1[n.combine]||"ENVMAP_BLENDING_NONE"}function r1(n,e,t,i){let s=n.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=e1(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=n1(t),f=s1(t),h=qw(t),d=Yw(r),g=s.createProgram(),y,m,_=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(y=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(ll).join(`
`),y.length>0&&(y+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(ll).join(`
`),m.length>0&&(m+=`
`)):(y=[Ly(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ll).join(`
`),m=[Ly(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+f:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ei?"#define TONE_MAPPING":"",t.toneMapping!==Ei?rt.tonemapping_pars_fragment:"",t.toneMapping!==Ei?Ww("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",rt.colorspace_pars_fragment,Gw("linearToOutputTexel",t.outputColorSpace),Xw(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ll).join(`
`)),o=om(o),o=Iy(o,t),o=Py(o,t),a=om(a),a=Iy(a,t),a=Py(a,t),o=Dy(o),a=Dy(a),t.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,y=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,m=["#define varying in",t.glslVersion===Yp?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Yp?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let T=_+y+o,w=_+m+a,A=wy(s,s.VERTEX_SHADER,T),E=wy(s,s.FRAGMENT_SHADER,w);s.attachShader(g,A),s.attachShader(g,E),t.index0AttributeName!==void 0?s.bindAttribLocation(g,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function b(R){if(n.debug.checkShaderErrors){let N=s.getProgramInfoLog(g)||"",U=s.getShaderInfoLog(A)||"",D=s.getShaderInfoLog(E)||"",B=N.trim(),V=U.trim(),J=D.trim(),O=!0,te=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(O=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,g,A,E);else{let G=Cy(s,A,"vertex"),X=Cy(s,E,"fragment");Ke("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+B+`
`+G+`
`+X)}else B!==""?je("WebGLProgram: Program Info Log:",B):(V===""||J==="")&&(te=!1);te&&(R.diagnostics={runnable:O,programLog:B,vertexShader:{log:V,prefix:y},fragmentShader:{log:J,prefix:m}})}s.deleteShader(A),s.deleteShader(E),p=new Ho(s,g),S=Zw(s,g)}let p;this.getUniforms=function(){return p===void 0&&b(this),p};let S;this.getAttributes=function(){return S===void 0&&b(this),S};let P=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return P===!1&&(P=s.getProgramParameter(g,Bw)),P},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Vw++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=A,this.fragmentShader=E,this}var o1=0,am=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new lm(e),t.set(e,i)),i}},lm=class{constructor(e){this.id=o1++,this.code=e,this.usedTimes=0}};function a1(n){return n===Os||n===sl||n===rl}function l1(n,e,t,i,s,r){let o=new ka,a=new am,l=new Set,c=[],u=new Map,f=i.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(p){return l.add(p),p===0?"uv":`uv${p}`}function g(p,S,P,R,N,U){let D=R.fog,B=N.geometry,V=p.isMeshStandardMaterial||p.isMeshLambertMaterial||p.isMeshPhongMaterial?R.environment:null,J=p.isMeshStandardMaterial||p.isMeshLambertMaterial&&!p.envMap||p.isMeshPhongMaterial&&!p.envMap,O=e.get(p.envMap||V,J),te=h[p.type],G=i.precision;p.precision!==null&&(G=i.getMaxPrecision(p.precision),G!==p.precision&&je("WebGLProgram.getParameters:",p.precision,"not supported, using",G,"instead."));let X=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,ue=X!==void 0?X.length:0,ve=0;B.morphAttributes.position!==void 0&&(ve=1),B.morphAttributes.normal!==void 0&&(ve=2),B.morphAttributes.color!==void 0&&(ve=3);let fe,q,se,W;if(te){let ye=Ci[te];fe=ye.vertexShader,q=ye.fragmentShader}else{fe=p.vertexShader,q=p.fragmentShader;let ye=a.getVertexShaderStage(p),$e=a.getFragmentShaderStage(p);a.update(p,ye,$e),se=ye.id,W=$e.id}let K=n.getRenderTarget(),H=n.state.buffers.depth.getReversed(),re=N.isInstancedMesh===!0,Ve=N.isBatchedMesh===!0,ae=!!p.map,Re=!!p.matcap,xe=!!O,pe=xe&&O.isPMREMTexture===!0,Ae=!!p.aoMap,Me=!!p.lightMap,We=!!p.bumpMap&&p.wireframe===!1,Le=!!p.normalMap,et=!!p.displacementMap,ze=!!p.emissiveMap,Xe=!!p.metalnessMap,Qe=!!p.roughnessMap,ke=p.anisotropy>0,C=p.clearcoat>0,Ie=p.diffuseRoughness>0,Ne=p.dispersion>0,Ye=p.retroreflectivity>0,ie=p.iridescence>0,tt=p.sheen>0,Ee=p.transmission>0,ce=ke&&!!p.anisotropyMap,M=C&&!!p.clearcoatMap,x=C&&!!p.clearcoatNormalMap,F=C&&!!p.clearcoatRoughnessMap,ne=Ie&&!!p.diffuseRoughnessMap,j=ie&&!!p.iridescenceMap,he=ie&&!!p.iridescenceThicknessMap,de=tt&&!!p.sheenColorMap,Z=tt&&!!p.sheenRoughnessMap,Q=!!p.specularMap,_e=!!p.specularColorMap,Fe=!!p.specularIntensityMap,I=Ee&&!!p.transmissionMap,ee=Ee&&!!p.thicknessMap,le=!!p.gradientMap,me=!!p.alphaMap,Se=p.alphaTest>0,ge=!!p.alphaHash,Ue=!!p.extensions,oe=Ei;p.toneMapped&&(K===null||K.isXRRenderTarget===!0)&&(oe=n.toneMapping);let Ze=pe?O.isCompressedCubeTexture?O.image[0].mipmaps:O.mipmaps:null,Pe={shaderID:te,shaderType:p.type,shaderName:p.name,vertexShader:fe,fragmentShader:q,defines:p.defines,customVertexShaderID:se,customFragmentShaderID:W,isRawShaderMaterial:p.isRawShaderMaterial===!0,glslVersion:p.glslVersion,precision:G,batching:Ve,batchingColor:Ve&&N._colorsTexture!==null,instancing:re,instancingColor:re&&N.instanceColor!==null,instancingMorph:re&&N.morphTexture!==null,outputColorSpace:K===null?n.outputColorSpace:K.isXRRenderTarget===!0?K.texture.colorSpace:ut.workingColorSpace,alphaToCoverage:!!p.alphaToCoverage,map:ae,matcap:Re,envMap:xe,envMapMode:xe&&O.mapping,envMapPMREM:pe,envMapMaxLod:pe?Ze.length-1:null,envMapSize:pe?Ze[0].width:null,aoMap:Ae,lightMap:Me,bumpMap:We,normalMap:Le,displacementMap:et,emissiveMap:ze,normalMapObjectSpace:Le&&p.normalMapType===ty,normalMapTangentSpace:Le&&p.normalMapType===Hp,packedNormalMap:Le&&p.normalMapType===Hp&&a1(p.normalMap.format),metalnessMap:Xe,roughnessMap:Qe,anisotropy:ke,anisotropyMap:ce,clearcoat:C,clearcoatMap:M,clearcoatNormalMap:x,clearcoatRoughnessMap:F,diffuseRoughness:Ie,diffuseRoughnessMap:ne,dispersion:Ne,retroreflection:Ye,iridescence:ie,iridescenceMap:j,iridescenceThicknessMap:he,sheen:tt,sheenColorMap:de,sheenRoughnessMap:Z,specularMap:Q,specularColorMap:_e,specularIntensityMap:Fe,transmission:Ee,transmissionMap:I,thicknessMap:ee,gradientMap:le,opaque:p.transparent===!1&&p.blending===ko&&p.alphaToCoverage===!1,alphaMap:me,alphaTest:Se,alphaHash:ge,combine:p.combine,mapUv:ae&&d(p.map.channel),aoMapUv:Ae&&d(p.aoMap.channel),lightMapUv:Me&&d(p.lightMap.channel),bumpMapUv:We&&d(p.bumpMap.channel),normalMapUv:Le&&d(p.normalMap.channel),displacementMapUv:et&&d(p.displacementMap.channel),emissiveMapUv:ze&&d(p.emissiveMap.channel),metalnessMapUv:Xe&&d(p.metalnessMap.channel),roughnessMapUv:Qe&&d(p.roughnessMap.channel),anisotropyMapUv:ce&&d(p.anisotropyMap.channel),clearcoatMapUv:M&&d(p.clearcoatMap.channel),clearcoatNormalMapUv:x&&d(p.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:F&&d(p.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ne&&d(p.diffuseRoughnessMap.channel),iridescenceMapUv:j&&d(p.iridescenceMap.channel),iridescenceThicknessMapUv:he&&d(p.iridescenceThicknessMap.channel),sheenColorMapUv:de&&d(p.sheenColorMap.channel),sheenRoughnessMapUv:Z&&d(p.sheenRoughnessMap.channel),specularMapUv:Q&&d(p.specularMap.channel),specularColorMapUv:_e&&d(p.specularColorMap.channel),specularIntensityMapUv:Fe&&d(p.specularIntensityMap.channel),transmissionMapUv:I&&d(p.transmissionMap.channel),thicknessMapUv:ee&&d(p.thicknessMap.channel),alphaMapUv:me&&d(p.alphaMap.channel),vertexTangents:!!B.attributes.tangent&&(Le||ke),vertexNormals:!!B.attributes.normal,vertexColors:p.vertexColors,vertexAlphas:p.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!B.attributes.uv&&(ae||me),fog:!!D,useFog:p.fog===!0,fogExp2:!!D&&D.isFogExp2,flatShading:p.wireframe===!1&&(p.flatShading===!0||B.attributes.normal===void 0&&Le===!1&&(p.isMeshLambertMaterial||p.isMeshPhongMaterial||p.isMeshStandardMaterial||p.isMeshPhysicalMaterial)),sizeAttenuation:p.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:H,skinning:N.isSkinnedMesh===!0,hasPositionAttribute:B.attributes.position!==void 0,morphTargets:B.morphAttributes.position!==void 0,morphNormals:B.morphAttributes.normal!==void 0,morphColors:B.morphAttributes.color!==void 0,morphTargetsCount:ue,morphTextureStride:ve,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbeGrids:U.filter(ye=>ye.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:p.dithering,shadowMapEnabled:n.shadowMap.enabled&&P.length>0,shadowMapType:n.shadowMap.type,toneMapping:oe,decodeVideoTexture:ae&&p.map.isVideoTexture===!0&&ut.getTransfer(p.map.colorSpace)===vt,decodeVideoTextureEmissive:ze&&p.emissiveMap.isVideoTexture===!0&&ut.getTransfer(p.emissiveMap.colorSpace)===vt,premultipliedAlpha:p.premultipliedAlpha,doubleSided:p.side===Ai,flipSided:p.side===vn,useDepthPacking:p.depthPacking>=0,depthPacking:p.depthPacking||0,index0AttributeName:p.index0AttributeName,extensionClipCullDistance:Ue&&p.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ue&&p.extensions.multiDraw===!0||Ve)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:p.customProgramCacheKey()};return Pe.vertexUv1s=l.has(1),Pe.vertexUv2s=l.has(2),Pe.vertexUv3s=l.has(3),l.clear(),Pe}function y(p){let S=[];if(p.shaderID?S.push(p.shaderID):(S.push(p.customVertexShaderID),S.push(p.customFragmentShaderID)),p.defines!==void 0)for(let P in p.defines)S.push(P),S.push(p.defines[P]);return p.isRawShaderMaterial===!1&&(m(S,p),_(S,p)),S.push(p.customProgramCacheKey),S.join()}function m(p,S){p.push(S.precision),p.push(S.outputColorSpace),p.push(S.envMapMode),p.push(S.envMapPMREM),p.push(S.envMapMaxLod),p.push(S.envMapSize),p.push(S.mapUv),p.push(S.alphaMapUv),p.push(S.lightMapUv),p.push(S.aoMapUv),p.push(S.bumpMapUv),p.push(S.normalMapUv),p.push(S.displacementMapUv),p.push(S.emissiveMapUv),p.push(S.metalnessMapUv),p.push(S.roughnessMapUv),p.push(S.anisotropyMapUv),p.push(S.clearcoatMapUv),p.push(S.clearcoatNormalMapUv),p.push(S.clearcoatRoughnessMapUv),p.push(S.diffuseRoughnessMapUv),p.push(S.iridescenceMapUv),p.push(S.iridescenceThicknessMapUv),p.push(S.sheenColorMapUv),p.push(S.sheenRoughnessMapUv),p.push(S.specularMapUv),p.push(S.specularColorMapUv),p.push(S.specularIntensityMapUv),p.push(S.transmissionMapUv),p.push(S.thicknessMapUv),p.push(S.combine),p.push(S.fogExp2),p.push(S.sizeAttenuation),p.push(S.morphTargetsCount),p.push(S.numSunLights),p.push(S.numDirLights),p.push(S.numPointLights),p.push(S.numSpotLights),p.push(S.numSpotLightMaps),p.push(S.numHemiLights),p.push(S.numRectAreaLights),p.push(S.numSunLightShadows),p.push(S.numDirLightShadows),p.push(S.numPointLightShadows),p.push(S.numSpotLightShadows),p.push(S.numSpotLightShadowsWithMaps),p.push(S.numLightProbeGrids),p.push(S.shadowMapType),p.push(S.toneMapping),p.push(S.numClippingPlanes),p.push(S.numClipIntersection),p.push(S.depthPacking)}function _(p,S){o.disableAll(),S.instancing&&o.enable(0),S.instancingColor&&o.enable(1),S.instancingMorph&&o.enable(2),S.matcap&&o.enable(3),S.envMap&&o.enable(4),S.normalMapObjectSpace&&o.enable(5),S.normalMapTangentSpace&&o.enable(6),S.clearcoat&&o.enable(7),S.iridescence&&o.enable(8),S.alphaTest&&o.enable(9),S.vertexColors&&o.enable(10),S.vertexAlphas&&o.enable(11),S.vertexUv1s&&o.enable(12),S.vertexUv2s&&o.enable(13),S.vertexUv3s&&o.enable(14),S.vertexTangents&&o.enable(15),S.anisotropy&&o.enable(16),S.alphaHash&&o.enable(17),S.batching&&o.enable(18),S.dispersion&&o.enable(19),S.retroreflection&&o.enable(24),S.diffuseRoughness&&o.enable(25),S.batchingColor&&o.enable(20),S.gradientMap&&o.enable(21),S.packedNormalMap&&o.enable(22),S.vertexNormals&&o.enable(23),p.push(o.mask),o.disableAll(),S.fog&&o.enable(0),S.useFog&&o.enable(1),S.flatShading&&o.enable(2),S.logarithmicDepthBuffer&&o.enable(3),S.reversedDepthBuffer&&o.enable(4),S.skinning&&o.enable(5),S.morphTargets&&o.enable(6),S.morphNormals&&o.enable(7),S.morphColors&&o.enable(8),S.premultipliedAlpha&&o.enable(9),S.shadowMapEnabled&&o.enable(10),S.doubleSided&&o.enable(11),S.flipSided&&o.enable(12),S.useDepthPacking&&o.enable(13),S.dithering&&o.enable(14),S.transmission&&o.enable(15),S.sheen&&o.enable(16),S.opaque&&o.enable(17),S.pointsUvs&&o.enable(18),S.decodeVideoTexture&&o.enable(19),S.decodeVideoTextureEmissive&&o.enable(20),S.alphaToCoverage&&o.enable(21),S.numLightProbeGrids>0&&o.enable(22),S.hasPositionAttribute&&o.enable(23),p.push(o.mask)}function T(p){let S=h[p.type],P;if(S){let R=Ci[S];P=py.clone(R.uniforms)}else P=p.uniforms;return P}function w(p,S){let P=u.get(S);return P!==void 0?++P.usedTimes:(P=new r1(n,S,p,s),c.push(P),u.set(S,P)),P}function A(p){if(--p.usedTimes===0){let S=c.indexOf(p);c[S]=c[c.length-1],c.pop(),u.delete(p.cacheKey),p.destroy()}}function E(p){a.remove(p)}function b(){a.dispose()}return{getParameters:g,getProgramCacheKey:y,getUniforms:T,acquireProgram:w,releaseProgram:A,releaseShaderCache:E,programs:c,dispose:b}}function c1(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,l){n.get(o)[a]=l}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function u1(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function Ny(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Fy(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function o(h){let d=0;return h.isInstancedMesh&&(d+=2),h.isSkinnedMesh&&(d+=1),d}function a(h,d,g,y,m,_){let T=n[e];return T===void 0?(T={id:h.id,object:h,geometry:d,material:g,materialVariant:o(h),groupOrder:y,renderOrder:h.renderOrder,z:m,group:_},n[e]=T):(T.id=h.id,T.object=h,T.geometry=d,T.material=g,T.materialVariant=o(h),T.groupOrder=y,T.renderOrder=h.renderOrder,T.z=m,T.group=_),e++,T}function l(h,d,g,y,m,_,T){T.reversedDepth===!0&&(m=-m);let w=a(h,d,g,y,m,_);g.transmission>0?i.push(w):g.transparent===!0?s.push(w):t.push(w)}function c(h,d,g,y,m,_){let T=a(h,d,g,y,m,_);g.transmission>0?i.unshift(T):g.transparent===!0?s.unshift(T):t.unshift(T)}function u(h,d){t.length>1&&t.sort(h||u1),i.length>1&&i.sort(d||Ny),s.length>1&&s.sort(d||Ny)}function f(){for(let h=e,d=n.length;h<d;h++){let g=n[h];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:f,sort:u}}function h1(){let n=new WeakMap;function e(i,s){let r=n.get(i),o;return r===void 0?(o=new Fy,n.set(i,[o])):s>=r.length?(o=new Fy,r.push(o)):o=r[s],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function f1(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new $,color:new gt};break;case"SpotLight":t={position:new $,direction:new $,color:new gt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new $,color:new gt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new $,skyColor:new gt,groundColor:new gt};break;case"RectAreaLight":t={color:new gt,position:new $,halfWidth:new $,halfHeight:new $};break}return n[e.id]=t,t}}}function d1(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ft};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ft};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ft,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var p1=0;function m1(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function g1(n){let e=new f1,t=d1(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new $,r=new Bt,o=new Bt;function a(c){let u=0,f=0,h=0,d=0,g=0,y=0,m=0,_=0,T=0,w=0,A=0,E=0,b=0,p=0,S=0,P=0;c.sort(m1);for(let N=0,U=c.length;N<U;N++){let D=c[N],B=D.color,V=D.intensity,J=D.distance,O=null;if(D.shadow&&D.shadow.map&&(D.shadow.map.texture.format===Os?O=D.shadow.map.texture:O=D.shadow.map.depthTexture||D.shadow.map.texture),D.isAmbientLight)u+=B.r*V,f+=B.g*V,h+=B.b*V;else if(D.isSunLight){let te=e.get(D);if(te.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let G=D.shadow,X=t.get(D);X.shadowIntensity=G.intensity,X.shadowBias=G.bias,X.shadowNormalBias=G.normalBias,X.shadowRadius=G.radius,X.shadowMapSize.copy(G.mapSize).multiply(G.getFrameExtents()),i.sunShadow[g]=X,i.sunShadowMap[g]=O;let ue=G.getViewportCount();for(let ve=0;ve<ue;ve++)i.sunShadowMatrix[y+ve]=G.getMatrix(ve),i.sunShadowCascade[y+ve]=G._cascadeData[ve];y+=ue,g++}i.sun[d]=te,d++}else if(D.isDirectionalLight){let te=e.get(D);if(te.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let G=D.shadow,X=t.get(D);X.shadowIntensity=G.intensity,X.shadowBias=G.bias,X.shadowNormalBias=G.normalBias,X.shadowRadius=G.radius,X.shadowMapSize=G.mapSize,i.directionalShadow[m]=X,i.directionalShadowMap[m]=O,i.directionalShadowMatrix[m]=D.shadow.matrix,E++}i.directional[m]=te,m++}else if(D.isSpotLight){let te=e.get(D);te.position.setFromMatrixPosition(D.matrixWorld),te.color.copy(B).multiplyScalar(V),te.distance=J,te.coneCos=Math.cos(D.angle),te.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),te.decay=D.decay,i.spot[T]=te;let G=D.shadow;if(D.map&&(i.spotLightMap[S]=D.map,S++,G.updateMatrices(D),D.castShadow&&P++),i.spotLightMatrix[T]=G.matrix,D.castShadow){let X=t.get(D);X.shadowIntensity=G.intensity,X.shadowBias=G.bias,X.shadowNormalBias=G.normalBias,X.shadowRadius=G.radius,X.shadowMapSize=G.mapSize,i.spotShadow[T]=X,i.spotShadowMap[T]=O,p++}T++}else if(D.isRectAreaLight){let te=e.get(D);te.color.copy(B).multiplyScalar(V),te.halfWidth.set(D.width*.5,0,0),te.halfHeight.set(0,D.height*.5,0),i.rectArea[w]=te,w++}else if(D.isPointLight){let te=e.get(D);if(te.color.copy(D.color).multiplyScalar(D.intensity),te.distance=D.distance,te.decay=D.decay,D.castShadow){let G=D.shadow,X=t.get(D);X.shadowIntensity=G.intensity,X.shadowBias=G.bias,X.shadowNormalBias=G.normalBias,X.shadowRadius=G.radius,X.shadowMapSize=G.mapSize,X.shadowCameraNear=G.camera.near,X.shadowCameraFar=G.camera.far,i.pointShadow[_]=X,i.pointShadowMap[_]=O,i.pointShadowMatrix[_]=D.shadow.matrix,b++}i.point[_]=te,_++}else if(D.isHemisphereLight){let te=e.get(D);te.skyColor.copy(D.color).multiplyScalar(V),te.groundColor.copy(D.groundColor).multiplyScalar(V),i.hemi[A]=te,A++}}w>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=we.LTC_FLOAT_1,i.rectAreaLTC2=we.LTC_FLOAT_2):(i.rectAreaLTC1=we.LTC_HALF_1,i.rectAreaLTC2=we.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=f,i.ambient[2]=h;let R=i.hash;(R.sunLength!==d||R.directionalLength!==m||R.pointLength!==_||R.spotLength!==T||R.rectAreaLength!==w||R.hemiLength!==A||R.numSunShadows!==g||R.numDirectionalShadows!==E||R.numPointShadows!==b||R.numSpotShadows!==p||R.numSpotMaps!==S)&&(i.sun.length=d,i.directional.length=m,i.spot.length=T,i.rectArea.length=w,i.point.length=_,i.hemi.length=A,i.sunShadow.length=g,i.sunShadowMap.length=g,i.sunShadowMatrix.length=y,i.sunShadowCascade.length=y,i.directionalShadow.length=E,i.directionalShadowMap.length=E,i.directionalShadowMatrix.length=E,i.pointShadow.length=b,i.pointShadowMap.length=b,i.pointShadowMatrix.length=b,i.spotShadow.length=p,i.spotShadowMap.length=p,i.spotLightMatrix.length=p+S-P,i.spotLightMap.length=S,i.numSpotLightShadowsWithMaps=P,R.sunLength=d,R.directionalLength=m,R.pointLength=_,R.spotLength=T,R.rectAreaLength=w,R.hemiLength=A,R.numSunShadows=g,R.numDirectionalShadows=E,R.numPointShadows=b,R.numSpotShadows=p,R.numSpotMaps=S,i.version=p1++)}function l(c,u){let f=0,h=0,d=0,g=0,y=0,m=0,_=u.matrixWorldInverse;for(let T=0,w=c.length;T<w;T++){let A=c[T];if(A.isSunLight){let E=i.sun[f];E.direction.setFromMatrixPosition(A.matrixWorld),E.direction.transformDirection(_),f++}else if(A.isDirectionalLight){let E=i.directional[h];E.direction.setFromMatrixPosition(A.matrixWorld),s.setFromMatrixPosition(A.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(_),h++}else if(A.isSpotLight){let E=i.spot[g];E.position.setFromMatrixPosition(A.matrixWorld),E.position.applyMatrix4(_),E.direction.setFromMatrixPosition(A.matrixWorld),s.setFromMatrixPosition(A.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(_),g++}else if(A.isRectAreaLight){let E=i.rectArea[y];E.position.setFromMatrixPosition(A.matrixWorld),E.position.applyMatrix4(_),o.identity(),r.copy(A.matrixWorld),r.premultiply(_),o.extractRotation(r),E.halfWidth.set(A.width*.5,0,0),E.halfHeight.set(0,A.height*.5,0),E.halfWidth.applyMatrix4(o),E.halfHeight.applyMatrix4(o),y++}else if(A.isPointLight){let E=i.point[d];E.position.setFromMatrixPosition(A.matrixWorld),E.position.applyMatrix4(_),d++}else if(A.isHemisphereLight){let E=i.hemi[m];E.direction.setFromMatrixPosition(A.matrixWorld),E.direction.transformDirection(_),m++}}}return{setup:a,setupView:l,state:i}}function Uy(n){let e=new g1(n),t=[],i=[],s=[];function r(f){u.camera=f,t.length=0,i.length=0,s.length=0}function o(f){f.isLightProbeGrid?s.push(f):t.push(f)}function a(f){i.push(f)}function l(){e.setup(t),s.sort((f,h)=>f.priority-h.priority||f.id-h.id)}function c(f){e.setupView(t,f)}let u={lightsArray:t,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function _1(n){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new Uy(n),e.set(s,[a])):r>=o.length?(a=new Uy(n),o.push(a)):a=o[r],a}function i(){e=new WeakMap}return{get:t,dispose:i}}var x1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,y1=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,v1=[new $(1,0,0),new $(-1,0,0),new $(0,1,0),new $(0,-1,0),new $(0,0,1),new $(0,0,-1)],S1=[new $(0,-1,0),new $(0,-1,0),new $(0,0,1),new $(0,0,-1),new $(0,-1,0),new $(0,-1,0)],Oy=new Bt,al=new $,tm=new $;function M1(n,e,t){let i=new vr,s=new ft,r=new ft,o=new It,a=new Lu,l=new Nu,c={},u=t.maxTextureSize,f={[Fs]:vn,[vn]:Fs,[Ai]:Ai},h=new si({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ft},radius:{value:4}},vertexShader:x1,fragmentShader:y1}),d=h.clone();d.defines.HORIZONTAL_PASS=1;let g=new Ps;g.setAttribute("position",new vi(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new ii(g,h),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ja;let _=this.type;this.render=function(b,p,S){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||b.length===0)return;this.type===Dx&&(je("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ja);let P=n.getRenderTarget(),R=n.getActiveCubeFace(),N=n.getActiveMipmapLevel(),U=n.state;U.setBlending(Sr),U.buffers.depth.getReversed()===!0?U.buffers.color.setClear(0,0,0,0):U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);let D=_!==this.type;D&&p.traverse(function(B){B.material&&(Array.isArray(B.material)?B.material.forEach(V=>V.needsUpdate=!0):B.material.needsUpdate=!0)});for(let B=0,V=b.length;B<V;B++){let J=b[B],O=J.shadow;if(O===void 0){je("WebGLShadowMap:",J,"has no shadow.");continue}if(O.autoUpdate===!1&&O.needsUpdate===!1)continue;s.copy(O.mapSize);let te=O.getFrameExtents();s.multiply(te),r.copy(O.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/te.x),s.x=r.x*te.x,O.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/te.y),s.y=r.y*te.y,O.mapSize.y=r.y));let G=n.state.buffers.depth.getReversed();if(O.camera._reversedDepth=G,O.map===null||D===!0){if(O.map!==null&&(O.map.depthTexture!==null&&(O.map.depthTexture.dispose(),O.map.depthTexture=null),O.map.dispose()),this.type===zo){if(J.isPointLight){je("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}O.map=new Pn(s.x,s.y,{format:Os,type:oi,minFilter:un,magFilter:un,generateMipmaps:!1}),O.map.texture.name=J.name+".shadowMap",O.map.depthTexture=new Ki(s.x,s.y,zn),O.map.depthTexture.name=J.name+".shadowMapDepth",O.map.depthTexture.format=Si,O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=Lt,O.map.depthTexture.magFilter=Lt}else J.isPointLight?(O.map=new cl(s.x),O.map.depthTexture=new qa(s.x,ri)):(O.map=new Pn(s.x,s.y),O.map.depthTexture=new Ki(s.x,s.y,ri)),O.map.depthTexture.name=J.name+".shadowMap",O.map.depthTexture.format=Si,this.type===Ja?(O.map.depthTexture.compareFunction=G?Xp:Wp,O.map.depthTexture.minFilter=un,O.map.depthTexture.magFilter=un):(O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=Lt,O.map.depthTexture.magFilter=Lt);O.camera.updateProjectionMatrix()}O.map.isWebGLCubeRenderTarget!==!0&&(O.map.width!==s.x||O.map.height!==s.y)&&O.map.setSize(s.x,s.y);let X=O.map.isWebGLCubeRenderTarget?6:O.getViewportCount();J.isPointLight!==!0&&O.updateMatrices(J,S);let ue=(O.camera.layers.mask&4294967294)!==0?O.camera.layers:S.layers;for(let ve=0;ve<X;ve++){let fe=O.getCamera(ve);if(J.isPointLight){let q=O.camera,se=O.matrix,W=J.distance||q.far;W!==q.far&&(q.far=W,q.updateProjectionMatrix()),al.setFromMatrixPosition(J.matrixWorld),q.position.copy(al),tm.copy(q.position),tm.add(v1[ve]),q.up.copy(S1[ve]),q.lookAt(tm),q.updateMatrixWorld(),se.makeTranslation(-al.x,-al.y,-al.z),Oy.multiplyMatrices(q.projectionMatrix,q.matrixWorldInverse),O._frustum.setFromProjectionMatrix(Oy,q.coordinateSystem,q.reversedDepth)}if(O.map.isWebGLCubeRenderTarget)n.setRenderTarget(O.map,ve),n.clear();else{ve===0&&(n.setRenderTarget(O.map),n.clear());let q=O.getViewport(ve);o.set(r.x*q.x,r.y*q.y,r.x*q.z,r.y*q.w),U.viewport(o)}i=O.getFrustum(ve),A(p,S,fe,J,ue,this.type)}O.isPointLightShadow!==!0&&this.type===zo&&T(O,S),O.needsUpdate=!1}_=this.type,m.needsUpdate=!1,n.setRenderTarget(P,R,N)};function T(b,p){let S=e.update(y);h.defines.VSM_SAMPLES!==b.blurSamples&&(h.defines.VSM_SAMPLES=b.blurSamples,d.defines.VSM_SAMPLES=b.blurSamples,h.needsUpdate=!0,d.needsUpdate=!0),b.mapPass===null?b.mapPass=new Pn(s.x,s.y,{format:Os,type:oi}):(b.mapPass.width!==b.map.width||b.mapPass.height!==b.map.height)&&b.mapPass.setSize(b.map.width,b.map.height),h.uniforms.shadow_pass.value=b.map.depthTexture,h.uniforms.resolution.value.set(b.map.width,b.map.height),h.uniforms.radius.value=b.radius,n.setRenderTarget(b.mapPass),n.clear(),n.renderBufferDirect(p,null,S,h,y,null),d.uniforms.shadow_pass.value=b.mapPass.texture,d.uniforms.resolution.value.set(b.map.width,b.map.height),d.uniforms.radius.value=b.radius,n.setRenderTarget(b.map),n.clear(),n.renderBufferDirect(p,null,S,d,y,null)}function w(b,p,S,P){let R=null,N=S.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(N!==void 0)R=N;else if(R=S.isPointLight===!0?l:a,n.localClippingEnabled&&p.clipShadows===!0&&Array.isArray(p.clippingPlanes)&&p.clippingPlanes.length!==0||p.displacementMap&&p.displacementScale!==0||p.alphaMap&&p.alphaTest>0||p.map&&p.alphaTest>0||p.alphaToCoverage===!0){let U=R.uuid,D=p.uuid,B=c[U];B===void 0&&(B={},c[U]=B);let V=B[D];V===void 0&&(V=R.clone(),B[D]=V,p.addEventListener("dispose",E)),R=V}if(R.visible=p.visible,R.wireframe=p.wireframe,P===zo?R.side=p.shadowSide!==null?p.shadowSide:p.side:R.side=p.shadowSide!==null?p.shadowSide:f[p.side],R.alphaMap=p.alphaMap,R.alphaTest=p.alphaToCoverage===!0?.5:p.alphaTest,R.map=p.map,R.clipShadows=p.clipShadows,R.clippingPlanes=p.clippingPlanes,R.clipIntersection=p.clipIntersection,R.displacementMap=p.displacementMap,R.displacementScale=p.displacementScale,R.displacementBias=p.displacementBias,R.wireframeLinewidth=p.wireframeLinewidth,R.linewidth=p.linewidth,S.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let U=n.properties.get(R);U.light=S}return R}function A(b,p,S,P,R,N){if(b.visible===!1)return;if(b.layers.test(R)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&N===zo)&&(!b.frustumCulled||b.intersectsFrustum(i))){b.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,b.matrixWorld);let B=e.update(b),V=b.material;if(Array.isArray(V)){let J=B.groups;for(let O=0,te=J.length;O<te;O++){let G=J[O],X=V[G.materialIndex];if(X&&X.visible){let ue=w(b,X,P,N);b.onBeforeShadow(n,b,p,S,B,ue,G),n.renderBufferDirect(S,null,B,ue,b,G),b.onAfterShadow(n,b,p,S,B,ue,G)}}}else if(V.visible){let J=w(b,V,P,N);b.onBeforeShadow(n,b,p,S,B,J,null),n.renderBufferDirect(S,null,B,J,b,null),b.onAfterShadow(n,b,p,S,B,J,null)}}let D=b.children;for(let B=0,V=D.length;B<V;B++)A(D[B],p,S,P,R,N)}function E(b){b.target.removeEventListener("dispose",E);for(let S in c){let P=c[S],R=b.target.uuid;R in P&&(P[R].dispose(),delete P[R])}}}function b1(n,e){function t(){let I=!1,ee=new It,le=null,me=new It(0,0,0,0);return{setMask:function(Se){le!==Se&&!I&&(n.colorMask(Se,Se,Se,Se),le=Se)},setLocked:function(Se){I=Se},setClear:function(Se,ge,Ue,oe,Ze){Ze===!0&&(Se*=oe,ge*=oe,Ue*=oe),ee.set(Se,ge,Ue,oe),me.equals(ee)===!1&&(n.clearColor(Se,ge,Ue,oe),me.copy(ee))},reset:function(){I=!1,le=null,me.set(-1,0,0,0)}}}function i(){let I=!1,ee=!1,le=null,me=null,Se=null;return{setReversed:function(ge){if(ee!==ge){let Ue=e.get("EXT_clip_control");ge?Ue.clipControlEXT(Ue.LOWER_LEFT_EXT,Ue.ZERO_TO_ONE_EXT):Ue.clipControlEXT(Ue.LOWER_LEFT_EXT,Ue.NEGATIVE_ONE_TO_ONE_EXT),ee=ge;let oe=Se;Se=null,this.setClear(oe)}},getReversed:function(){return ee},setTest:function(ge){ge?H(n.DEPTH_TEST):re(n.DEPTH_TEST)},setMask:function(ge){le!==ge&&!I&&(n.depthMask(ge),le=ge)},setFunc:function(ge){if(ee&&(ge=fy[ge]),me!==ge){switch(ge){case du:n.depthFunc(n.NEVER);break;case pu:n.depthFunc(n.ALWAYS);break;case mu:n.depthFunc(n.LESS);break;case Io:n.depthFunc(n.LEQUAL);break;case gu:n.depthFunc(n.EQUAL);break;case _u:n.depthFunc(n.GEQUAL);break;case xu:n.depthFunc(n.GREATER);break;case yu:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}me=ge}},setLocked:function(ge){I=ge},setClear:function(ge){Se!==ge&&(Se=ge,ee&&(ge=1-ge),n.clearDepth(ge))},reset:function(){I=!1,le=null,me=null,Se=null,ee=!1}}}function s(){let I=!1,ee=null,le=null,me=null,Se=null,ge=null,Ue=null,oe=null,Ze=null;return{setTest:function(Pe){I||(Pe?H(n.STENCIL_TEST):re(n.STENCIL_TEST))},setMask:function(Pe){ee!==Pe&&!I&&(n.stencilMask(Pe),ee=Pe)},setFunc:function(Pe,ye,$e){(le!==Pe||me!==ye||Se!==$e)&&(n.stencilFunc(Pe,ye,$e),le=Pe,me=ye,Se=$e)},setOp:function(Pe,ye,$e){(ge!==Pe||Ue!==ye||oe!==$e)&&(n.stencilOp(Pe,ye,$e),ge=Pe,Ue=ye,oe=$e)},setLocked:function(Pe){I=Pe},setClear:function(Pe){Ze!==Pe&&(n.clearStencil(Pe),Ze=Pe)},reset:function(){I=!1,ee=null,le=null,me=null,Se=null,ge=null,Ue=null,oe=null,Ze=null}}}let r=new t,o=new i,a=new s,l={},c=new WeakMap,u={},f={},h={},d=new WeakMap,g=[],y=null,m=!1,_=null,T=null,w=null,A=null,E=null,b=null,p=null,S=new gt(0,0,0),P=0,R=!1,N=null,U=null,D=null,B=null,V=null,J=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),O=!1,te=0,G=n.getParameter(n.VERSION);G.indexOf("WebGL")!==-1?(te=parseFloat(/^WebGL (\d)/.exec(G)[1]),O=te>=1):G.indexOf("OpenGL ES")!==-1&&(te=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),O=te>=2);let X=null,ue={},ve=n.getParameter(n.SCISSOR_BOX),fe=n.getParameter(n.VIEWPORT),q=new It().fromArray(ve),se=new It().fromArray(fe);function W(I,ee,le,me){let Se=new Uint8Array(4),ge=n.createTexture();n.bindTexture(I,ge),n.texParameteri(I,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(I,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Ue=0;Ue<le;Ue++)I===n.TEXTURE_3D||I===n.TEXTURE_2D_ARRAY?n.texImage3D(ee,0,n.RGBA,1,1,me,0,n.RGBA,n.UNSIGNED_BYTE,Se):n.texImage2D(ee+Ue,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Se);return ge}let K={};K[n.TEXTURE_2D]=W(n.TEXTURE_2D,n.TEXTURE_2D,1),K[n.TEXTURE_CUBE_MAP]=W(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),K[n.TEXTURE_2D_ARRAY]=W(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),K[n.TEXTURE_3D]=W(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),H(n.DEPTH_TEST),o.setFunc(Io),Le(!1),et(vp),H(n.CULL_FACE),Me(Sr);function H(I){u[I]!==!0&&(n.enable(I),u[I]=!0)}function re(I){u[I]!==!1&&(n.disable(I),u[I]=!1)}function Ve(I,ee){return I===n.FRAMEBUFFER?h[n.DRAW_FRAMEBUFFER]===ee&&h[n.READ_FRAMEBUFFER]===ee?!1:(n.bindFramebuffer(n.FRAMEBUFFER,ee),h[n.DRAW_FRAMEBUFFER]=ee,h[n.READ_FRAMEBUFFER]=ee,!0):h[I]===ee?!1:(n.bindFramebuffer(I,ee),h[I]=ee,!0)}function ae(I){return I===n.FRAMEBUFFER&&(I=n.DRAW_FRAMEBUFFER),h[I]||null}function Re(I,ee){let le=g,me=!1;if(I){le=d.get(ee),le===void 0&&(le=[],d.set(ee,le));let Se=I.textures;if(le.length!==Se.length||le[0]!==n.COLOR_ATTACHMENT0){for(let ge=0,Ue=Se.length;ge<Ue;ge++)le[ge]=n.COLOR_ATTACHMENT0+ge;le.length=Se.length,me=!0}}else le[0]!==n.BACK&&(le[0]=n.BACK,me=!0);me&&n.drawBuffers(le)}function xe(I){return y!==I?(n.useProgram(I),y=I,!0):!1}let pe={[Mr]:n.FUNC_ADD,[Nx]:n.FUNC_SUBTRACT,[Fx]:n.FUNC_REVERSE_SUBTRACT};pe[Ux]=n.MIN,pe[Ox]=n.MAX;let Ae={[Bx]:n.ZERO,[Vx]:n.ONE,[zx]:n.SRC_COLOR,[Tp]:n.SRC_ALPHA,[qx]:n.SRC_ALPHA_SATURATE,[Wx]:n.DST_COLOR,[Gx]:n.DST_ALPHA,[kx]:n.ONE_MINUS_SRC_COLOR,[Ap]:n.ONE_MINUS_SRC_ALPHA,[Xx]:n.ONE_MINUS_DST_COLOR,[Hx]:n.ONE_MINUS_DST_ALPHA,[Yx]:n.CONSTANT_COLOR,[Zx]:n.ONE_MINUS_CONSTANT_COLOR,[$x]:n.CONSTANT_ALPHA,[Kx]:n.ONE_MINUS_CONSTANT_ALPHA};function Me(I,ee,le,me,Se,ge,Ue,oe,Ze,Pe){if(I===Sr){m===!0&&(re(n.BLEND),m=!1);return}if(m===!1&&(H(n.BLEND),m=!0),I!==Lx){if(I!==_||Pe!==R){if((T!==Mr||E!==Mr)&&(n.blendEquation(n.FUNC_ADD),T=Mr,E=Mr),Pe)switch(I){case ko:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Sp:n.blendFunc(n.ONE,n.ONE);break;case Mp:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case bp:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:Ke("WebGLState: Invalid blending: ",I);break}else switch(I){case ko:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Sp:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Mp:Ke("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case bp:Ke("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ke("WebGLState: Invalid blending: ",I);break}w=null,A=null,b=null,p=null,S.set(0,0,0),P=0,_=I,R=Pe}return}Se=Se||ee,ge=ge||le,Ue=Ue||me,(ee!==T||Se!==E)&&(n.blendEquationSeparate(pe[ee],pe[Se]),T=ee,E=Se),(le!==w||me!==A||ge!==b||Ue!==p)&&(n.blendFuncSeparate(Ae[le],Ae[me],Ae[ge],Ae[Ue]),w=le,A=me,b=ge,p=Ue),(oe.equals(S)===!1||Ze!==P)&&(n.blendColor(oe.r,oe.g,oe.b,Ze),S.copy(oe),P=Ze),_=I,R=!1}function We(I,ee){I.side===Ai?re(n.CULL_FACE):H(n.CULL_FACE);let le=I.side===vn;ee&&(le=!le),Le(le),I.blending===ko&&I.transparent===!1?Me(Sr):Me(I.blending,I.blendEquation,I.blendSrc,I.blendDst,I.blendEquationAlpha,I.blendSrcAlpha,I.blendDstAlpha,I.blendColor,I.blendAlpha,I.premultipliedAlpha),o.setFunc(I.depthFunc),o.setTest(I.depthTest),o.setMask(I.depthWrite),r.setMask(I.colorWrite);let me=I.stencilWrite;a.setTest(me),me&&(a.setMask(I.stencilWriteMask),a.setFunc(I.stencilFunc,I.stencilRef,I.stencilFuncMask),a.setOp(I.stencilFail,I.stencilZFail,I.stencilZPass)),Xe(I.polygonOffset,I.polygonOffsetFactor,I.polygonOffsetUnits),I.alphaToCoverage===!0?H(n.SAMPLE_ALPHA_TO_COVERAGE):re(n.SAMPLE_ALPHA_TO_COVERAGE)}function Le(I){N!==I&&(I?n.frontFace(n.CW):n.frontFace(n.CCW),N=I)}function et(I){I!==Ix?(H(n.CULL_FACE),I!==U&&(I===vp?n.cullFace(n.BACK):I===Px?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):re(n.CULL_FACE),U=I}function ze(I){I!==D&&(O&&n.lineWidth(I),D=I)}function Xe(I,ee,le){I?(H(n.POLYGON_OFFSET_FILL),(B!==ee||V!==le)&&(B=ee,V=le,o.getReversed()&&(ee=-ee,le=-le),n.polygonOffset(ee,le))):re(n.POLYGON_OFFSET_FILL)}function Qe(I){I?H(n.SCISSOR_TEST):re(n.SCISSOR_TEST)}function ke(I){I===void 0&&(I=n.TEXTURE0+J-1),X!==I&&(n.activeTexture(I),X=I)}function C(I,ee,le){le===void 0&&(X===null?le=n.TEXTURE0+J-1:le=X);let me=ue[le];me===void 0&&(me={type:void 0,texture:void 0},ue[le]=me),(me.type!==I||me.texture!==ee)&&(X!==le&&(n.activeTexture(le),X=le),n.bindTexture(I,ee||K[I]),me.type=I,me.texture=ee)}function Ie(){let I=ue[X];I!==void 0&&I.type!==void 0&&(n.bindTexture(I.type,null),I.type=void 0,I.texture=void 0)}function Ne(){try{n.compressedTexImage2D(...arguments)}catch(I){Ke("WebGLState:",I)}}function Ye(){try{n.compressedTexImage3D(...arguments)}catch(I){Ke("WebGLState:",I)}}function ie(){try{n.texSubImage2D(...arguments)}catch(I){Ke("WebGLState:",I)}}function tt(){try{n.texSubImage3D(...arguments)}catch(I){Ke("WebGLState:",I)}}function Ee(){try{n.compressedTexSubImage2D(...arguments)}catch(I){Ke("WebGLState:",I)}}function ce(){try{n.compressedTexSubImage3D(...arguments)}catch(I){Ke("WebGLState:",I)}}function M(){try{n.texStorage2D(...arguments)}catch(I){Ke("WebGLState:",I)}}function x(){try{n.texStorage3D(...arguments)}catch(I){Ke("WebGLState:",I)}}function F(){try{n.texImage2D(...arguments)}catch(I){Ke("WebGLState:",I)}}function ne(){try{n.texImage3D(...arguments)}catch(I){Ke("WebGLState:",I)}}function j(I){return f[I]!==void 0?f[I]:n.getParameter(I)}function he(I,ee){f[I]!==ee&&(n.pixelStorei(I,ee),f[I]=ee)}function de(I){q.equals(I)===!1&&(n.scissor(I.x,I.y,I.z,I.w),q.copy(I))}function Z(I){se.equals(I)===!1&&(n.viewport(I.x,I.y,I.z,I.w),se.copy(I))}function Q(I,ee){let le=c.get(ee);le===void 0&&(le=new WeakMap,c.set(ee,le));let me=le.get(I);me===void 0&&(me=n.getUniformBlockIndex(ee,I.name),n.uniformBlockBinding(ee,me,me),le.set(I,me))}function _e(I,ee,le){let Se=c.get(ee).get(I);l[Se]!==le&&(n.bindBufferBase(n.UNIFORM_BUFFER,Se,le),l[Se]=le)}function Fe(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),u={},f={},X=null,ue={},h={},l={},d=new WeakMap,g=[],y=null,m=!1,_=null,T=null,w=null,A=null,E=null,b=null,p=null,S=new gt(0,0,0),P=0,R=!1,N=null,U=null,D=null,B=null,V=null,q.set(0,0,n.canvas.width,n.canvas.height),se.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:H,disable:re,bindFramebuffer:Ve,getBoundFramebuffer:ae,drawBuffers:Re,useProgram:xe,setBlending:Me,setMaterial:We,setFlipSided:Le,setCullFace:et,setLineWidth:ze,setPolygonOffset:Xe,setScissorTest:Qe,activeTexture:ke,bindTexture:C,unbindTexture:Ie,compressedTexImage2D:Ne,compressedTexImage3D:Ye,texImage2D:F,texImage3D:ne,pixelStorei:he,getParameter:j,updateUBOMapping:Q,uniformBlockBinding:_e,texStorage2D:M,texStorage3D:x,texSubImage2D:ie,texSubImage3D:tt,compressedTexSubImage2D:Ee,compressedTexSubImage3D:ce,scissor:de,viewport:Z,reset:Fe}}function T1(n,e,t,i,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ft,u=new WeakMap,f=new Set,h,d=new WeakMap,g=new Set,y=new FinalizationRegistry(M=>g.delete(M)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(M,x){return m?new OffscreenCanvas(M,x):Po("canvas")}function T(M,x,F){let ne=1,j=ce(M);if((j.width>F||j.height>F)&&(ne=F/Math.max(j.width,j.height)),ne<1)if(typeof HTMLImageElement<"u"&&M instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&M instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&M instanceof ImageBitmap||typeof VideoFrame<"u"&&M instanceof VideoFrame){let he=Math.floor(ne*j.width),de=Math.floor(ne*j.height);h===void 0&&(h=_(he,de));let Z=x?_(he,de):h;return Z.width=he,Z.height=de,Z.getContext("2d").drawImage(M,0,0,he,de),je("WebGLRenderer: Texture has been resized from ("+j.width+"x"+j.height+") to ("+he+"x"+de+")."),Z}else return"data"in M&&je("WebGLRenderer: Image in DataTexture is too big ("+j.width+"x"+j.height+")."),M;return M}function w(M){return M.type===zn&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:M.generateMipmaps}function A(M){n.generateMipmap(M)}function E(M){return M.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:M.isWebGL3DRenderTarget?n.TEXTURE_3D:M.isWebGLArrayRenderTarget||M.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function b(M,x,F,ne,j,he=!1){if(M!==null){if(n[M]!==void 0)return n[M];je("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+M+"'")}let de;ne&&(de=e.get("EXT_texture_norm16"),de||je("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Z=x;if(x===n.RED&&(F===n.FLOAT&&(Z=n.R32F),F===n.HALF_FLOAT&&(Z=n.R16F),F===n.UNSIGNED_BYTE&&(Z=n.R8),F===n.UNSIGNED_SHORT&&de&&(Z=de.R16_EXT),F===n.SHORT&&de&&(Z=de.R16_SNORM_EXT)),x===n.RED_INTEGER&&(F===n.UNSIGNED_BYTE&&(Z=n.R8UI),F===n.UNSIGNED_SHORT&&(Z=n.R16UI),F===n.UNSIGNED_INT&&(Z=n.R32UI),F===n.BYTE&&(Z=n.R8I),F===n.SHORT&&(Z=n.R16I),F===n.INT&&(Z=n.R32I)),x===n.RG&&(F===n.FLOAT&&(Z=n.RG32F),F===n.HALF_FLOAT&&(Z=n.RG16F),F===n.UNSIGNED_BYTE&&(Z=n.RG8),F===n.UNSIGNED_SHORT&&de&&(Z=de.RG16_EXT),F===n.SHORT&&de&&(Z=de.RG16_SNORM_EXT)),x===n.RG_INTEGER&&(F===n.UNSIGNED_BYTE&&(Z=n.RG8UI),F===n.UNSIGNED_SHORT&&(Z=n.RG16UI),F===n.UNSIGNED_INT&&(Z=n.RG32UI),F===n.BYTE&&(Z=n.RG8I),F===n.SHORT&&(Z=n.RG16I),F===n.INT&&(Z=n.RG32I)),x===n.RGB_INTEGER&&(F===n.UNSIGNED_BYTE&&(Z=n.RGB8UI),F===n.UNSIGNED_SHORT&&(Z=n.RGB16UI),F===n.UNSIGNED_INT&&(Z=n.RGB32UI),F===n.BYTE&&(Z=n.RGB8I),F===n.SHORT&&(Z=n.RGB16I),F===n.INT&&(Z=n.RGB32I)),x===n.RGBA_INTEGER&&(F===n.UNSIGNED_BYTE&&(Z=n.RGBA8UI),F===n.UNSIGNED_SHORT&&(Z=n.RGBA16UI),F===n.UNSIGNED_INT&&(Z=n.RGBA32UI),F===n.BYTE&&(Z=n.RGBA8I),F===n.SHORT&&(Z=n.RGBA16I),F===n.INT&&(Z=n.RGBA32I)),x===n.RGB&&(F===n.UNSIGNED_SHORT&&de&&(Z=de.RGB16_EXT),F===n.SHORT&&de&&(Z=de.RGB16_SNORM_EXT),F===n.UNSIGNED_INT_5_9_9_9_REV&&(Z=n.RGB9_E5),F===n.UNSIGNED_INT_10F_11F_11F_REV&&(Z=n.R11F_G11F_B10F)),x===n.RGBA){let Q=he?Ba:ut.getTransfer(j);F===n.FLOAT&&(Z=n.RGBA32F),F===n.HALF_FLOAT&&(Z=n.RGBA16F),F===n.UNSIGNED_BYTE&&(Z=Q===vt?n.SRGB8_ALPHA8:n.RGBA8),F===n.UNSIGNED_SHORT&&de&&(Z=de.RGBA16_EXT),F===n.SHORT&&de&&(Z=de.RGBA16_SNORM_EXT),F===n.UNSIGNED_SHORT_4_4_4_4&&(Z=n.RGBA4),F===n.UNSIGNED_SHORT_5_5_5_1&&(Z=n.RGB5_A1)}return(Z===n.R16F||Z===n.R32F||Z===n.RG16F||Z===n.RG32F||Z===n.RGBA16F||Z===n.RGBA32F)&&e.get("EXT_color_buffer_float"),Z}function p(M,x){let F;return M?x===null||x===ri||x===Tr?F=n.DEPTH24_STENCIL8:x===zn?F=n.DEPTH32F_STENCIL8:x===Go&&(F=n.DEPTH24_STENCIL8,je("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):x===null||x===ri||x===Tr?F=n.DEPTH_COMPONENT24:x===zn?F=n.DEPTH_COMPONENT32F:x===Go&&(F=n.DEPTH_COMPONENT16),F}function S(M,x){return w(M)===!0||M.isFramebufferTexture&&M.minFilter!==Lt&&M.minFilter!==un?Math.log2(Math.max(x.width,x.height))+1:M.mipmaps.length>0?M.mipmaps.length:M.isCompressedTexture&&Array.isArray(M.image)?x.mipmaps.length:1}function P(M){let x=new WeakRef(M);i.get(M).__ref=x,g.add(x),y.register(M,x,x)}function R(M){let x=i.get(M).__ref;x!==void 0&&(g.delete(x),y.unregister(x))}function N(M){D(M.target)}function U(M){B(M.target)}function D(M){M.removeEventListener("dispose",N),R(M),J(M),M.isVideoTexture&&u.delete(M),M.isHTMLTexture&&f.delete(M)}function B(M){M.removeEventListener("dispose",U),R(M),te(M)}function V(){for(let M of g){let x=M.deref();x!==void 0&&(x.isRenderTarget===!0?B(x):D(x))}g.clear(),f.clear()}function J(M){let x=i.get(M);if(x.__webglInit===void 0)return;let F=M.source,ne=d.get(F);if(ne){let j=ne[x.__cacheKey];j.usedTimes--,j.usedTimes===0&&O(M),Object.keys(ne).length===0&&d.delete(F)}i.remove(M)}function O(M){let x=i.get(M);n.deleteTexture(x.__webglTexture);let F=M.source,ne=d.get(F);delete ne[x.__cacheKey],o.memory.textures--}function te(M){let x=i.get(M);x.__depthDisposeCallback&&x.__depthDisposeCallback();let F=M.depthTexture;if(F&&F.renderTarget===M&&D(F),M.isWebGLCubeRenderTarget)for(let j=0;j<6;j++){if(Array.isArray(x.__webglFramebuffer[j]))for(let he=0;he<x.__webglFramebuffer[j].length;he++)n.deleteFramebuffer(x.__webglFramebuffer[j][he]);else n.deleteFramebuffer(x.__webglFramebuffer[j]);x.__webglDepthbuffer&&n.deleteRenderbuffer(x.__webglDepthbuffer[j])}else{if(Array.isArray(x.__webglFramebuffer))for(let j=0;j<x.__webglFramebuffer.length;j++)n.deleteFramebuffer(x.__webglFramebuffer[j]);else n.deleteFramebuffer(x.__webglFramebuffer);if(x.__webglDepthbuffer&&n.deleteRenderbuffer(x.__webglDepthbuffer),x.__webglMultisampledFramebuffer&&n.deleteFramebuffer(x.__webglMultisampledFramebuffer),x.__webglColorRenderbuffer)for(let j=0;j<x.__webglColorRenderbuffer.length;j++)x.__webglColorRenderbuffer[j]&&n.deleteRenderbuffer(x.__webglColorRenderbuffer[j]);x.__webglDepthRenderbuffer&&n.deleteRenderbuffer(x.__webglDepthRenderbuffer)}let ne=M.textures;for(let j=0,he=ne.length;j<he;j++){let de=i.get(ne[j]);de.__webglTexture&&(n.deleteTexture(de.__webglTexture),o.memory.textures--),i.remove(ne[j])}i.remove(M)}let G=0;function X(){G=0}function ue(){return G}function ve(M){G=M}function fe(){let M=G;return M>=s.maxTextures&&je("WebGLTextures: Trying to use "+(M+1)+" texture units while this GPU supports only "+s.maxTextures),G+=1,M}function q(M){let x=[];return x.push(M.wrapS),x.push(M.wrapT),x.push(M.wrapR||0),x.push(M.magFilter),x.push(M.minFilter),x.push(M.anisotropy),x.push(M.internalFormat),x.push(M.format),x.push(M.type),x.push(M.generateMipmaps),x.push(M.mipmapsAutoUpdate),x.push(M.premultiplyAlpha),x.push(M.flipY),x.push(M.unpackAlignment),x.push(M.colorSpace),x.join()}function se(M,x){let F=i.get(M);if(M.isVideoTexture&&tt(M),M.isRenderTargetTexture===!1&&M.isExternalTexture!==!0&&M.version>0&&F.__version!==M.version){let ne=M.image;if(ne===null)je("WebGLRenderer: Texture marked for update but no image data found.");else if(ne.complete===!1)je("WebGLRenderer: Texture marked for update but image is incomplete");else{Me(F,M,x);return}}else M.isExternalTexture&&(F.__webglTexture=M.sourceTexture?M.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,F.__webglTexture,n.TEXTURE0+x)}function W(M,x){let F=i.get(M);if(M.isRenderTargetTexture===!1&&M.version>0&&F.__version!==M.version){Me(F,M,x);return}else M.isExternalTexture&&(F.__webglTexture=M.sourceTexture?M.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,F.__webglTexture,n.TEXTURE0+x)}function K(M,x){let F=i.get(M);if(M.isRenderTargetTexture===!1&&M.version>0&&F.__version!==M.version){Me(F,M,x);return}t.bindTexture(n.TEXTURE_3D,F.__webglTexture,n.TEXTURE0+x)}function H(M,x){let F=i.get(M);if(M.version>0&&F.__version!==M.version){We(F,M,x);return}t.bindTexture(n.TEXTURE_CUBE_MAP,F.__webglTexture,n.TEXTURE0+x)}let re={[vu]:n.REPEAT,[xi]:n.CLAMP_TO_EDGE,[Su]:n.MIRRORED_REPEAT},Ve={[Lt]:n.NEAREST,[Yu]:n.NEAREST_MIPMAP_NEAREST,[Fp]:n.NEAREST_MIPMAP_LINEAR,[un]:n.LINEAR,[Qx]:n.LINEAR_MIPMAP_NEAREST,[br]:n.LINEAR_MIPMAP_LINEAR},ae={[iy]:n.NEVER,[qp]:n.ALWAYS,[sy]:n.LESS,[Wp]:n.LEQUAL,[ry]:n.EQUAL,[Xp]:n.GEQUAL,[oy]:n.GREATER,[ay]:n.NOTEQUAL};function Re(M,x){let F=x.magFilter,ne=x.minFilter;if(x.type===zn&&x.format!==Si&&x.format!==wi&&e.has("OES_texture_float_linear")===!1&&((F!==Lt||ne!==Lt&&ne!==Yu)&&yi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),F=Lt,ne=ne!==Lt&&ne!==un&&x.mipmaps.length>0?Yu:Lt),n.texParameteri(M,n.TEXTURE_WRAP_S,re[x.wrapS]),n.texParameteri(M,n.TEXTURE_WRAP_T,re[x.wrapT]),(M===n.TEXTURE_3D||M===n.TEXTURE_2D_ARRAY)&&n.texParameteri(M,n.TEXTURE_WRAP_R,re[x.wrapR]),n.texParameteri(M,n.TEXTURE_MAG_FILTER,Ve[F]),n.texParameteri(M,n.TEXTURE_MIN_FILTER,Ve[ne]),x.compareFunction&&(n.texParameteri(M,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(M,n.TEXTURE_COMPARE_FUNC,ae[x.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(x.magFilter===Lt||x.minFilter!==Fp&&x.minFilter!==br||x.type===zn&&e.has("OES_texture_float_linear")===!1)return;if(x.anisotropy>1||i.get(x).__currentAnisotropy){let j=e.get("EXT_texture_filter_anisotropic");n.texParameterf(M,j.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(x.anisotropy,s.getMaxAnisotropy())),i.get(x).__currentAnisotropy=x.anisotropy}}}function xe(M,x){let F=!1;M.__webglInit===void 0&&(M.__webglInit=!0,x.addEventListener("dispose",N),P(x));let ne=x.source,j=d.get(ne);j===void 0&&(j={},d.set(ne,j));let he=q(x);if(he!==M.__cacheKey){j[he]===void 0&&(j[he]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,F=!0),j[he].usedTimes++;let de=j[M.__cacheKey];de!==void 0&&(j[M.__cacheKey].usedTimes--,de.usedTimes===0&&O(x)),M.__cacheKey=he,M.__webglTexture=j[he].texture}return F}function pe(M,x,F){return Math.floor(Math.floor(M/F)/x)}function Ae(M,x,F,ne){let he=M.updateRanges;if(he.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,x.width,x.height,F,ne,x.data);else{he.sort((Fe,I)=>Fe.start-I.start);let de=0;for(let Fe=1;Fe<he.length;Fe++){let I=he[de],ee=he[Fe],le=I.start+I.count,me=pe(ee.start,x.width,4),Se=pe(I.start,x.width,4);ee.start<=le+1&&me===Se&&pe(ee.start+ee.count-1,x.width,4)===me?I.count=Math.max(I.count,ee.start+ee.count-I.start):(++de,he[de]=ee)}he.length=de+1;let Z=t.getParameter(n.UNPACK_ROW_LENGTH),Q=t.getParameter(n.UNPACK_SKIP_PIXELS),_e=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,x.width);for(let Fe=0,I=he.length;Fe<I;Fe++){let ee=he[Fe],le=Math.floor(ee.start/4),me=Math.ceil(ee.count/4),Se=le%x.width,ge=Math.floor(le/x.width),Ue=me,oe=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,Se),t.pixelStorei(n.UNPACK_SKIP_ROWS,ge),t.texSubImage2D(n.TEXTURE_2D,0,Se,ge,Ue,oe,F,ne,x.data)}M.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,Z),t.pixelStorei(n.UNPACK_SKIP_PIXELS,Q),t.pixelStorei(n.UNPACK_SKIP_ROWS,_e)}}function Me(M,x,F){let ne=n.TEXTURE_2D;(x.isDataArrayTexture||x.isCompressedArrayTexture)&&(ne=n.TEXTURE_2D_ARRAY),x.isData3DTexture&&(ne=n.TEXTURE_3D);let j=xe(M,x),he=x.source;t.bindTexture(ne,M.__webglTexture,n.TEXTURE0+F);let de=i.get(he);if(he.version!==de.__version||j===!0){if(t.activeTexture(n.TEXTURE0+F),(typeof ImageBitmap<"u"&&x.image instanceof ImageBitmap)===!1){let oe=ut.getPrimaries(ut.workingColorSpace),Ze=x.colorSpace===ji?null:ut.getPrimaries(x.colorSpace),Pe=x.colorSpace===ji||oe===Ze?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,x.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Pe)}t.pixelStorei(n.UNPACK_ALIGNMENT,x.unpackAlignment);let Q=T(x.image,!1,s.maxTextureSize);Q=Ee(x,Q);let _e=r.convert(x.format,x.colorSpace),Fe=r.convert(x.type),I=b(x.internalFormat,_e,Fe,x.normalized,x.colorSpace,x.isVideoTexture);Re(ne,x);let ee,le=x.mipmaps,me=x.isVideoTexture!==!0,Se=de.__version===void 0||j===!0,ge=he.dataReady,Ue=S(x,Q);if(x.isDepthTexture)I=p(x.format===wi,x.type),Se&&(me?t.texStorage2D(n.TEXTURE_2D,1,I,Q.width,Q.height):t.texImage2D(n.TEXTURE_2D,0,I,Q.width,Q.height,0,_e,Fe,null));else if(x.isDataTexture)if(le.length>0){me&&Se&&t.texStorage2D(n.TEXTURE_2D,Ue,I,le[0].width,le[0].height);for(let oe=0,Ze=le.length;oe<Ze;oe++)ee=le[oe],me?ge&&t.texSubImage2D(n.TEXTURE_2D,oe,0,0,ee.width,ee.height,_e,Fe,ee.data):t.texImage2D(n.TEXTURE_2D,oe,I,ee.width,ee.height,0,_e,Fe,ee.data);x.generateMipmaps=!1}else me?(Se&&t.texStorage2D(n.TEXTURE_2D,Ue,I,Q.width,Q.height),ge&&Ae(x,Q,_e,Fe)):t.texImage2D(n.TEXTURE_2D,0,I,Q.width,Q.height,0,_e,Fe,Q.data);else if(x.isCompressedTexture)if(x.isCompressedArrayTexture){me&&Se&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Ue,I,le[0].width,le[0].height,Q.depth);for(let oe=0,Ze=le.length;oe<Ze;oe++)if(ee=le[oe],x.format!==ai)if(_e!==null)if(me){if(ge)if(x.layerUpdates.size>0){let Pe=Qp(ee.width,ee.height,x.format,x.type);for(let ye of x.layerUpdates){let $e=ee.data.subarray(ye*Pe/ee.data.BYTES_PER_ELEMENT,(ye+1)*Pe/ee.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,oe,0,0,ye,ee.width,ee.height,1,_e,$e)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,oe,0,0,0,ee.width,ee.height,Q.depth,_e,ee.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,oe,I,ee.width,ee.height,Q.depth,0,ee.data,0,0);else je("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else me?ge&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,oe,0,0,0,ee.width,ee.height,Q.depth,_e,Fe,ee.data):t.texImage3D(n.TEXTURE_2D_ARRAY,oe,I,ee.width,ee.height,Q.depth,0,_e,Fe,ee.data);x.layerUpdates.size>0&&x.clearLayerUpdates()}else{me&&Se&&t.texStorage2D(n.TEXTURE_2D,Ue,I,le[0].width,le[0].height);for(let oe=0,Ze=le.length;oe<Ze;oe++)ee=le[oe],x.format!==ai?_e!==null?me?ge&&t.compressedTexSubImage2D(n.TEXTURE_2D,oe,0,0,ee.width,ee.height,_e,ee.data):t.compressedTexImage2D(n.TEXTURE_2D,oe,I,ee.width,ee.height,0,ee.data):je("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):me?ge&&t.texSubImage2D(n.TEXTURE_2D,oe,0,0,ee.width,ee.height,_e,Fe,ee.data):t.texImage2D(n.TEXTURE_2D,oe,I,ee.width,ee.height,0,_e,Fe,ee.data)}else if(x.isDataArrayTexture)if(me){if(Se&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Ue,I,Q.width,Q.height,Q.depth),ge)if(x.layerUpdates.size>0){let oe=Qp(Q.width,Q.height,x.format,x.type);for(let Ze of x.layerUpdates){let Pe=Q.data.subarray(Ze*oe/Q.data.BYTES_PER_ELEMENT,(Ze+1)*oe/Q.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Ze,Q.width,Q.height,1,_e,Fe,Pe)}x.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,Q.width,Q.height,Q.depth,_e,Fe,Q.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,I,Q.width,Q.height,Q.depth,0,_e,Fe,Q.data);else if(x.isData3DTexture)me?(Se&&t.texStorage3D(n.TEXTURE_3D,Ue,I,Q.width,Q.height,Q.depth),ge&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,Q.width,Q.height,Q.depth,_e,Fe,Q.data)):t.texImage3D(n.TEXTURE_3D,0,I,Q.width,Q.height,Q.depth,0,_e,Fe,Q.data);else if(x.isFramebufferTexture){if(Se)if(me)t.texStorage2D(n.TEXTURE_2D,Ue,I,Q.width,Q.height);else{let oe=Q.width,Ze=Q.height;for(let Pe=0;Pe<Ue;Pe++)t.texImage2D(n.TEXTURE_2D,Pe,I,oe,Ze,0,_e,Fe,null),oe>>=1,Ze>>=1}}else if(x.isHTMLTexture){if(typeof n.texElementSubImage2D=="function"){let oe=n.canvas;if(oe.getAttribute("content")!=="drawable"&&oe.setAttribute("content","drawable"),Q.hasAttribute("drawable")||Q.setAttribute("drawable",""),Q.parentNode!==oe){oe.appendChild(Q),f.add(x),oe.onpaint=$e=>{let At=$e.changedElements;for(let tn of f)At.includes(tn.image)&&(tn.needsUpdate=!0)},oe.requestPaint();return}let Ze;try{Ze=oe.getElementImageDefaultSize(Q)}catch($e){if($e.name!=="InvalidStateError")throw $e;oe.requestPaint();return}let Pe=Math.ceil(Ze.width),ye=Math.ceil(Ze.height);if(Pe===0||ye===0)return;(Se||M.__width!==Pe||M.__height!==ye)&&(t.texImage2D(n.TEXTURE_2D,0,n.RGBA8,Pe,ye,0,n.RGBA,n.UNSIGNED_BYTE,null),M.__width=Pe,M.__height=ye),n.texElementSubImage2D(n.TEXTURE_2D,0,0,0,Q,{width:Pe,height:ye}),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(le.length>0){if(me&&Se){let oe=ce(le[0]);t.texStorage2D(n.TEXTURE_2D,Ue,I,oe.width,oe.height)}for(let oe=0,Ze=le.length;oe<Ze;oe++)ee=le[oe],me?ge&&t.texSubImage2D(n.TEXTURE_2D,oe,0,0,_e,Fe,ee):t.texImage2D(n.TEXTURE_2D,oe,I,_e,Fe,ee);x.generateMipmaps=!1}else if(me){if(Se){let oe=ce(Q);t.texStorage2D(n.TEXTURE_2D,Ue,I,oe.width,oe.height)}ge&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,_e,Fe,Q)}else t.texImage2D(n.TEXTURE_2D,0,I,_e,Fe,Q);w(x)&&x.mipmapsAutoUpdate===!0&&A(ne),de.__version=he.version,x.onUpdate&&x.onUpdate(x)}M.__version=x.version}function We(M,x,F){if(x.image.length!==6)return;let ne=xe(M,x),j=x.source;t.bindTexture(n.TEXTURE_CUBE_MAP,M.__webglTexture,n.TEXTURE0+F);let he=i.get(j);if(j.version!==he.__version||ne===!0){t.activeTexture(n.TEXTURE0+F);let de=ut.getPrimaries(ut.workingColorSpace),Z=x.colorSpace===ji?null:ut.getPrimaries(x.colorSpace),Q=x.colorSpace===ji||de===Z?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,x.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,x.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Q);let _e=x.isCompressedTexture||x.image[0].isCompressedTexture,Fe=x.image[0]&&x.image[0].isDataTexture,I=[];for(let ye=0;ye<6;ye++)!_e&&!Fe?I[ye]=T(x.image[ye],!0,s.maxCubemapSize):I[ye]=Fe?x.image[ye].image:x.image[ye],I[ye]=Ee(x,I[ye]);let ee=I[0],le=r.convert(x.format,x.colorSpace),me=r.convert(x.type),Se=b(x.internalFormat,le,me,x.normalized,x.colorSpace),ge=x.isVideoTexture!==!0,Ue=he.__version===void 0||ne===!0,oe=j.dataReady,Ze=S(x,ee);Re(n.TEXTURE_CUBE_MAP,x);let Pe;if(x.isDepthTexture){if(Se=p(x.format===wi,x.type),Ue)if(ge)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,Se,ee.width,ee.height);else for(let ye=0;ye<6;ye++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,Se,ee.width,ee.height,0,le,me,null)}else if(_e){ge&&Ue&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Ze,Se,ee.width,ee.height);for(let ye=0;ye<6;ye++){Pe=I[ye].mipmaps;for(let $e=0;$e<Pe.length;$e++){let At=Pe[$e];x.format!==ai?le!==null?ge?oe&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,$e,0,0,At.width,At.height,le,At.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,$e,Se,At.width,At.height,0,At.data):je("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ge?oe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,$e,0,0,At.width,At.height,le,me,At.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,$e,Se,At.width,At.height,0,le,me,At.data)}}}else{if(Pe=x.mipmaps,ge&&Ue){Pe.length>0&&Ze++;let ye=ce(I[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Ze,Se,ye.width,ye.height)}for(let ye=0;ye<6;ye++)if(Fe){ge?oe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,0,0,I[ye].width,I[ye].height,le,me,I[ye].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,Se,I[ye].width,I[ye].height,0,le,me,I[ye].data);for(let $e=0;$e<Pe.length;$e++){let tn=Pe[$e].image[ye].image;ge?oe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,$e+1,0,0,tn.width,tn.height,le,me,tn.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,$e+1,Se,tn.width,tn.height,0,le,me,tn.data)}}else{ge?oe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,0,0,le,me,I[ye]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,Se,le,me,I[ye]);for(let $e=0;$e<Pe.length;$e++){let At=Pe[$e];ge?oe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,$e+1,0,0,le,me,At.image[ye]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,$e+1,Se,le,me,At.image[ye])}}}w(x)&&x.mipmapsAutoUpdate===!0&&A(n.TEXTURE_CUBE_MAP),he.__version=j.version,x.onUpdate&&x.onUpdate(x)}M.__version=x.version}function Le(M,x,F,ne,j,he){let de=r.convert(F.format,F.colorSpace),Z=r.convert(F.type),Q=b(F.internalFormat,de,Z,F.normalized,F.colorSpace),_e=i.get(x),Fe=i.get(F);if(Fe.__renderTarget=x,!_e.__hasExternalTextures){let I=Math.max(1,x.width>>he),ee=Math.max(1,x.height>>he);j===n.TEXTURE_3D||j===n.TEXTURE_2D_ARRAY?t.texImage3D(j,he,Q,I,ee,x.depth,0,de,Z,null):t.texImage2D(j,he,Q,I,ee,0,de,Z,null)}t.bindFramebuffer(n.FRAMEBUFFER,M),ie(x)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ne,j,Fe.__webglTexture,0,Ye(x)):(j===n.TEXTURE_2D||j>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&j<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,ne,j,Fe.__webglTexture,he),t.bindFramebuffer(n.FRAMEBUFFER,null)}function et(M,x,F){if(n.bindRenderbuffer(n.RENDERBUFFER,M),x.depthBuffer){let ne=x.depthTexture,j=ne&&ne.isDepthTexture?ne.type:null,he=p(x.stencilBuffer,j),de=x.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;ie(x)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ye(x),he,x.width,x.height):F?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ye(x),he,x.width,x.height):n.renderbufferStorage(n.RENDERBUFFER,he,x.width,x.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,de,n.RENDERBUFFER,M)}else{let ne=x.textures;for(let j=0;j<ne.length;j++){let he=ne[j],de=r.convert(he.format,he.colorSpace),Z=r.convert(he.type),Q=b(he.internalFormat,de,Z,he.normalized,he.colorSpace);ie(x)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ye(x),Q,x.width,x.height):F?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ye(x),Q,x.width,x.height):n.renderbufferStorage(n.RENDERBUFFER,Q,x.width,x.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function ze(M,x,F){let ne=x.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,M),!(x.depthTexture&&x.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let j=i.get(x.depthTexture);j.__renderTarget=x;let he=ne?x.depthTexture.image[0]:x.depthTexture.image;(!j.__webglTexture||he.width!==x.width||he.height!==x.height)&&(he.width=x.width,he.height=x.height,x.depthTexture.needsUpdate=!0),ne?H(x.depthTexture,0):se(x.depthTexture,0);let de=j.__webglTexture,Z=Ye(x),Q=ne?n.TEXTURE_CUBE_MAP_POSITIVE_X+F:n.TEXTURE_2D,_e=x.depthTexture.format===wi?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(x.depthTexture.format===Si)ie(x)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,_e,Q,de,0,Z):n.framebufferTexture2D(n.FRAMEBUFFER,_e,Q,de,0);else if(x.depthTexture.format===wi)ie(x)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,_e,Q,de,0,Z):n.framebufferTexture2D(n.FRAMEBUFFER,_e,Q,de,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Xe(M){let x=i.get(M),F=M.isWebGLCubeRenderTarget===!0;if(x.__boundDepthTexture!==M.depthTexture){let ne=M.depthTexture;if(x.__depthDisposeCallback&&x.__depthDisposeCallback(),ne){let j=()=>{delete x.__boundDepthTexture,delete x.__depthDisposeCallback,ne.removeEventListener("dispose",j)};ne.addEventListener("dispose",j),x.__depthDisposeCallback=j}x.__boundDepthTexture=ne}if(M.depthTexture&&!x.__autoAllocateDepthBuffer)if(F)for(let ne=0;ne<6;ne++)ze(x.__webglFramebuffer[ne],M,ne);else M.texture.mipmaps.length>0?ze(x.__webglFramebuffer[0],M,0):ze(x.__webglFramebuffer,M,0);else if(F){x.__webglDepthbuffer=[];for(let ne=0;ne<6;ne++)if(t.bindFramebuffer(n.FRAMEBUFFER,x.__webglFramebuffer[ne]),x.__webglDepthbuffer[ne]===void 0)x.__webglDepthbuffer[ne]=n.createRenderbuffer(),et(x.__webglDepthbuffer[ne],M,!1);else{let j=M.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,he=x.__webglDepthbuffer[ne];n.bindRenderbuffer(n.RENDERBUFFER,he),n.framebufferRenderbuffer(n.FRAMEBUFFER,j,n.RENDERBUFFER,he)}}else if(M.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,x.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,x.__webglFramebuffer),x.__webglDepthbuffer===void 0)x.__webglDepthbuffer=n.createRenderbuffer(),et(x.__webglDepthbuffer,M,!1);else{let j=M.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,he=x.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,he),n.framebufferRenderbuffer(n.FRAMEBUFFER,j,n.RENDERBUFFER,he)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function Qe(M,x,F){let ne=i.get(M);x!==void 0&&Le(ne.__webglFramebuffer,M,M.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),F!==void 0&&Xe(M)}function ke(M){let x=M.texture,F=i.get(M),ne=i.get(x);M.addEventListener("dispose",U),P(M);let j=M.textures,he=M.isWebGLCubeRenderTarget===!0,de=j.length>1;if(de||(ne.__webglTexture===void 0&&(ne.__webglTexture=n.createTexture()),ne.__version=x.version,o.memory.textures++),he){F.__webglFramebuffer=[];for(let Z=0;Z<6;Z++)if(x.mipmaps.length>0){F.__webglFramebuffer[Z]=[];for(let Q=0;Q<x.mipmaps.length;Q++)F.__webglFramebuffer[Z][Q]=n.createFramebuffer()}else F.__webglFramebuffer[Z]=n.createFramebuffer()}else{if(x.mipmaps.length>0){F.__webglFramebuffer=[];for(let Z=0;Z<x.mipmaps.length;Z++)F.__webglFramebuffer[Z]=n.createFramebuffer()}else F.__webglFramebuffer=n.createFramebuffer();if(de)for(let Z=0,Q=j.length;Z<Q;Z++){let _e=i.get(j[Z]);_e.__webglTexture===void 0&&(_e.__webglTexture=n.createTexture(),o.memory.textures++)}if(M.samples>0&&ie(M)===!1){F.__webglMultisampledFramebuffer=n.createFramebuffer(),F.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,F.__webglMultisampledFramebuffer);for(let Z=0;Z<j.length;Z++){let Q=j[Z];F.__webglColorRenderbuffer[Z]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,F.__webglColorRenderbuffer[Z]);let _e=r.convert(Q.format,Q.colorSpace),Fe=r.convert(Q.type),I=b(Q.internalFormat,_e,Fe,Q.normalized,Q.colorSpace,M.isXRRenderTarget===!0),ee=Ye(M);n.renderbufferStorageMultisample(n.RENDERBUFFER,ee,I,M.width,M.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Z,n.RENDERBUFFER,F.__webglColorRenderbuffer[Z])}n.bindRenderbuffer(n.RENDERBUFFER,null),M.depthBuffer&&(F.__webglDepthRenderbuffer=n.createRenderbuffer(),et(F.__webglDepthRenderbuffer,M,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(he){t.bindTexture(n.TEXTURE_CUBE_MAP,ne.__webglTexture),Re(n.TEXTURE_CUBE_MAP,x);for(let Z=0;Z<6;Z++)if(x.mipmaps.length>0)for(let Q=0;Q<x.mipmaps.length;Q++)Le(F.__webglFramebuffer[Z][Q],M,x,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,Q);else Le(F.__webglFramebuffer[Z],M,x,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0);w(x)?A(n.TEXTURE_CUBE_MAP):x.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,x.mipmaps.length-1),t.unbindTexture()}else if(de){for(let Z=0,Q=j.length;Z<Q;Z++){let _e=j[Z],Fe=i.get(_e),I=n.TEXTURE_2D;(M.isWebGL3DRenderTarget||M.isWebGLArrayRenderTarget)&&(I=M.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(I,Fe.__webglTexture),Re(I,_e),Le(F.__webglFramebuffer,M,_e,n.COLOR_ATTACHMENT0+Z,I,0),w(_e)&&A(I)}t.unbindTexture()}else{let Z=n.TEXTURE_2D;if((M.isWebGL3DRenderTarget||M.isWebGLArrayRenderTarget)&&(Z=M.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(Z,ne.__webglTexture),Re(Z,x),x.mipmaps.length>0)for(let Q=0;Q<x.mipmaps.length;Q++)Le(F.__webglFramebuffer[Q],M,x,n.COLOR_ATTACHMENT0,Z,Q);else Le(F.__webglFramebuffer,M,x,n.COLOR_ATTACHMENT0,Z,0);w(x)?A(Z):x.mipmaps.length>0&&n.texParameteri(Z,n.TEXTURE_MAX_LEVEL,x.mipmaps.length-1),t.unbindTexture()}M.depthBuffer&&Xe(M)}function C(M){let x=M.textures;for(let F=0,ne=x.length;F<ne;F++){let j=x[F];if(w(j)&&j.mipmapsAutoUpdate===!0){let he=E(M),de=i.get(j).__webglTexture;t.bindTexture(he,de),A(he),t.unbindTexture()}}}let Ie=[];function Ne(M){if(M.samples>0){if(ie(M)===!1){let x=M.textures,F=M.width,ne=M.height,j=n.COLOR_BUFFER_BIT,he=M.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,de=i.get(M),Z=x.length>1;if(Z)for(let _e=0;_e<x.length;_e++)t.bindFramebuffer(n.FRAMEBUFFER,de.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+_e,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,de.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+_e,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,de.__webglMultisampledFramebuffer),M.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,de.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,de.__webglFramebuffer);for(let _e=0;_e<x.length;_e++){if(M.resolveDepthBuffer&&(M.depthBuffer&&(j|=n.DEPTH_BUFFER_BIT),M.stencilBuffer&&M.resolveStencilBuffer&&(j|=n.STENCIL_BUFFER_BIT)),Z){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,de.__webglColorRenderbuffer[_e]);let Fe=i.get(x[_e]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Fe,0)}n.blitFramebuffer(0,0,F,ne,0,0,F,ne,j,n.NEAREST),l===!0&&(Ie.length=0,Ie.push(n.COLOR_ATTACHMENT0+_e),M.depthBuffer&&M.storeMultisampledDepthBuffer===!1&&Ie.push(he),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Ie))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),Z)for(let _e=0;_e<x.length;_e++){t.bindFramebuffer(n.FRAMEBUFFER,de.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+_e,n.RENDERBUFFER,de.__webglColorRenderbuffer[_e]);let Fe=i.get(x[_e]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,de.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+_e,n.TEXTURE_2D,Fe,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,de.__webglMultisampledFramebuffer)}else if(M.depthBuffer&&M.storeMultisampledDepthBuffer===!1&&l){let x=M.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[x])}}}function Ye(M){return Math.min(s.maxSamples,M.samples)}function ie(M){let x=i.get(M);return M.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&x.__useRenderToTexture!==!1}function tt(M){let x=o.render.frame;u.get(M)!==x&&(u.set(M,x),M.update())}function Ee(M,x){let F=M.colorSpace,ne=M.format,j=M.type;return M.isCompressedTexture===!0||M.isVideoTexture===!0||F!==Oa&&F!==ji&&(ut.getTransfer(F)===vt?(ne!==ai||j!==Ln)&&je("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ke("WebGLTextures: Unsupported texture color space:",F)),x}function ce(M){return typeof HTMLImageElement<"u"&&M instanceof HTMLImageElement?(c.width=M.naturalWidth||M.width,c.height=M.naturalHeight||M.height):typeof VideoFrame<"u"&&M instanceof VideoFrame?(c.width=M.displayWidth,c.height=M.displayHeight):(c.width=M.width,c.height=M.height),c}this.allocateTextureUnit=fe,this.resetTextureUnits=X,this.getTextureUnits=ue,this.setTextureUnits=ve,this.setTexture2D=se,this.setTexture2DArray=W,this.setTexture3D=K,this.setTextureCube=H,this.rebindTextures=Qe,this.setupRenderTarget=ke,this.updateRenderTargetMipmap=C,this.updateMultisampleRenderTarget=Ne,this.setupDepthRenderbuffer=Xe,this.setupFrameBufferTexture=Le,this.useMultisampledRTT=ie,this.dispose=V}function A1(n,e){function t(i,s=ji){let r,o=ut.getTransfer(s);if(i===Ln)return n.UNSIGNED_BYTE;if(i===$u)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Ku)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Bp)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Vp)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Up)return n.BYTE;if(i===Op)return n.SHORT;if(i===Go)return n.UNSIGNED_SHORT;if(i===Zu)return n.INT;if(i===ri)return n.UNSIGNED_INT;if(i===zn)return n.FLOAT;if(i===oi)return n.HALF_FLOAT;if(i===zp)return n.ALPHA;if(i===kp)return n.RGB;if(i===ai)return n.RGBA;if(i===Si)return n.DEPTH_COMPONENT;if(i===wi)return n.DEPTH_STENCIL;if(i===Gp)return n.RED;if(i===Ju)return n.RED_INTEGER;if(i===Os)return n.RG;if(i===ju)return n.RG_INTEGER;if(i===Qu)return n.RGBA_INTEGER;if(i===el||i===tl||i===nl||i===il)if(o===vt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===el)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===tl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===nl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===il)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===el)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===tl)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===nl)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===il)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===eh||i===th||i===nh||i===ih)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===eh)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===th)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===nh)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===ih)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===sh||i===rh||i===oh||i===ah||i===lh||i===sl||i===ch)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===sh||i===rh)return o===vt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===oh)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===ah)return r.COMPRESSED_R11_EAC;if(i===lh)return r.COMPRESSED_SIGNED_R11_EAC;if(i===sl)return r.COMPRESSED_RG11_EAC;if(i===ch)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===uh||i===hh||i===fh||i===dh||i===ph||i===mh||i===gh||i===_h||i===xh||i===yh||i===vh||i===Sh||i===Mh||i===bh)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===uh)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===hh)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===fh)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===dh)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===ph)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===mh)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===gh)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===_h)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===xh)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===yh)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===vh)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Sh)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Mh)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===bh)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Th||i===Ah||i===Eh)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===Th)return o===vt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Ah)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Eh)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===wh||i===Rh||i===rl||i===Ch)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===wh)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Rh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===rl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Ch)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Tr?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var E1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,w1=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,cm=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new Ya(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new si({vertexShader:E1,fragmentShader:w1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ii(new Oo(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},um=class extends Mi{constructor(e,t){super();let i=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,u=null,f=null,h=null,d=null,g=null,y=typeof XRWebGLBinding<"u",m=new cm,_={},T=t.getContextAttributes(),w=null,A=null,E=[],b=[],p=new ft,S=null,P=null,R=new In;R.viewport=new It;let N=new In;N.viewport=new It;let U=[R,N],D=new qu,B=null,V=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let se=E[q];return se===void 0&&(se=new No,E[q]=se),se.getTargetRaySpace()},this.getControllerGrip=function(q){let se=E[q];return se===void 0&&(se=new No,E[q]=se),se.getGripSpace()},this.getHand=function(q){let se=E[q];return se===void 0&&(se=new No,E[q]=se),se.getHandSpace()};function J(q){let se=b.indexOf(q.inputSource);if(se===-1)return;let W=E[se];W!==void 0&&(W.update(q.inputSource,q.frame,c||o),W.dispatchEvent({type:q.type,data:q.inputSource}))}function O(){s.removeEventListener("select",J),s.removeEventListener("selectstart",J),s.removeEventListener("selectend",J),s.removeEventListener("squeeze",J),s.removeEventListener("squeezestart",J),s.removeEventListener("squeezeend",J),s.removeEventListener("end",O),s.removeEventListener("inputsourceschange",te);for(let q=0;q<E.length;q++){let se=b[q];se!==null&&(b[q]=null,E[q].disconnect(se))}B=null,V=null,m.reset();for(let q in _)delete _[q];if(e.setRenderTarget(w),d=null,h=null,f=null,s=null,A=null,fe.stop(),i.isPresenting=!1,e.setPixelRatio(S),e.setSize(p.width,p.height,!1),P!==null){let q=P.camera;q.fov=P.fov,q.zoom=P.zoom,q.updateProjectionMatrix(),P=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){r=q,i.isPresenting===!0&&je("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){a=q,i.isPresenting===!0&&je("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(q){c=q},this.getBaseLayer=function(){return h!==null?h:d},this.getBinding=function(){return f===null&&y&&(f=new XRWebGLBinding(s,t)),f},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(q){if(s=q,s!==null){if(w=e.getRenderTarget(),s.addEventListener("select",J),s.addEventListener("selectstart",J),s.addEventListener("selectend",J),s.addEventListener("squeeze",J),s.addEventListener("squeezestart",J),s.addEventListener("squeezeend",J),s.addEventListener("end",O),s.addEventListener("inputsourceschange",te),T.xrCompatible!==!0&&await t.makeXRCompatible(),S=e.getPixelRatio(),e.getSize(p),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let W=null,K=null,H=null;T.depth&&(H=T.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,W=T.stencil?wi:Si,K=T.stencil?Tr:ri);let re={colorFormat:t.RGBA8,depthFormat:H,scaleFactor:r};f=this.getBinding(),h=f.createProjectionLayer(re),s.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),A=new Pn(h.textureWidth,h.textureHeight,{format:ai,type:Ln,depthTexture:new Ki(h.textureWidth,h.textureHeight,K,void 0,void 0,void 0,void 0,void 0,void 0,W),stencilBuffer:T.stencil,colorSpace:e.outputColorSpace,samples:T.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{let W={antialias:T.antialias,alpha:!0,depth:T.depth,stencil:T.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,W),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),A=new Pn(d.framebufferWidth,d.framebufferHeight,{format:ai,type:Ln,colorSpace:e.outputColorSpace,stencilBuffer:T.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}A.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),fe.setContext(s),fe.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function te(q){for(let se=0;se<q.removed.length;se++){let W=q.removed[se],K=b.indexOf(W);K>=0&&(b[K]=null,E[K].disconnect(W))}for(let se=0;se<q.added.length;se++){let W=q.added[se],K=b.indexOf(W);if(K===-1){for(let re=0;re<E.length;re++)if(re>=b.length){b.push(W),K=re;break}else if(b[re]===null){b[re]=W,K=re;break}if(K===-1)break}let H=E[K];H&&H.connect(W)}}function G(q,se){se===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices(se.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(s===null)return;let se=q.near,W=q.far;m.texture!==null&&(m.depthNear>0&&(se=m.depthNear),m.depthFar>0&&(W=m.depthFar)),D.near=N.near=R.near=se,D.far=N.far=R.far=W,(B!==D.near||V!==D.far)&&(s.updateRenderState({depthNear:D.near,depthFar:D.far}),B=D.near,V=D.far),D.layers.mask=q.layers.mask|6,R.layers.mask=D.layers.mask&-5,N.layers.mask=D.layers.mask&-3;let K=q.parent,H=D.cameras;G(D,K);for(let re=0;re<H.length;re++)G(H[re],K);D.projectionMatrix.copy(R.projectionMatrix),D.projectionMatrixInverse.copy(R.projectionMatrixInverse),P===null&&q.isPerspectiveCamera&&(P={camera:q,fov:q.fov,zoom:q.zoom}),X(q,D,K)};function X(q,se,W){W===null?q.matrix.copy(se.matrixWorld):(q.matrix.copy(W.matrixWorld),q.matrix.invert(),q.matrix.multiply(se.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy(se.projectionMatrix),q.projectionMatrixInverse.copy(se.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=bu*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return D},this.getFoveation=function(){if(!(h===null&&d===null))return l},this.setFoveation=function(q){l=q,h!==null&&(h.fixedFoveation=q),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=q)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(D)},this.getCameraTexture=function(q){return _[q]};let ue=null;function ve(q,se){if(u=se.getViewerPose(c||o),g=se,u!==null){let W=u.views;d!==null&&(e.setRenderTargetFramebuffer(A,d.framebuffer),e.setRenderTarget(A));let K=!1;W.length!==D.cameras.length&&(D.cameras.length=0,K=!0);for(let ae=0;ae<W.length;ae++){let Re=W[ae],xe=null;if(d!==null)xe=d.getViewport(Re);else{let Ae=f.getViewSubImage(h,Re);xe=Ae.viewport,ae===0&&(e.setRenderTargetTextures(A,Ae.colorTexture,Ae.depthStencilTexture),e.setRenderTarget(A))}let pe=U[ae];pe===void 0&&(pe=new In,pe.layers.enable(ae),pe.viewport=new It,U[ae]=pe),pe.matrix.fromArray(Re.transform.matrix),pe.matrix.decompose(pe.position,pe.quaternion,pe.scale),pe.projectionMatrix.fromArray(Re.projectionMatrix),pe.projectionMatrixInverse.copy(pe.projectionMatrix).invert(),pe.viewport.set(xe.x,xe.y,xe.width,xe.height),ae===0&&(D.matrix.copy(pe.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),K===!0&&D.cameras.push(pe)}let H=s.enabledFeatures;if(H&&H.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&y){f=i.getBinding();let ae=f.getDepthInformation(W[0]);ae&&ae.isValid&&ae.texture&&m.init(ae,s.renderState)}if(H&&H.includes("camera-access")&&y){e.state.unbindTexture(),f=i.getBinding();for(let ae=0;ae<W.length;ae++){let Re=W[ae].camera;if(Re){let xe=_[Re];xe||(xe=new Ya,_[Re]=xe);let pe=f.getCameraImage(Re);xe.sourceTexture=pe}}}}for(let W=0;W<E.length;W++){let K=b[W],H=E[W];K!==null&&H!==void 0&&H.update(K,se,c||o)}ue&&ue(q,se),se.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:se}),g=null}let fe=new By;fe.setAnimationLoop(ve),this.setAnimationLoop=function(q){ue=q},this.dispose=function(){}}},R1=new Bt,Zy=new nt;Zy.set(-1,0,0,0,1,0,0,0,1);function C1(n,e){function t(m,_){m.matrixAutoUpdate===!0&&m.updateMatrix(),_.value.copy(m.matrix)}function i(m,_){_.color.getRGB(m.fogColor.value,Kp(n)),_.isFog?(m.fogNear.value=_.near,m.fogFar.value=_.far):_.isFogExp2&&(m.fogDensity.value=_.density)}function s(m,_,T,w,A){_.isNodeMaterial?_.uniformsNeedUpdate=!1:_.isMeshBasicMaterial?r(m,_):_.isMeshLambertMaterial?(r(m,_),_.envMap&&(m.envMapIntensity.value=_.envMapIntensity)):_.isMeshToonMaterial?(r(m,_),f(m,_)):_.isMeshPhongMaterial?(r(m,_),u(m,_),_.envMap&&(m.envMapIntensity.value=_.envMapIntensity)):_.isMeshStandardMaterial?(r(m,_),h(m,_),_.isMeshPhysicalMaterial&&d(m,_,A)):_.isMeshMatcapMaterial?(r(m,_),g(m,_)):_.isMeshDepthMaterial?r(m,_):_.isMeshDistanceMaterial?(r(m,_),y(m,_)):_.isMeshNormalMaterial?r(m,_):_.isLineBasicMaterial?(o(m,_),_.isLineDashedMaterial&&a(m,_)):_.isPointsMaterial?l(m,_,T,w):_.isSpriteMaterial?c(m,_):_.isShadowMaterial?(m.color.value.copy(_.color),m.opacity.value=_.opacity):_.isShaderMaterial&&(_.uniformsNeedUpdate=!1)}function r(m,_){m.opacity.value=_.opacity,_.color&&m.diffuse.value.copy(_.color),_.emissive&&m.emissive.value.copy(_.emissive).multiplyScalar(_.emissiveIntensity),_.map&&(m.map.value=_.map,t(_.map,m.mapTransform)),_.alphaMap&&(m.alphaMap.value=_.alphaMap,t(_.alphaMap,m.alphaMapTransform)),_.bumpMap&&(m.bumpMap.value=_.bumpMap,t(_.bumpMap,m.bumpMapTransform),m.bumpScale.value=_.bumpScale,_.side===vn&&(m.bumpScale.value*=-1)),_.normalMap&&(m.normalMap.value=_.normalMap,t(_.normalMap,m.normalMapTransform),m.normalScale.value.copy(_.normalScale),_.side===vn&&m.normalScale.value.negate()),_.displacementMap&&(m.displacementMap.value=_.displacementMap,t(_.displacementMap,m.displacementMapTransform),m.displacementScale.value=_.displacementScale,m.displacementBias.value=_.displacementBias),_.emissiveMap&&(m.emissiveMap.value=_.emissiveMap,t(_.emissiveMap,m.emissiveMapTransform)),_.specularMap&&(m.specularMap.value=_.specularMap,t(_.specularMap,m.specularMapTransform)),_.alphaTest>0&&(m.alphaTest.value=_.alphaTest);let T=e.get(_),w=T.envMap,A=T.envMapRotation;w&&(m.envMap.value=w,m.envMapRotation.value.setFromMatrix4(R1.makeRotationFromEuler(A)).transpose(),w.isCubeTexture&&w.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Zy),m.reflectivity.value=_.reflectivity,m.ior.value=_.ior,m.refractionRatio.value=_.refractionRatio),_.lightMap&&(m.lightMap.value=_.lightMap,m.lightMapIntensity.value=_.lightMapIntensity,t(_.lightMap,m.lightMapTransform)),_.aoMap&&(m.aoMap.value=_.aoMap,m.aoMapIntensity.value=_.aoMapIntensity,t(_.aoMap,m.aoMapTransform))}function o(m,_){m.diffuse.value.copy(_.color),m.opacity.value=_.opacity,_.map&&(m.map.value=_.map,t(_.map,m.mapTransform))}function a(m,_){m.dashSize.value=_.dashSize,m.totalSize.value=_.dashSize+_.gapSize,m.scale.value=_.scale}function l(m,_,T,w){m.diffuse.value.copy(_.color),m.opacity.value=_.opacity,m.size.value=_.size*T,m.scale.value=w*.5,_.map&&(m.map.value=_.map,t(_.map,m.uvTransform)),_.alphaMap&&(m.alphaMap.value=_.alphaMap,t(_.alphaMap,m.alphaMapTransform)),_.alphaTest>0&&(m.alphaTest.value=_.alphaTest)}function c(m,_){m.diffuse.value.copy(_.color),m.opacity.value=_.opacity,m.rotation.value=_.rotation,_.map&&(m.map.value=_.map,t(_.map,m.mapTransform)),_.alphaMap&&(m.alphaMap.value=_.alphaMap,t(_.alphaMap,m.alphaMapTransform)),_.alphaTest>0&&(m.alphaTest.value=_.alphaTest)}function u(m,_){m.specular.value.copy(_.specular),m.shininess.value=Math.max(_.shininess,1e-4)}function f(m,_){_.gradientMap&&(m.gradientMap.value=_.gradientMap)}function h(m,_){m.metalness.value=_.metalness,_.metalnessMap&&(m.metalnessMap.value=_.metalnessMap,t(_.metalnessMap,m.metalnessMapTransform)),m.roughness.value=_.roughness,_.roughnessMap&&(m.roughnessMap.value=_.roughnessMap,t(_.roughnessMap,m.roughnessMapTransform)),_.envMap&&(m.envMapIntensity.value=_.envMapIntensity)}function d(m,_,T){m.ior.value=_.ior,_.diffuseRoughness>0&&(m.diffuseRoughness.value=_.diffuseRoughness,_.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=_.diffuseRoughnessMap,t(_.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),_.sheen>0&&(m.sheenColor.value.copy(_.sheenColor).multiplyScalar(_.sheen),m.sheenRoughness.value=_.sheenRoughness,_.sheenColorMap&&(m.sheenColorMap.value=_.sheenColorMap,t(_.sheenColorMap,m.sheenColorMapTransform)),_.sheenRoughnessMap&&(m.sheenRoughnessMap.value=_.sheenRoughnessMap,t(_.sheenRoughnessMap,m.sheenRoughnessMapTransform))),_.clearcoat>0&&(m.clearcoat.value=_.clearcoat,m.clearcoatRoughness.value=_.clearcoatRoughness,_.clearcoatMap&&(m.clearcoatMap.value=_.clearcoatMap,t(_.clearcoatMap,m.clearcoatMapTransform)),_.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=_.clearcoatRoughnessMap,t(_.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),_.clearcoatNormalMap&&(m.clearcoatNormalMap.value=_.clearcoatNormalMap,t(_.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(_.clearcoatNormalScale),_.side===vn&&m.clearcoatNormalScale.value.negate())),_.dispersion>0&&(m.dispersion.value=_.dispersion),_.retroreflectivity>0&&(m.retroreflectivity.value=_.retroreflectivity),_.iridescence>0&&(m.iridescence.value=_.iridescence,m.iridescenceIOR.value=_.iridescenceIOR,m.iridescenceThicknessMinimum.value=_.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=_.iridescenceThicknessMaximum,_.iridescenceMap&&(m.iridescenceMap.value=_.iridescenceMap,t(_.iridescenceMap,m.iridescenceMapTransform)),_.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=_.iridescenceThicknessMap,t(_.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),_.transmission>0&&(m.transmission.value=_.transmission,m.transmissionSamplerMap.value=T.texture,m.transmissionSamplerSize.value.set(T.width,T.height),_.transmissionMap&&(m.transmissionMap.value=_.transmissionMap,t(_.transmissionMap,m.transmissionMapTransform)),m.thickness.value=_.thickness,_.thicknessMap&&(m.thicknessMap.value=_.thicknessMap,t(_.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=_.attenuationDistance,m.attenuationColor.value.copy(_.attenuationColor)),_.anisotropy>0&&(m.anisotropyVector.value.set(_.anisotropy*Math.cos(_.anisotropyRotation),_.anisotropy*Math.sin(_.anisotropyRotation)),_.anisotropyMap&&(m.anisotropyMap.value=_.anisotropyMap,t(_.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=_.specularIntensity,m.specularColor.value.copy(_.specularColor),_.specularColorMap&&(m.specularColorMap.value=_.specularColorMap,t(_.specularColorMap,m.specularColorMapTransform)),_.specularIntensityMap&&(m.specularIntensityMap.value=_.specularIntensityMap,t(_.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,_){_.matcap&&(m.matcap.value=_.matcap)}function y(m,_){let T=e.get(_).light;m.referencePosition.value.setFromMatrixPosition(T.matrixWorld),m.nearDistance.value=T.shadow.camera.near,m.farDistance.value=T.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function I1(n,e,t,i){let s={},r={};function o(T,w){let A=w.program;i.uniformBlockBinding(T,A,s[T.id])}function a(T,w){let A=s[T.id];A===void 0&&(g(T),A=l(T),s[T.id]=A,T.addEventListener("dispose",m));let E=w.program;i.updateUBOMapping(T,E);let b=e.render.frame;r[T.id]!==b&&(c(T),r[T.id]=b)}function l(T){let w=n.createBuffer(),A=T.__size,E=T.usage;return n.bindBuffer(n.UNIFORM_BUFFER,w),n.bufferData(n.UNIFORM_BUFFER,A,E),n.bindBuffer(n.UNIFORM_BUFFER,null),w}function c(T){let w=s[T.id],A=T.uniforms,E=T.__cache;n.bindBuffer(n.UNIFORM_BUFFER,w);for(let b=0,p=A.length;b<p;b++){let S=A[b];if(Array.isArray(S))for(let P=0,R=S.length;P<R;P++)u(S[P],b,P,E);else u(S,b,0,E)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function u(T,w,A,E){if(h(T,w,A,E)===!0){let b=T.__offset,p=T.value;if(Array.isArray(p)){let S=0;for(let P=0;P<p.length;P++){let R=p[P],N=y(R,!0);f(R,T.__data,S),S+=N.storage/Float32Array.BYTES_PER_ELEMENT}}else f(p,T.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,b,T.__data)}}function f(T,w,A){typeof T=="number"||typeof T=="boolean"?w[A]=T:T.isMatrix3?(w[A]=T.elements[0],w[A+1]=T.elements[1],w[A+2]=T.elements[2],w[A+3]=0,w[A+4]=T.elements[3],w[A+5]=T.elements[4],w[A+6]=T.elements[5],w[A+7]=0,w[A+8]=T.elements[6],w[A+9]=T.elements[7],w[A+10]=T.elements[8],w[A+11]=0):ArrayBuffer.isView(T)?w.set(T.subarray(0,w.length-A),A):T.toArray(w,A)}function h(T,w,A,E){let b=T.value,p=w+"_"+A;if(Array.isArray(b)){E[p]===void 0&&(E[p]=[]);let S=E[p],P=!1;for(let R=0;R<b.length;R++)d(b[R],S,R)===!0&&(P=!0);return P}return d(b,E,p)}function d(T,w,A){if(w[A]===void 0)return typeof T=="number"||typeof T=="boolean"?w[A]=T:ArrayBuffer.isView(T)?w[A]=T.slice():w[A]=T.clone(),!0;{let E=w[A];if(typeof T=="number"||typeof T=="boolean"){if(E!==T)return w[A]=T,!0}else{if(ArrayBuffer.isView(T))return!0;if(E.equals(T)===!1)return E.copy(T),!0}}return!1}function g(T){let w=T.uniforms,A=0,E=16;for(let p=0,S=w.length;p<S;p++){let P=Array.isArray(w[p])?w[p]:[w[p]];for(let R=0,N=P.length;R<N;R++){let U=P[R],D=Array.isArray(U.value)?U.value:[U.value],B=Array.isArray(w[p])||Array.isArray(U.value),V=A;for(let O=0,te=D.length;O<te;O++){let G=D[O],X=y(G,B),ue=A%E,ve=ue%X.boundary,fe=ue+ve;A+=ve,fe!==0&&E-fe<X.storage&&(A+=E-fe),O===0&&(V=A),A+=X.storage}let J=U.type==="int"?Int32Array:U.type==="uint"?Uint32Array:Float32Array;U.__data=new J((A-V)/Float32Array.BYTES_PER_ELEMENT),U.__offset=V}}let b=A%E;return b>0&&(A+=E-b),T.__size=A,T.__cache={},this}function y(T,w){let A={boundary:0,storage:0};return typeof T=="number"||typeof T=="boolean"?(A.boundary=4,A.storage=4):T.isVector2?(A.boundary=8,A.storage=8):T.isVector3||T.isColor?(A.boundary=16,A.storage=12):T.isVector4?(A.boundary=16,A.storage=16):T.isMatrix3?(A.boundary=16,A.storage=48):T.isMatrix4?(A.boundary=16,A.storage=64):T.isTexture?je("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(T)?(A.boundary=16,A.storage=T.byteLength):je("WebGLRenderer: Unsupported uniform value type.",T),w===!0&&(A.boundary=16,A.storage=Math.ceil(A.storage/16)*16),A}function m(T){let w=T.target;w.removeEventListener("dispose",m),n.deleteBuffer(s[w.id]),delete s[w.id],delete r[w.id]}function _(){for(let T in s)n.deleteBuffer(s[T]);s={},r={}}return{bind:o,update:a,dispose:_}}var P1=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ri=null;function D1(){return Ri===null&&(Ri=new Iu(P1,16,16,Os,oi),Ri.name="DFG_LUT",Ri.minFilter=un,Ri.magFilter=un,Ri.wrapS=xi,Ri.wrapT=xi,Ri.generateMipmaps=!1,Ri.needsUpdate=!0),Ri}var hm=class{constructor(e={}){let{canvas:t=cy(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:h=!1,outputBufferType:d=Ln}=e;this.isWebGLRenderer=!0;let g;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=i.getContextAttributes().alpha}else g=o;let y=d,m=new Set([Qu,ju,Ju]),_=new Set([Ln,ri,Go,Tr,$u,Ku]),T=new Uint32Array(4),w=new Int32Array(4),A={textures:[],min:[],max:[],resolution:[],intensity:[]},E=null,b=null,p=[],S=[],P=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ei,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,N=!1,U=null,D=null,B=null,V=null;this._outputColorSpace=bn;let J=0,O=0,te=null,G=-1,X=null,ue=new It,ve=new It,fe=null,q=new gt(0),se=0,W=t.width,K=t.height,H=1,re=null,Ve=null,ae=new It(0,0,W,K),Re=new It(0,0,W,K),xe=!1,pe=new vr,Ae=new Pu,Me=!1,We=!1,Le=new Bt,et=new $,ze=new It,Xe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Qe=!1;function ke(){return te===null?H:1}let C=i;function Ie(v,L){return t.getContext(v,L)}let Ne,Ye,ie,tt,Ee,ce,M,x,F,ne,j,he,de,Z,Q,_e,Fe,I,ee,le,me,Se,ge;try{let v={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",Ze,!1),t.addEventListener("webglcontextrestored",Pe,!1),t.addEventListener("webglcontextcreationerror",ye,!1),C===null){let L="webgl2";if(C=Ie(L,v),C===null)throw Ie(L)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ue()}catch(v){throw t.removeEventListener("webglcontextlost",Ze,!1),t.removeEventListener("webglcontextrestored",Pe,!1),t.removeEventListener("webglcontextcreationerror",ye,!1),Ke("WebGLRenderer: "+v.message),v}function Ue(){Ne=new HE(C),Ne.init(),me=new A1(C,Ne),Ye=new DE(C,Ne,e,me),ie=new b1(C,Ne),Ye.reversedDepthBuffer&&h&&ie.buffers.depth.setReversed(!0),D=C.createFramebuffer(),B=C.createFramebuffer(),V=C.createFramebuffer(),tt=new qE(C),Ee=new c1,ce=new T1(C,Ne,ie,Ee,Ye,me,tt),M=new GE(R),x=new Xb(C),Se=new IE(C,x),F=new WE(C,x,tt,Se),ne=new ZE(C,F,x,Se,tt),I=new YE(C,Ye,ce),Q=new LE(Ee),j=new l1(R,M,Ne,Ye,Se,Q),he=new C1(R,Ee),de=new h1,Z=new _1(Ne),Fe=new CE(R,M,ie,ne,g,l),_e=new M1(R,ne,Ye),ge=new I1(C,tt,Ye,ie),ee=new PE(C,Ne,tt),le=new XE(C,Ne,tt),tt.programs=j.programs,R.capabilities=Ye,R.extensions=Ne,R.properties=Ee,R.renderLists=de,R.shadowMap=_e,R.state=ie,R.info=tt}y!==Ln&&(P=new KE(y,t.width,t.height,a,s,r));let oe=new um(R,C);this.xr=oe,this.getContext=function(){return C},this.getContextAttributes=function(){return C.getContextAttributes()},this.forceContextLoss=function(){let v=Ne.get("WEBGL_lose_context");v&&v.loseContext()},this.forceContextRestore=function(){let v=Ne.get("WEBGL_lose_context");v&&v.restoreContext()},this.getPixelRatio=function(){return H},this.setPixelRatio=function(v){v===void 0||v===H||(H=v,this.setSize(W,K,!1))},this.getSize=function(v){return v.set(W,K)},this.setSize=function(v,L,Y=!0){if(oe.isPresenting){je("WebGLRenderer: Can't change size while VR device is presenting.");return}W=v,K=L,t.width=Math.floor(v*H),t.height=Math.floor(L*H),Y===!0&&(t.style.width=v+"px",t.style.height=L+"px"),P!==null&&P.setSize(t.width,t.height),this.setViewport(0,0,v,L)},this.getDrawingBufferSize=function(v){return v.set(W*H,K*H).floor()},this.setDrawingBufferSize=function(v,L,Y){W=v,K=L,H=Y,t.width=Math.floor(v*Y),t.height=Math.floor(L*Y),P!==null&&P.setSize(t.width,t.height),this.setViewport(0,0,v,L)},this.setEffects=function(v){if(y===Ln){Ke("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(v){for(let L=0;L<v.length;L++)if(v[L].isOutputPass===!0){je("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}P.setEffects(v||[])},this.getCurrentViewport=function(v){return v.copy(ue)},this.getViewport=function(v){return v.copy(ae)},this.setViewport=function(v,L,Y,z){v.isVector4?ae.set(v.x,v.y,v.z,v.w):ae.set(v,L,Y,z),ie.viewport(ue.copy(ae).multiplyScalar(ke()).round())},this.getScissor=function(v){return v.copy(Re)},this.setScissor=function(v,L,Y,z){v.isVector4?Re.set(v.x,v.y,v.z,v.w):Re.set(v,L,Y,z),ie.scissor(ve.copy(Re).multiplyScalar(ke()).round())},this.getScissorTest=function(){return xe},this.setScissorTest=function(v){ie.setScissorTest(xe=v)},this.setOpaqueSort=function(v){re=v},this.setTransparentSort=function(v){Ve=v},this.getClearColor=function(v){return v.copy(Fe.getClearColor())},this.setClearColor=function(){Fe.setClearColor(...arguments)},this.getClearAlpha=function(){return Fe.getClearAlpha()},this.setClearAlpha=function(){Fe.setClearAlpha(...arguments)},this.clear=function(v=!0,L=!0,Y=!0){let z=0;if(v){let k=!1;if(te!==null){let be=te.texture.format;k=m.has(be)}if(k){let be=te.texture.type,Oe=_.has(be),Te=Fe.getClearColor(),Ce=Fe.getClearAlpha(),qe=Te.r,Je=Te.g,ct=Te.b;Oe?(T[0]=qe,T[1]=Je,T[2]=ct,T[3]=Ce,C.clearBufferuiv(C.COLOR,0,T)):(w[0]=qe,w[1]=Je,w[2]=ct,w[3]=Ce,C.clearBufferiv(C.COLOR,0,w))}else z|=C.COLOR_BUFFER_BIT}L&&(z|=C.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Y&&(z|=C.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),z!==0&&C.clear(z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(v){v.setRenderer(this),U=v},this.dispose=function(){t.removeEventListener("webglcontextlost",Ze,!1),t.removeEventListener("webglcontextrestored",Pe,!1),t.removeEventListener("webglcontextcreationerror",ye,!1),P!==null&&P.dispose(),Fe.dispose(),de.dispose(),Z.dispose(),ce.dispose(),Ee.dispose(),M.dispose(),ne.dispose(),F.dispose(),Se.dispose(),ge.dispose(),j.dispose(),oe.dispose(),oe.removeEventListener("sessionstart",kn),oe.removeEventListener("sessionend",es),Sn.stop()};function Ze(v){v.preventDefault(),Zp("WebGLRenderer: Context Lost."),N=!0}function Pe(){Zp("WebGLRenderer: Context Restored."),N=!1;let v=tt.autoReset,L=_e.enabled,Y=_e.autoUpdate,z=_e.needsUpdate,k=_e.type;Ue(),tt.autoReset=v,_e.enabled=L,_e.autoUpdate=Y,_e.needsUpdate=z,_e.type=k}function ye(v){Ke("WebGLRenderer: A WebGL context could not be created. Reason: ",v.statusMessage)}function $e(v){let L=v.target;L.removeEventListener("dispose",$e),At(L)}function At(v){tn(v),Ee.remove(v)}function tn(v){let L=Ee.get(v).programs;L!==void 0&&(L.forEach(function(Y){j.releaseProgram(Y)}),(v.isShaderMaterial||v.isNodeMaterial)&&j.releaseShaderCache(v))}this.renderBufferDirect=function(v,L,Y,z,k,be){L===null&&(L=Xe);let Oe=k.isMesh&&k.matrixWorld.determinantAffine()<0,Te=$y(v,L,Y,z,k);ie.setMaterial(z,Oe);let Ce=Y.index,qe=1;if(z.wireframe===!0){if(Ce=F.getWireframeAttribute(Y),Ce===void 0)return;qe=2}let Je=Y.drawRange,ct=Y.attributes.position,Ge=Je.start*qe,at=(Je.start+Je.count)*qe;be!==null&&(Ge=Math.max(Ge,be.start*qe),at=Math.min(at,(be.start+be.count)*qe)),Ce!==null?(Ge=Math.max(Ge,0),at=Math.min(at,Ce.count)):ct!=null&&(Ge=Math.max(Ge,0),at=Math.min(at,ct.count));let Ft=at-Ge;if(Ft<0||Ft===1/0)return;Se.setup(k,z,Te,Y,Ce);let bt,St=ee;if(Ce!==null&&(bt=x.get(Ce),St=le,St.setIndex(bt)),k.isMesh)z.wireframe===!0?(ie.setLineWidth(z.wireframeLinewidth*ke()),St.setMode(C.LINES)):St.setMode(C.TRIANGLES);else if(k.isLine){let nn=z.linewidth;nn===void 0&&(nn=1),ie.setLineWidth(nn*ke()),k.isLineSegments?St.setMode(C.LINES):k.isLineLoop?St.setMode(C.LINE_LOOP):St.setMode(C.LINE_STRIP)}else k.isPoints?St.setMode(C.POINTS):k.isSprite&&St.setMode(C.TRIANGLES);if(k.isBatchedMesh)if(Ne.get("WEBGL_multi_draw"))St.renderMultiDraw(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount);else{let nn=k._multiDrawStarts,Be=k._multiDrawCounts,fn=k._multiDrawCount,xt=Ce?x.get(Ce).bytesPerElement:1,Bs=Ee.get(z).currentProgram.getUniforms();for(let sn=0;sn<fn;sn++)Bs.setValue(C,"_gl_DrawID",sn),St.render(nn[sn]/xt,Be[sn])}else if(k.isInstancedMesh)St.renderInstances(Ge,Ft,k.count);else if(Y.isInstancedBufferGeometry){let nn=Y._maxInstanceCount!==void 0?Y._maxInstanceCount:1/0,Be=Math.min(Y.instanceCount,nn);St.renderInstances(Ge,Ft,Be)}else St.render(Ge,Ft)};function Xt(v,L,Y,z){U!==null&&v.isNodeMaterial&&U.setObject(z,v),Me===!0&&Q.setState(v,Y,!1),v.transparent===!0&&v.side===Ai&&v.forceSinglePass===!1?(v.side=vn,v.needsUpdate=!0,ts(v,L,z),v.side=Fs,v.needsUpdate=!0,ts(v,L,z),v.side=Ai):ts(v,L,z)}this.compile=function(v,L,Y=null){Y===null&&(Y=v),U!==null&&U.renderStart(v,L,Y),b=Z.get(Y),b.init(L),S.push(b),Y.traverseVisible(function(k){k.isLight&&k.layers.test(L.layers)&&(b.pushLight(k),k.castShadow&&b.pushShadow(k))}),v!==Y&&v.traverseVisible(function(k){k.isLight&&k.layers.test(L.layers)&&(b.pushLight(k),k.castShadow&&b.pushShadow(k))}),b.setupLights(),U!==null&&U.updateLights(b.state.lightsArray),We=this.localClippingEnabled,Me=Q.init(this.clippingPlanes,We),Me===!0&&Q.setGlobalState(this.clippingPlanes,L),U!==null&&_e.render(b.state.shadowsArray,Y,L);let z=new Set;return v.traverse(function(k){if(!(k.isMesh||k.isPoints||k.isLine||k.isSprite))return;let be=k.material;if(be)if(Array.isArray(be))for(let Oe=0;Oe<be.length;Oe++){let Te=be[Oe];Xt(Te,Y,L,k),z.add(Te)}else Xt(be,Y,L,k),z.add(be)}),b=S.pop(),U!==null&&U.renderEnd(),z},this.compileAsync=function(v,L,Y=null){let z=this.compile(v,L,Y);return new Promise(k=>{function be(){if(z.forEach(function(Oe){let Ce=Ee.get(Oe).currentProgram;(Ce===void 0||Ce.isReady())&&z.delete(Oe)}),z.size===0){k(v);return}setTimeout(be,10)}Ne.get("KHR_parallel_shader_compile")!==null?be():setTimeout(be,10)})};let Nt=null;function Qi(v){Nt&&Nt(v)}function kn(){Sn.stop()}function es(){Sn.start()}let Sn=new By;Sn.setAnimationLoop(Qi),typeof self<"u"&&Sn.setContext(self),this.setAnimationLoop=function(v){Nt=v,oe.setAnimationLoop(v),v===null?Sn.stop():Sn.start()},oe.addEventListener("sessionstart",kn),oe.addEventListener("sessionend",es),this.render=function(v,L){if(L!==void 0&&L.isCamera!==!0){Ke("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(N===!0)return;U!==null&&U.renderStart(v,L);let Y=oe.enabled===!0&&oe.isPresenting===!0,z=P!==null&&(te===null||Y)&&P.begin(R,te);if(v.matrixWorldAutoUpdate===!0&&v.updateMatrixWorld(),L.parent===null&&L.matrixWorldAutoUpdate===!0&&L.updateMatrixWorld(),oe.enabled===!0&&oe.isPresenting===!0&&(P===null||P.isCompositing()===!1)&&(oe.cameraAutoUpdate===!0&&oe.updateCamera(L),L=oe.getCamera()),v.isScene===!0&&v.onBeforeRender(R,v,L,te),b=Z.get(v,S.length),b.init(L),b.state.textureUnits=ce.getTextureUnits(),S.push(b),Le.multiplyMatrices(L.projectionMatrix,L.matrixWorldInverse),L.isArrayCamera?Ae.setFromArrayCamera(L):pe.setFromProjectionMatrix(Le,Bn,L.reversedDepth),We=this.localClippingEnabled,Me=Q.init(this.clippingPlanes,We),E=de.get(v,p.length),E.init(),p.push(E),this.info.render.frame++,oe.enabled===!0&&oe.isPresenting===!0){let Oe=R.xr.getDepthSensingMesh();Oe!==null&&Gn(Oe,L,-1/0,R.sortObjects)}Gn(v,L,0,R.sortObjects),E.finish(),U!==null&&U.updateLights(b.state.lightsArray),R.sortObjects===!0&&E.sort(re,Ve),Qe=oe.enabled===!1||oe.isPresenting===!1||oe.hasDepthSensing()===!1,Qe&&Fe.addToRenderList(E,v),this.info.autoReset===!0&&this.info.reset(),Me===!0&&Q.beginShadows();let k=b.state.shadowsArray;if(_e.render(k,v,L),Me===!0&&Q.endShadows(),(z&&P.hasRenderPass())===!1){let Oe=E.opaque,Te=E.transmissive;if(b.setupLights(),L.isArrayCamera){let Ce=L.cameras;if(Te.length>0)for(let qe=0,Je=Ce.length;qe<Je;qe++){let ct=Ce[qe];ul(Oe,Te,v,ct)}Qe&&Fe.render(v);for(let qe=0,Je=Ce.length;qe<Je;qe++){let ct=Ce[qe];Er(E,v,ct,ct.viewport)}}else Te.length>0&&ul(Oe,Te,v,L),Qe&&Fe.render(v),Er(E,v,L)}te!==null&&O===0&&(ce.updateMultisampleRenderTarget(te),ce.updateRenderTargetMipmap(te)),z&&P.end(R),v.isScene===!0&&v.onAfterRender(R,v,L),Se.resetDefaultState(),G=-1,X=null,S.pop(),S.length>0?(b=S[S.length-1],ce.setTextureUnits(b.state.textureUnits),Me===!0&&Q.setGlobalState(R.clippingPlanes,b.state.camera)):b=null,p.pop(),p.length>0?E=p[p.length-1]:E=null,U!==null&&U.renderEnd()};function Gn(v,L,Y,z){if(v.visible===!1)return;if(v.layers.test(L.layers)){if(v.isGroup)Y=v.renderOrder;else if(v.isLOD)v.autoUpdate===!0&&v.update(L);else if(v.isLight)b.pushLight(v),v.castShadow&&b.pushShadow(v);else if(v.isSprite){let Oe=L.isArrayCamera?Ae:pe;if(!v.frustumCulled||v.intersectsFrustum(Oe)){z&&ze.setFromMatrixPosition(v.matrixWorld).applyMatrix4(Le);let Te=ne.update(v),Ce=v.material;Ce.visible&&E.push(v,Te,Ce,Y,ze.z,null,L)}}else if(v.isMesh||v.isLine||v.isPoints){let Oe=L.isArrayCamera?Ae:pe;if(!v.frustumCulled||v.intersectsFrustum(Oe)){let Te=ne.update(v),Ce=v.material;if(z&&(v.boundingSphere!==void 0?(v.boundingSphere===null&&v.computeBoundingSphere(),ze.copy(v.boundingSphere.center)):(Te.boundingSphere===null&&Te.computeBoundingSphere(),ze.copy(Te.boundingSphere.center)),ze.applyMatrix4(v.matrixWorld).applyMatrix4(Le)),Array.isArray(Ce)){let qe=Te.groups;for(let Je=0,ct=qe.length;Je<ct;Je++){let Ge=qe[Je],at=Ce[Ge.materialIndex];at&&at.visible&&E.push(v,Te,at,Y,ze.z,Ge,L)}}else Ce.visible&&E.push(v,Te,Ce,Y,ze.z,null,L)}}}let be=v.children;for(let Oe=0,Te=be.length;Oe<Te;Oe++)Gn(be[Oe],L,Y,z)}function Er(v,L,Y,z){let{opaque:k,transmissive:be,transparent:Oe}=v;b.setupLightsView(Y),Me===!0&&Q.setGlobalState(R.clippingPlanes,Y),z&&ie.viewport(ue.copy(z)),k.length>0&&qt(k,L,Y),be.length>0&&qt(be,L,Y),Oe.length>0&&qt(Oe,L,Y),ie.buffers.depth.setTest(!0),ie.buffers.depth.setMask(!0),ie.buffers.color.setMask(!0),ie.setPolygonOffset(!1)}function ul(v,L,Y,z){if((Y.isScene===!0?Y.overrideMaterial:null)!==null)return;if(b.state.transmissionRenderTarget[z.id]===void 0){let Ge=Ne.has("EXT_color_buffer_half_float")||Ne.has("EXT_color_buffer_float");b.state.transmissionRenderTarget[z.id]=new Pn(1,1,{generateMipmaps:!0,type:Ge?oi:Ln,minFilter:br,samples:Math.max(4,Ye.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ut.workingColorSpace})}let be=b.state.transmissionRenderTarget[z.id],Oe=z.viewport||ue;be.setSize(Oe.z*R.transmissionResolutionScale,Oe.w*R.transmissionResolutionScale);let Te=R.getRenderTarget(),Ce=R.getActiveCubeFace(),qe=R.getActiveMipmapLevel();R.setRenderTarget(be),R.getClearColor(q),se=R.getClearAlpha(),se<1&&R.setClearColor(16777215,.5),R.clear(),Qe&&Fe.render(Y);let Je=R.toneMapping;R.toneMapping=Ei;let ct=z.viewport;if(z.viewport!==void 0&&(z.viewport=void 0),b.setupLightsView(z),Me===!0&&Q.setGlobalState(R.clippingPlanes,z),qt(v,Y,z),ce.updateMultisampleRenderTarget(be),ce.updateRenderTargetMipmap(be),Ne.has("WEBGL_multisampled_render_to_texture")===!1){let Ge=!1;for(let at=0,Ft=L.length;at<Ft;at++){let bt=L[at],{object:St,geometry:nn,material:Be,group:fn}=bt;if(Be.side===Ai&&St.layers.test(z.layers)){let xt=Be.side;Be.side=vn,Be.needsUpdate=!0,Vt(St,Y,z,nn,Be,fn),Be.side=xt,Be.needsUpdate=!0,Ge=!0}}Ge===!0&&(ce.updateMultisampleRenderTarget(be),ce.updateRenderTargetMipmap(be))}R.setRenderTarget(Te,Ce,qe),R.setClearColor(q,se),ct!==void 0&&(z.viewport=ct),R.toneMapping=Je}function qt(v,L,Y){let z=L.isScene===!0?L.overrideMaterial:null;for(let k=0,be=v.length;k<be;k++){let Oe=v[k],{object:Te,geometry:Ce,group:qe}=Oe,Je=Oe.material;Je.allowOverride===!0&&z!==null&&(Je=z),Te.layers.test(Y.layers)&&Vt(Te,L,Y,Ce,Je,qe)}}function Vt(v,L,Y,z,k,be){U!==null&&k.isNodeMaterial&&U.setObject(v,k),v.onBeforeRender(R,L,Y,z,k,be),v.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,v.matrixWorld),v.normalMatrix.getNormalMatrix(v.modelViewMatrix),k.onBeforeRender(R,L,Y,z,v,be),k.transparent===!0&&k.side===Ai&&k.forceSinglePass===!1?(k.side=vn,k.needsUpdate=!0,R.renderBufferDirect(Y,L,z,k,v,be),k.side=Fs,k.needsUpdate=!0,R.renderBufferDirect(Y,L,z,k,v,be),k.side=Ai):R.renderBufferDirect(Y,L,z,k,v,be),v.onAfterRender(R,L,Y,z,k,be)}function kt(v){let L=0;for(let Y of v)Y.texture!==null&&L++;return L}function ts(v,L,Y){L.isScene!==!0&&(L=Xe);let z=Ee.get(v),k=b.state.lights,be=b.state.shadowsArray,Oe=k.state.version,Te=j.getParameters(v,k.state,be,L,Y,b.state.lightProbeGridArray),Ce=j.getProgramCacheKey(Te),qe=z.programs;z.environment=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?L.environment:null,z.fog=L.fog;let Je=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap;z.envMap=M.get(v.envMap||z.environment,Je),z.envMapRotation=z.environment!==null&&v.envMap===null?L.environmentRotation:v.envMapRotation,qe===void 0&&(v.addEventListener("dispose",$e),qe=new Map,z.programs=qe,z.programVariants=new Map);let ct=qe.get(Ce);if(ct!==void 0){if(z.currentProgram===ct&&z.lightsStateVersion===Oe)return fm(v,Te),ct}else Te.uniforms=j.getUniforms(v),U!==null&&v.isNodeMaterial&&U.build(v,Y,Te),v.onBeforeCompile(Te,R),ct=j.acquireProgram(Te,Ce),qe.set(Ce,ct),z.uniforms=Te.uniforms;let Ge=z.uniforms;return(!v.isShaderMaterial&&!v.isRawShaderMaterial||v.clipping===!0)&&(Ge.clippingPlanes=Q.uniform),fm(v,Te),z.needsLights=Jy(v),z.lightsStateVersion=Oe,z.needsLights&&(Ge.ambientLightColor.value=k.state.ambient,Ge.sunLights.value=k.state.sun,Ge.sunLightShadows.value=k.state.sunShadow,Ge.directionalLights.value=k.state.directional,Ge.directionalLightShadows.value=k.state.directionalShadow,Ge.spotLights.value=k.state.spot,Ge.spotLightShadows.value=k.state.spotShadow,Ge.rectAreaLights.value=k.state.rectArea,Ge.ltc_1.value=k.state.rectAreaLTC1,Ge.ltc_2.value=k.state.rectAreaLTC2,Ge.pointLights.value=k.state.point,Ge.pointLightShadows.value=k.state.pointShadow,Ge.hemisphereLights.value=k.state.hemi,Ge.sunShadowMatrix.value=k.state.sunShadowMatrix,Ge.sunShadowCascade.value=k.state.sunShadowCascade,Ge.directionalShadowMatrix.value=k.state.directionalShadowMatrix,Ge.spotLightMatrix.value=k.state.spotLightMatrix,Ge.spotLightMap.value=k.state.spotLightMap,Ge.pointShadowMatrix.value=k.state.pointShadowMatrix),z.numLightProbeGrids=kt(b.state.lightProbeGridArray),z.currentProgram=ct,z.uniformsList=null,ct}function wr(v,L,Y,z,k){let be=Ee.get(v),Oe=be.currentProgram.id+","+z+","+k,Te=be.programVariants.get(Oe);return Te===void 0?(Te=ts(v,L,Y),be.programVariants.set(Oe,Te)):(be.currentProgram=Te,be.uniformsList=null,be.outputColorSpace=z,be.toneMapping=k),Te}function hl(v){if(v.uniformsList===null){let L=v.currentProgram.getUniforms();v.uniformsList=Ho.seqWithValue(L.seq,v.uniforms)}return v.uniformsList}function fm(v,L){let Y=Ee.get(v);Y.outputColorSpace=L.outputColorSpace,Y.batching=L.batching,Y.batchingColor=L.batchingColor,Y.instancing=L.instancing,Y.instancingColor=L.instancingColor,Y.instancingMorph=L.instancingMorph,Y.skinning=L.skinning,Y.morphTargets=L.morphTargets,Y.morphNormals=L.morphNormals,Y.morphColors=L.morphColors,Y.morphTargetsCount=L.morphTargetsCount,Y.numClippingPlanes=L.numClippingPlanes,Y.numIntersection=L.numClipIntersection,Y.vertexAlphas=L.vertexAlphas,Y.vertexTangents=L.vertexTangents,Y.toneMapping=L.toneMapping}function $y(v,L,Y,z,k){L.isScene!==!0&&(L=Xe),ce.resetTextureUnits();let be=L.fog,Oe=z.isMeshStandardMaterial||z.isMeshLambertMaterial||z.isMeshPhongMaterial?L.environment:null,Te=te===null?R.outputColorSpace:te.isXRRenderTarget===!0?te.texture.colorSpace:ut.workingColorSpace,Ce=z.isMeshStandardMaterial||z.isMeshLambertMaterial&&!z.envMap||z.isMeshPhongMaterial&&!z.envMap,qe=M.get(z.envMap||Oe,Ce),Je=z.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,ct=!!Y.attributes.tangent&&(!!z.normalMap||z.anisotropy>0),Ge=!!Y.morphAttributes.position,at=!!Y.morphAttributes.normal,Ft=!!Y.morphAttributes.color,bt=Ei;z.toneMapped&&(te===null||te.isXRRenderTarget===!0)&&(bt=R.toneMapping);let St=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,nn=St!==void 0?St.length:0,Be=Ee.get(z),fn=b.state.lights;if(Me===!0&&(We===!0||v!==X)){let Et=v===X&&z.id===G;Q.setState(z,v,Et)}let xt=!1,Bs=!1;z.version===Be.__version?Be.needsLights&&Be.lightsStateVersion!==fn.state.version||k.isBatchedMesh&&Be.batching===!1||!k.isBatchedMesh&&Be.batching===!0||k.isBatchedMesh&&Be.batchingColor===!0&&k._colorsTexture===null||k.isBatchedMesh&&Be.batchingColor===!1&&k._colorsTexture!==null||k.isInstancedMesh&&Be.instancing===!1||!k.isInstancedMesh&&Be.instancing===!0||k.isSkinnedMesh&&Be.skinning===!1||!k.isSkinnedMesh&&Be.skinning===!0||k.isInstancedMesh&&Be.instancingColor===!0&&k.instanceColor===null||k.isInstancedMesh&&Be.instancingColor===!1&&k.instanceColor!==null||k.isInstancedMesh&&Be.instancingMorph===!0&&k.morphTexture===null||k.isInstancedMesh&&Be.instancingMorph===!1&&k.morphTexture!==null||Be.envMap!==qe||z.fog===!0&&Be.fog!==be||Be.numClippingPlanes!==void 0&&(Be.numClippingPlanes!==Q.numPlanes||Be.numIntersection!==Q.numIntersection)||Be.vertexAlphas!==Je||Be.vertexTangents!==ct||Be.morphTargets!==Ge||Be.morphNormals!==at||Be.morphColors!==Ft||Be.morphTargetsCount!==nn||Be.numLightProbeGrids!==kt(b.state.lightProbeGridArray)?xt=!0:(Be.outputColorSpace!==Te||Be.toneMapping!==bt)&&(Bs=!0):(xt=!0,Be.__version=z.version);let sn=Be.currentProgram;(xt===!0||Bs===!0)&&(sn=Bs===!0?wr(z,L,k,Te,bt):ts(z,L,k),U&&z.isNodeMaterial&&U.onUpdateProgram(z,sn,Be));let fl=!1,ns=!1,Vs=!1,mt=sn.getUniforms(),Kt=Be.uniforms;if(ie.useProgram(sn.program)&&(fl=!0,ns=!0,Vs=!0),z.id!==G&&(G=z.id,ns=!0),fl||X!==v){ie.buffers.depth.getReversed()&&v.reversedDepth!==!0&&(v._reversedDepth=!0,v.updateProjectionMatrix()),mt.setValue(C,"projectionMatrix",v.projectionMatrix),mt.setValue(C,"viewMatrix",v.matrixWorldInverse);let Yt=mt.map.cameraPosition;Yt!==void 0&&Yt.setValue(C,et.setFromMatrixPosition(v.matrixWorld)),Ye.logarithmicDepthBuffer&&mt.setValue(C,"logDepthBufFC",2/(Math.log(v.far+1)/Math.LN2)),(z.isMeshPhongMaterial||z.isMeshToonMaterial||z.isMeshLambertMaterial||z.isMeshBasicMaterial||z.isMeshStandardMaterial||z.isShaderMaterial)&&mt.setValue(C,"isOrthographic",v.isOrthographicCamera===!0),X!==v&&(X=v,ns=!0,Vs=!0)}if(Be.needsLights&&(fn.state.sunShadowMap.length>0&&mt.setValue(C,"sunShadowMap",fn.state.sunShadowMap,ce),fn.state.directionalShadowMap.length>0&&mt.setValue(C,"directionalShadowMap",fn.state.directionalShadowMap,ce),fn.state.spotShadowMap.length>0&&mt.setValue(C,"spotShadowMap",fn.state.spotShadowMap,ce),fn.state.pointShadowMap.length>0&&mt.setValue(C,"pointShadowMap",fn.state.pointShadowMap,ce)),k.isSkinnedMesh){mt.setOptional(C,k,"bindMatrix"),mt.setOptional(C,k,"bindMatrixInverse");let Et=k.skeleton;Et&&(Et.boneTexture===null&&Et.computeBoneTexture(),mt.setValue(C,"boneTexture",Et.boneTexture,ce))}k.isBatchedMesh&&(mt.setOptional(C,k,"batchingTexture"),mt.setValue(C,"batchingTexture",k._matricesTexture,ce),mt.setOptional(C,k,"batchingIdTexture"),mt.setValue(C,"batchingIdTexture",k._indirectTexture,ce),mt.setOptional(C,k,"batchingColorTexture"),k._colorsTexture!==null&&mt.setValue(C,"batchingColorTexture",k._colorsTexture,ce));let Hn=Y.morphAttributes;if((Hn.position!==void 0||Hn.normal!==void 0||Hn.color!==void 0)&&I.update(k,Y,sn),(ns||Be.receiveShadow!==k.receiveShadow)&&(Be.receiveShadow=k.receiveShadow,mt.setValue(C,"receiveShadow",k.receiveShadow)),(z.isMeshStandardMaterial||z.isMeshLambertMaterial||z.isMeshPhongMaterial)&&z.envMap===null&&L.environment!==null&&(Kt.envMapIntensity.value=L.environmentIntensity),Kt.dfgLUT!==void 0&&(Kt.dfgLUT.value=D1()),ns){if(mt.setValue(C,"toneMappingExposure",R.toneMappingExposure),Be.needsLights&&Ky(Kt,Vs),be&&z.fog===!0&&he.refreshFogUniforms(Kt,be),he.refreshMaterialUniforms(Kt,z,H,K,b.state.transmissionRenderTarget[v.id]),Be.needsLights&&Be.numLightProbeGrids>0){let Et=A,Yt=0;for(let li of b.state.lightProbeGridArray)li.texture!==null&&(Et.textures[Yt]=li.texture,Et.min[Yt]=li.boundingBox.min,Et.max[Yt]=li.boundingBox.max,Et.resolution[Yt]=li.resolution,Et.intensity[Yt]=li.intensity,Yt++);for(let li in Et)Et[li].length=Yt;Kt.probesSH.value=Et.textures,Kt.probesMin.value=Et.min,Kt.probesMax.value=Et.max,Kt.probesResolution.value=Et.resolution,Kt.probesIntensity.value=Et.intensity}Ho.upload(C,hl(Be),Kt,ce)}if(z.isShaderMaterial&&z.uniformsNeedUpdate===!0&&(Ho.upload(C,hl(Be),Kt,ce),z.uniformsNeedUpdate=!1),z.isSpriteMaterial&&mt.setValue(C,"center",k.center),mt.setValue(C,"modelViewMatrix",k.modelViewMatrix),mt.setValue(C,"normalMatrix",k.normalMatrix),mt.setValue(C,"modelMatrix",k.matrixWorld),z.uniformsGroups!==void 0){let Et=z.uniformsGroups;for(let Yt=0,li=Et.length;Yt<li;Yt++){let pm=Et[Yt];ge.update(pm,sn),ge.bind(pm,sn)}}return sn}function Ky(v,L){v.ambientLightColor.needsUpdate=L,v.sunLights.needsUpdate=L,v.sunLightShadows.needsUpdate=L,v.directionalLights.needsUpdate=L,v.directionalLightShadows.needsUpdate=L,v.pointLights.needsUpdate=L,v.pointLightShadows.needsUpdate=L,v.spotLights.needsUpdate=L,v.spotLightShadows.needsUpdate=L,v.rectAreaLights.needsUpdate=L,v.hemisphereLights.needsUpdate=L}function Jy(v){return v.isMeshLambertMaterial||v.isMeshToonMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isShadowMaterial||v.isShaderMaterial&&v.lights===!0}this.getActiveCubeFace=function(){return J},this.getActiveMipmapLevel=function(){return O},this.getRenderTarget=function(){return te},this.setRenderTargetTextures=function(v,L,Y){let z=Ee.get(v);z.__autoAllocateDepthBuffer=v.resolveDepthBuffer===!1,z.__autoAllocateDepthBuffer===!1&&(z.__useRenderToTexture=!1),Ee.get(v.texture).__webglTexture=L,Ee.get(v.depthTexture).__webglTexture=z.__autoAllocateDepthBuffer?void 0:Y,z.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(v,L){let Y=Ee.get(v);Y.__webglFramebuffer=L,Y.__useDefaultFramebuffer=L===void 0},this.setRenderTarget=function(v,L=0,Y=0){te=v,J=L,O=Y;let z=null,k=!1,be=!1;if(v){let Te=Ee.get(v);if(Te.__useDefaultFramebuffer!==void 0){ie.bindFramebuffer(C.FRAMEBUFFER,Te.__webglFramebuffer),ue.copy(v.viewport),ve.copy(v.scissor),fe=v.scissorTest,ie.viewport(ue),ie.scissor(ve),ie.setScissorTest(fe),G=-1;return}else if(Te.__webglFramebuffer===void 0)ce.setupRenderTarget(v);else if(Te.__hasExternalTextures)ce.rebindTextures(v,Ee.get(v.texture).__webglTexture,Ee.get(v.depthTexture).__webglTexture);else if(v.depthBuffer){let Je=v.depthTexture;if(Te.__boundDepthTexture!==Je){if(Je!==null&&Ee.has(Je)&&(v.width!==Je.image.width||v.height!==Je.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ce.setupDepthRenderbuffer(v)}}let Ce=v.texture;(Ce.isData3DTexture||Ce.isDataArrayTexture||Ce.isCompressedArrayTexture)&&(be=!0);let qe=Ee.get(v).__webglFramebuffer;v.isWebGLCubeRenderTarget?(Array.isArray(qe[L])?z=qe[L][Y]:z=qe[L],k=!0):v.samples>0&&ce.useMultisampledRTT(v)===!1?z=Ee.get(v).__webglMultisampledFramebuffer:Array.isArray(qe)?z=qe[Y]:z=qe,ue.copy(v.viewport),ve.copy(v.scissor),fe=v.scissorTest}else ue.copy(ae).multiplyScalar(H).round(),ve.copy(Re).multiplyScalar(H).round(),fe=xe;if(Y!==0&&(z=D),ie.bindFramebuffer(C.FRAMEBUFFER,z)&&ie.drawBuffers(v,z),ie.viewport(ue),ie.scissor(ve),ie.setScissorTest(fe),k){let Te=Ee.get(v.texture);C.framebufferTexture2D(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_CUBE_MAP_POSITIVE_X+L,Te.__webglTexture,Y)}else if(be){let Te=L;for(let Ce=0;Ce<v.textures.length;Ce++){let qe=Ee.get(v.textures[Ce]);C.framebufferTextureLayer(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0+Ce,qe.__webglTexture,Y,Te)}}else if(v!==null&&Y!==0){let Te=Ee.get(v.texture);C.framebufferTexture2D(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,Te.__webglTexture,Y)}G=-1};function dm(v){let L=Ee.get(v);return(L.__readFormat!==v.format||L.__readType!==v.type)&&(L.__readFormat=v.format,L.__readType=v.type,L.__formatReadable=Ye.textureFormatReadable(v.format),L.__typeReadable=Ye.textureTypeReadable(v.type)),L}this.readRenderTargetPixels=function(v,L,Y,z,k,be,Oe,Te=0){if(!(v&&v.isWebGLRenderTarget)){Ke("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ce=Ee.get(v).__webglFramebuffer;if(v.isWebGLCubeRenderTarget&&Oe!==void 0&&(Ce=Ce[Oe]),Array.isArray(Ce)&&(Ce=Ce[0]),Ce){let qe=ie.getBoundFramebuffer(C.READ_FRAMEBUFFER);ie.bindFramebuffer(C.READ_FRAMEBUFFER,Ce);try{let Je=v.textures[Te],ct=Je.format,Ge=Je.type;v.textures.length>1&&C.readBuffer(C.COLOR_ATTACHMENT0+Te);let at=dm(Je);if(at.__formatReadable===!1){Ke("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(at.__typeReadable===!1){Ke("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}L>=0&&L<=v.width-z&&Y>=0&&Y<=v.height-k&&C.readPixels(L,Y,z,k,me.convert(ct),me.convert(Ge),be)}finally{ie.bindFramebuffer(C.READ_FRAMEBUFFER,qe)}}},this.readRenderTargetPixelsAsync=async function(v,L,Y,z,k,be,Oe,Te=0){if(!(v&&v.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ce=Ee.get(v).__webglFramebuffer;if(v.isWebGLCubeRenderTarget&&Oe!==void 0&&(Ce=Ce[Oe]),Array.isArray(Ce)&&(Ce=Ce[0]),Ce)if(L>=0&&L<=v.width-z&&Y>=0&&Y<=v.height-k){let qe=ie.getBoundFramebuffer(C.READ_FRAMEBUFFER);ie.bindFramebuffer(C.READ_FRAMEBUFFER,Ce);let Je=v.textures[Te],ct=Je.format,Ge=Je.type;v.textures.length>1&&C.readBuffer(C.COLOR_ATTACHMENT0+Te);let at=dm(Je);if(at.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(at.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ft=C.createBuffer();C.bindBuffer(C.PIXEL_PACK_BUFFER,Ft),C.bufferData(C.PIXEL_PACK_BUFFER,be.byteLength,C.STREAM_READ),C.readPixels(L,Y,z,k,me.convert(ct),me.convert(Ge),0),C.bindBuffer(C.PIXEL_PACK_BUFFER,null),ie.bindFramebuffer(C.READ_FRAMEBUFFER,qe);let bt=C.fenceSync(C.SYNC_GPU_COMMANDS_COMPLETE,0);return C.flush(),await hy(C,bt,4),C.bindBuffer(C.PIXEL_PACK_BUFFER,Ft),C.getBufferSubData(C.PIXEL_PACK_BUFFER,0,be),C.bindBuffer(C.PIXEL_PACK_BUFFER,null),C.deleteBuffer(Ft),C.deleteSync(bt),be}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(v,L=null,Y=0){let z=Math.pow(2,-Y),k=Math.floor(v.image.width*z),be=Math.floor(v.image.height*z),Oe=L!==null?L.x:0,Te=L!==null?L.y:0;ce.setTexture2D(v,0),ie.activeTexture(C.TEXTURE0),C.copyTexSubImage2D(C.TEXTURE_2D,Y,0,0,Oe,Te,k,be),ie.unbindTexture()},this.copyTextureToTexture=function(v,L,Y=null,z=null,k=0,be=0){let Oe,Te,Ce,qe,Je,ct,Ge,at,Ft,bt=v.isCompressedTexture?v.mipmaps[be]:v.image;if(Y!==null)Oe=Y.max.x-Y.min.x,Te=Y.max.y-Y.min.y,Ce=Y.isBox3?Y.max.z-Y.min.z:1,qe=Y.min.x,Je=Y.min.y,ct=Y.isBox3?Y.min.z:0;else{let mt=Math.pow(2,-k);Oe=Math.floor(v.width*mt),Te=Math.floor(v.height*mt),v.isDataArrayTexture?Ce=bt.depth:v.isData3DTexture?Ce=Math.floor(bt.depth*mt):Ce=1,qe=0,Je=0,ct=0}z!==null?(Ge=z.x,at=z.y,Ft=z.z):(Ge=0,at=0,Ft=0);let St=me.convert(L.format),nn=me.convert(L.type),Be;L.isData3DTexture?(ce.setTexture3D(L,0),Be=C.TEXTURE_3D):L.isDataArrayTexture||L.isCompressedArrayTexture?(ce.setTexture2DArray(L,0),Be=C.TEXTURE_2D_ARRAY):(ce.setTexture2D(L,0),Be=C.TEXTURE_2D),ie.activeTexture(C.TEXTURE0),ie.pixelStorei(C.UNPACK_FLIP_Y_WEBGL,L.flipY),ie.pixelStorei(C.UNPACK_PREMULTIPLY_ALPHA_WEBGL,L.premultiplyAlpha),ie.pixelStorei(C.UNPACK_ALIGNMENT,L.unpackAlignment);let fn=ie.getParameter(C.UNPACK_ROW_LENGTH),xt=ie.getParameter(C.UNPACK_IMAGE_HEIGHT),Bs=ie.getParameter(C.UNPACK_SKIP_PIXELS),sn=ie.getParameter(C.UNPACK_SKIP_ROWS),fl=ie.getParameter(C.UNPACK_SKIP_IMAGES);ie.pixelStorei(C.UNPACK_ROW_LENGTH,bt.width),ie.pixelStorei(C.UNPACK_IMAGE_HEIGHT,bt.height),ie.pixelStorei(C.UNPACK_SKIP_PIXELS,qe),ie.pixelStorei(C.UNPACK_SKIP_ROWS,Je),ie.pixelStorei(C.UNPACK_SKIP_IMAGES,ct);let ns=v.isDataArrayTexture||v.isData3DTexture,Vs=L.isDataArrayTexture||L.isData3DTexture;if(v.isDepthTexture){let mt=Ee.get(v),Kt=Ee.get(L),Hn=Ee.get(mt.__renderTarget),Et=Ee.get(Kt.__renderTarget);ie.bindFramebuffer(C.READ_FRAMEBUFFER,Hn.__webglFramebuffer),ie.bindFramebuffer(C.DRAW_FRAMEBUFFER,Et.__webglFramebuffer);for(let Yt=0;Yt<Ce;Yt++)ns&&(C.framebufferTextureLayer(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,Ee.get(v).__webglTexture,k,ct+Yt),C.framebufferTextureLayer(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,Ee.get(L).__webglTexture,be,Ft+Yt)),C.blitFramebuffer(qe,Je,qe+Oe,Je+Te,Ge,at,Ge+Oe,at+Te,C.DEPTH_BUFFER_BIT,C.NEAREST);ie.bindFramebuffer(C.READ_FRAMEBUFFER,null),ie.bindFramebuffer(C.DRAW_FRAMEBUFFER,null)}else if(k!==0||v.isRenderTargetTexture||Ee.has(v)){let mt=Ee.get(v),Kt=Ee.get(L);ie.bindFramebuffer(C.READ_FRAMEBUFFER,B),ie.bindFramebuffer(C.DRAW_FRAMEBUFFER,V);for(let Hn=0;Hn<Ce;Hn++)ns?C.framebufferTextureLayer(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,mt.__webglTexture,k,ct+Hn):C.framebufferTexture2D(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,mt.__webglTexture,k),Vs?C.framebufferTextureLayer(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,Kt.__webglTexture,be,Ft+Hn):C.framebufferTexture2D(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,Kt.__webglTexture,be),k!==0?C.blitFramebuffer(qe,Je,qe+Oe,Je+Te,Ge,at,Ge+Oe,at+Te,C.COLOR_BUFFER_BIT,C.NEAREST):Vs?C.copyTexSubImage3D(Be,be,Ge,at,Ft+Hn,qe,Je,Oe,Te):C.copyTexSubImage2D(Be,be,Ge,at,qe,Je,Oe,Te);ie.bindFramebuffer(C.READ_FRAMEBUFFER,null),ie.bindFramebuffer(C.DRAW_FRAMEBUFFER,null)}else Vs?v.isDataTexture||v.isData3DTexture?C.texSubImage3D(Be,be,Ge,at,Ft,Oe,Te,Ce,St,nn,bt.data):L.isCompressedArrayTexture?C.compressedTexSubImage3D(Be,be,Ge,at,Ft,bt.width,bt.height,Ce,St,bt.data):C.texSubImage3D(Be,be,Ge,at,Ft,Oe,Te,Ce,St,nn,bt):v.isDataTexture?C.texSubImage2D(C.TEXTURE_2D,be,Ge,at,Oe,Te,St,nn,bt.data):v.isCompressedTexture?C.compressedTexSubImage2D(C.TEXTURE_2D,be,Ge,at,bt.width,bt.height,St,bt.data):C.texSubImage2D(C.TEXTURE_2D,be,Ge,at,Oe,Te,St,nn,bt);ie.pixelStorei(C.UNPACK_ROW_LENGTH,fn),ie.pixelStorei(C.UNPACK_IMAGE_HEIGHT,xt),ie.pixelStorei(C.UNPACK_SKIP_PIXELS,Bs),ie.pixelStorei(C.UNPACK_SKIP_ROWS,sn),ie.pixelStorei(C.UNPACK_SKIP_IMAGES,fl),be===0&&L.generateMipmaps===!0&&L.mipmapsAutoUpdate===!0&&C.generateMipmap(Be),ie.unbindTexture()},this.initRenderTarget=function(v){Ee.get(v).__webglFramebuffer===void 0&&ce.setupRenderTarget(v)},this.initTexture=function(v){v.isCubeTexture?ce.setTextureCube(v,0):v.isData3DTexture?ce.setTexture3D(v,0):v.isDataArrayTexture||v.isCompressedArrayTexture?ce.setTexture2DArray(v,0):ce.setTexture2D(v,0),ie.unbindTexture()},this.resetState=function(){J=0,O=0,te=null,ie.reset(),Se.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Bn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=ut._getDrawingBufferColorSpace(e),t.unpackColorSpace=ut._getUnpackColorSpace()}};export{un as LinearFilter,ii as Mesh,Ka as OrthographicCamera,Oo as PlaneGeometry,bn as SRGBColorSpace,wu as Scene,si as ShaderMaterial,Xu as TextureLoader,ft as Vector2,hm as WebGLRenderer,G_ as animate,tg as anime,cg as createTimeline,sx as inView,ix as scroll,fg as stagger,vf as svg};
/*! Bundled license information:

animejs/dist/modules/core/consts.js:
animejs/dist/modules/core/globals.js:
animejs/dist/modules/core/helpers.js:
animejs/dist/modules/core/transforms.js:
animejs/dist/modules/core/colors.js:
animejs/dist/modules/core/units.js:
animejs/dist/modules/core/values.js:
animejs/dist/modules/core/render.js:
animejs/dist/modules/core/targets.js:
animejs/dist/modules/core/styles.js:
animejs/dist/modules/core/clock.js:
  (**
   * Anime.js - core - ESM
   * @version v5.1.0
   * @license MIT
   * @copyright 2026 - Julian Garnier
   *)

animejs/dist/modules/adapters/registry.js:
  (**
   * Anime.js - adapters - ESM
   * @version v5.1.0
   * @license MIT
   * @copyright 2026 - Julian Garnier
   *)

animejs/dist/modules/animation/additive.js:
animejs/dist/modules/animation/composition.js:
animejs/dist/modules/animation/animation.js:
  (**
   * Anime.js - animation - ESM
   * @version v5.1.0
   * @license MIT
   * @copyright 2026 - Julian Garnier
   *)

animejs/dist/modules/engine/engine.js:
  (**
   * Anime.js - engine - ESM
   * @version v5.1.0
   * @license MIT
   * @copyright 2026 - Julian Garnier
   *)

animejs/dist/modules/timer/timer.js:
  (**
   * Anime.js - timer - ESM
   * @version v5.1.0
   * @license MIT
   * @copyright 2026 - Julian Garnier
   *)

animejs/dist/modules/easings/none.js:
animejs/dist/modules/easings/eases/parser.js:
  (**
   * Anime.js - easings - ESM
   * @version v5.1.0
   * @license MIT
   * @copyright 2026 - Julian Garnier
   *)

animejs/dist/modules/timeline/position.js:
animejs/dist/modules/timeline/composition.js:
animejs/dist/modules/timeline/timeline.js:
  (**
   * Anime.js - timeline - ESM
   * @version v5.1.0
   * @license MIT
   * @copyright 2026 - Julian Garnier
   *)

animejs/dist/modules/utils/random.js:
animejs/dist/modules/utils/stagger.js:
  (**
   * Anime.js - utils - ESM
   * @version v5.1.0
   * @license MIT
   * @copyright 2026 - Julian Garnier
   *)

animejs/dist/modules/svg/helpers.js:
animejs/dist/modules/svg/motionpath.js:
animejs/dist/modules/svg/drawable.js:
animejs/dist/modules/svg/morphto.js:
animejs/dist/modules/svg/index.js:
  (**
   * Anime.js - svg - ESM
   * @version v5.1.0
   * @license MIT
   * @copyright 2026 - Julian Garnier
   *)

animejs/dist/modules/index.js:
  (**
   * Anime.js - ESM
   * @version v5.1.0
   * @license MIT
   * @copyright 2026 - Julian Garnier
   *)

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
