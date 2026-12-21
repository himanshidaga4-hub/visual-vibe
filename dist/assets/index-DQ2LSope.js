var d0=Object.defineProperty;var p0=(r,e,t)=>e in r?d0(r,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):r[e]=t;var De=(r,e,t)=>p0(r,typeof e!="symbol"?e+"":e,t);(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))n(i);new MutationObserver(i=>{for(const s of i)if(s.type==="childList")for(const a of s.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&n(a)}).observe(document,{childList:!0,subtree:!0});function t(i){const s={};return i.integrity&&(s.integrity=i.integrity),i.referrerPolicy&&(s.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?s.credentials="include":i.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function n(i){if(i.ep)return;i.ep=!0;const s=t(i);fetch(i.href,s)}})();function ji(r){if(r===void 0)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return r}function Xd(r,e){r.prototype=Object.create(e.prototype),r.prototype.constructor=r,r.__proto__=e}/*!
 * GSAP 3.15.1
 * https://gsap.com
 *
 * @license Copyright 2008-2026, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license
 * @author: Jack Doyle, jack@greensock.com
*/var ai={autoSleep:120,force3D:"auto",nullTargetWarn:1,units:{lineHeight:""}},Ka={duration:.5,overwrite:!1,delay:0},cf,mn,It,_i=1e8,Tt=1/_i,Zc=Math.PI*2,m0=Zc/4,_0=0,qd=Math.sqrt,g0=Math.cos,v0=Math.sin,fn=function(e){return typeof e=="string"},Vt=function(e){return typeof e=="function"},cr=function(e){return typeof e=="number"},uf=function(e){return typeof e>"u"},Wi=function(e){return typeof e=="object"},Vn=function(e){return e!==!1},ff=function(){return typeof window<"u"},Mo=function(e){return Vt(e)||fn(e)},Yd=typeof ArrayBuffer=="function"&&ArrayBuffer.isView||function(){},wn=Array.isArray,x0=/random\([^)]+\)/g,S0=/,\s*/g,nh=/(?:-?\.?\d|\.)+/gi,$d=/[-+=.]*\d+[.e\-+]*\d*[e\-+]*\d*/g,Gs=/[-+=.]*\d+[.e-]*\d*[a-z%]*/g,rc=/[-+=.]*\d+\.?\d*(?:e-|e\+)?\d*/gi,Zd=/[+-]=-?[.\d]+/,M0=/[^,'"\[\]\s]+/gi,y0=/^[+\-=e\s\d]*\d+[.\d]*([a-z]*|%)\s*$/i,Ot,Ii,Kc,hf,oi={},bl={},Kd,Jd=function(e){return(bl=na(e,oi))&&$n},df=function(e,t){return console.warn("Invalid property",e,"set to",t,"Missing plugin? gsap.registerPlugin()")},Ja=function(e,t){return!t&&console.warn(e)},Qd=function(e,t){return e&&(oi[e]=t)&&bl&&(bl[e]=t)||oi},Qa=function(){return 0},E0={suppressEvents:!0,isStart:!0,kill:!1},ll={suppressEvents:!0,kill:!1},b0={suppressEvents:!0},pf={},Pr=[],Jc={},jd,ti={},sc={},ih=30,cl=[],mf="",_f=function(e){var t=e[0],n,i;if(Wi(t)||Vt(t)||(e=[e]),!(n=(t._gsap||{}).harness)){for(i=cl.length;i--&&!cl[i].targetTest(t););n=cl[i]}for(i=e.length;i--;)e[i]&&(e[i]._gsap||(e[i]._gsap=new Mp(e[i],n)))||e.splice(i,1);return e},is=function(e){return e._gsap||_f(gi(e))[0]._gsap},ep=function(e,t,n){return(n=e[t])&&Vt(n)?e[t]():uf(n)&&e.getAttribute&&e.getAttribute(t)||n},Wn=function(e,t){return(e=e.split(",")).forEach(t)||e},Wt=function(e){return Math.round(e*1e5)/1e5||0},Ut=function(e){return Math.round(e*1e7)/1e7||0},qs=function(e,t){var n=t.charAt(0),i=parseFloat(t.substr(2));return e=parseFloat(e),n==="+"?e+i:n==="-"?e-i:n==="*"?e*i:e/i},T0=function(e,t){for(var n=t.length,i=0;e.indexOf(t[i])<0&&++i<n;);return i<n},Tl=function(){var e=Pr.length,t=Pr.slice(0),n,i;for(Jc={},Pr.length=0,n=0;n<e;n++)i=t[n],i&&i._lazy&&(i.render(i._lazy[0],i._lazy[1],!0)._lazy=0)},gf=function(e){return!!(e._initted||e._startAt||e.add)},tp=function(e,t,n,i){Pr.length&&!mn&&Tl(),e.render(t,n,!!(mn&&t<0&&gf(e))),Pr.length&&!mn&&Tl()},np=function(e){var t=parseFloat(e);return(t||t===0)&&(e+"").match(M0).length<2?t:fn(e)?e.trim():e},ip=function(e){return e},li=function(e,t){for(var n in t)n in e||(e[n]=t[n]);return e},w0=function(e){return function(t,n){for(var i in n)i in t||i==="duration"&&e||i==="ease"||(t[i]=n[i])}},na=function(e,t){for(var n in t)e[n]=t[n];return e},rh=function r(e,t){for(var n in t)n!=="__proto__"&&n!=="constructor"&&n!=="prototype"&&(e[n]=Wi(t[n])?r(e[n]||(e[n]={}),t[n]):t[n]);return e},wl=function(e,t){var n={},i;for(i in e)i in t||(n[i]=e[i]);return n},Ba=function(e){var t=e.parent||Ot,n=e.keyframes?w0(wn(e.keyframes)):li;if(Vn(e.inherit))for(;t;)n(e,t.vars.defaults),t=t.parent||t._dp;return e},A0=function(e,t){for(var n=e.length,i=n===t.length;i&&n--&&e[n]===t[n];);return n<0},rp=function(e,t,n,i,s){var a=e[i],o;if(s)for(o=t[s];a&&a[s]>o;)a=a._prev;return a?(t._next=a._next,a._next=t):(t._next=e[n],e[n]=t),t._next?t._next._prev=t:e[i]=t,t._prev=a,t.parent=t._dp=e,t},$l=function(e,t,n,i){n===void 0&&(n="_first"),i===void 0&&(i="_last");var s=t._prev,a=t._next;s?s._next=a:e[n]===t&&(e[n]=a),a?a._prev=s:e[i]===t&&(e[i]=s),t._next=t._prev=t.parent=null},Nr=function(e,t){e.parent&&(!t||e.parent.autoRemoveChildren)&&e.parent.remove&&e.parent.remove(e),e._act=0},rs=function(e,t){if(e&&(!t||t._end>e._dur||t._start<0))for(var n=e;n;)n._dirty=1,n=n.parent;return e},R0=function(e){for(var t=e.parent;t&&t.parent;)t._dirty=1,t.totalDuration(),t=t.parent;return e},Qc=function(e,t,n,i){return e._startAt&&(mn?e._startAt.revert(ll):e.vars.immediateRender&&!e.vars.autoRevert||e._startAt.render(t,!0,i))},C0=function r(e){return!e||e._ts&&r(e.parent)},sh=function(e){return e._repeat?ia(e._tTime,e=e.duration()+e._rDelay)*e:0},ia=function(e,t){var n=Math.floor(e=Ut(e/t));return e&&n===e?n-1:n},Al=function(e,t){return(e-t._start)*t._ts+(t._ts>=0?0:t._dirty?t.totalDuration():t._tDur)},Zl=function(e){return e._end=Ut(e._start+(e._tDur/Math.abs(e._ts||e._rts||Tt)||0))},Kl=function(e,t){var n=e._dp;return n&&n.smoothChildTiming&&e._ts&&(e._start=Ut(n._time-(e._ts>0?t/e._ts:((e._dirty?e.totalDuration():e._tDur)-t)/-e._ts)),Zl(e),n._dirty||rs(n,e)),e},sp=function(e,t){var n;if((t._time||!t._dur&&t._initted||t._start<e._time&&(t._dur||!t.add))&&(n=Al(e.rawTime(),t),(!t._dur||ho(0,t.totalDuration(),n)-t._tTime>Tt)&&t.render(n,!0)),rs(e,t)._dp&&e._initted&&e._time>=e._dur&&e._ts){if(e._dur<e.duration())for(n=e;n._dp;)n.rawTime()>=0&&n.totalTime(n._tTime),n=n._dp;e._zTime=-Tt}},Oi=function(e,t,n,i){return t.parent&&Nr(t),t._start=Ut((cr(n)?n:!n&&Rl(t)&&(!e._last||e._last._start>=e._time)?e._last?e._last._start:e._time:n||e!==Ot?fi(e,n,t):e._time)+t._delay),t._end=Ut(t._start+(t.totalDuration()/Math.abs(t.timeScale())||0)),rp(e,t,"_first","_last",e._sort?"_start":0),Rl(t)||(e._recent=t),i||sp(e,t),e._ts<0&&Kl(e,e._tTime),e},ap=function(e,t){return(oi.ScrollTrigger||df("scrollTrigger",t))&&oi.ScrollTrigger.create(t,e)},op=function(e,t,n,i,s){if(xf(e,t,s),!e._initted)return 1;if(!n&&e._pt&&!mn&&(e._dur&&e.vars.lazy!==!1||!e._dur&&e.vars.lazy)&&jd!==ii.frame)return Pr.push(e),e._lazy=[s,i],1},P0=function r(e){var t=e.parent;return t&&t._ts&&t._initted&&!t._lock&&(t.rawTime()<0||r(t))},Rl=function(e){var t=e.data;return t==="isFromStart"||t==="isStart"},L0=function(e,t,n,i){var s=e.ratio,a=t<0||!t&&(!e._start&&P0(e)&&!(!e._initted&&Rl(e))||(e._ts<0||e._dp._ts<0)&&!Rl(e))?0:1,o=e._rDelay,l=0,c,u,d;if(o&&e._repeat&&(l=ho(0,e._tDur,t),u=ia(l,o),e._yoyo&&u&1&&(a=1-a),u!==ia(e._tTime,o)&&(s=1-a,e.vars.repeatRefresh&&e._initted&&e.invalidate())),a!==s||mn||i||e._zTime===Tt||!t&&e._zTime){if(!e._initted&&op(e,t,i,n,l))return;for(d=e._zTime,e._zTime=t||(n?Tt:0),n||(n=t&&!d),e.ratio=a,e._from&&(a=1-a),e._time=0,e._tTime=l,c=e._pt;c;)c.r(a,c.d),c=c._next;t<0&&Qc(e,t,n,!0),e._onUpdate&&!n&&ri(e,"onUpdate"),l&&e._repeat&&!n&&e.parent&&ri(e,"onRepeat"),(t>=e._tDur||t<0)&&e.ratio===a&&(a&&Nr(e,1),!n&&!mn&&(ri(e,a?"onComplete":"onReverseComplete",!0),e._prom&&e._prom()))}else e._zTime||(e._zTime=t)},D0=function(e,t,n){var i;if(n>t)for(i=e._first;i&&i._start<=n;){if(i.data==="isPause"&&i._start>t)return i;i=i._next}else for(i=e._last;i&&i._start>=n;){if(i.data==="isPause"&&i._start<t)return i;i=i._prev}},ra=function(e,t,n,i){var s=e._repeat,a=Ut(t)||0,o=e._tTime/e._tDur;return o&&!i&&(e._time*=a/e._dur),e._dur=a,e._tDur=s?s<0?1e10:Ut(a*(s+1)+e._rDelay*s):a,o>0&&!i&&Kl(e,e._tTime=e._tDur*o),e.parent&&Zl(e),n||rs(e.parent,e),e},ah=function(e){return e instanceof Hn?rs(e):ra(e,e._dur)},I0={_start:0,endTime:Qa,totalDuration:Qa},fi=function r(e,t,n){var i=e.labels,s=e._recent||I0,a=e.duration()>=_i?s.endTime(!1):e._dur,o,l,c;return fn(t)&&(isNaN(t)||t in i)?(l=t.charAt(0),c=t.substr(-1)==="%",o=t.indexOf("="),l==="<"||l===">"?(o>=0&&(t=t.replace(/=/,"")),(l==="<"?s._start:s.endTime(s._repeat>=0))+(parseFloat(t.substr(1))||0)*(c?(o<0?s:n).totalDuration()/100:1)):o<0?(t in i||(i[t]=a),i[t]):(l=parseFloat(t.charAt(o-1)+t.substr(o+1)),c&&n&&(l=l/100*(wn(n)?n[0]:n).totalDuration()),o>1?r(e,t.substr(0,o-1),n)+l:a+l)):t==null?a:+t},ka=function(e,t,n){var i=cr(t[1]),s=(i?2:1)+(e<2?0:1),a=t[s],o,l;if(i&&(a.duration=t[1]),a.parent=n,e){for(o=a,l=n;l&&!("immediateRender"in o);)o=l.vars.defaults||{},l=Vn(l.vars.inherit)&&l.parent;a.immediateRender=Vn(o.immediateRender),e<2?a.runBackwards=1:a.startAt=t[s-1]}return new Jt(t[0],a,t[s+1])},zr=function(e,t){return e||e===0?t(e):t},ho=function(e,t,n){return n<e?e:n>t?t:n},bn=function(e,t){return!fn(e)||!(t=y0.exec(e))?"":t[1]},N0=function(e,t,n){return zr(n,function(i){return ho(e,t,i)})},jc=[].slice,lp=function(e,t){return e&&Wi(e)&&"length"in e&&(!t&&!e.length||e.length-1 in e&&Wi(e[0]))&&!e.nodeType&&e!==Ii},U0=function(e,t,n){return n===void 0&&(n=[]),e.forEach(function(i){var s;return fn(i)&&!t||lp(i,1)?(s=n).push.apply(s,gi(i)):n.push(i)})||n},gi=function(e,t,n){return It&&!t&&It.selector?It.selector(e):fn(e)&&!n&&(Kc||!sa())?jc.call((t||hf).querySelectorAll(e),0):wn(e)?U0(e,n):lp(e)?jc.call(e,0):e?[e]:[]},eu=function(e){return e=gi(e)[0]||Ja("Invalid scope")||{},function(t){var n=e.current||e.nativeElement||e;return gi(t,n.querySelectorAll?n:n===e?Ja("Invalid scope")||hf.createElement("div"):e)}},cp=function(e){return e.sort(function(){return .5-Math.random()})},up=function(e){if(Vt(e))return e;var t=Wi(e)?e:{each:e},n=ss(t.ease),i=t.from||0,s=parseFloat(t.base)||0,a={},o=i>0&&i<1,l=isNaN(i)||o,c=t.axis,u=i,d=i;return fn(i)?u=d={center:.5,edges:.5,end:1}[i]||0:!o&&l&&(u=i[0],d=i[1]),function(h,f,g){var _=(g||t).length,p=a[_],m,x,y,S,E,T,v,M,C;if(!p){if(C=t.grid==="auto"?0:(t.grid||[1,_i])[1],!C){for(v=-_i;v<(v=g[C++].getBoundingClientRect().left)&&C<_;);C<_&&C--}for(p=a[_]=[],m=l?Math.min(C,_)*u-.5:i%C,x=C===_i?0:l?_*d/C-.5:i/C|0,v=0,M=_i,T=0;T<_;T++)y=T%C-m,S=x-(T/C|0),p[T]=E=c?Math.abs(c==="y"?S:y):qd(y*y+S*S),E>v&&(v=E),E<M&&(M=E);i==="random"&&cp(p),p.max=v-M,p.min=M,p.v=_=(parseFloat(t.amount)||parseFloat(t.each)*(C>_?_-1:c?c==="y"?_/C:C:Math.max(C,_/C))||0)*(i==="edges"?-1:1),p.b=_<0?s-_:s,p.u=bn(t.amount||t.each)||0,n=n&&_<0?$0(n):n}return _=(p[h]-p.min)/p.max||0,Ut(p.b+(n?n(_):_)*p.v)+p.u}},tu=function(e){var t=Math.pow(10,((e+"").split(".")[1]||"").length);return function(n){var i=Ut(Math.round(parseFloat(n)/e)*e*t);return(i-i%1)/t+(cr(n)?0:bn(n))}},fp=function(e,t){var n=wn(e),i,s;return!n&&Wi(e)&&(i=n=e.radius||_i,e.values?(e=gi(e.values),(s=!cr(e[0]))&&(i*=i)):e=tu(e.increment)),zr(t,n?Vt(e)?function(a){return s=e(a),Math.abs(s-a)<=i?s:a}:function(a){for(var o=parseFloat(s?a.x:a),l=parseFloat(s?a.y:0),c=_i,u=0,d=e.length,h,f;d--;)s?(h=e[d].x-o,f=e[d].y-l,h=h*h+f*f):h=Math.abs(e[d]-o),h<c&&(c=h,u=d);return u=!i||c<=i?e[u]:a,s||u===a||cr(a)?u:u+bn(a)}:tu(e))},hp=function(e,t,n,i){return zr(wn(e)?!t:n===!0?!!(n=0):!i,function(){return wn(e)?e[~~(Math.random()*e.length)]:(n=n||1e-5)&&(i=n<1?Math.pow(10,(n+"").length-2):1)&&Math.floor(Math.round((e-n/2+Math.random()*(t-e+n*.99))/n)*n*i)/i})},O0=function(){for(var e=arguments.length,t=new Array(e),n=0;n<e;n++)t[n]=arguments[n];return function(i){return t.reduce(function(s,a){return a(s)},i)}},F0=function(e,t){return function(n){return e(parseFloat(n))+(t||bn(n))}},B0=function(e,t,n){return pp(e,t,0,1,n)},dp=function(e,t,n){return zr(n,function(i){return e[~~t(i)]})},k0=function r(e,t,n){var i=t-e;return wn(e)?dp(e,r(0,e.length),t):zr(n,function(s){return(i+(s-e)%i)%i+e})},z0=function r(e,t,n){var i=t-e,s=i*2;return wn(e)?dp(e,r(0,e.length-1),t):zr(n,function(a){return a=(s+(a-e)%s)%s||0,e+(a>i?s-a:a)})},ja=function(e){return e.replace(x0,function(t){var n=t.indexOf("[")+1,i=t.substring(n||7,n?t.indexOf("]"):t.length-1).split(S0);return hp(n?i:+i[0],n?0:+i[1],+i[2]||1e-5)})},pp=function(e,t,n,i,s){var a=t-e,o=i-n;return zr(s,function(l){return n+((l-e)/a*o||0)})},H0=function r(e,t,n,i){var s=isNaN(e+t)?0:function(f){return(1-f)*e+f*t};if(!s){var a=fn(e),o={},l,c,u,d,h;if(n===!0&&(i=1)&&(n=null),a)e={p:e},t={p:t};else if(wn(e)&&!wn(t)){for(u=[],d=e.length,h=d-2,c=1;c<d;c++)u.push(r(e[c-1],e[c]));d--,s=function(g){g*=d;var _=Math.min(h,~~g);return u[_](g-_)},n=t}else i||(e=na(wn(e)?[]:{},e));if(!u){for(l in t)vf.call(o,e,l,"get",t[l]);s=function(g){return yf(g,o)||(a?e.p:e)}}}return zr(n,s)},oh=function(e,t,n){var i=e.labels,s=_i,a,o,l;for(a in i)o=i[a]-t,o<0==!!n&&o&&s>(o=Math.abs(o))&&(l=a,s=o);return l},ri=function(e,t,n){var i=e.vars,s=i[t],a=It,o=e._ctx,l,c,u;if(s)return l=i[t+"Params"],c=i.callbackScope||e,n&&Pr.length&&Tl(),o&&(It=o),u=l?s.apply(c,l):s.call(c),It=a,u},Ra=function(e){return Nr(e),e.scrollTrigger&&e.scrollTrigger.kill(!!mn),e.progress()<1&&ri(e,"onInterrupt"),e},Vs,mp=[],_p=function(e){if(e)if(e=!e.name&&e.default||e,ff()||e.headless){var t=e.name,n=Vt(e),i=t&&!n&&e.init?function(){this._props=[]}:e,s={init:Qa,render:yf,add:vf,kill:r_,modifier:i_,rawVars:0},a={targetTest:0,get:0,getSetter:Mf,aliases:{},register:0};if(sa(),e!==i){if(ti[t])return;li(i,li(wl(e,s),a)),na(i.prototype,na(s,wl(e,a))),ti[i.prop=t]=i,e.targetTest&&(cl.push(i),pf[t]=1),t=(t==="css"?"CSS":t.charAt(0).toUpperCase()+t.substr(1))+"Plugin"}Qd(t,i),e.register&&e.register($n,i,Xn)}else mp.push(e)},Ct=255,Ca={aqua:[0,Ct,Ct],lime:[0,Ct,0],silver:[192,192,192],black:[0,0,0],maroon:[128,0,0],teal:[0,128,128],blue:[0,0,Ct],navy:[0,0,128],white:[Ct,Ct,Ct],olive:[128,128,0],yellow:[Ct,Ct,0],orange:[Ct,165,0],gray:[128,128,128],purple:[128,0,128],green:[0,128,0],red:[Ct,0,0],pink:[Ct,192,203],cyan:[0,Ct,Ct],transparent:[Ct,Ct,Ct,0]},ac=function(e,t,n){return e+=e<0?1:e>1?-1:0,(e*6<1?t+(n-t)*e*6:e<.5?n:e*3<2?t+(n-t)*(2/3-e)*6:t)*Ct+.5|0},gp=function(e,t,n){var i=e?cr(e)?[e>>16,e>>8&Ct,e&Ct]:0:Ca.black,s,a,o,l,c,u,d,h,f,g;if(!i){if(e.substr(-1)===","&&(e=e.substr(0,e.length-1)),Ca[e])i=Ca[e];else if(e.charAt(0)==="#"){if(e.length<6&&(s=e.charAt(1),a=e.charAt(2),o=e.charAt(3),e="#"+s+s+a+a+o+o+(e.length===5?e.charAt(4)+e.charAt(4):"")),e.length===9)return i=parseInt(e.substr(1,6),16),[i>>16,i>>8&Ct,i&Ct,parseInt(e.substr(7),16)/255];e=parseInt(e.substr(1),16),i=[e>>16,e>>8&Ct,e&Ct]}else if(e.substr(0,3)==="hsl"){if(i=g=e.match(nh),!t)l=+i[0]%360/360,c=+i[1]/100,u=+i[2]/100,a=u<=.5?u*(c+1):u+c-u*c,s=u*2-a,i.length>3&&(i[3]*=1),i[0]=ac(l+1/3,s,a),i[1]=ac(l,s,a),i[2]=ac(l-1/3,s,a);else if(~e.indexOf("="))return i=e.match($d),n&&i.length<4&&(i[3]=1),i}else i=e.match(nh)||Ca.transparent;i=i.map(Number)}return t&&!g&&(s=i[0]/Ct,a=i[1]/Ct,o=i[2]/Ct,d=Math.max(s,a,o),h=Math.min(s,a,o),u=(d+h)/2,d===h?l=c=0:(f=d-h,c=u>.5?f/(2-d-h):f/(d+h),l=d===s?(a-o)/f+(a<o?6:0):d===a?(o-s)/f+2:(s-a)/f+4,l*=60),i[0]=~~(l+.5),i[1]=~~(c*100+.5),i[2]=~~(u*100+.5)),n&&i.length<4&&(i[3]=1),i},vp=function(e){var t=[],n=[],i=-1;return e.split(Lr).forEach(function(s){var a=s.match(Gs)||[];t.push.apply(t,a),n.push(i+=a.length+1)}),t.c=n,t},lh=function(e,t,n){var i="",s=(e+i).match(Lr),a=t?"hsla(":"rgba(",o=0,l,c,u,d;if(!s)return e;if(s=s.map(function(h){return(h=gp(h,t,1))&&a+(t?h[0]+","+h[1]+"%,"+h[2]+"%,"+h[3]:h.join(","))+")"}),n&&(u=vp(e),l=n.c,l.join(i)!==u.c.join(i)))for(c=e.replace(Lr,"1").split(Gs),d=c.length-1;o<d;o++)i+=c[o]+(~l.indexOf(o)?s.shift()||a+"0,0,0,0)":(u.length?u:s.length?s:n).shift());if(!c)for(c=e.split(Lr),d=c.length-1;o<d;o++)i+=c[o]+s[o];return i+c[d]},Lr=function(){var r="(?:\\b(?:(?:rgb|rgba|hsl|hsla)\\(.+?\\))|\\B#(?:[0-9a-f]{3,4}){1,2}\\b",e;for(e in Ca)r+="|"+e+"\\b";return new RegExp(r+")","gi")}(),G0=/hsl[a]?\(/,xp=function(e){var t=e.join(" "),n;if(Lr.lastIndex=0,Lr.test(t))return n=G0.test(t),e[1]=lh(e[1],n),e[0]=lh(e[0],n,vp(e[1])),!0},eo,ii=function(){var r=Date.now,e=500,t=33,n=r(),i=n,s=1e3/240,a=s,o=[],l,c,u,d,h,f,g=function _(p){var m=r()-i,x=p===!0,y,S,E,T;if((m>e||m<0)&&(n+=m-t),i+=m,E=i-n,y=E-a,(y>0||x)&&(T=++d.frame,h=E-d.time*1e3,d.time=E=E/1e3,a+=y+(y>=s?0:s-y),S=1),x||(l=c(_)),S)for(f=0;f<o.length;f++)o[f](E,h,T,p)};return d={time:0,frame:0,tick:function(){g(!0)},deltaRatio:function(p){return h/(1e3/(p||60))},wake:function(){Kd&&(!Kc&&ff()&&(Ii=Kc=window,hf=Ii.document||{},oi.gsap=$n,(Ii.gsapVersions||(Ii.gsapVersions=[])).push($n.version),Jd(bl||Ii.GreenSockGlobals||!Ii.gsap&&Ii||{}),mp.forEach(_p)),u=typeof requestAnimationFrame<"u"&&requestAnimationFrame,l&&d.sleep(),c=u||function(p){return setTimeout(p,a-d.time*1e3+1|0)},eo=1,g(2))},sleep:function(){(u?cancelAnimationFrame:clearTimeout)(l),eo=0,c=Qa},lagSmoothing:function(p,m){e=p||1/0,t=Math.min(m||33,e)},fps:function(p){s=1e3/(p||240),a=d.time*1e3+s},add:function(p,m,x){var y=m?function(S,E,T,v){p(S,E,T,v),d.remove(y)}:p;return d.remove(p),o[x?"unshift":"push"](y),sa(),y},remove:function(p,m){~(m=o.indexOf(p))&&o.splice(m,1)&&f>=m&&f--},_listeners:o},d}(),sa=function(){return!eo&&ii.wake()},ht={},V0=/^[\d.\-M][\d.\-,\s]/,W0=/["']/g,X0=function(e){for(var t={},n=e.substr(1,e.length-3).split(":"),i=n[0],s=1,a=n.length,o,l,c;s<a;s++)l=n[s],o=s!==a-1?l.lastIndexOf(","):l.length,c=l.substr(0,o),t[i]=isNaN(c)?c.replace(W0,"").trim():+c,i=l.substr(o+1).trim();return t},q0=function(e){var t=e.indexOf("(")+1,n=e.indexOf(")"),i=e.indexOf("(",t);return e.substring(t,~i&&i<n?e.indexOf(")",n+1):n)},Y0=function(e){var t=(e+"").split("("),n=ht[t[0]];return n&&t.length>1&&n.config?n.config.apply(null,~e.indexOf("{")?[X0(t[1])]:q0(e).split(",").map(np)):ht._CE&&V0.test(e)?ht._CE("",e):n},$0=function(e){return function(t){return 1-e(1-t)}},ss=function(e,t){return e&&(Vt(e)?e:ht[e]||Y0(e))||t},xs=function(e,t,n,i){n===void 0&&(n=function(l){return 1-t(1-l)}),i===void 0&&(i=function(l){return l<.5?t(l*2)/2:1-t((1-l)*2)/2});var s={easeIn:t,easeOut:n,easeInOut:i},a;return Wn(e,function(o){ht[o]=oi[o]=s,ht[a=o.toLowerCase()]=n;for(var l in s)ht[a+(l==="easeIn"?".in":l==="easeOut"?".out":".inOut")]=ht[o+"."+l]=s[l]}),s},Sp=function(e){return function(t){return t<.5?(1-e(1-t*2))/2:.5+e((t-.5)*2)/2}},oc=function r(e,t,n){var i=t>=1?t:1,s=(n||(e?.3:.45))/(t<1?t:1),a=s/Zc*(Math.asin(1/i)||0),o=function(u){return u===1?1:i*Math.pow(2,-10*u)*v0((u-a)*s)+1},l=e==="out"?o:e==="in"?function(c){return 1-o(1-c)}:Sp(o);return s=Zc/s,l.config=function(c,u){return r(e,c,u)},l},lc=function r(e,t){t===void 0&&(t=1.70158);var n=function(a){return a?--a*a*((t+1)*a+t)+1:0},i=e==="out"?n:e==="in"?function(s){return 1-n(1-s)}:Sp(n);return i.config=function(s){return r(e,s)},i};Wn("Linear,Quad,Cubic,Quart,Quint,Strong",function(r,e){var t=e<5?e+1:e;xs(r+",Power"+(t-1),e?function(n){return Math.pow(n,t)}:function(n){return n},function(n){return 1-Math.pow(1-n,t)},function(n){return n<.5?Math.pow(n*2,t)/2:1-Math.pow((1-n)*2,t)/2})});ht.Linear.easeNone=ht.none=ht.Linear.easeIn;xs("Elastic",oc("in"),oc("out"),oc());(function(r,e){var t=1/e,n=2*t,i=2.5*t,s=function(o){return o<t?r*o*o:o<n?r*Math.pow(o-1.5/e,2)+.75:o<i?r*(o-=2.25/e)*o+.9375:r*Math.pow(o-2.625/e,2)+.984375};xs("Bounce",function(a){return 1-s(1-a)},s)})(7.5625,2.75);xs("Expo",function(r){return Math.pow(2,10*(r-1))*r+r*r*r*r*r*r*(1-r)});xs("Circ",function(r){return-(qd(1-r*r)-1)});xs("Sine",function(r){return r===1?1:-g0(r*m0)+1});xs("Back",lc("in"),lc("out"),lc());ht.SteppedEase=ht.steps=oi.SteppedEase={config:function(e,t){e===void 0&&(e=1);var n=1/e,i=e+(t?0:1),s=t?1:0,a=1-Tt;return function(o){return((i*ho(0,a,o)|0)+s)*n}}};Ka.ease=ht["quad.out"];Wn("onComplete,onUpdate,onStart,onRepeat,onReverseComplete,onInterrupt",function(r){return mf+=r+","+r+"Params,"});var Mp=function(e,t){this.id=_0++,e._gsap=this,this.target=e,this.harness=t,this.get=t?t.get:ep,this.set=t?t.getSetter:Mf},to=function(){function r(t){this.vars=t,this._delay=+t.delay||0,(this._repeat=t.repeat===1/0?-2:t.repeat||0)&&(this._rDelay=t.repeatDelay||0,this._yoyo=!!t.yoyo||!!t.yoyoEase),this._ts=1,ra(this,+t.duration,1,1),this.data=t.data,It&&(this._ctx=It,It.data.push(this)),eo||ii.wake()}var e=r.prototype;return e.delay=function(n){return n||n===0?(this.parent&&this.parent.smoothChildTiming&&this.startTime(this._start+n-this._delay),this._delay=n,this):this._delay},e.duration=function(n){return arguments.length?this.totalDuration(this._repeat>0?n+(n+this._rDelay)*this._repeat:n):this.totalDuration()&&this._dur},e.totalDuration=function(n){return arguments.length?(this._dirty=0,ra(this,this._repeat<0?n:(n-this._repeat*this._rDelay)/(this._repeat+1))):this._tDur},e.totalTime=function(n,i){if(sa(),!arguments.length)return this._tTime;var s=this._dp;if(s&&s.smoothChildTiming&&this._ts){for(Kl(this,n),!s._dp||s.parent||sp(s,this);s&&s.parent;)s.parent._time!==s._start+(s._ts>=0?s._tTime/s._ts:(s.totalDuration()-s._tTime)/-s._ts)&&s.totalTime(s._tTime,!0),s=s.parent;!this.parent&&this._dp.autoRemoveChildren&&(this._ts>0&&n<this._tDur||this._ts<0&&n>0||!this._tDur&&!n)&&Oi(this._dp,this,this._start-this._delay)}return(this._tTime!==n||!this._dur&&!i||this._initted&&Math.abs(this._zTime)===Tt||!this._initted&&this._dur&&n||!n&&!this._initted&&(this.add||this._ptLookup))&&(this._ts||(this._pTime=n),tp(this,n,i)),this},e.time=function(n,i){return arguments.length?this.totalTime(Math.min(this.totalDuration(),n+sh(this))%(this._dur+this._rDelay)||(n?this._dur:0),i):this._time},e.totalProgress=function(n,i){return arguments.length?this.totalTime(this.totalDuration()*n,i):this.totalDuration()?Math.min(1,this._tTime/this._tDur):this.rawTime()>=0&&this._initted?1:0},e.progress=function(n,i){return arguments.length?this.totalTime(this.duration()*(this._yoyo&&!(this.iteration()&1)?1-n:n)+sh(this),i):this.duration()?Math.min(1,this._time/this._dur):this.rawTime()>0?1:0},e.iteration=function(n,i){var s=this.duration()+this._rDelay;return arguments.length?this.totalTime(this._time+(n-1)*s,i):this._repeat?ia(this._tTime,s)+1:1},e.timeScale=function(n,i){if(!arguments.length)return this._rts===-Tt?0:this._rts;if(this._rts===n)return this;var s=this.parent&&this._ts?Al(this.parent._time,this):this._tTime,a=this._rts<0;this._rts=+n||0,this._ts=this._ps||n===-Tt?0:this._rts;var o=this.totalDuration();return(a!==this._rts<0||s>0&&s<o)&&this.totalTime(ho(-Math.abs(this._delay),o,s),i!==!1),Zl(this),R0(this)},e.paused=function(n){if(!arguments.length)return this._ps;if(this._ps!==n)if(this._ps=n,n)this._pTime=this._tTime||Math.max(-this._delay,this.rawTime()),this._ts=this._act=0;else{sa(),this._ts=this._rts;var i=this.parent&&!this.parent.smoothChildTiming?this.rawTime():this._tTime||this._pTime,s=this.progress()===1&&Math.abs(this._zTime)!==Tt,a;if(s)for(this._tTime-=Tt,a=this._first;a;){if(!a._dur&&a._zTime<0&&a._ts&&a._start<=i+Tt){s=!1;break}a=a._next}this.totalTime(i,s)}return this},e.startTime=function(n){if(arguments.length){this._start=Ut(n);var i=this.parent||this._dp;return i&&(i._sort||!this.parent)&&Oi(i,this,this._start-this._delay),this}return this._start},e.endTime=function(n){return this._start+(Vn(n)?this.totalDuration():this.duration())/Math.abs(this._ts||1)},e.rawTime=function(n){var i=this.parent||this._dp;return i?n&&(!this._ts||this._repeat&&this._time&&this.totalProgress()<1)?this._tTime%(this._dur+this._rDelay):this._ts?Al(i.rawTime(n),this):this._tTime:this._tTime},e.revert=function(n){n===void 0&&(n=b0);var i=mn;return mn=n,gf(this)&&(this.timeline&&this.timeline.revert(n),this.totalTime(-.01,n.suppressEvents)),this.data!=="nested"&&n.kill!==!1&&this.kill(),mn=i,this},e.globalTime=function(n){for(var i=this,s=arguments.length?n:i.rawTime();i;)s=i._start+s/(Math.abs(i._ts)||1),i=i._dp;return!this.parent&&this._sat?this._sat.globalTime(n):s},e.repeat=function(n){return arguments.length?(this._repeat=n===1/0?-2:n,ah(this)):this._repeat===-2?1/0:this._repeat},e.repeatDelay=function(n){if(arguments.length){var i=this._time;return this._rDelay=n,ah(this),i?this.time(i):this}return this._rDelay},e.yoyo=function(n){return arguments.length?(this._yoyo=n,this):this._yoyo},e.seek=function(n,i){return this.totalTime(fi(this,n),Vn(i))},e.restart=function(n,i){return this.play().totalTime(n?-this._delay:0,Vn(i)),this._dur||(this._zTime=-Tt),this},e.play=function(n,i){return n!=null&&this.seek(n,i),this.reversed(!1).paused(!1)},e.reverse=function(n,i){return n!=null&&this.seek(n||this.totalDuration(),i),this.reversed(!0).paused(!1)},e.pause=function(n,i){return n!=null&&this.seek(n,i),this.paused(!0)},e.resume=function(){return this.paused(!1)},e.reversed=function(n){return arguments.length?(!!n!==this.reversed()&&this.timeScale(-this._rts||(n?-Tt:0)),this):this._rts<0},e.invalidate=function(){return this._initted=this._act=0,this._zTime=-Tt,this},e.isActive=function(){var n=this.parent||this._dp,i=this._start,s;return!!(!n||this._ts&&this._initted&&n.isActive()&&(s=n.rawTime(!0))>=i&&s<this.endTime(!0)-Tt)},e.eventCallback=function(n,i,s){var a=this.vars;return arguments.length>1?(i?(a[n]=i,s&&(a[n+"Params"]=s),n==="onUpdate"&&(this._onUpdate=i)):delete a[n],this):a[n]},e.then=function(n){var i=this,s=i._prom;return new Promise(function(a){var o=Vt(n)?n:ip,l=function(){var u=i.then;i.then=null,s&&s(),Vt(o)&&(o=o(i))&&(o.then||o===i)&&(i.then=u),a(o),i.then=u};i._initted&&i.totalProgress()===1&&i._ts>=0||!i._tTime&&i._ts<0?l():i._prom=l})},e.kill=function(){Ra(this)},r}();li(to.prototype,{_time:0,_start:0,_end:0,_tTime:0,_tDur:0,_dirty:0,_repeat:0,_yoyo:!1,parent:null,_initted:!1,_rDelay:0,_ts:1,_dp:0,ratio:0,_zTime:-Tt,_prom:0,_ps:!1,_rts:1});var Hn=function(r){Xd(e,r);function e(n,i){var s;return n===void 0&&(n={}),s=r.call(this,n)||this,s.labels={},s.smoothChildTiming=!!n.smoothChildTiming,s.autoRemoveChildren=!!n.autoRemoveChildren,s._sort=Vn(n.sortChildren),Ot&&Oi(n.parent||Ot,ji(s),i),n.reversed&&s.reverse(),n.paused&&s.paused(!0),n.scrollTrigger&&ap(ji(s),n.scrollTrigger),s}var t=e.prototype;return t.to=function(i,s,a){return ka(0,arguments,this),this},t.from=function(i,s,a){return ka(1,arguments,this),this},t.fromTo=function(i,s,a,o){return ka(2,arguments,this),this},t.set=function(i,s,a){return s.duration=0,s.parent=this,Ba(s).repeatDelay||(s.repeat=0),s.immediateRender=!!s.immediateRender,new Jt(i,s,fi(this,a),1),this},t.call=function(i,s,a){return Oi(this,Jt.delayedCall(0,i,s),a)},t.staggerTo=function(i,s,a,o,l,c,u){return a.duration=s,a.stagger=a.stagger||o,a.onComplete=c,a.onCompleteParams=u,a.parent=this,new Jt(i,a,fi(this,l)),this},t.staggerFrom=function(i,s,a,o,l,c,u){return a.runBackwards=1,Ba(a).immediateRender=Vn(a.immediateRender),this.staggerTo(i,s,a,o,l,c,u)},t.staggerFromTo=function(i,s,a,o,l,c,u,d){return o.startAt=a,Ba(o).immediateRender=Vn(o.immediateRender),this.staggerTo(i,s,o,l,c,u,d)},t.render=function(i,s,a){var o=this._time,l=this._dirty?this.totalDuration():this._tDur,c=this._dur,u=i<=0?0:Ut(i),d=this._zTime<0!=i<0&&(this._initted||!c),h,f,g,_,p,m,x,y,S,E,T,v;if(this!==Ot&&u>l&&i>=0&&(u=l),u!==this._tTime||a||d){if(o!==this._time&&c&&(u+=this._time-o,i+=this._time-o),h=u,S=this._start,y=this._ts,m=!y,d&&(c||(o=this._zTime),(i||!s)&&(this._zTime=i)),this._repeat){if(T=this._yoyo,p=c+this._rDelay,this._repeat<-1&&i<0)return this.totalTime(p*100+i,s,a);if(h=Ut(u%p),u===l?(_=this._repeat,h=c):(E=Ut(u/p),_=~~E,_&&_===E&&(h=c,_--),h>c&&(h=c)),E=ia(this._tTime,p),!o&&this._tTime&&E!==_&&this._tTime-E*p-this._dur<=0&&(E=_),T&&_&1&&(h=c-h,v=1),_!==E&&!this._lock){var M=T&&E&1,C=M===(T&&_&1);if(_<E&&(M=!M),o=M?0:u%c?c:u,this._lock=1,this.render(o||(v?0:Ut(_*p)),s,!c)._lock=0,this._tTime=u,!s&&this.parent&&ri(this,"onRepeat"),this.vars.repeatRefresh&&!v&&(this.invalidate()._lock=1,E=_),o&&o!==this._time||m!==!this._ts||this.vars.onRepeat&&!this.parent&&!this._act)return this;if(c=this._dur,l=this._tDur,C&&(this._lock=2,o=M?c:-1e-4,this.render(o,!0),this.vars.repeatRefresh&&!v&&this.invalidate()),this._lock=0,!this._ts&&!m)return this}}if(this._hasPause&&!this._forcing&&this._lock<2&&(x=D0(this,Ut(o),Ut(h)),x&&(u-=h-(h=x._start))),this._tTime=u,this._time=h,this._act=!!y,this._initted||(this._onUpdate=this.vars.onUpdate,this._initted=1,this._zTime=i,o=0),!o&&u&&c&&!s&&!E&&(ri(this,"onStart"),this._tTime!==u))return this;if(h>=o&&i>=0)for(f=this._first;f;){if(g=f._next,(f._act||h>=f._start)&&f._ts&&x!==f){if(f.parent!==this)return this.render(i,s,a);if(f.render(f._ts>0?(h-f._start)*f._ts:(f._dirty?f.totalDuration():f._tDur)+(h-f._start)*f._ts,s,a),h!==this._time||!this._ts&&!m){x=0,g&&(u+=this._zTime=-Tt);break}}f=g}else{f=this._last;for(var b=i<0?i:h;f;){if(g=f._prev,(f._act||b<=f._end)&&f._ts&&x!==f){if(f.parent!==this)return this.render(i,s,a);if(f.render(f._ts>0?(b-f._start)*f._ts:(f._dirty?f.totalDuration():f._tDur)+(b-f._start)*f._ts,s,a||mn&&gf(f)),h!==this._time||!this._ts&&!m){x=0,g&&(u+=this._zTime=b?-Tt:Tt);break}}f=g}}if(x&&!s&&(this.pause(),x.render(h>=o?0:-Tt)._zTime=h>=o?1:-1,this._ts))return this._start=S,Zl(this),this.render(i,s,a);this._onUpdate&&!s&&ri(this,"onUpdate",!0),(u===l&&this._tTime>=this.totalDuration()||!u&&o)&&(S===this._start||Math.abs(y)!==Math.abs(this._ts))&&(this._lock||((i||!c)&&(u===l&&this._ts>0||!u&&this._ts<0)&&Nr(this,1),!s&&!(i<0&&!o)&&(u||o||!l)&&(ri(this,u===l&&i>=0?"onComplete":"onReverseComplete",!0),this._prom&&!(u<l&&this.timeScale()>0)&&this._prom())))}return this},t.add=function(i,s){var a=this;if(cr(s)||(s=fi(this,s,i)),!(i instanceof to)){if(wn(i))return i.forEach(function(o){return a.add(o,s)}),this;if(fn(i))return this.addLabel(i,s);if(Vt(i))i=Jt.delayedCall(0,i);else return this}return this!==i?Oi(this,i,s):this},t.getChildren=function(i,s,a,o){i===void 0&&(i=!0),s===void 0&&(s=!0),a===void 0&&(a=!0),o===void 0&&(o=-_i);for(var l=[],c=this._first;c;)c._start>=o&&(c instanceof Jt?s&&l.push(c):(a&&l.push(c),i&&l.push.apply(l,c.getChildren(!0,s,a)))),c=c._next;return l},t.getById=function(i){for(var s=this.getChildren(1,1,1),a=s.length;a--;)if(s[a].vars.id===i)return s[a]},t.remove=function(i){return fn(i)?this.removeLabel(i):Vt(i)?this.killTweensOf(i):(i.parent===this&&$l(this,i),i===this._recent&&(this._recent=this._last),rs(this))},t.totalTime=function(i,s){return arguments.length?(this._forcing=1,!this._dp&&this._ts&&(this._start=Ut(ii.time-(this._ts>0?i/this._ts:(this.totalDuration()-i)/-this._ts))),r.prototype.totalTime.call(this,i,s),this._forcing=0,this):this._tTime},t.addLabel=function(i,s){return this.labels[i]=fi(this,s),this},t.removeLabel=function(i){return delete this.labels[i],this},t.addPause=function(i,s,a){var o=Jt.delayedCall(0,s||Qa,a);return o.data="isPause",this._hasPause=1,Oi(this,o,fi(this,i))},t.removePause=function(i){var s=this._first;for(i=fi(this,i);s;)s._start===i&&s.data==="isPause"&&Nr(s),s=s._next},t.killTweensOf=function(i,s,a){for(var o=this.getTweensOf(i,a),l=o.length;l--;)Er!==o[l]&&o[l].kill(i,s);return this},t.getTweensOf=function(i,s){for(var a=[],o=gi(i),l=this._first,c=cr(s),u;l;)l instanceof Jt?T0(l._targets,o)&&(c?(!Er||l._initted&&l._ts)&&l.globalTime(0)<=s&&l.globalTime(l.totalDuration())>s:!s||l.isActive())&&a.push(l):(u=l.getTweensOf(o,s)).length&&a.push.apply(a,u),l=l._next;return a},t.tweenTo=function(i,s){s=s||{};var a=this,o=fi(a,i),l=s,c=l.startAt,u=l.onStart,d=l.onStartParams,h=l.immediateRender,f,g=Jt.to(a,li({ease:s.ease||"none",lazy:!1,immediateRender:!1,time:o,overwrite:"auto",duration:s.duration||Math.abs((o-(c&&"time"in c?c.time:a._time))/a.timeScale())||Tt,onStart:function(){if(a.pause(),!f){var p=s.duration||Math.abs((o-(c&&"time"in c?c.time:a._time))/a.timeScale());g._dur!==p&&ra(g,p,0,1).render(g._time,!0,!0),f=1}u&&u.apply(g,d||[])}},s));return h?g.render(0):g},t.tweenFromTo=function(i,s,a){return this.tweenTo(s,li({startAt:{time:fi(this,i)}},a))},t.recent=function(){return this._recent},t.nextLabel=function(i){return i===void 0&&(i=this._time),oh(this,fi(this,i))},t.previousLabel=function(i){return i===void 0&&(i=this._time),oh(this,fi(this,i),1)},t.currentLabel=function(i){return arguments.length?this.seek(i,!0):this.previousLabel(this._time+Tt)},t.shiftChildren=function(i,s,a){a===void 0&&(a=0);var o=this._first,l=this.labels,c;for(i=Ut(i);o;)o._start>=a&&(o._start+=i,o._end+=i),o=o._next;if(s)for(c in l)l[c]>=a&&(l[c]+=i);return rs(this)},t.invalidate=function(i){var s=this._first;for(this._lock=0;s;)s.invalidate(i),s=s._next;return r.prototype.invalidate.call(this,i)},t.clear=function(i){i===void 0&&(i=!0);for(var s=this._first,a;s;)a=s._next,this.remove(s),s=a;return this._dp&&(this._time=this._tTime=this._pTime=0),i&&(this.labels={}),rs(this)},t.totalDuration=function(i){var s=0,a=this,o=a._last,l=_i,c,u,d;if(arguments.length)return a.timeScale((a._repeat<0?a.duration():a.totalDuration())/(a.reversed()?-i:i));if(a._dirty){for(d=a.parent;o;)c=o._prev,o._dirty&&o.totalDuration(),u=o._start,u>l&&a._sort&&o._ts&&!a._lock?(a._lock=1,Oi(a,o,u-o._delay,1)._lock=0):l=u,u<0&&o._ts&&(s-=u,(!d&&!a._dp||d&&d.smoothChildTiming)&&(a._start+=Ut(u/a._ts),a._time-=u,a._tTime-=u),a.shiftChildren(-u,!1,-1/0),l=0),o._end>s&&o._ts&&(s=o._end),o=c;ra(a,a===Ot&&a._time>s?a._time:s,1,1),a._dirty=0}return a._tDur},e.updateRoot=function(i){if(Ot._ts&&(tp(Ot,Al(i,Ot)),jd=ii.frame),ii.frame>=ih){ih+=ai.autoSleep||120;var s=Ot._first;if((!s||!s._ts)&&ai.autoSleep&&ii._listeners.length<2){for(;s&&!s._ts;)s=s._next;s||ii.sleep()}}},e}(to);li(Hn.prototype,{_lock:0,_hasPause:0,_forcing:0});var Z0=function(e,t,n,i,s,a,o){var l=new Xn(this._pt,e,t,0,1,wp,null,s),c=0,u=0,d,h,f,g,_,p,m,x;for(l.b=n,l.e=i,n+="",i+="",(m=~i.indexOf("random("))&&(i=ja(i)),a&&(x=[n,i],a(x,e,t),n=x[0],i=x[1]),h=n.match(rc)||[];d=rc.exec(i);)g=d[0],_=i.substring(c,d.index),f?f=(f+1)%5:_.substr(-5)==="rgba("&&(f=1),g!==h[u++]&&(p=parseFloat(h[u-1])||0,l._pt={_next:l._pt,p:_||u===1?_:",",s:p,c:g.charAt(1)==="="?qs(p,g)-p:parseFloat(g)-p,m:f&&f<4?Math.round:0},c=rc.lastIndex);return l.c=c<i.length?i.substring(c,i.length):"",l.fp=o,(Zd.test(i)||m)&&(l.e=0),this._pt=l,l},vf=function(e,t,n,i,s,a,o,l,c,u){Vt(i)&&(i=i(s||0,e,a));var d=e[t],h=n!=="get"?n:Vt(d)?c?e[t.indexOf("set")||!Vt(e["get"+t.substr(3)])?t:"get"+t.substr(3)](c):e[t]():d,f=Vt(d)?c?e_:bp:Sf,g;if(fn(i)&&(~i.indexOf("random(")&&(i=ja(i)),i.charAt(1)==="="&&(g=qs(h,i)+(bn(h)||0),(g||g===0)&&(i=g))),!u||h!==i||nu)return!isNaN(h*i)&&i!==""?(g=new Xn(this._pt,e,t,+h||0,i-(h||0),typeof d=="boolean"?n_:Tp,0,f),c&&(g.fp=c),o&&g.modifier(o,this,e),this._pt=g):(!d&&!(t in e)&&df(t,i),Z0.call(this,e,t,h,i,f,l||ai.stringFilter,c))},K0=function(e,t,n,i,s){if(Vt(e)&&(e=za(e,s,t,n,i)),!Wi(e)||e.style&&e.nodeType||wn(e)||Yd(e))return fn(e)?za(e,s,t,n,i):e;var a={},o;for(o in e)a[o]=za(e[o],s,t,n,i);return a},yp=function(e,t,n,i,s,a){var o,l,c,u;if(ti[e]&&(o=new ti[e]).init(s,o.rawVars?t[e]:K0(t[e],i,s,a,n),n,i,a)!==!1&&(n._pt=l=new Xn(n._pt,s,e,0,1,o.render,o,0,o.priority),n!==Vs))for(c=n._ptLookup[n._targets.indexOf(s)],u=o._props.length;u--;)c[o._props[u]]=l;return o},Er,nu,xf=function r(e,t,n){var i=e.vars,s=i.ease,a=i.startAt,o=i.immediateRender,l=i.lazy,c=i.onUpdate,u=i.runBackwards,d=i.yoyoEase,h=i.keyframes,f=i.autoRevert,g=e._dur,_=e._startAt,p=e._targets,m=e.parent,x=m&&m.data==="nested"?m.vars.targets:p,y=e._overwrite==="auto"&&!cf,S=e.timeline,E=i.easeReverse||d,T,v,M,C,b,L,D,U,R,N,H,O,G;if(S&&(!h||!s)&&(s="none"),e._ease=ss(s,Ka.ease),e._rEase=E&&(ss(E)||e._ease),e._from=!S&&!!i.runBackwards,e._from&&(e.ratio=1),!S||h&&!i.stagger){if(U=p[0]?is(p[0]).harness:0,O=U&&i[U.prop],T=wl(i,pf),_&&(_._zTime<0&&_.progress(1),t<0&&u&&o&&!f?_.render(-1,!0):_.revert(u&&g?ll:E0),_._lazy=0),a){if(Nr(e._startAt=Jt.set(p,li({data:"isStart",overwrite:!1,parent:m,immediateRender:!0,lazy:!_&&Vn(l),startAt:null,delay:0,onUpdate:c&&function(){return ri(e,"onUpdate")},stagger:0},a))),e._startAt._dp=0,e._startAt._sat=e,t<0&&(mn||!o&&!f)&&e._startAt.revert(ll),o&&g&&t<=0&&n<=0){t&&(e._zTime=t);return}}else if(u&&g&&!_){if(t&&(o=!1),M=li({overwrite:!1,data:"isFromStart",lazy:o&&!_&&Vn(l),immediateRender:o,stagger:0,parent:m},T),O&&(M[U.prop]=O),Nr(e._startAt=Jt.set(p,M)),e._startAt._dp=0,e._startAt._sat=e,t<0&&(mn?e._startAt.revert(ll):e._startAt.render(-1,!0)),e._zTime=t,!o)r(e._startAt,Tt,Tt);else if(!t)return}for(e._pt=e._ptCache=0,l=g&&Vn(l)||l&&!g,v=0;v<p.length;v++){if(b=p[v],D=b._gsap||_f(p)[v]._gsap,e._ptLookup[v]=N={},Jc[D.id]&&Pr.length&&Tl(),H=x===p?v:x.indexOf(b),U&&(R=new U).init(b,O||T,e,H,x)!==!1&&(e._pt=C=new Xn(e._pt,b,R.name,0,1,R.render,R,0,R.priority),R._props.forEach(function(F){N[F]=C}),R.priority&&(L=1)),!U||O)for(M in T)ti[M]&&(R=yp(M,T,e,H,b,x))?R.priority&&(L=1):N[M]=C=vf.call(e,b,M,"get",T[M],H,x,0,i.stringFilter);e._op&&e._op[v]&&e.kill(b,e._op[v]),y&&e._pt&&(Er=e,Ot.killTweensOf(b,N,e.globalTime(t)),G=!e.parent,Er=0),e._pt&&l&&(Jc[D.id]=1)}L&&Ap(e),e._onInit&&e._onInit(e)}e._onUpdate=c,e._initted=(!e._op||e._pt)&&!G,h&&t<=0&&S.render(_i,!0,!0)},J0=function(e,t,n,i,s,a,o,l){var c=(e._pt&&e._ptCache||(e._ptCache={}))[t],u,d,h,f;if(!c)for(c=e._ptCache[t]=[],h=e._ptLookup,f=e._targets.length;f--;){if(u=h[f][t],u&&u.d&&u.d._pt)for(u=u.d._pt;u&&u.p!==t&&u.fp!==t;)u=u._next;if(!u)return nu=1,e.vars[t]="+=0",xf(e,o),nu=0,l?Ja(t+" not eligible for reset. Try splitting into individual properties"):1;c.push(u)}for(f=c.length;f--;)d=c[f],u=d._pt||d,u.s=(i||i===0)&&!s?i:u.s+(i||0)+a*u.c,u.c=n-u.s,d.e&&(d.e=Wt(n)+bn(d.e)),d.b&&(d.b=u.s+bn(d.b))},Q0=function(e,t){var n=e[0]?is(e[0]).harness:0,i=n&&n.aliases,s,a,o,l;if(!i)return t;s=na({},t);for(a in i)if(a in s)for(l=i[a].split(","),o=l.length;o--;)s[l[o]]=s[a];return s},j0=function(e,t,n,i){var s=t.ease||i||"power1.inOut",a,o;if(wn(t))o=n[e]||(n[e]=[]),t.forEach(function(l,c){return o.push({t:c/(t.length-1)*100,v:l,e:s})});else for(a in t)o=n[a]||(n[a]=[]),a==="ease"||o.push({t:parseFloat(e),v:t[a],e:s})},za=function(e,t,n,i,s){return Vt(e)?e.call(t,n,i,s):fn(e)&&~e.indexOf("random(")?ja(e):e},Cl=mf+"repeat,repeatDelay,yoyo,repeatRefresh,yoyoEase,easeReverse,autoRevert",Ep={};Wn(Cl+",id,stagger,delay,duration,paused,scrollTrigger",function(r){return Ep[r]=1});Cl=Cl.split(",");var Jt=function(r){Xd(e,r);function e(n,i,s,a){var o;typeof i=="number"&&(s.duration=i,i=s,s=null),o=r.call(this,a?i:Ba(i))||this;var l=o.vars,c=l.duration,u=l.delay,d=l.immediateRender,h=l.stagger,f=l.overwrite,g=l.keyframes,_=l.defaults,p=l.scrollTrigger,m=i.parent||Ot,x=(wn(n)||Yd(n)?cr(n[0]):"length"in i)?[n]:gi(n),y,S,E,T,v,M,C,b;if(o._targets=x.length?_f(x):Ja("GSAP target "+n+" not found. https://gsap.com",!ai.nullTargetWarn)||[],o._ptLookup=[],o._overwrite=f,g||h||Mo(c)||Mo(u)){i=o.vars;var L=i.easeReverse||i.yoyoEase;if(y=o.timeline=new Hn({data:"nested",defaults:_||{},targets:m&&m.data==="nested"?m.vars.targets:x}),y.kill(),y.parent=y._dp=ji(o),y._start=0,h||Mo(c)||Mo(u)){if(T=x.length,C=h&&up(h),Wi(h))for(v in h)~Cl.indexOf(v)&&(b||(b={}),b[v]=h[v]);for(S=0;S<T;S++)E=wl(i,Ep),E.stagger=0,L&&(E.easeReverse=L),b&&na(E,b),M=x[S],E.duration=+za(c,ji(o),S,M,x),E.delay=(+za(u,ji(o),S,M,x)||0)-o._delay,!h&&T===1&&E.delay&&(o._delay=u=E.delay,o._start+=u,E.delay=0),y.to(M,E,C?C(S,M,x):0),y._ease=ht.none;y.duration()?c=u=0:o.timeline=0}else if(g){Ba(li(y.vars.defaults,{ease:"none"})),y._ease=ss(g.ease||i.ease||"none");var D=0,U,R,N;if(wn(g))g.forEach(function(H){return y.to(x,H,">")}),y.duration();else{E={};for(v in g)v==="ease"||v==="easeEach"||j0(v,g[v],E,g.easeEach);for(v in E)for(U=E[v].sort(function(H,O){return H.t-O.t}),D=0,S=0;S<U.length;S++)R=U[S],N={ease:R.e,duration:(R.t-(S?U[S-1].t:0))/100*c},N[v]=R.v,y.to(x,N,D),D+=N.duration;y.duration()<c&&y.to({},{duration:c-y.duration()})}}c||o.duration(c=y.duration())}else o.timeline=0;return f===!0&&!cf&&(Er=ji(o),Ot.killTweensOf(x),Er=0),Oi(m,ji(o),s),i.reversed&&o.reverse(),i.paused&&o.paused(!0),(d||!c&&!g&&o._start===Ut(m._time)&&Vn(d)&&C0(ji(o))&&m.data!=="nested")&&(o._tTime=-Tt,o.render(Math.max(0,-u)||0)),p&&ap(ji(o),p),o}var t=e.prototype;return t.render=function(i,s,a){var o=this._time,l=this._tDur,c=this._dur,u=i<0,d=i>l-Tt&&!u?l:i<Tt?0:i,h,f,g,_,p,m,x,y;if(!c)L0(this,i,s,a);else if(d!==this._tTime||!i||a||!this._initted&&this._tTime||this._startAt&&this._zTime<0!==u||this._lazy){if(h=d,y=this.timeline,this._repeat){if(_=c+this._rDelay,this._repeat<-1&&u)return this.totalTime(_*100+i,s,a);if(h=Ut(d%_),d===l?(g=this._repeat,h=c):(p=Ut(d/_),g=~~p,g&&g===p?(h=c,g--):h>c&&(h=c)),m=this._yoyo&&g&1,m&&(h=c-h),p=ia(this._tTime,_),h===o&&!a&&this._initted&&g===p)return this._tTime=d,this;g!==p&&this.vars.repeatRefresh&&!m&&!this._lock&&h!==_&&this._initted&&(this._lock=a=1,this.render(Ut(_*g),!0).invalidate()._lock=0)}if(!this._initted){if(op(this,u?i:h,a,s,d))return this._tTime=0,this;if(o!==this._time&&!(a&&this.vars.repeatRefresh&&g!==p))return this;if(c!==this._dur)return this.render(i,s,a)}if(this._rEase){var S=h<o;if(S!==this._inv){var E=S?o:c-o;this._inv=S,this._from&&(this.ratio=1-this.ratio),this._invRatio=this.ratio,this._invTime=o,this._invRecip=E?(S?-1:1)/E:0,this._invScale=S?-this.ratio:1-this.ratio,this._invEase=S?this._rEase:this._ease}this.ratio=x=this._invRatio+this._invScale*this._invEase((h-this._invTime)*this._invRecip)}else this.ratio=x=this._ease(h/c);if(this._from&&(this.ratio=x=1-x),this._tTime=d,this._time=h,!this._act&&this._ts&&(this._act=1,this._lazy=0),!o&&d&&!s&&!p&&(ri(this,"onStart"),this._tTime!==d))return this;for(f=this._pt;f;)f.r(x,f.d),f=f._next;y&&y.render(i<0?i:y._dur*y._ease(h/this._dur),s,a)||this._startAt&&(this._zTime=i),this._onUpdate&&!s&&(u&&Qc(this,i,s,a),ri(this,"onUpdate")),this._repeat&&g!==p&&this.vars.onRepeat&&!s&&this.parent&&ri(this,"onRepeat"),(d===this._tDur||!d)&&this._tTime===d&&(u&&!this._onUpdate&&Qc(this,i,!0,!0),(i||!c)&&(d===this._tDur&&this._ts>0||!d&&this._ts<0)&&Nr(this,1),!s&&!(u&&!o)&&(d||o||m)&&(ri(this,d===l?"onComplete":"onReverseComplete",!0),this._prom&&!(d<l&&this.timeScale()>0)&&this._prom()))}return this},t.targets=function(){return this._targets},t.invalidate=function(i){return(!i||!this.vars.runBackwards)&&(this._startAt=0),this._pt=this._op=this._onUpdate=this._lazy=this.ratio=0,this._ptLookup=[],this.timeline&&this.timeline.invalidate(i),r.prototype.invalidate.call(this,i)},t.resetTo=function(i,s,a,o,l){eo||ii.wake(),this._ts||this.play();var c=Math.min(this._dur,(this._dp._time-this._start)*this._ts),u;return this._initted||xf(this,c),u=this._ease(c/this._dur),J0(this,i,s,a,o,u,c,l)?this.resetTo(i,s,a,o,1):(Kl(this,0),this.parent||rp(this._dp,this,"_first","_last",this._dp._sort?"_start":0),this.render(0))},t.kill=function(i,s){if(s===void 0&&(s="all"),!i&&(!s||s==="all"))return this._lazy=this._pt=0,this.parent?Ra(this):this.scrollTrigger&&this.scrollTrigger.kill(!!mn),this;if(this.timeline){var a=this.timeline.totalDuration();return this.timeline.killTweensOf(i,s,Er&&Er.vars.overwrite!==!0)._first||Ra(this),this.parent&&a!==this.timeline.totalDuration()&&ra(this,this._dur*this.timeline._tDur/a,0,1),this}var o=this._targets,l=i?gi(i):o,c=this._ptLookup,u=this._pt,d,h,f,g,_,p,m;if((!s||s==="all")&&A0(o,l))return s==="all"&&(this._pt=0),Ra(this);for(d=this._op=this._op||[],s!=="all"&&(fn(s)&&(_={},Wn(s,function(x){return _[x]=1}),s=_),s=Q0(o,s)),m=o.length;m--;)if(~l.indexOf(o[m])){h=c[m],s==="all"?(d[m]=s,g=h,f={}):(f=d[m]=d[m]||{},g=s);for(_ in g)p=h&&h[_],p&&((!("kill"in p.d)||p.d.kill(_)===!0)&&$l(this,p,"_pt"),delete h[_]),f!=="all"&&(f[_]=1)}return this._initted&&!this._pt&&u&&Ra(this),this},e.to=function(i,s){return new e(i,s,arguments[2])},e.from=function(i,s){return ka(1,arguments)},e.delayedCall=function(i,s,a,o){return new e(s,0,{immediateRender:!1,lazy:!1,overwrite:!1,delay:i,onComplete:s,onReverseComplete:s,onCompleteParams:a,onReverseCompleteParams:a,callbackScope:o})},e.fromTo=function(i,s,a){return ka(2,arguments)},e.set=function(i,s){return s.duration=0,s.repeatDelay||(s.repeat=0),new e(i,s)},e.killTweensOf=function(i,s,a){return Ot.killTweensOf(i,s,a)},e}(to);li(Jt.prototype,{_targets:[],_lazy:0,_startAt:0,_op:0,_onInit:0});Wn("staggerTo,staggerFrom,staggerFromTo",function(r){Jt[r]=function(){var e=new Hn,t=jc.call(arguments,0);return t.splice(r==="staggerFromTo"?5:4,0,0),e[r].apply(e,t)}});var Sf=function(e,t,n){return e[t]=n},bp=function(e,t,n){return e[t](n)},e_=function(e,t,n,i){return e[t](i.fp,n)},t_=function(e,t,n){return e.setAttribute(t,n)},Mf=function(e,t){return Vt(e[t])?bp:uf(e[t])&&e.setAttribute?t_:Sf},Tp=function(e,t){return t.set(t.t,t.p,Math.round((t.s+t.c*e)*1e6)/1e6,t)},n_=function(e,t){return t.set(t.t,t.p,!!(t.s+t.c*e),t)},wp=function(e,t){var n=t._pt,i="";if(!e&&t.b)i=t.b;else if(e===1&&t.e)i=t.e;else{for(;n;)i=n.p+(n.m?n.m(n.s+n.c*e):Math.round((n.s+n.c*e)*1e4)/1e4)+i,n=n._next;i+=t.c}t.set(t.t,t.p,i,t)},yf=function(e,t){for(var n=t._pt;n;)n.r(e,n.d),n=n._next},i_=function(e,t,n,i){for(var s=this._pt,a;s;)a=s._next,s.p===i&&s.modifier(e,t,n),s=a},r_=function(e){for(var t=this._pt,n,i;t;)i=t._next,t.p===e&&!t.op||t.op===e?$l(this,t,"_pt"):t.dep||(n=1),t=i;return!n},s_=function(e,t,n,i){i.mSet(e,t,i.m.call(i.tween,n,i.mt),i)},Ap=function(e){for(var t=e._pt,n,i,s,a;t;){for(n=t._next,i=s;i&&i.pr>t.pr;)i=i._next;(t._prev=i?i._prev:a)?t._prev._next=t:s=t,(t._next=i)?i._prev=t:a=t,t=n}e._pt=s},Xn=function(){function r(t,n,i,s,a,o,l,c,u){this.t=n,this.s=s,this.c=a,this.p=i,this.r=o||Tp,this.d=l||this,this.set=c||Sf,this.pr=u||0,this._next=t,t&&(t._prev=this)}var e=r.prototype;return e.modifier=function(n,i,s){this.mSet=this.mSet||this.set,this.set=s_,this.m=n,this.mt=s,this.tween=i},r}();Wn(mf+"parent,duration,ease,delay,overwrite,runBackwards,startAt,yoyo,immediateRender,repeat,repeatDelay,data,paused,reversed,lazy,callbackScope,stringFilter,id,yoyoEase,stagger,inherit,repeatRefresh,keyframes,autoRevert,scrollTrigger,easeReverse",function(r){return pf[r]=1});oi.TweenMax=oi.TweenLite=Jt;oi.TimelineLite=oi.TimelineMax=Hn;Ot=new Hn({sortChildren:!1,defaults:Ka,autoRemoveChildren:!0,id:"root",smoothChildTiming:!0});ai.stringFilter=xp;var as=[],ul={},a_=[],ch=0,o_=0,cc=function(e){return(ul[e]||a_).map(function(t){return t()})},no=function(){var e=Date.now(),t=[];e-ch>2&&(cc("matchMediaInit"),as.forEach(function(n){var i=n.queries,s=n.conditions,a,o,l,c;for(o in i)a=Ii.matchMedia(i[o]).matches,a&&(l=1),a!==s[o]&&(s[o]=a,c=1);c&&(n.revert(),l&&t.push(n))}),cc("matchMediaRevert"),t.forEach(function(n){return n.onMatch(n,function(i){return n.add(null,i)})}),ch=e,cc("matchMedia"))},Rp=function(){function r(t,n){this.selector=n&&eu(n),this.data=[],this._r=[],this.isReverted=!1,this.id=o_++,t&&this.add(t)}var e=r.prototype;return e.add=function(n,i,s){Vt(n)&&(s=i,i=n,n=Vt);var a=this,o=function(){var c=It,u=a.selector,d;return c&&c!==a&&c.data.push(a),s&&(a.selector=eu(s)),It=a,d=i.apply(a,arguments),Vt(d)&&a._r.push(d),It=c,a.selector=u,a.isReverted=!1,d};return a.last=o,n===Vt?o(a,function(l){return a.add(null,l)}):n?a[n]=o:o},e.ignore=function(n){var i=It;It=null,n(this),It=i},e.getTweens=function(){var n=[];return this.data.forEach(function(i){return i instanceof r?n.push.apply(n,i.getTweens()):i instanceof Jt&&!(i.parent&&i.parent.data==="nested")&&n.push(i)}),n},e.clear=function(){this._r.length=this.data.length=0},e.kill=function(n,i){var s=this;if(n?function(){for(var o=s.getTweens(),l=s.data.length,c;l--;)c=s.data[l],c.data==="isFlip"&&(c.revert(),c.getChildren(!0,!0,!1).forEach(function(u){return o.splice(o.indexOf(u),1)}));for(o.map(function(u){return{g:u._dur||u._delay||u._sat&&!u._sat.vars.immediateRender?u.globalTime(0):-1/0,t:u}}).sort(function(u,d){return d.g-u.g||-1/0}).forEach(function(u){return u.t.revert(n)}),l=s.data.length;l--;)c=s.data[l],c instanceof Hn?c.data!=="nested"&&(c.scrollTrigger&&c.scrollTrigger.revert(),c.kill()):!(c instanceof Jt)&&c.revert&&c.revert(n);s._r.forEach(function(u){return u(n,s)}),s.isReverted=!0}():this.data.forEach(function(o){return o.kill&&o.kill()}),this.clear(),i){for(var a=as.length;a--;)as[a].id===this.id&&as.splice(a,1);this._mqs&&this._mqs.forEach(function(o){return o.removeListener?o.removeListener(no):o.removeEventListener("change",no)}),this._mqs=null}},e.revert=function(n){this.kill(n||{})},r}(),l_=function(){function r(t){this.contexts=[],this.scope=t,It&&It.data.push(this)}var e=r.prototype;return e.add=function(n,i,s){Wi(n)||(n={matches:n});var a=new Rp(0,s||this.scope),o=a.conditions={},l,c,u;It&&!a.selector&&(a.selector=It.selector),this.contexts.push(a),i=a.add("onMatch",i),a.queries=n;for(c in n)c==="all"?u=1:(l=Ii.matchMedia(n[c]),l&&(as.indexOf(a)<0&&as.push(a),(o[c]=l.matches)&&(u=1),l.addListener?l.addListener(no):l.addEventListener("change",no),(a._mqs||(a._mqs=[])).push(l)));return u&&i(a,function(d){return a.add(null,d)}),this},e.revert=function(n){this.kill(n||{})},e.kill=function(n){this.contexts.forEach(function(i){return i.kill(n,!0)})},r}(),Pl={registerPlugin:function(){for(var e=arguments.length,t=new Array(e),n=0;n<e;n++)t[n]=arguments[n];t.forEach(function(i){return _p(i)})},timeline:function(e){return new Hn(e)},getTweensOf:function(e,t){return Ot.getTweensOf(e,t)},getProperty:function(e,t,n,i){fn(e)&&(e=gi(e)[0]);var s=is(e||{}).get,a=n?ip:np;return n==="native"&&(n=""),e&&(t?a((ti[t]&&ti[t].get||s)(e,t,n,i)):function(o,l,c){return a((ti[o]&&ti[o].get||s)(e,o,l,c))})},quickSetter:function(e,t,n){if(e=gi(e),e.length>1){var i=e.map(function(u){return $n.quickSetter(u,t,n)}),s=i.length;return function(u){for(var d=s;d--;)i[d](u)}}e=e[0]||{};var a=ti[t],o=is(e),l=o.harness&&(o.harness.aliases||{})[t]||t,c=a?function(u){var d=new a;Vs._pt=0,d.init(e,n?u+n:u,Vs,0,[e]),d.render(1,d),Vs._pt&&yf(1,Vs)}:o.set(e,l);return a?c:function(u){return c(e,l,n?u+n:u,o,1)}},quickTo:function(e,t,n){var i,s=$n.to(e,li((i={},i[t]="+=0.1",i.paused=!0,i.stagger=0,i),n||{})),a=function(l,c,u){return s.resetTo(t,l,c,u)};return a.tween=s,a},isTweening:function(e){return Ot.getTweensOf(e,!0).length>0},defaults:function(e){return e&&e.ease&&(e.ease=ss(e.ease,Ka.ease)),rh(Ka,e||{})},config:function(e){return rh(ai,e||{})},registerEffect:function(e){var t=e.name,n=e.effect,i=e.plugins,s=e.defaults,a=e.extendTimeline;(i||"").split(",").forEach(function(o){return o&&!ti[o]&&!oi[o]&&Ja(t+" effect requires "+o+" plugin.")}),sc[t]=function(o,l,c){return n(gi(o),li(l||{},s),c)},a&&(Hn.prototype[t]=function(o,l,c){return this.add(sc[t](o,Wi(l)?l:(c=l)&&{},this),c)})},registerEase:function(e,t){ht[e]=ss(t)},parseEase:function(e,t){return arguments.length?ss(e,t):ht},getById:function(e){return Ot.getById(e)},exportRoot:function(e,t){e===void 0&&(e={});var n=new Hn(e),i,s;for(n.smoothChildTiming=Vn(e.smoothChildTiming),Ot.remove(n),n._dp=0,n._time=n._tTime=Ot._time,i=Ot._first;i;)s=i._next,(t||!(!i._dur&&i instanceof Jt&&i.vars.onComplete===i._targets[0]))&&Oi(n,i,i._start-i._delay),i=s;return Oi(Ot,n,0),n},context:function(e,t){return e?new Rp(e,t):It},matchMedia:function(e){return new l_(e)},matchMediaRefresh:function(){return as.forEach(function(e){var t=e.conditions,n,i;for(i in t)t[i]&&(t[i]=!1,n=1);n&&e.revert()})||no()},addEventListener:function(e,t){var n=ul[e]||(ul[e]=[]);~n.indexOf(t)||n.push(t)},removeEventListener:function(e,t){var n=ul[e],i=n&&n.indexOf(t);i>=0&&n.splice(i,1)},utils:{wrap:k0,wrapYoyo:z0,distribute:up,random:hp,snap:fp,normalize:B0,getUnit:bn,clamp:N0,splitColor:gp,toArray:gi,selector:eu,mapRange:pp,pipe:O0,unitize:F0,interpolate:H0,shuffle:cp},install:Jd,effects:sc,ticker:ii,updateRoot:Hn.updateRoot,plugins:ti,globalTimeline:Ot,core:{PropTween:Xn,globals:Qd,Tween:Jt,Timeline:Hn,Animation:to,getCache:is,_removeLinkedListItem:$l,reverting:function(){return mn},context:function(e){return e&&It&&(It.data.push(e),e._ctx=It),It},suppressOverwrites:function(e){return cf=e}}};Wn("to,from,fromTo,delayedCall,set,killTweensOf",function(r){return Pl[r]=Jt[r]});ii.add(Hn.updateRoot);Vs=Pl.to({},{duration:0});var c_=function(e,t){for(var n=e._pt;n&&n.p!==t&&n.op!==t&&n.fp!==t;)n=n._next;return n},u_=function(e,t){var n=e._targets,i,s,a;for(i in t)for(s=n.length;s--;)a=e._ptLookup[s][i],a&&(a=a.d)&&(a._pt&&(a=c_(a,i)),a&&a.modifier&&a.modifier(t[i],e,n[s],i))},uc=function(e,t){return{name:e,headless:1,rawVars:1,init:function(i,s,a){a._onInit=function(o){var l,c;if(fn(s)&&(l={},Wn(s,function(u){return l[u]=1}),s=l),t){l={};for(c in s)l[c]=t(s[c]);s=l}u_(o,s)}}}},$n=Pl.registerPlugin({name:"attr",init:function(e,t,n,i,s){var a,o,l;this.tween=n;for(a in t)l=e.getAttribute(a)||"",o=this.add(e,"setAttribute",(l||0)+"",t[a],i,s,0,0,a),o.op=a,o.b=l,this._props.push(a)},render:function(e,t){for(var n=t._pt;n;)mn?n.set(n.t,n.p,n.b,n):n.r(e,n.d),n=n._next}},{name:"endArray",headless:1,init:function(e,t){for(var n=t.length;n--;)this.add(e,n,e[n]||0,t[n],0,0,0,0,0,1)}},uc("roundProps",tu),uc("modifiers"),uc("snap",fp))||Pl;Jt.version=Hn.version=$n.version="3.15.1";Kd=1;ff()&&sa();ht.Power0;ht.Power1;ht.Power2;ht.Power3;ht.Power4;ht.Linear;ht.Quad;ht.Cubic;ht.Quart;ht.Quint;ht.Strong;ht.Elastic;ht.Back;ht.SteppedEase;ht.Bounce;ht.Sine;ht.Expo;ht.Circ;/*!
 * CSSPlugin 3.15.1
 * https://gsap.com
 *
 * Copyright 2008-2026, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license
 * @author: Jack Doyle, jack@greensock.com
*/var uh,br,Ys,Ef,ts,fh,bf,f_=function(){return typeof window<"u"},ur={},Qr=180/Math.PI,$s=Math.PI/180,Es=Math.atan2,hh=1e8,Tf=/([A-Z])/g,h_=/(left|right|width|margin|padding|x)/i,d_=/[\s,\(]\S/,Fi={autoAlpha:"opacity,visibility",scale:"scaleX,scaleY",alpha:"opacity"},iu=function(e,t){return t.set(t.t,t.p,Math.round((t.s+t.c*e)*1e4)/1e4+t.u,t)},p_=function(e,t){return t.set(t.t,t.p,e===1?t.e:Math.round((t.s+t.c*e)*1e4)/1e4+t.u,t)},m_=function(e,t){return t.set(t.t,t.p,e?Math.round((t.s+t.c*e)*1e4)/1e4+t.u:t.b,t)},__=function(e,t){return t.set(t.t,t.p,e===1?t.e:e?Math.round((t.s+t.c*e)*1e4)/1e4+t.u:t.b,t)},g_=function(e,t){var n=t.s+t.c*e;t.set(t.t,t.p,~~(n+(n<0?-.5:.5))+t.u,t)},Cp=function(e,t){return t.set(t.t,t.p,e?t.e:t.b,t)},Pp=function(e,t){return t.set(t.t,t.p,e!==1?t.b:t.e,t)},v_=function(e,t,n){return e.style[t]=n},x_=function(e,t,n){return e.style.setProperty(t,n)},S_=function(e,t,n){return e._gsap[t]=n},M_=function(e,t,n){return e._gsap.scaleX=e._gsap.scaleY=n},y_=function(e,t,n,i,s){var a=e._gsap;a.scaleX=a.scaleY=n,a.renderTransform(s,a)},E_=function(e,t,n,i,s){var a=e._gsap;a[t]=n,a.renderTransform(s,a)},Ft="transform",qn=Ft+"Origin",b_=function r(e,t){var n=this,i=this.target,s=i.style,a=i._gsap;if(e in ur&&s){if(this.tfm=this.tfm||{},e!=="transform")e=Fi[e]||e,~e.indexOf(",")?e.split(",").forEach(function(o){return n.tfm[o]=er(i,o)}):this.tfm[e]=a.x?a[e]:er(i,e),e===qn&&(this.tfm.zOrigin=a.zOrigin);else return Fi.transform.split(",").forEach(function(o){return r.call(n,o,t)});if(this.props.indexOf(Ft)>=0)return;a.svg&&(this.svgo=i.getAttribute("data-svg-origin"),this.props.push(qn,t,"")),e=Ft}(s||t)&&this.props.push(e,t,s[e])},Lp=function(e){e.translate&&(e.removeProperty("translate"),e.removeProperty("scale"),e.removeProperty("rotate"))},T_=function(){var e=this.props,t=this.target,n=t.style,i=t._gsap,s,a;for(s=0;s<e.length;s+=3)e[s+1]?e[s+1]===2?t[e[s]](e[s+2]):t[e[s]]=e[s+2]:e[s+2]?n[e[s]]=e[s+2]:n.removeProperty(e[s].substr(0,2)==="--"?e[s]:e[s].replace(Tf,"-$1").toLowerCase());if(this.tfm){for(a in this.tfm)i[a]=this.tfm[a];i.svg&&(i.renderTransform(),t.setAttribute("data-svg-origin",this.svgo||"")),s=bf(),(!s||!s.isStart)&&!n[Ft]&&(Lp(n),i.zOrigin&&n[qn]&&(n[qn]+=" "+i.zOrigin+"px",i.zOrigin=0,i.renderTransform()),i.uncache=1)}},Dp=function(e,t){var n={target:e,props:[],revert:T_,save:b_};return e._gsap||$n.core.getCache(e),t&&e.style&&e.nodeType&&t.split(",").forEach(function(i){return n.save(i)}),n},Ip,ru=function(e,t){var n=br.createElementNS?br.createElementNS((t||"http://www.w3.org/1999/xhtml").replace(/^https/,"http"),e):br.createElement(e);return n&&n.style?n:br.createElement(e)},si=function r(e,t,n){var i=getComputedStyle(e);return i[t]||i.getPropertyValue(t.replace(Tf,"-$1").toLowerCase())||i.getPropertyValue(t)||!n&&r(e,aa(t)||t,1)||""},dh="O,Moz,ms,Ms,Webkit".split(","),aa=function(e,t,n){var i=t||ts,s=i.style,a=5;if(e in s&&!n)return e;for(e=e.charAt(0).toUpperCase()+e.substr(1);a--&&!(dh[a]+e in s););return a<0?null:(a===3?"ms":a>=0?dh[a]:"")+e},su=function(){f_()&&window.document&&(uh=window,br=uh.document,Ys=br.documentElement,ts=ru("div")||{style:{}},ru("div"),Ft=aa(Ft),qn=Ft+"Origin",ts.style.cssText="border-width:0;line-height:0;position:absolute;padding:0",Ip=!!aa("perspective"),bf=$n.core.reverting,Ef=1)},ph=function(e){var t=e.ownerSVGElement,n=ru("svg",t&&t.getAttribute("xmlns")||"http://www.w3.org/2000/svg"),i=e.cloneNode(!0),s;i.style.display="block",n.appendChild(i),Ys.appendChild(n);try{s=i.getBBox()}catch{}return n.removeChild(i),Ys.removeChild(n),s},mh=function(e,t){for(var n=t.length;n--;)if(e.hasAttribute(t[n]))return e.getAttribute(t[n])},Np=function(e){var t,n;try{t=e.getBBox()}catch{t=ph(e),n=1}return t&&(t.width||t.height)||n||(t=ph(e)),t&&!t.width&&!t.x&&!t.y?{x:+mh(e,["x","cx","x1"])||0,y:+mh(e,["y","cy","y1"])||0,width:0,height:0}:t},Up=function(e){return!!(e.getCTM&&(!e.parentNode||e.ownerSVGElement)&&Np(e))},Ur=function(e,t){if(t){var n=e.style,i;t in ur&&t!==qn&&(t=Ft),n.removeProperty?(i=t.substr(0,2),(i==="ms"||t.substr(0,6)==="webkit")&&(t="-"+t),n.removeProperty(i==="--"?t:t.replace(Tf,"-$1").toLowerCase())):n.removeAttribute(t)}},Tr=function(e,t,n,i,s,a){var o=new Xn(e._pt,t,n,0,1,a?Pp:Cp);return e._pt=o,o.b=i,o.e=s,e._props.push(n),o},_h={deg:1,rad:1,turn:1},w_={grid:1,flex:1},Or=function r(e,t,n,i){var s=parseFloat(n)||0,a=(n+"").trim().substr((s+"").length)||"px",o=ts.style,l=h_.test(t),c=e.tagName.toLowerCase()==="svg",u=(c?"client":"offset")+(l?"Width":"Height"),d=100,h=i==="px",f=i==="%",g,_,p,m;if(i===a||!s||_h[i]||_h[a])return s;if(a!=="px"&&!h&&(s=r(e,t,n,"px")),m=e.getCTM&&Up(e),(f||a==="%")&&(ur[t]||~t.indexOf("adius")))return g=m?e.getBBox()[l?"width":"height"]:e[u],Wt(f?s/g*d:s/100*g);if(o[l?"width":"height"]=d+(h?a:i),_=i!=="rem"&&~t.indexOf("adius")||i==="em"&&e.appendChild&&!c?e:e.parentNode,m&&(_=(e.ownerSVGElement||{}).parentNode),(!_||_===br||!_.appendChild)&&(_=br.body),p=_._gsap,p&&f&&p.width&&l&&p.time===ii.time&&!p.uncache)return Wt(s/p.width*d);if(f&&(t==="height"||t==="width")){var x=e.style[t];e.style[t]=d+i,g=e[u],x?e.style[t]=x:Ur(e,t)}else(f||a==="%")&&!w_[si(_,"display")]&&(o.position=si(e,"position")),_===e&&(o.position="static"),_.appendChild(ts),g=ts[u],_.removeChild(ts),o.position="absolute";return l&&f&&(p=is(_),p.time=ii.time,p.width=_[u]),Wt(h?g*s/d:g&&s?d/g*s:0)},er=function(e,t,n,i){var s;return Ef||su(),t in Fi&&t!=="transform"&&(t=Fi[t],~t.indexOf(",")&&(t=t.split(",")[0])),ur[t]&&t!=="transform"?(s=ro(e,i),s=t!=="transformOrigin"?s[t]:s.svg?s.origin:Dl(si(e,qn))+" "+s.zOrigin+"px"):(s=e.style[t],(!s||s==="auto"||i||~(s+"").indexOf("calc("))&&(s=Ll[t]&&Ll[t](e,t,n)||si(e,t)||ep(e,t)||(t==="opacity"?1:0))),n&&!~(s+"").trim().indexOf(" ")?Or(e,t,s,n)+n:s},A_=function(e,t,n,i){if(!n||n==="none"){var s=aa(t,e,1),a=s&&si(e,s,1);a&&a!==n?(t=s,n=a):t==="borderColor"&&(n=si(e,"borderTopColor"))}var o=new Xn(this._pt,e.style,t,0,1,wp),l=0,c=0,u,d,h,f,g,_,p,m,x,y,S,E;if(o.b=n,o.e=i,n+="",i+="",i.substring(0,6)==="var(--"&&(i=si(e,i.substring(4,i.indexOf(")")))),i==="auto"&&(_=e.style[t],e.style[t]=i,i=si(e,t)||i,_?e.style[t]=_:Ur(e,t)),u=[n,i],xp(u),n=u[0],i=u[1],h=n.match(Gs)||[],E=i.match(Gs)||[],E.length){for(;d=Gs.exec(i);)p=d[0],x=i.substring(l,d.index),g?g=(g+1)%5:(x.substr(-5)==="rgba("||x.substr(-5)==="hsla(")&&(g=1),p!==(_=h[c++]||"")&&(f=parseFloat(_)||0,S=_.substr((f+"").length),p.charAt(1)==="="&&(p=qs(f,p)+S),m=parseFloat(p),y=p.substr((m+"").length),l=Gs.lastIndex-y.length,y||(y=y||ai.units[t]||S,l===i.length&&(i+=y,o.e+=y)),S!==y&&(f=Or(e,t,_,y)||0),o._pt={_next:o._pt,p:x||c===1?x:",",s:f,c:m-f,m:g&&g<4||t==="zIndex"?Math.round:0});o.c=l<i.length?i.substring(l,i.length):""}else o.r=t==="display"&&i==="none"?Pp:Cp;return Zd.test(i)&&(o.e=0),this._pt=o,o},gh={top:"0%",bottom:"100%",left:"0%",right:"100%",center:"50%"},R_=function(e){var t=e.split(" "),n=t[0],i=t[1]||"50%";return(n==="top"||n==="bottom"||i==="left"||i==="right")&&(e=n,n=i,i=e),t[0]=gh[n]||n,t[1]=gh[i]||i,t.join(" ")},C_=function(e,t){if(t.tween&&t.tween._time===t.tween._dur){var n=t.t,i=n.style,s=t.u,a=n._gsap,o,l,c;if(s==="all"||s===!0)i.cssText="",l=1;else for(s=s.split(","),c=s.length;--c>-1;)o=s[c],ur[o]&&(l=1,o=o==="transformOrigin"?qn:Ft),Ur(n,o);l&&(Ur(n,Ft),a&&(a.svg&&n.removeAttribute("transform"),i.scale=i.rotate=i.translate="none",ro(n,1),a.uncache=1,Lp(i)))}},Ll={clearProps:function(e,t,n,i,s){if(s.data!=="isFromStart"){var a=e._pt=new Xn(e._pt,t,n,0,0,C_);return a.u=i,a.pr=-10,a.tween=s,e._props.push(n),1}}},io=[1,0,0,1,0,0],Op={},Fp=function(e){return e==="matrix(1, 0, 0, 1, 0, 0)"||e==="none"||!e},vh=function(e){var t=si(e,Ft);return Fp(t)?io:t.substr(7).match($d).map(Wt)},wf=function(e,t){var n=e._gsap||is(e),i=e.style,s=vh(e),a,o,l,c;return n.svg&&e.getAttribute("transform")?(l=e.transform.baseVal.consolidate().matrix,s=[l.a,l.b,l.c,l.d,l.e,l.f],s.join(",")==="1,0,0,1,0,0"?io:s):(s===io&&!e.offsetParent&&e!==Ys&&!n.svg&&(l=i.display,i.display="block",a=e.parentNode,(!a||!e.offsetParent&&!e.getBoundingClientRect().width)&&(c=1,o=e.nextElementSibling,Ys.appendChild(e)),s=vh(e),l?i.display=l:Ur(e,"display"),c&&(o?a.insertBefore(e,o):a?a.appendChild(e):Ys.removeChild(e))),t&&s.length>6?[s[0],s[1],s[4],s[5],s[12],s[13]]:s)},au=function(e,t,n,i,s,a){var o=e._gsap,l=s||wf(e,!0),c=o.xOrigin||0,u=o.yOrigin||0,d=o.xOffset||0,h=o.yOffset||0,f=l[0],g=l[1],_=l[2],p=l[3],m=l[4],x=l[5],y=t.split(" "),S=parseFloat(y[0])||0,E=parseFloat(y[1])||0,T,v,M,C;n?l!==io&&(v=f*p-g*_)&&(M=S*(p/v)+E*(-_/v)+(_*x-p*m)/v,C=S*(-g/v)+E*(f/v)-(f*x-g*m)/v,S=M,E=C):(T=Np(e),S=T.x+(~y[0].indexOf("%")?S/100*T.width:S),E=T.y+(~(y[1]||y[0]).indexOf("%")?E/100*T.height:E)),i||i!==!1&&o.smooth?(m=S-c,x=E-u,o.xOffset=d+(m*f+x*_)-m,o.yOffset=h+(m*g+x*p)-x):o.xOffset=o.yOffset=0,o.xOrigin=S,o.yOrigin=E,o.smooth=!!i,o.origin=t,o.originIsAbsolute=!!n,e.style[qn]="0px 0px",a&&(Tr(a,o,"xOrigin",c,S),Tr(a,o,"yOrigin",u,E),Tr(a,o,"xOffset",d,o.xOffset),Tr(a,o,"yOffset",h,o.yOffset)),e.setAttribute("data-svg-origin",S+" "+E)},ro=function(e,t){var n=e._gsap||new Mp(e);if("x"in n&&!t&&!n.uncache)return n;var i=e.style,s=n.scaleX<0,a="px",o="deg",l=getComputedStyle(e),c=si(e,qn)||"0",u,d,h,f,g,_,p,m,x,y,S,E,T,v,M,C,b,L,D,U,R,N,H,O,G,F,P,X,ae,ye,Y,oe;return u=d=h=_=p=m=x=y=S=0,f=g=1,n.svg=!!(e.getCTM&&Up(e)),l.translate&&((l.translate!=="none"||l.scale!=="none"||l.rotate!=="none")&&(i[Ft]=(l.translate!=="none"?"translate3d("+(l.translate+" 0 0").split(" ").slice(0,3).join(", ")+") ":"")+(l.rotate!=="none"?"rotate("+l.rotate+") ":"")+(l.scale!=="none"?"scale("+l.scale.split(" ").join(",")+") ":"")+(l[Ft]!=="none"?l[Ft]:"")),i.scale=i.rotate=i.translate="none"),v=wf(e,n.svg),n.svg&&(n.uncache?(G=e.getBBox(),c=n.xOrigin-G.x+"px "+(n.yOrigin-G.y)+"px",O=""):O=!t&&e.getAttribute("data-svg-origin"),au(e,O||c,!!O||n.originIsAbsolute,n.smooth!==!1,v)),E=n.xOrigin||0,T=n.yOrigin||0,v!==io&&(L=v[0],D=v[1],U=v[2],R=v[3],u=N=v[4],d=H=v[5],v.length===6?(f=Math.sqrt(L*L+D*D),g=Math.sqrt(R*R+U*U),_=L||D?Es(D,L)*Qr:0,x=U||R?Es(U,R)*Qr+_:0,x&&(g*=Math.abs(Math.cos(x*$s))),n.svg&&(u-=E-(E*L+T*U),d-=T-(E*D+T*R))):(oe=v[6],ye=v[7],P=v[8],X=v[9],ae=v[10],Y=v[11],u=v[12],d=v[13],h=v[14],M=Es(oe,ae),p=M*Qr,M&&(C=Math.cos(-M),b=Math.sin(-M),O=N*C+P*b,G=H*C+X*b,F=oe*C+ae*b,P=N*-b+P*C,X=H*-b+X*C,ae=oe*-b+ae*C,Y=ye*-b+Y*C,N=O,H=G,oe=F),M=Es(-U,ae),m=M*Qr,M&&(C=Math.cos(-M),b=Math.sin(-M),O=L*C-P*b,G=D*C-X*b,F=U*C-ae*b,Y=R*b+Y*C,L=O,D=G,U=F),M=Es(D,L),_=M*Qr,M&&(C=Math.cos(M),b=Math.sin(M),O=L*C+D*b,G=N*C+H*b,D=D*C-L*b,H=H*C-N*b,L=O,N=G),p&&Math.abs(p)+Math.abs(_)>359.9&&(p=_=0,m=180-m),f=Wt(Math.sqrt(L*L+D*D+U*U)),g=Wt(Math.sqrt(H*H+oe*oe)),M=Es(N,H),x=Math.abs(M)>2e-4?M*Qr:0,S=Y?1/(Y<0?-Y:Y):0),n.svg&&(O=e.getAttribute("transform"),n.forceCSS=e.setAttribute("transform","")||!Fp(si(e,Ft)),O&&e.setAttribute("transform",O))),Math.abs(x)>90&&Math.abs(x)<270&&(s?(f*=-1,x+=_<=0?180:-180,_+=_<=0?180:-180):(g*=-1,x+=x<=0?180:-180)),t=t||n.uncache,n.x=u-((n.xPercent=u&&(!t&&n.xPercent||(Math.round(e.offsetWidth/2)===Math.round(-u)?-50:0)))?e.offsetWidth*n.xPercent/100:0)+a,n.y=d-((n.yPercent=d&&(!t&&n.yPercent||(Math.round(e.offsetHeight/2)===Math.round(-d)?-50:0)))?e.offsetHeight*n.yPercent/100:0)+a,n.z=h+a,n.scaleX=Wt(f),n.scaleY=Wt(g),n.rotation=Wt(_)+o,n.rotationX=Wt(p)+o,n.rotationY=Wt(m)+o,n.skewX=x+o,n.skewY=y+o,n.transformPerspective=S+a,(n.zOrigin=parseFloat(c.split(" ")[2])||!t&&n.zOrigin||0)&&(i[qn]=Dl(c)),n.xOffset=n.yOffset=0,n.force3D=ai.force3D,n.renderTransform=n.svg?L_:Ip?Bp:P_,n.uncache=0,n},Dl=function(e){return(e=e.split(" "))[0]+" "+e[1]},fc=function(e,t,n){var i=bn(t);return Wt(parseFloat(t)+parseFloat(Or(e,"x",n+"px",i)))+i},P_=function(e,t){t.z="0px",t.rotationY=t.rotationX="0deg",t.force3D=0,Bp(e,t)},Vr="0deg",_a="0px",Wr=") ",Bp=function(e,t){var n=t||this,i=n.xPercent,s=n.yPercent,a=n.x,o=n.y,l=n.z,c=n.rotation,u=n.rotationY,d=n.rotationX,h=n.skewX,f=n.skewY,g=n.scaleX,_=n.scaleY,p=n.transformPerspective,m=n.force3D,x=n.target,y=n.zOrigin,S="",E=m==="auto"&&e&&e!==1||m===!0;if(y&&(d!==Vr||u!==Vr)){var T=parseFloat(u)*$s,v=Math.sin(T),M=Math.cos(T),C;T=parseFloat(d)*$s,C=Math.cos(T),a=fc(x,a,v*C*-y),o=fc(x,o,-Math.sin(T)*-y),l=fc(x,l,M*C*-y+y)}p!==_a&&(S+="perspective("+p+Wr),(i||s)&&(S+="translate("+i+"%, "+s+"%) "),(E||a!==_a||o!==_a||l!==_a)&&(S+=l!==_a||E?"translate3d("+a+", "+o+", "+l+") ":"translate("+a+", "+o+Wr),c!==Vr&&(S+="rotate("+c+Wr),u!==Vr&&(S+="rotateY("+u+Wr),d!==Vr&&(S+="rotateX("+d+Wr),(h!==Vr||f!==Vr)&&(S+="skew("+h+", "+f+Wr),(g!==1||_!==1)&&(S+="scale("+g+", "+_+Wr),x.style[Ft]=S||"translate(0, 0)"},L_=function(e,t){var n=t||this,i=n.xPercent,s=n.yPercent,a=n.x,o=n.y,l=n.rotation,c=n.skewX,u=n.skewY,d=n.scaleX,h=n.scaleY,f=n.target,g=n.xOrigin,_=n.yOrigin,p=n.xOffset,m=n.yOffset,x=n.forceCSS,y=parseFloat(a),S=parseFloat(o),E,T,v,M,C;l=parseFloat(l),c=parseFloat(c),u=parseFloat(u),u&&(u=parseFloat(u),c+=u,l+=u),l||c?(l*=$s,c*=$s,E=Math.cos(l)*d,T=Math.sin(l)*d,v=Math.sin(l-c)*-h,M=Math.cos(l-c)*h,c&&(u*=$s,C=Math.tan(c-u),C=Math.sqrt(1+C*C),v*=C,M*=C,u&&(C=Math.tan(u),C=Math.sqrt(1+C*C),E*=C,T*=C)),E=Wt(E),T=Wt(T),v=Wt(v),M=Wt(M)):(E=d,M=h,T=v=0),(y&&!~(a+"").indexOf("px")||S&&!~(o+"").indexOf("px"))&&(y=Or(f,"x",a,"px"),S=Or(f,"y",o,"px")),(g||_||p||m)&&(y=Wt(y+g-(g*E+_*v)+p),S=Wt(S+_-(g*T+_*M)+m)),(i||s)&&(C=f.getBBox(),y=Wt(y+i/100*C.width),S=Wt(S+s/100*C.height)),C="matrix("+E+","+T+","+v+","+M+","+y+","+S+")",f.setAttribute("transform",C),x&&(f.style[Ft]=C)},D_=function(e,t,n,i,s){var a=360,o=fn(s),l=parseFloat(s)*(o&&~s.indexOf("rad")?Qr:1),c=l-i,u=i+c+"deg",d,h;return o&&(d=s.split("_")[1],d==="short"&&(c%=a,c!==c%(a/2)&&(c+=c<0?a:-a)),d==="cw"&&c<0?c=(c+a*hh)%a-~~(c/a)*a:d==="ccw"&&c>0&&(c=(c-a*hh)%a-~~(c/a)*a)),e._pt=h=new Xn(e._pt,t,n,i,c,p_),h.e=u,h.u="deg",e._props.push(n),h},xh=function(e,t){for(var n in t)e[n]=t[n];return e},I_=function(e,t,n){var i=xh({},n._gsap),s="perspective,force3D,transformOrigin,svgOrigin",a=n.style,o,l,c,u,d,h,f,g;i.svg?(c=n.getAttribute("transform"),n.setAttribute("transform",""),a[Ft]=t,o=ro(n,1),Ur(n,Ft),n.setAttribute("transform",c)):(c=getComputedStyle(n)[Ft],a[Ft]=t,o=ro(n,1),a[Ft]=c);for(l in ur)c=i[l],u=o[l],c!==u&&s.indexOf(l)<0&&(f=bn(c),g=bn(u),d=f!==g?Or(n,l,c,g):parseFloat(c),h=parseFloat(u),e._pt=new Xn(e._pt,o,l,d,h-d,iu),e._pt.u=g||0,e._props.push(l));xh(o,i)};Wn("padding,margin,Width,Radius",function(r,e){var t="Top",n="Right",i="Bottom",s="Left",a=(e<3?[t,n,i,s]:[t+s,t+n,i+n,i+s]).map(function(o){return e<2?r+o:"border"+o+r});Ll[e>1?"border"+r:r]=function(o,l,c,u,d){var h,f;if(arguments.length<4)return h=a.map(function(g){return er(o,g,c)}),f=h.join(" "),f.split(h[0]).length===5?h[0]:f;h=(u+"").split(" "),f={},a.forEach(function(g,_){return f[g]=h[_]=h[_]||h[(_-1)/2|0]}),o.init(l,f,d)}});var kp={name:"css",register:su,targetTest:function(e){return e.style&&e.nodeType},init:function(e,t,n,i,s){var a=this._props,o=e.style,l=n.vars.startAt,c,u,d,h,f,g,_,p,m,x,y,S,E,T,v,M,C;Ef||su(),this.styles=this.styles||Dp(e),M=this.styles.props,this.tween=n;for(_ in t)if(_!=="autoRound"&&(u=t[_],!(ti[_]&&yp(_,t,n,i,e,s)))){if(f=typeof u,g=Ll[_],f==="function"&&(u=u.call(n,i,e,s),f=typeof u),f==="string"&&~u.indexOf("random(")&&(u=ja(u)),g)g(this,e,_,u,n)&&(v=1);else if(_.substr(0,2)==="--")c=(getComputedStyle(e).getPropertyValue(_)+"").trim(),u+="",Lr.lastIndex=0,Lr.test(c)||(p=bn(c),m=bn(u),m?p!==m&&(c=Or(e,_,c,m)+m):p&&(u+=p)),this.add(o,"setProperty",c,u,i,s,0,0,_),a.push(_),M.push(_,0,o[_]);else if(f!=="undefined"){if(l&&_ in l?(c=typeof l[_]=="function"?l[_].call(n,i,e,s):l[_],fn(c)&&~c.indexOf("random(")&&(c=ja(c)),bn(c+"")||c==="auto"||(c+=ai.units[_]||bn(er(e,_))||""),(c+"").charAt(1)==="="&&(c=er(e,_))):c=er(e,_),h=parseFloat(c),x=f==="string"&&u.charAt(1)==="="&&u.substr(0,2),x&&(u=u.substr(2)),d=parseFloat(u),_ in Fi&&(_==="autoAlpha"&&(h===1&&er(e,"visibility")==="hidden"&&d&&(h=0),M.push("visibility",0,o.visibility),Tr(this,o,"visibility",h?"inherit":"hidden",d?"inherit":"hidden",!d)),_!=="scale"&&_!=="transform"&&(_=Fi[_],~_.indexOf(",")&&(_=_.split(",")[0]))),y=_ in ur,y){if(this.styles.save(_),C=u,f==="string"&&u.substring(0,6)==="var(--"){if(u=si(e,u.substring(4,u.indexOf(")"))),u.substring(0,5)==="calc("){var b=e.style.perspective;e.style.perspective=u,u=si(e,"perspective"),b?e.style.perspective=b:Ur(e,"perspective")}d=parseFloat(u)}if(S||(E=e._gsap,E.renderTransform&&!t.parseTransform||ro(e,t.parseTransform),T=t.smoothOrigin!==!1&&E.smooth,S=this._pt=new Xn(this._pt,o,Ft,0,1,E.renderTransform,E,0,-1),S.dep=1),_==="scale")this._pt=new Xn(this._pt,E,"scaleY",E.scaleY,(x?qs(E.scaleY,x+d):d)-E.scaleY||0,iu),this._pt.u=0,a.push("scaleY",_),_+="X";else if(_==="transformOrigin"){M.push(qn,0,o[qn]),u=R_(u),E.svg?au(e,u,0,T,0,this):(m=parseFloat(u.split(" ")[2])||0,m!==E.zOrigin&&Tr(this,E,"zOrigin",E.zOrigin,m),Tr(this,o,_,Dl(c),Dl(u)));continue}else if(_==="svgOrigin"){au(e,u,1,T,0,this);continue}else if(_ in Op){D_(this,E,_,h,x?qs(h,x+u):u);continue}else if(_==="smoothOrigin"){Tr(this,E,"smooth",E.smooth,u);continue}else if(_==="force3D"){E[_]=u;continue}else if(_==="transform"){I_(this,u,e);continue}}else _ in o||(_=aa(_)||_);if(y||(d||d===0)&&(h||h===0)&&!d_.test(u)&&_ in o)p=(c+"").substr((h+"").length),d||(d=0),m=bn(u)||(_ in ai.units?ai.units[_]:p),p!==m&&(h=Or(e,_,c,m)),this._pt=new Xn(this._pt,y?E:o,_,h,(x?qs(h,x+d):d)-h,!y&&(m==="px"||_==="zIndex")&&t.autoRound!==!1?g_:iu),this._pt.u=m||0,y&&C!==u?(this._pt.b=c,this._pt.e=C,this._pt.r=__):p!==m&&m!=="%"&&(this._pt.b=c,this._pt.r=m_);else if(_ in o)A_.call(this,e,_,c,x?x+u:u);else if(_ in e)this.add(e,_,c||e[_],x?x+u:u,i,s);else if(_!=="parseTransform"){df(_,u);continue}y||(_ in o?M.push(_,0,o[_]):typeof e[_]=="function"?M.push(_,2,e[_]()):M.push(_,1,c||e[_])),a.push(_)}}v&&Ap(this)},render:function(e,t){if(t.tween._time||!bf())for(var n=t._pt;n;)n.r(e,n.d),n=n._next;else t.styles.revert()},get:er,aliases:Fi,getSetter:function(e,t,n){var i=Fi[t];return i&&i.indexOf(",")<0&&(t=i),t in ur&&t!==qn&&(e._gsap.x||er(e,"x"))?n&&fh===n?t==="scale"?M_:S_:(fh=n||{})&&(t==="scale"?y_:E_):e.style&&!uf(e.style[t])?v_:~t.indexOf("-")?x_:Mf(e,t)},core:{_removeProperty:Ur,_getMatrix:wf}};$n.utils.checkPrefix=aa;$n.core.getStyleSaver=Dp;(function(r,e,t,n){var i=Wn(r+","+e+","+t,function(s){ur[s]=1});Wn(e,function(s){ai.units[s]="deg",Op[s]=1}),Fi[i[13]]=r+","+e,Wn(n,function(s){var a=s.split(":");Fi[a[1]]=i[a[0]]})})("x,y,z,scale,scaleX,scaleY,xPercent,yPercent","rotation,rotationX,rotationY,skewX,skewY","transform,transformOrigin,svgOrigin,force3D,smoothOrigin,transformPerspective","0:translateX,1:translateY,2:translateZ,8:rotate,8:rotationZ,8:rotateZ,9:rotateX,10:rotateY");Wn("x,y,z,top,right,bottom,left,width,height,fontSize,padding,margin,perspective",function(r){ai.units[r]="px"});$n.registerPlugin(kp);var oa=$n.registerPlugin(kp)||$n;oa.core.Tween;function N_(r,e){for(var t=0;t<e.length;t++){var n=e[t];n.enumerable=n.enumerable||!1,n.configurable=!0,"value"in n&&(n.writable=!0),Object.defineProperty(r,n.key,n)}}function U_(r,e,t){return e&&N_(r.prototype,e),r}/*!
 * Observer 3.15.1
 * https://gsap.com
 *
 * @license Copyright 2008-2026, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license
 * @author: Jack Doyle, jack@greensock.com
*/var dn,fl,Gn,wr,Ar,Zs,zp,jr,Ks,Hp,ir,Ti,Gp,Vp=function(){return dn||typeof window<"u"&&(dn=window.gsap)&&dn.registerPlugin&&dn},Wp=1,Ws=[],it=[],Gi=[],Ha=Date.now,ou=function(e,t){return t},O_=function(){var e=Ks.core,t=e.bridge||{},n=e._scrollers,i=e._proxies;n.push.apply(n,it),i.push.apply(i,Gi),it=n,Gi=i,ou=function(a,o){return t[a](o)}},Dr=function(e,t){return~Gi.indexOf(e)&&Gi[Gi.indexOf(e)+1][t]},Ga=function(e){return!!~Hp.indexOf(e)},Ln=function(e,t,n,i,s){return e.addEventListener(t,n,{passive:i!==!1,capture:!!s})},Pn=function(e,t,n,i){return e.removeEventListener(t,n,!!i)},yo="scrollLeft",Eo="scrollTop",lu=function(){return ir&&ir.isPressed||it.cache++},Il=function(e,t){var n=function i(s){if(s||s===0){Wp&&Gn.history.scrollRestoration!=="manual"&&(Gn.history.scrollRestoration="manual");var a=ir&&ir.isPressed;s=i.v=Math.round(s)||(ir&&ir.iOS?1:0),e(s),i.cacheID=it.cache,a&&ou("ss",s)}else(t||it.cache!==i.cacheID||ou("ref"))&&(i.cacheID=it.cache,i.v=e());return i.v+i.offset};return n.offset=0,e&&n},On={s:yo,p:"left",p2:"Left",os:"right",os2:"Right",d:"width",d2:"Width",a:"x",sc:Il(function(r){return arguments.length?Gn.scrollTo(r,nn.sc()):Gn.pageXOffset||wr[yo]||Ar[yo]||Zs[yo]||0})},nn={s:Eo,p:"top",p2:"Top",os:"bottom",os2:"Bottom",d:"height",d2:"Height",a:"y",op:On,sc:Il(function(r){return arguments.length?Gn.scrollTo(On.sc(),r):Gn.pageYOffset||wr[Eo]||Ar[Eo]||Zs[Eo]||0})},kn=function(e,t){return(t&&t._ctx&&t._ctx.selector||dn.utils.toArray)(e)[0]||(typeof e=="string"&&dn.config().nullTargetWarn!==!1?console.warn("Element not found:",e):null)},F_=function(e,t){for(var n=t.length;n--;)if(t[n]===e||t[n].contains(e))return!0;return!1},Fr=function(e,t){var n=t.s,i=t.sc;Ga(e)&&(e=wr.scrollingElement||Ar);var s=it.indexOf(e),a=i===nn.sc?1:2;!~s&&(s=it.push(e)-1),it[s+a]||Ln(e,"scroll",lu);var o=it[s+a],l=o||(it[s+a]=Il(Dr(e,n),!0)||(Ga(e)?i:Il(function(c){return arguments.length?e[n]=c:e[n]})));return l.target=e,o||(l.smooth=dn.getProperty(e,"scrollBehavior")==="smooth"),l},cu=function(e,t,n){var i=e,s=e,a=Ha(),o=a,l=t||50,c=Math.max(500,l*3),u=function(g,_){var p=Ha();_||p-a>l?(s=i,i=g,o=a,a=p):n?i+=g:i=s+(g-s)/(p-o)*(a-o)},d=function(){s=i=n?0:i,o=a=0},h=function(g){var _=o,p=s,m=Ha();return(g||g===0)&&g!==i&&u(g),a===o||m-o>c?0:(i+(n?p:-p))/((n?m:a)-_)*1e3};return{update:u,reset:d,getVelocity:h}},ga=function(e,t){return t&&!e._gsapAllow&&e.cancelable!==!1&&e.preventDefault(),e.changedTouches?e.changedTouches[0]:e},Sh=function(e){var t=Math.max.apply(Math,e),n=Math.min.apply(Math,e);return Math.abs(t)>=Math.abs(n)?t:n},Xp=function(){Ks=dn.core.globals().ScrollTrigger,Ks&&Ks.core&&O_()},qp=function(e){return dn=e||Vp(),!fl&&dn&&typeof document<"u"&&document.body&&(Gn=window,wr=document,Ar=wr.documentElement,Zs=wr.body,Hp=[Gn,wr,Ar,Zs],dn.utils.clamp,Gp=dn.core.context||function(){},jr="onpointerenter"in Zs?"pointer":"mouse",zp=Xt.isTouch=Gn.matchMedia&&Gn.matchMedia("(hover: none), (pointer: coarse)").matches?1:"ontouchstart"in Gn||navigator.maxTouchPoints>0||navigator.msMaxTouchPoints>0?2:0,Ti=Xt.eventTypes=("ontouchstart"in Ar?"touchstart,touchmove,touchcancel,touchend":"onpointerdown"in Ar?"pointerdown,pointermove,pointercancel,pointerup":"mousedown,mousemove,mouseup,mouseup").split(","),setTimeout(function(){return Wp=0},500),fl=1),Ks||Xp(),fl};On.op=nn;it.cache=0;var Xt=function(){function r(t){this.init(t)}var e=r.prototype;return e.init=function(n){fl||qp(dn)||console.warn("Please gsap.registerPlugin(Observer)"),Ks||Xp();var i=n.tolerance,s=n.dragMinimum,a=n.type,o=n.target,l=n.lineHeight,c=n.debounce,u=n.preventDefault,d=n.onStop,h=n.onStopDelay,f=n.ignore,g=n.wheelSpeed,_=n.event,p=n.onDragStart,m=n.onDragEnd,x=n.onDrag,y=n.onPress,S=n.onRelease,E=n.onRight,T=n.onLeft,v=n.onUp,M=n.onDown,C=n.onChangeX,b=n.onChangeY,L=n.onChange,D=n.onToggleX,U=n.onToggleY,R=n.onHover,N=n.onHoverEnd,H=n.onMove,O=n.ignoreCheck,G=n.isNormalizer,F=n.onGestureStart,P=n.onGestureEnd,X=n.onWheel,ae=n.onEnable,ye=n.onDisable,Y=n.onClick,oe=n.scrollSpeed,he=n.capture,Se=n.allowClicks,ue=n.lockAxis,Pe=n.onLockAxis;this.target=o=kn(o)||Ar,this.vars=n,f&&(f=dn.utils.toArray(f)),i=i||1e-9,s=s||0,g=g||1,oe=oe||1,a=a||"wheel,touch,pointer",c=c!==!1,l||(l=parseFloat(Gn.getComputedStyle(Zs).lineHeight)||22);var ct,Ae,qe,Ie,ze,st,at,J=this,Ye=0,Mt=0,yt=n.passive||!u&&n.passive!==!1,re=Fr(o,On),Te=Fr(o,nn),Ge=re(),k=Te(),Oe=~a.indexOf("touch")&&!~a.indexOf("pointer")&&Ti[0]==="pointerdown",We=Ga(o),He=o.ownerDocument||wr,fe=[0,0,0],et=[0,0,0],Ne=0,Xe=function(){return Ne=Ha()},I=function(xe,se){return(J.event=xe)&&f&&F_(xe.target,f)||se&&Oe&&xe.pointerType!=="touch"||O&&O(xe,se)},w=function(){J._vx.reset(),J._vy.reset(),Ae.pause(),d&&d(J)},V=function(){var xe=J.deltaX=Sh(fe),se=J.deltaY=Sh(et),te=Math.abs(xe)>=i,Me=Math.abs(se)>=i;L&&(te||Me)&&L(J,xe,se,fe,et),te&&(E&&J.deltaX>0&&E(J),T&&J.deltaX<0&&T(J),C&&C(J),D&&J.deltaX<0!=Ye<0&&D(J),Ye=J.deltaX,fe[0]=fe[1]=fe[2]=0),Me&&(M&&J.deltaY>0&&M(J),v&&J.deltaY<0&&v(J),b&&b(J),U&&J.deltaY<0!=Mt<0&&U(J),Mt=J.deltaY,et[0]=et[1]=et[2]=0),(Ie||qe)&&(H&&H(J),qe&&(p&&qe===1&&p(J),x&&x(J),qe=0),Ie=!1),st&&!(st=!1)&&Pe&&Pe(J),ze&&(X(J),ze=!1),ct=0},le=function(xe,se,te){fe[te]+=xe,et[te]+=se,J._vx.update(xe),J._vy.update(se),c?ct||(ct=requestAnimationFrame(V)):V()},ie=function(xe,se){ue&&!at&&(J.axis=at=Math.abs(xe)>Math.abs(se)?"x":"y",st=!0),at!=="y"&&(fe[2]+=xe,J._vx.update(xe,!0)),at!=="x"&&(et[2]+=se,J._vy.update(se,!0)),c?ct||(ct=requestAnimationFrame(V)):V()},pe=function(xe){if(!I(xe,1)){xe=ga(xe,u);var se=xe.clientX,te=xe.clientY,Me=se-J.x,ne=te-J.y,Re=J.isDragging;J.x=se,J.y=te,(Re||(Me||ne)&&(Math.abs(J.startX-se)>=s||Math.abs(J.startY-te)>=s))&&(qe||(qe=Re?2:1),Re||(J.isDragging=!0),ie(Me,ne))}},_e=J.onPress=function(ce){I(ce,1)||ce&&ce.button||(J.axis=at=null,Ae.pause(),J.isPressed=!0,ce=ga(ce),Ye=Mt=0,J.startX=J.x=ce.clientX,J.startY=J.y=ce.clientY,J._vx.reset(),J._vy.reset(),Ln(G?o:He,Ti[1],pe,yt,!0),J.deltaX=J.deltaY=0,y&&y(J))},q=J.onRelease=function(ce){if(!I(ce,1)){Pn(G?o:He,Ti[1],pe,!0);var xe=!isNaN(J.y-J.startY),se=J.isDragging,te=se&&(Math.abs(J.x-J.startX)>3||Math.abs(J.y-J.startY)>3),Me=ga(ce);!te&&xe&&(J._vx.reset(),J._vy.reset(),u&&Se&&dn.delayedCall(.08,function(){if(Ha()-Ne>300&&!ce.defaultPrevented){if(ce.target.click)ce.target.click();else if(He.createEvent){var ne=He.createEvent("MouseEvents");ne.initMouseEvent("click",!0,!0,Gn,1,Me.screenX,Me.screenY,Me.clientX,Me.clientY,!1,!1,!1,!1,0,null),ce.target.dispatchEvent(ne)}}})),J.isDragging=J.isGesturing=J.isPressed=!1,d&&se&&!G&&Ae.restart(!0),qe&&V(),m&&se&&m(J),S&&S(J,te)}},ee=function(xe){return xe.touches&&xe.touches.length>1&&(J.isGesturing=!0)&&F(xe,J.isDragging)},me=function(){return(J.isGesturing=!1)||P(J)},B=function(xe){if(!I(xe)){var se=re(),te=Te();le((se-Ge)*oe,(te-k)*oe,1),Ge=se,k=te,d&&Ae.restart(!0)}},j=function(xe){if(!I(xe)){xe=ga(xe,u),X&&(ze=!0);var se=(xe.deltaMode===1?l:xe.deltaMode===2?Gn.innerHeight:1)*g;le(xe.deltaX*se,xe.deltaY*se,0),d&&!G&&Ae.restart(!0)}},Q=function(xe){if(!I(xe)){var se=xe.clientX,te=xe.clientY,Me=se-J.x,ne=te-J.y;J.x=se,J.y=te,Ie=!0,d&&Ae.restart(!0),(Me||ne)&&ie(Me,ne)}},ge=function(xe){J.event=xe,R(J)},de=function(xe){J.event=xe,N(J)},ve=function(xe){return I(xe)||ga(xe,u)&&Y(J)};Ae=J._dc=dn.delayedCall(h||.25,w).pause(),J.deltaX=J.deltaY=0,J._vx=cu(0,50,!0),J._vy=cu(0,50,!0),J.scrollX=re,J.scrollY=Te,J.isDragging=J.isGesturing=J.isPressed=!1,Gp(this),J.enable=function(ce){return J.isEnabled||(Ln(We?He:o,"scroll",lu),a.indexOf("scroll")>=0&&Ln(We?He:o,"scroll",B,yt,he),a.indexOf("wheel")>=0&&Ln(o,"wheel",j,yt,he),(a.indexOf("touch")>=0&&zp||a.indexOf("pointer")>=0)&&(Ln(o,Ti[0],_e,yt,he),Ln(He,Ti[2],q),Ln(He,Ti[3],q),Se&&Ln(o,"click",Xe,!0,!0),Y&&Ln(o,"click",ve),F&&Ln(He,"gesturestart",ee),P&&Ln(He,"gestureend",me),R&&Ln(o,jr+"enter",ge),N&&Ln(o,jr+"leave",de),H&&Ln(o,jr+"move",Q)),J.isEnabled=!0,J.isDragging=J.isGesturing=J.isPressed=Ie=qe=!1,J._vx.reset(),J._vy.reset(),Ge=re(),k=Te(),ce&&ce.type&&_e(ce),ae&&ae(J)),J},J.disable=function(){J.isEnabled&&(Ws.filter(function(ce){return ce!==J&&Ga(ce.target)}).length||Pn(We?He:o,"scroll",lu),J.isPressed&&(J._vx.reset(),J._vy.reset(),Pn(G?o:He,Ti[1],pe,!0)),Pn(We?He:o,"scroll",B,he),Pn(o,"wheel",j,he),Pn(o,Ti[0],_e,he),Pn(He,Ti[2],q),Pn(He,Ti[3],q),Pn(o,"click",Xe,!0),Pn(o,"click",ve),Pn(He,"gesturestart",ee),Pn(He,"gestureend",me),Pn(o,jr+"enter",ge),Pn(o,jr+"leave",de),Pn(o,jr+"move",Q),J.isEnabled=J.isPressed=J.isDragging=!1,ye&&ye(J))},J.kill=J.revert=function(){J.disable();var ce=Ws.indexOf(J);ce>=0&&Ws.splice(ce,1),ir===J&&(ir=0)},Ws.push(J),G&&Ga(o)&&(ir=J),J.enable(_)},U_(r,[{key:"velocityX",get:function(){return this._vx.getVelocity()}},{key:"velocityY",get:function(){return this._vy.getVelocity()}}]),r}();Xt.version="3.15.1";Xt.create=function(r){return new Xt(r)};Xt.register=qp;Xt.getAll=function(){return Ws.slice()};Xt.getById=function(r){return Ws.filter(function(e){return e.vars.id===r})[0]};Vp()&&dn.registerPlugin(Xt);/*!
 * ScrollTrigger 3.15.1
 * https://gsap.com
 *
 * @license Copyright 2008-2026, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license
 * @author: Jack Doyle, jack@greensock.com
*/var Ue,ks,nt,Et,ni,St,Af,Nl,so,Va,Pa,bo,Mn,Jl,uu,Nn,Mh,yh,zs,Yp,hc,$p,In,fu,Zp,Kp,Sr,hu,Rf,Js,Cf,Ir,du,dc,To=1,yn=Date.now,pc=yn(),vi=0,La=0,Eh=function(e,t,n){var i=ei(e)&&(e.substr(0,6)==="clamp("||e.indexOf("max")>-1);return n["_"+t+"Clamp"]=i,i?e.substr(6,e.length-7):e},bh=function(e,t){return t&&(!ei(e)||e.substr(0,6)!=="clamp(")?"clamp("+e+")":e},B_=function r(){return La&&requestAnimationFrame(r)},Th=function(){return Jl=1},wh=function(){return Jl=0},Ni=function(e){return e},Da=function(e){return Math.round(e*1e5)/1e5||0},Jp=function(){return typeof window<"u"},Qp=function(){return Ue||Jp()&&(Ue=window.gsap)&&Ue.registerPlugin&&Ue},fs=function(e){return!!~Af.indexOf(e)},jp=function(e){return(e==="Height"?Cf:nt["inner"+e])||ni["client"+e]||St["client"+e]},em=function(e){return Dr(e,"getBoundingClientRect")||(fs(e)?function(){return _l.width=nt.innerWidth,_l.height=Cf,_l}:function(){return tr(e)})},k_=function(e,t,n){var i=n.d,s=n.d2,a=n.a;return(a=Dr(e,"getBoundingClientRect"))?function(){return a()[i]}:function(){return(t?jp(s):e["client"+s])||0}},z_=function(e,t){return!t||~Gi.indexOf(e)?em(e):function(){return _l}},Bi=function(e,t){var n=t.s,i=t.d2,s=t.d,a=t.a;return Math.max(0,(n="scroll"+i)&&(a=Dr(e,n))?a()-em(e)()[s]:fs(e)?(ni[n]||St[n])-jp(i):e[n]-e["offset"+i])},wo=function(e,t){for(var n=0;n<zs.length;n+=3)(!t||~t.indexOf(zs[n+1]))&&e(zs[n],zs[n+1],zs[n+2])},ei=function(e){return typeof e=="string"},Tn=function(e){return typeof e=="function"},Ia=function(e){return typeof e=="number"},es=function(e){return typeof e=="object"},va=function(e,t,n){return e&&e.progress(t?0:1)&&n&&e.pause()},bs=function(e,t,n){if(e.enabled){var i=e._ctx?e._ctx.add(function(){return t(e,n)}):t(e,n);i&&i.totalTime&&(e.callbackAnimation=i)}},Ts=Math.abs,tm="left",nm="top",Pf="right",Lf="bottom",os="width",ls="height",Wa="Right",Xa="Left",qa="Top",Ya="Bottom",Kt="padding",hi="margin",la="Width",Df="Height",tn="px",di=function(e){return nt.getComputedStyle(e.nodeType===Node.DOCUMENT_NODE?e.scrollingElement:e)},H_=function(e){var t=di(e).position;e.style.position=t==="absolute"||t==="fixed"?t:"relative"},Ah=function(e,t){for(var n in t)n in e||(e[n]=t[n]);return e},tr=function(e,t){var n=t&&di(e)[uu]!=="matrix(1, 0, 0, 1, 0, 0)"&&Ue.to(e,{x:0,y:0,xPercent:0,yPercent:0,rotation:0,rotationX:0,rotationY:0,scale:1,skewX:0,skewY:0}).progress(1),i=e.getBoundingClientRect?e.getBoundingClientRect():e.scrollingElement.getBoundingClientRect();return n&&n.progress(0).kill(),i},Ul=function(e,t){var n=t.d2;return e["offset"+n]||e["client"+n]||0},im=function(e){var t=[],n=e.labels,i=e.duration(),s;for(s in n)t.push(n[s]/i);return t},G_=function(e){return function(t){return Ue.utils.snap(im(e),t)}},If=function(e){var t=Ue.utils.snap(e),n=Array.isArray(e)&&e.slice(0).sort(function(i,s){return i-s});return n?function(i,s,a){a===void 0&&(a=.001);var o;if(!s)return t(i);if(s>0){for(i-=a,o=0;o<n.length;o++)if(n[o]>=i)return n[o];return n[o-1]}else for(o=n.length,i+=a;o--;)if(n[o]<=i)return n[o];return n[0]}:function(i,s,a){a===void 0&&(a=.001);var o=t(i);return!s||Math.abs(o-i)<a||o-i<0==s<0?o:t(s<0?i-e:i+e)}},V_=function(e){return function(t,n){return If(im(e))(t,n.direction)}},Ao=function(e,t,n,i){return n.split(",").forEach(function(s){return e(t,s,i)})},cn=function(e,t,n,i,s){return e.addEventListener(t,n,{passive:!i,capture:!!s})},ln=function(e,t,n,i){return e.removeEventListener(t,n,!!i)},Ro=function(e,t,n){n=n&&n.wheelHandler,n&&(e(t,"wheel",n),e(t,"touchmove",n))},Rh={startColor:"green",endColor:"red",indent:0,fontSize:"16px",fontWeight:"normal"},Co={toggleActions:"play",anticipatePin:0},Ol={top:0,left:0,center:.5,bottom:1,right:1},hl=function(e,t){if(ei(e)){var n=e.indexOf("="),i=~n?+(e.charAt(n-1)+1)*parseFloat(e.substr(n+1)):0;~n&&(e.indexOf("%")>n&&(i*=t/100),e=e.substr(0,n-1)),e=i+(e in Ol?Ol[e]*t:~e.indexOf("%")?parseFloat(e)*t/100:parseFloat(e)||0)}return e},Po=function(e,t,n,i,s,a,o,l){var c=s.startColor,u=s.endColor,d=s.fontSize,h=s.indent,f=s.fontWeight,g=Et.createElement("div"),_=fs(n)||Dr(n,"pinType")==="fixed",p=e.indexOf("scroller")!==-1,m=_?St:n.tagName==="IFRAME"?n.contentDocument.body:n,x=e.indexOf("start")!==-1,y=x?c:u,S="border-color:"+y+";font-size:"+d+";color:"+y+";font-weight:"+f+";pointer-events:none;white-space:nowrap;font-family:sans-serif,Arial;z-index:1000;padding:4px 8px;border-width:0;border-style:solid;";return S+="position:"+((p||l)&&_?"fixed;":"absolute;"),(p||l||!_)&&(S+=(i===nn?Pf:Lf)+":"+(a+parseFloat(h))+"px;"),o&&(S+="box-sizing:border-box;text-align:left;width:"+o.offsetWidth+"px;"),g._isStart=x,g.setAttribute("class","gsap-marker-"+e+(t?" marker-"+t:"")),g.style.cssText=S,g.innerText=t||t===0?e+"-"+t:e,m.children[0]?m.insertBefore(g,m.children[0]):m.appendChild(g),g._offset=g["offset"+i.op.d2],dl(g,0,i,x),g},dl=function(e,t,n,i){var s={display:"block"},a=n[i?"os2":"p2"],o=n[i?"p2":"os2"];e._isFlipped=i,s[n.a+"Percent"]=i?-100:0,s[n.a]=i?"1px":0,s["border"+a+la]=1,s["border"+o+la]=0,s[n.p]=t+"px",Ue.set(e,s)},tt=[],pu={},ao,Ch=function(){return yn()-vi>34&&(ao||(ao=requestAnimationFrame(ar)))},ws=function(){(!In||!In.isPressed||In.startX>St.clientWidth)&&(it.cache++,In?ao||(ao=requestAnimationFrame(ar)):ar(),vi||ds("scrollStart"),vi=yn())},mc=function(){Kp=nt.innerWidth,Zp=nt.innerHeight},Na=function(e){it.cache++,(e===!0||!Mn&&!$p&&!Et.fullscreenElement&&!Et.webkitFullscreenElement&&(!fu||Kp!==nt.innerWidth||Math.abs(nt.innerHeight-Zp)>nt.innerHeight*.25))&&Nl.restart(!0)},hs={},W_=[],rm=function r(){return ln(Qe,"scrollEnd",r)||ns(!0)},ds=function(e){return hs[e]&&hs[e].map(function(t){return t()})||W_},jn=[],sm=function(e){for(var t=0;t<jn.length;t+=5)(!e||jn[t+4]&&jn[t+4].query===e)&&(jn[t].style.cssText=jn[t+1],jn[t].getBBox&&jn[t].setAttribute("transform",jn[t+2]||""),jn[t+3].uncache=1)},am=function(){it.cache++,it.forEach(function(e){return Tn(e)&&(e.rec=e())})},Nf=function(e,t){var n;for(Nn=0;Nn<tt.length;Nn++)n=tt[Nn],n&&(!t||n._ctx===t)&&(e?n.kill(1):n.revert(!0,!0));Ir=!0,t&&sm(t),t||ds("revert")},om=function(e,t){it.cache++,(t||!Un)&&it.forEach(function(n){return Tn(n)&&n.cacheID++&&(n.rec=0)}),ei(e)&&(Rf=e,nt.history.scrollRestoration!==e&&(nt.history.scrollRestoration=e))},Un,cs=0,Ph,X_=function(){if(Ph!==cs){var e=Ph=cs;requestAnimationFrame(function(){return e===cs&&ns(!0)})}},lm=function(){St.appendChild(Js),Cf=!In&&Js.offsetHeight||nt.innerHeight,St.removeChild(Js)},Lh=function(e){return so(".gsap-marker-start, .gsap-marker-end, .gsap-marker-scroller-start, .gsap-marker-scroller-end").forEach(function(t){return t.style.display=e?"none":"block"})},ns=function(e,t){if(ni=Et.documentElement,St=Et.body,Af=[nt,Et,ni,St],vi&&!e&&!Ir){cn(Qe,"scrollEnd",rm);return}lm(),Un=Qe.isRefreshing=!0,Ir||am();var n=ds("refreshInit");Yp&&Qe.sort(),t||Nf(),it.forEach(function(i){Tn(i)&&(i.smooth&&(i.target.style.scrollBehavior="auto"),i(0))}),tt.slice(0).forEach(function(i){return i.refresh()}),Ir=!1,tt.forEach(function(i){if(i._subPinOffset&&i.pin){var s=i.vars.horizontal?"offsetWidth":"offsetHeight",a=i.pin[s];i.revert(!0,1),i.adjustPinSpacing(i.pin[s]-a),i.refresh()}}),du=1,Lh(!0),tt.forEach(function(i){var s=Bi(i.scroller,i._dir),a=i.vars.end==="max"||i._endClamp&&i.end>s,o=i._startClamp&&i.start>=s;(a||o)&&i.setPositions(o?s-1:i.start,a?Math.max(o?s:i.start+1,s):i.end,!0)}),Lh(!1),du=0,n.forEach(function(i){return i&&i.render&&i.render(-1)}),it.forEach(function(i){Tn(i)&&(i.smooth&&requestAnimationFrame(function(){return i.target.style.scrollBehavior="smooth"}),i.rec&&i(i.rec))}),om(Rf,1),Nl.pause(),cs++,Un=2,ar(2),tt.forEach(function(i){return Tn(i.vars.onRefresh)&&i.vars.onRefresh(i)}),Un=Qe.isRefreshing=!1,ds("refresh")},mu=0,pl=1,$a,ar=function(e){if(e===2||!Un&&!Ir){Qe.isUpdating=!0,$a&&$a.update(0);var t=tt.length,n=yn(),i=n-pc>=50,s=t&&tt[0].scroll();if(pl=mu>s?-1:1,Un||(mu=s),i&&(vi&&!Jl&&n-vi>200&&(vi=0,ds("scrollEnd")),Pa=pc,pc=n),pl<0){for(Nn=t;Nn-- >0;)tt[Nn]&&tt[Nn].update(0,i);pl=1}else for(Nn=0;Nn<t;Nn++)tt[Nn]&&tt[Nn].update(0,i);Qe.isUpdating=!1}ao=0},_u=[tm,nm,Lf,Pf,hi+Ya,hi+Wa,hi+qa,hi+Xa,"display","flexShrink","float","zIndex","gridColumnStart","gridColumnEnd","gridRowStart","gridRowEnd","gridArea","justifySelf","alignSelf","placeSelf","order"],ml=_u.concat([os,ls,"boxSizing","max"+la,"max"+Df,"position",hi,Kt,Kt+qa,Kt+Wa,Kt+Ya,Kt+Xa]),q_=function(e,t,n){Qs(n);var i=e._gsap;if(i.spacerIsNative)Qs(i.spacerState);else if(e._gsap.swappedIn){var s=t.parentNode;s&&(s.insertBefore(e,t),s.removeChild(t))}e._gsap.swappedIn=!1},_c=function(e,t,n,i){if(!e._gsap.swappedIn){for(var s=_u.length,a=t.style,o=e.style,l;s--;)l=_u[s],a[l]=n[l];a.position=n.position==="absolute"?"absolute":"relative",n.display==="inline"&&(a.display="inline-block"),o[Lf]=o[Pf]="auto",a.flexBasis=n.flexBasis||"auto",a.overflow="visible",a.boxSizing="border-box",a[os]=Ul(e,On)+tn,a[ls]=Ul(e,nn)+tn,a[Kt]=o[hi]=o[nm]=o[tm]="0",Qs(i),o[os]=o["max"+la]=n[os],o[ls]=o["max"+Df]=n[ls],o[Kt]=n[Kt],e.parentNode!==t&&(e.parentNode.insertBefore(t,e),t.appendChild(e)),e._gsap.swappedIn=!0}},Y_=/([A-Z])/g,Qs=function(e){if(e){var t=e.t.style,n=e.length,i=0,s,a;for((e.t._gsap||Ue.core.getCache(e.t)).uncache=1;i<n;i+=2)a=e[i+1],s=e[i],a?t[s]=a:t[s]&&t.removeProperty(s.replace(Y_,"-$1").toLowerCase())}},Lo=function(e){for(var t=ml.length,n=e.style,i=[],s=0;s<t;s++)i.push(ml[s],n[ml[s]]);return i.t=e,i},$_=function(e,t,n){for(var i=[],s=e.length,a=n?8:0,o;a<s;a+=2)o=e[a],i.push(o,o in t?t[o]:e[a+1]);return i.t=e.t,i},_l={left:0,top:0},Dh=function(e,t,n,i,s,a,o,l,c,u,d,h,f,g){Tn(e)&&(e=e(l)),ei(e)&&e.substr(0,3)==="max"&&(e=h+(e.charAt(4)==="="?hl("0"+e.substr(3),n):0));var _=f?f.time():0,p,m,x;if(f&&f.seek(0),isNaN(e)||(e=+e),Ia(e))f&&(e=Ue.utils.mapRange(f.scrollTrigger.start,f.scrollTrigger.end,0,h,e)),o&&dl(o,n,i,!0);else{Tn(t)&&(t=t(l));var y=(e||"0").split(" "),S,E,T,v;x=kn(t,l)||St,S=tr(x)||{},(!S||!S.left&&!S.top)&&di(x).display==="none"&&(v=x.style.display,x.style.display="block",S=tr(x),v?x.style.display=v:x.style.removeProperty("display")),E=hl(y[0],S[i.d]),T=hl(y[1]||"0",n),e=S[i.p]-c[i.p]-u+E+s-T,o&&dl(o,T,i,n-T<20||o._isStart&&T>20),n-=n-T}if(g&&(l[g]=e||-.001,e<0&&(e=0)),a){var M=e+n,C=a._isStart;p="scroll"+i.d2,dl(a,M,i,C&&M>20||!C&&(d?Math.max(St[p],ni[p]):a.parentNode[p])<=M+1),d&&(c=tr(o),d&&(a.style[i.op.p]=c[i.op.p]-i.op.m-a._offset+tn))}return f&&x&&(p=tr(x),f.seek(h),m=tr(x),f._caScrollDist=p[i.p]-m[i.p],e=e/f._caScrollDist*h),f&&f.seek(_),f?e:Math.round(e)},Z_=/(webkit|moz|length|cssText|inset)/i,Ih=function(e,t,n,i){if(e.parentNode!==t){var s=e.style,a,o;if(t===St){e._stOrig=s.cssText,o=di(e);for(a in o)!+a&&!Z_.test(a)&&o[a]&&typeof s[a]=="string"&&a!=="0"&&(s[a]=o[a]);s.top=n,s.left=i}else s.cssText=e._stOrig;Ue.core.getCache(e).uncache=1,t.appendChild(e)}},cm=function(e,t,n){var i=t,s=i;return function(a){var o=Math.round(e());return o!==i&&o!==s&&Math.abs(o-i)>3&&Math.abs(o-s)>3&&(a=o,n&&n()),s=i,i=Math.round(a),i}},Do=function(e,t,n){var i={};i[t.p]="+="+n,Ue.set(e,i)},Nh=function(e,t){var n=Fr(e,t),i="_scroll"+t.p2,s=function a(o,l,c,u,d){var h=a.tween,f=l.onComplete,g={};c=c||n();var _=cm(n,c,function(){h.kill(),a.tween=0});return d=u&&d||0,u=u||o-c,h&&h.kill(),l[i]=o,l.inherit=!1,l.modifiers=g,g[i]=function(){return _(c+u*h.ratio+d*h.ratio*h.ratio)},l.onUpdate=function(){it.cache++,a.tween&&ar()},l.onComplete=function(){a.tween=0,f&&f.call(h)},h=a.tween=Ue.to(e,l),h};return e[i]=n,n.wheelHandler=function(){return s.tween&&s.tween.kill()&&(s.tween=0)},cn(e,"wheel",n.wheelHandler),Qe.isTouch&&cn(e,"touchmove",n.wheelHandler),s},Qe=function(){function r(t,n){ks||r.register(Ue)||console.warn("Please gsap.registerPlugin(ScrollTrigger)"),hu(this),this.init(t,n)}var e=r.prototype;return e.init=function(n,i){if(this.progress=this.start=0,this.vars&&this.kill(!0,!0),!La){this.update=this.refresh=this.kill=Ni;return}n=Ah(ei(n)||Ia(n)||n.nodeType?{trigger:n}:n,Co);var s=n,a=s.onUpdate,o=s.toggleClass,l=s.id,c=s.onToggle,u=s.onRefresh,d=s.scrub,h=s.trigger,f=s.pin,g=s.pinSpacing,_=s.invalidateOnRefresh,p=s.anticipatePin,m=s.onScrubComplete,x=s.onSnapComplete,y=s.once,S=s.snap,E=s.pinReparent,T=s.pinSpacer,v=s.containerAnimation,M=s.fastScrollEnd,C=s.preventOverlaps,b=n.horizontal||n.containerAnimation&&n.horizontal!==!1?On:nn,L=!d&&d!==0,D=kn(n.scroller||nt),U=Ue.core.getCache(D),R=fs(D),N=("pinType"in n?n.pinType:Dr(D,"pinType")||R&&"fixed")==="fixed",H=[n.onEnter,n.onLeave,n.onEnterBack,n.onLeaveBack],O=L&&n.toggleActions.split(" "),G="markers"in n?n.markers:Co.markers,F=R?0:parseFloat(di(D)["border"+b.p2+la])||0,P=this,X=n.onRefreshInit&&function(){return n.onRefreshInit(P)},ae=k_(D,R,b),ye=z_(D,R),Y=0,oe=0,he=0,Se=Fr(D,b),ue,Pe,ct,Ae,qe,Ie,ze,st,at,J,Ye,Mt,yt,re,Te,Ge,k,Oe,We,He,fe,et,Ne,Xe,I,w,V,le,ie,pe,_e,q,ee,me,B,j,Q,ge,de;if(P._startClamp=P._endClamp=!1,P._dir=b,p*=45,P.scroller=D,P.scroll=v?v.time.bind(v):Se,Ae=Se(),Ir&&Se.rec==null&&(Se.rec=Ae),P.vars=n,i=i||n.animation,"refreshPriority"in n&&(Yp=1,n.refreshPriority===-9999&&($a=P)),U.tweenScroll=U.tweenScroll||{top:Nh(D,nn),left:Nh(D,On)},P.tweenTo=ue=U.tweenScroll[b.p],P.scrubDuration=function(te){ee=Ia(te)&&te,ee?q?q.duration(te):q=Ue.to(i,{ease:"expo",totalProgress:"+=0",inherit:!1,duration:ee,paused:!0,onComplete:function(){return m&&m(P)}}):(q&&q.progress(1).kill(),q=0)},i&&(i.vars.lazy=!1,i._initted&&!P.isReverted||i.vars.immediateRender!==!1&&n.immediateRender!==!1&&i.duration()&&i.render(0,!0,!0),P.animation=i.pause(),i.scrollTrigger=P,P.scrubDuration(d),pe=0,l||(l=i.vars.id)),S&&((!es(S)||S.push)&&(S={snapTo:S}),"scrollBehavior"in St.style&&Ue.set(R?[St,ni]:D,{scrollBehavior:"auto"}),it.forEach(function(te){return Tn(te)&&te.target===(R?Et.scrollingElement||ni:D)&&(te.smooth=!1)}),ct=Tn(S.snapTo)?S.snapTo:S.snapTo==="labels"?G_(i):S.snapTo==="labelsDirectional"?V_(i):S.directional!==!1?function(te,Me){return If(S.snapTo)(te,yn()-oe<500?0:Me.direction)}:Ue.utils.snap(S.snapTo),me=S.duration||{min:.1,max:2},me=es(me)?Va(me.min,me.max):Va(me,me),B=Ue.delayedCall(S.delay||ee/2||.1,function(){var te=Se(),Me=yn()-oe<500,ne=ue.tween;if((Me||Math.abs(P.getVelocity())<10)&&!ne&&!Jl&&Y!==te){var Re=(te-Ie)/re,rt=i&&!L?i.totalProgress():Re,Ke=Me?0:(rt-_e)/(yn()-Pa)*1e3||0,Lt=Ue.utils.clamp(-Re,1-Re,Ts(Ke/2)*Ke/.185),qt=Re+(S.inertia===!1?0:Lt),Dt,wt,xt=S,Qt=xt.onStart,At=xt.onInterrupt,_n=xt.onComplete;if(Dt=ct(qt,P),Ia(Dt)||(Dt=qt),wt=Math.max(0,Math.round(Ie+Dt*re)),te<=ze&&te>=Ie&&wt!==te){if(ne&&!ne._initted&&ne.data<=Ts(wt-te))return;S.inertia===!1&&(Lt=Dt-Re),ue(wt,{duration:me(Ts(Math.max(Ts(qt-rt),Ts(Dt-rt))*.185/Ke/.05||0)),ease:S.ease||"power3",data:Ts(wt-te),onInterrupt:function(){return B.restart(!0)&&At&&bs(P,At)},onComplete:function(){P.update(),Y=Se(),i&&!L&&(q?q.resetTo("totalProgress",Dt,i._tTime/i._tDur):i.progress(Dt)),pe=_e=i&&!L?i.totalProgress():P.progress,x&&x(P),_n&&bs(P,_n)}},te,Lt*re,wt-te-Lt*re),Qt&&bs(P,Qt,ue.tween)}}else P.isActive&&Y!==te&&B.restart(!0)}).pause()),l&&(pu[l]=P),h=P.trigger=kn(h||f!==!0&&f),de=h&&h._gsap&&h._gsap.stRevert,de&&(de=de(P)),f=f===!0?h:kn(f),ei(o)&&(o={targets:h,className:o}),f&&(g===!1||g===hi||(g=!g&&f.parentNode&&f.parentNode.style&&di(f.parentNode).display==="flex"?!1:Kt),P.pin=f,Pe=Ue.core.getCache(f),Pe.spacer?Te=Pe.pinState:(T&&(T=kn(T),T&&!T.nodeType&&(T=T.current||T.nativeElement),Pe.spacerIsNative=!!T,T&&(Pe.spacerState=Lo(T))),Pe.spacer=Oe=T||Et.createElement("div"),Oe.classList.add("pin-spacer"),l&&Oe.classList.add("pin-spacer-"+l),Pe.pinState=Te=Lo(f)),n.force3D!==!1&&Ue.set(f,{force3D:!0}),P.spacer=Oe=Pe.spacer,ie=di(f),Xe=ie[g+b.os2],He=Ue.getProperty(f),fe=Ue.quickSetter(f,b.a,tn),_c(f,Oe,ie),k=Lo(f)),G){Mt=es(G)?Ah(G,Rh):Rh,J=Po("scroller-start",l,D,b,Mt,0),Ye=Po("scroller-end",l,D,b,Mt,0,J),We=J["offset"+b.op.d2];var ve=kn(Dr(D,"content")||D);st=this.markerStart=Po("start",l,ve,b,Mt,We,0,v),at=this.markerEnd=Po("end",l,ve,b,Mt,We,0,v),v&&(ge=Ue.quickSetter([st,at],b.a,tn)),!N&&!(Gi.length&&Dr(D,"fixedMarkers")===!0)&&(H_(R?St:D),Ue.set([J,Ye],{force3D:!0}),w=Ue.quickSetter(J,b.a,tn),le=Ue.quickSetter(Ye,b.a,tn))}if(v){var ce=v.vars.onUpdate,xe=v.vars.onUpdateParams;v.eventCallback("onUpdate",function(){P.update(0,0,1),ce&&ce.apply(v,xe||[])})}if(P.previous=function(){return tt[tt.indexOf(P)-1]},P.next=function(){return tt[tt.indexOf(P)+1]},P.revert=function(te,Me){if(!Me)return P.kill(!0);var ne=te!==!1||!P.enabled,Re=Mn;ne!==P.isReverted&&(ne&&(j=Math.max(Se(),P.scroll.rec||0),he=P.progress,Q=i&&i.progress()),st&&[st,at,J,Ye].forEach(function(rt){return rt.style.display=ne?"none":"block"}),ne&&(Mn=P,P.update(ne)),f&&(!E||!P.isActive)&&(ne?q_(f,Oe,Te):_c(f,Oe,di(f),I)),ne||P.update(ne),Mn=Re,P.isReverted=ne)},P.refresh=function(te,Me,ne,Re){if(!((Mn||!P.enabled)&&!Me)){if(f&&te&&vi){cn(r,"scrollEnd",rm);return}!Un&&X&&X(P),Mn=P,ue.tween&&!ne&&(ue.tween.kill(),ue.tween=0),q&&q.pause(),_&&i&&(i.revert({kill:!1}).invalidate(),i.getChildren?i.getChildren(!0,!0,!1).forEach(function(W){return W.vars.immediateRender&&W.render(0,!0,!0)}):i.vars.immediateRender&&i.render(0,!0,!0)),P.isReverted||P.revert(!0,!0),P._subPinOffset=!1;var rt=ae(),Ke=ye(),Lt=v?v.duration():Bi(D,b),qt=re<=.01||!re,Dt=0,wt=Re||0,xt=es(ne)?ne.end:n.end,Qt=n.endTrigger||h,At=es(ne)?ne.start:n.start||(n.start===0||!h?0:f?"0 0":"0 100%"),_n=P.pinnedContainer=n.pinnedContainer&&kn(n.pinnedContainer,P),Zn=h&&Math.max(0,tt.indexOf(P))||0,kt=Zn,Yt,jt,Kn,ys,en,zt,ci,ma,xo,hr,A,z,K;for(G&&es(ne)&&(z=Ue.getProperty(J,b.p),K=Ue.getProperty(Ye,b.p));kt-- >0;)zt=tt[kt],zt.end||zt.refresh(0,1)||(Mn=P),ci=zt.pin,ci&&(ci===h||ci===f||ci===_n)&&!zt.isReverted&&(hr||(hr=[]),hr.unshift(zt),zt.revert(!0,!0)),zt!==tt[kt]&&(Zn--,kt--);for(Tn(At)&&(At=At(P)),At=Eh(At,"start",P),Ie=Dh(At,h,rt,b,Se(),st,J,P,Ke,F,N,Lt,v,P._startClamp&&"_startClamp")||(f?-.001:0),Tn(xt)&&(xt=xt(P)),ei(xt)&&!xt.indexOf("+=")&&(~xt.indexOf(" ")?xt=(ei(At)?At.split(" ")[0]:"")+xt:(Dt=hl(xt.substr(2),rt),xt=ei(At)?At:(v?Ue.utils.mapRange(0,v.duration(),v.scrollTrigger.start,v.scrollTrigger.end,Ie):Ie)+Dt,Qt=h)),xt=Eh(xt,"end",P),ze=Math.max(Ie,Dh(xt||(Qt?"100% 0":Lt),Qt,rt,b,Se()+Dt,at,Ye,P,Ke,F,N,Lt,v,P._endClamp&&"_endClamp"))||-.001,Dt=0,kt=Zn;kt--;)zt=tt[kt]||{},ci=zt.pin,ci&&zt.start-zt._pinPush<=Ie&&!v&&zt.end>0&&(Yt=zt.end-(P._startClamp?Math.max(0,zt.start):zt.start),(ci===h&&zt.start-zt._pinPush<Ie||ci===_n)&&isNaN(At)&&(Dt+=Yt*(1-zt.progress)),ci===f&&(wt+=Yt));if(Ie+=Dt,ze+=Dt,P._startClamp&&(P._startClamp+=Dt),P._endClamp&&!Un&&(P._endClamp=ze||-.001,ze=Math.min(ze,Bi(D,b))),re=ze-Ie||(Ie-=.01)&&.001,qt&&(he=Ue.utils.clamp(0,1,Ue.utils.normalize(Ie,ze,j))),P._pinPush=wt,st&&Dt&&(Yt={},Yt[b.a]="+="+Dt,_n&&(Yt[b.p]="-="+Se()),Ue.set([st,at],Yt)),f&&!(du&&P.end>=Bi(D,b)))Yt=di(f),ys=b===nn,Kn=Se(),et=parseFloat(He(b.a))+wt,!Lt&&ze>1&&(A=(R?Et.scrollingElement||ni:D).style,A={style:A,value:A["overflow"+b.a.toUpperCase()]},R&&di(St)["overflow"+b.a.toUpperCase()]!=="scroll"&&(A.style["overflow"+b.a.toUpperCase()]="scroll")),_c(f,Oe,Yt),k=Lo(f),jt=tr(f,!0),ma=N&&Fr(D,ys?On:nn)(),g?(I=[g+b.os2,re+wt+tn],I.t=Oe,kt=g===Kt?Ul(f,b)+re+wt:0,kt&&(I.push(b.d,kt+tn),Oe.style.flexBasis!=="auto"&&(Oe.style.flexBasis=kt+tn)),Qs(I),_n&&tt.forEach(function(W){W.pin===_n&&W.vars.pinSpacing!==!1&&(W._subPinOffset=!0)}),N&&Se(j)):(kt=Ul(f,b),kt&&Oe.style.flexBasis!=="auto"&&(Oe.style.flexBasis=kt+tn)),N&&(en={top:jt.top+(ys?Kn-Ie:ma)+tn,left:jt.left+(ys?ma:Kn-Ie)+tn,boxSizing:"border-box",position:"fixed"},en[os]=en["max"+la]=Math.ceil(jt.width)+tn,en[ls]=en["max"+Df]=Math.ceil(jt.height)+tn,en[hi]=en[hi+qa]=en[hi+Wa]=en[hi+Ya]=en[hi+Xa]="0",en[Kt]=Yt[Kt],en[Kt+qa]=Yt[Kt+qa],en[Kt+Wa]=Yt[Kt+Wa],en[Kt+Ya]=Yt[Kt+Ya],en[Kt+Xa]=Yt[Kt+Xa],Ge=$_(Te,en,E),Un&&Se(0)),i?(xo=i._initted,hc(1),i.render(i.duration(),!0,!0),Ne=He(b.a)-et+re+wt,V=Math.abs(re-Ne)>1,N&&V&&Ge.splice(Ge.length-2,2),i.render(0,!0,!0),xo||i.invalidate(!0),i.parent||i.totalTime(i.totalTime()),hc(0)):Ne=re,A&&(A.value?A.style["overflow"+b.a.toUpperCase()]=A.value:A.style.removeProperty("overflow-"+b.a));else if(h&&Se()&&!v)for(jt=h.parentNode;jt&&jt!==St;)jt._pinOffset&&(Ie-=jt._pinOffset,ze-=jt._pinOffset),jt=jt.parentNode;hr&&hr.forEach(function(W){return W.revert(!1,!0)}),P.start=Ie,P.end=ze,Ae=qe=Un?j:Se(),!v&&!Un&&!Ir&&(Ae<j&&Se(j),P.scroll.rec=0),P.revert(!1,!0),oe=yn(),B&&(Y=-1,B.restart(!0)),Mn=0,i&&L&&(i._initted||Q)&&i.progress()!==Q&&i.progress(Q||0,!0).render(i.time(),!0,!0),(qt||he!==P.progress||v||_||i&&!i._initted)&&(i&&!L&&(i._initted||he||i.vars.immediateRender!==!1)&&i.totalProgress(v&&Ie<-.001&&!he?Ue.utils.normalize(Ie,ze,0):he,!0),P.progress=qt||(Ae-Ie)/re===he?0:he),f&&g&&(Oe._pinOffset=Math.round(P.progress*Ne)),q&&q.invalidate(),isNaN(z)||(z-=Ue.getProperty(J,b.p),K-=Ue.getProperty(Ye,b.p),Do(J,b,z),Do(st,b,z-(Re||0)),Do(Ye,b,K),Do(at,b,K-(Re||0))),qt&&!Un&&P.update(),u&&!Un&&!yt&&(yt=!0,u(P),yt=!1)}},P.getVelocity=function(){return(Se()-qe)/(yn()-Pa)*1e3||0},P.endAnimation=function(){va(P.callbackAnimation),i&&(q?q.progress(1):i.paused()?L||va(i,P.direction<0,1):va(i,i.reversed()))},P.labelToScroll=function(te){return i&&i.labels&&(Ie||P.refresh()||Ie)+i.labels[te]/i.duration()*re||0},P.getTrailing=function(te){var Me=tt.indexOf(P),ne=P.direction>0?tt.slice(0,Me).reverse():tt.slice(Me+1);return(ei(te)?ne.filter(function(Re){return Re.vars.preventOverlaps===te}):ne).filter(function(Re){return P.direction>0?Re.end<=Ie:Re.start>=ze})},P.update=function(te,Me,ne){if(!(v&&!ne&&!te)){var Re=Un===!0?j:P.scroll(),rt=te?0:(Re-Ie)/re,Ke=rt<0?0:rt>1?1:rt||0,Lt=P.progress,qt,Dt,wt,xt,Qt,At,_n,Zn;if(Me&&(qe=Ae,Ae=v?Se():Re,S&&(_e=pe,pe=i&&!L?i.totalProgress():Ke)),p&&f&&!Mn&&!To&&vi&&(!Ke&&Ie<Re+(Re-qe)/(yn()-Pa)*p?Ke=1e-4:Ke===1&&ze>Re+(Re-qe)/(yn()-Pa)*p&&(Ke=.9999)),Ke!==Lt&&P.enabled){if(qt=P.isActive=!!Ke&&Ke<1,Dt=!!Lt&&Lt<1,At=qt!==Dt,Qt=At||!!Ke!=!!Lt,P.direction=Ke>Lt?1:-1,P.progress=Ke,Qt&&!Mn&&(wt=Ke&&!Lt?0:Ke===1?1:Lt===1?2:3,L&&(xt=!At&&O[wt+1]!=="none"&&O[wt+1]||O[wt],Zn=i&&(xt==="complete"||xt==="reset"||xt in i))),C&&(At||Zn)&&(Zn||d||!i)&&(Tn(C)?C(P):P.getTrailing(C).forEach(function(Kn){return Kn.endAnimation()})),L||(q&&!Mn&&!To?(q._dp._time-q._start!==q._time&&q.render(q._dp._time-q._start),q.resetTo?q.resetTo("totalProgress",Ke,i._tTime/i._tDur):(q.vars.totalProgress=Ke,q.invalidate().restart())):i&&i.totalProgress(Ke,!!(Mn&&(oe||te)))),f){if(te&&g&&(Oe.style[g+b.os2]=Xe),!N)fe(Da(et+Ne*Ke));else if(Qt){if(_n=!te&&Ke>Lt&&ze+1>Re&&Re+1>=Bi(D,b),E)if(!te&&(qt||_n)){var kt=tr(f,!0),Yt=Re-Ie;Ih(f,St,kt.top+(b===nn?Yt:0)+tn,kt.left+(b===nn?0:Yt)+tn)}else Ih(f,Oe);Qs(qt||_n?Ge:k),V&&Ke<1&&qt||fe(et+(Ke===1&&!_n?Ne:0))}}S&&!ue.tween&&!Mn&&!To&&B.restart(!0),o&&(At||y&&Ke&&(Ke<1||!dc))&&so(o.targets).forEach(function(Kn){return Kn.classList[qt||y?"add":"remove"](o.className)}),a&&!L&&!te&&a(P),Qt&&!Mn?(L&&(Zn&&(xt==="complete"?i.pause().totalProgress(1):xt==="reset"?i.restart(!0).pause():xt==="restart"?i.restart(!0):i[xt]()),a&&a(P)),(At||!dc)&&(c&&At&&bs(P,c),H[wt]&&bs(P,H[wt]),y&&(Ke===1?P.kill(!1,1):H[wt]=0),At||(wt=Ke===1?1:3,H[wt]&&bs(P,H[wt]))),M&&!qt&&Math.abs(P.getVelocity())>(Ia(M)?M:2500)&&(va(P.callbackAnimation),q?q.progress(1):va(i,xt==="reverse"?1:!Ke,1))):L&&a&&!Mn&&a(P)}if(le){var jt=v?Re/v.duration()*(v._caScrollDist||0):Re;w(jt+(J._isFlipped?1:0)),le(jt)}ge&&ge(-Re/v.duration()*(v._caScrollDist||0))}},P.enable=function(te,Me){P.enabled||(P.enabled=!0,cn(D,"resize",Na),R||cn(D,"scroll",ws),X&&cn(r,"refreshInit",X),te!==!1&&(P.progress=he=0,Ae=qe=Y=Se()),Me!==!1&&P.refresh())},P.getTween=function(te){return te&&ue?ue.tween:q},P.setPositions=function(te,Me,ne,Re){if(v){var rt=v.scrollTrigger,Ke=v.duration(),Lt=rt.end-rt.start;te=rt.start+Lt*te/Ke,Me=rt.start+Lt*Me/Ke}P.refresh(!1,!1,{start:bh(te,ne&&!!P._startClamp),end:bh(Me,ne&&!!P._endClamp)},Re),P.update()},P.adjustPinSpacing=function(te){if(I&&te){var Me=I.indexOf(b.d)+1;I[Me]=parseFloat(I[Me])+te+tn,I[1]=parseFloat(I[1])+te+tn,Qs(I)}},P.disable=function(te,Me){if(te!==!1&&P.revert(!0,!0),P.enabled&&(P.enabled=P.isActive=!1,Me||q&&q.pause(),j=0,Pe&&(Pe.uncache=1),X&&ln(r,"refreshInit",X),B&&(B.pause(),ue.tween&&ue.tween.kill()&&(ue.tween=0)),!R)){for(var ne=tt.length;ne--;)if(tt[ne].scroller===D&&tt[ne]!==P)return;ln(D,"resize",Na),R||ln(D,"scroll",ws)}},P.kill=function(te,Me){P.disable(te,Me),q&&!Me&&q.kill(),l&&delete pu[l];var ne=tt.indexOf(P);ne>=0&&tt.splice(ne,1),ne===Nn&&pl>0&&Nn--,ne=0,tt.forEach(function(Re){return Re.scroller===P.scroller&&(ne=1)}),ne||Un||Ir||(P.scroll.rec=0),i&&(i.scrollTrigger=null,te&&i.revert({kill:!1}),Me||i.kill()),st&&[st,at,J,Ye].forEach(function(Re){return Re.parentNode&&Re.parentNode.removeChild(Re)}),$a===P&&($a=0),f&&(Pe&&(Pe.uncache=1),ne=0,tt.forEach(function(Re){return Re.pin===f&&ne++}),ne||(Pe.spacer=0)),n.onKill&&n.onKill(P)},tt.push(P),P.enable(!1,!1),de&&de(P),i&&i.add&&!re){var se=P.update;P.update=function(){P.update=se,it.cache++,Ie||ze||P.refresh()},Ue.delayedCall(.01,P.update),re=.01,Ie=ze=0}else P.refresh();f&&X_()},r.register=function(n){return ks||(Ue=n||Qp(),Jp()&&window.document&&r.enable(),ks=La),ks},r.defaults=function(n){if(n)for(var i in n)Co[i]=n[i];return Co},r.disable=function(n,i){La=0,tt.forEach(function(a){return a[i?"kill":"disable"](n)}),ln(nt,"wheel",ws),ln(Et,"scroll",ws),clearInterval(bo),ln(Et,"touchcancel",Ni),ln(St,"touchstart",Ni),Ao(ln,Et,"pointerdown,touchstart,mousedown",Th),Ao(ln,Et,"pointerup,touchend,mouseup",wh),Nl.kill(),wo(ln);for(var s=0;s<it.length;s+=3)Ro(ln,it[s],it[s+1]),Ro(ln,it[s],it[s+2])},r.enable=function(){if(nt=window,Et=document,ni=Et.documentElement,St=Et.body,Ue){if(so=Ue.utils.toArray,Va=Ue.utils.clamp,hu=Ue.core.context||Ni,hc=Ue.core.suppressOverwrites||Ni,Rf=nt.history.scrollRestoration||"auto",mu=nt.pageYOffset||0,Ue.core.globals("ScrollTrigger",r),St){La=1,Js=document.createElement("div"),Js.style.height="100vh",Js.style.position="absolute",lm(),B_(),Xt.register(Ue),r.isTouch=Xt.isTouch,Sr=Xt.isTouch&&/(iPad|iPhone|iPod|Mac)/g.test(navigator.userAgent),fu=Xt.isTouch===1,cn(nt,"wheel",ws),Af=[nt,Et,ni,St],Ue.matchMedia?(r.matchMedia=function(u){var d=Ue.matchMedia(),h;for(h in u)d.add(h,u[h]);return d},Ue.addEventListener("matchMediaInit",function(){am(),Nf()}),Ue.addEventListener("matchMediaRevert",function(){return sm()}),Ue.addEventListener("matchMedia",function(){ns(0,1),ds("matchMedia")}),Ue.matchMedia().add("(orientation: portrait)",function(){return mc(),mc})):console.warn("Requires GSAP 3.11.0 or later"),mc(),cn(Et,"scroll",ws);var n=St.hasAttribute("style"),i=St.style,s=i.borderTopStyle,a=Ue.core.Animation.prototype,o,l;for(a.revert||Object.defineProperty(a,"revert",{value:function(){return this.time(-.01,!0)}}),i.borderTopStyle="solid",o=tr(St),nn.m=Math.round(o.top+nn.sc())||0,On.m=Math.round(o.left+On.sc())||0,s?i.borderTopStyle=s:i.removeProperty("border-top-style"),n||(St.setAttribute("style",""),St.removeAttribute("style")),bo=setInterval(Ch,250),Ue.delayedCall(.5,function(){return To=0}),cn(Et,"touchcancel",Ni),cn(St,"touchstart",Ni),Ao(cn,Et,"pointerdown,touchstart,mousedown",Th),Ao(cn,Et,"pointerup,touchend,mouseup",wh),uu=Ue.utils.checkPrefix("transform"),ml.push(uu),ks=yn(),Nl=Ue.delayedCall(.2,ns).pause(),zs=[Et,"visibilitychange",function(){var u=nt.innerWidth,d=nt.innerHeight;Et.hidden?(Mh=u,yh=d):(Mh!==u||yh!==d)&&Na()},Et,"DOMContentLoaded",ns,nt,"load",ns,nt,"resize",Na],wo(cn),tt.forEach(function(u){return u.enable(0,1)}),l=0;l<it.length;l+=3)Ro(ln,it[l],it[l+1]),Ro(ln,it[l],it[l+2])}else if(Et){var c=function u(){r.enable(),Et.removeEventListener("DOMContentLoaded",u)};Et.addEventListener("DOMContentLoaded",c)}}},r.config=function(n){"limitCallbacks"in n&&(dc=!!n.limitCallbacks);var i=n.syncInterval;i&&clearInterval(bo)||(bo=i)&&setInterval(Ch,i),"ignoreMobileResize"in n&&(fu=r.isTouch===1&&n.ignoreMobileResize),"autoRefreshEvents"in n&&(wo(ln)||wo(cn,n.autoRefreshEvents||"none"),$p=(n.autoRefreshEvents+"").indexOf("resize")===-1)},r.scrollerProxy=function(n,i){var s=kn(n),a=it.indexOf(s),o=fs(s);~a&&it.splice(a,o?6:2),i&&(o?Gi.unshift(nt,i,St,i,ni,i):Gi.unshift(s,i))},r.clearMatchMedia=function(n){tt.forEach(function(i){return i._ctx&&i._ctx.query===n&&i._ctx.kill(!0,!0)})},r.isInViewport=function(n,i,s){var a=(ei(n)?kn(n):n).getBoundingClientRect(),o=a[s?os:ls]*i||0;return s?a.right-o>0&&a.left+o<nt.innerWidth:a.bottom-o>0&&a.top+o<nt.innerHeight},r.positionInViewport=function(n,i,s){ei(n)&&(n=kn(n));var a=n.getBoundingClientRect(),o=a[s?os:ls],l=i==null?o/2:i in Ol?Ol[i]*o:~i.indexOf("%")?parseFloat(i)*o/100:parseFloat(i)||0;return s?(a.left+l)/nt.innerWidth:(a.top+l)/nt.innerHeight},r.killAll=function(n){if(tt.slice(0).forEach(function(s){return s.vars.id!=="ScrollSmoother"&&s.kill()}),n!==!0){var i=hs.killAll||[];hs={},i.forEach(function(s){return s()})}},r}();Qe.version="3.15.1";Qe.saveStyles=function(r){return r?so(r).forEach(function(e){if(e&&e.style){var t=jn.indexOf(e);t>=0&&jn.splice(t,5),jn.push(e,e.style.cssText,e.getBBox&&e.getAttribute("transform"),Ue.core.getCache(e),hu())}}):jn};Qe.revert=function(r,e){return Nf(!r,e)};Qe.create=function(r,e){return new Qe(r,e)};Qe.refresh=function(r){return r?Na(!0):(ks||Qe.register())&&ns(!0)};Qe.update=function(r){return++it.cache&&ar(r===!0?2:0)};Qe.clearScrollMemory=om;Qe.maxScroll=function(r,e){return Bi(r,e?On:nn)};Qe.getScrollFunc=function(r,e){return Fr(kn(r),e?On:nn)};Qe.getById=function(r){return pu[r]};Qe.getAll=function(){return tt.filter(function(r){return r.vars.id!=="ScrollSmoother"})};Qe.isScrolling=function(){return!!vi};Qe.snapDirectional=If;Qe.addEventListener=function(r,e){var t=hs[r]||(hs[r]=[]);~t.indexOf(e)||t.push(e)};Qe.removeEventListener=function(r,e){var t=hs[r],n=t&&t.indexOf(e);n>=0&&t.splice(n,1)};Qe.batch=function(r,e){var t=[],n={},i=e.interval||.016,s=e.batchMax||1e9,a=function(c,u){var d=[],h=[],f=Ue.delayedCall(i,function(){u(d,h),d=[],h=[]}).pause();return function(g){d.length||f.restart(!0),d.push(g.trigger),h.push(g),s<=d.length&&f.progress(1)}},o;for(o in e)n[o]=o.substr(0,2)==="on"&&Tn(e[o])&&o!=="onRefreshInit"?a(o,e[o]):e[o];return Tn(s)&&(s=s(),cn(Qe,"refresh",function(){return s=e.batchMax()})),so(r).forEach(function(l){var c={};for(o in n)c[o]=n[o];c.trigger=l,t.push(Qe.create(c))}),t};var Uh=function(e,t,n,i){return t>i?e(i):t<0&&e(0),n>i?(i-t)/(n-t):n<0?t/(t-n):1},gc=function r(e,t){t===!0?e.style.removeProperty("touch-action"):e.style.touchAction=t===!0?"auto":t?"pan-"+t+(Xt.isTouch?" pinch-zoom":""):"none",e===ni&&r(St,t)},Io={auto:1,scroll:1},K_=function(e){var t=e.event,n=e.target,i=e.axis,s=(t.changedTouches?t.changedTouches[0]:t).target,a=s._gsap||Ue.core.getCache(s),o=yn(),l;if(!a._isScrollT||o-a._isScrollT>2e3){for(;s&&s!==St&&(s.scrollHeight<=s.clientHeight&&s.scrollWidth<=s.clientWidth||!(Io[(l=di(s)).overflowY]||Io[l.overflowX]));)s=s.parentNode;a._isScroll=s&&s!==n&&!fs(s)&&(Io[(l=di(s)).overflowY]||Io[l.overflowX]),a._isScrollT=o}(a._isScroll||i==="x")&&(t.stopPropagation(),t._gsapAllow=!0)},um=function(e,t,n,i){return Xt.create({target:e,capture:!0,debounce:!1,lockAxis:!0,type:t,onWheel:i=i&&K_,onPress:i,onDrag:i,onScroll:i,onEnable:function(){return n&&cn(Et,Xt.eventTypes[0],Fh,!1,!0)},onDisable:function(){return ln(Et,Xt.eventTypes[0],Fh,!0)}})},J_=/(input|label|select|textarea)/i,Oh,Fh=function(e){var t=J_.test(e.target.tagName);(t||Oh)&&(e._gsapAllow=!0,Oh=t)},Q_=function(e){es(e)||(e={}),e.preventDefault=e.isNormalizer=e.allowClicks=!0,e.type||(e.type="wheel,touch"),e.debounce=!!e.debounce,e.id=e.id||"normalizer";var t=e,n=t.normalizeScrollX,i=t.momentum,s=t.allowNestedScroll,a=t.onRelease,o,l,c=kn(e.target)||ni,u=Ue.core.globals().ScrollSmoother,d=u&&u.get(),h=Sr&&(e.content&&kn(e.content)||d&&e.content!==!1&&!d.smooth()&&d.content()),f=Fr(c,nn),g=Fr(c,On),_=1,p=(Xt.isTouch&&nt.visualViewport?nt.visualViewport.scale*nt.visualViewport.width:nt.outerWidth)/nt.innerWidth,m=0,x=Tn(i)?function(){return i(o)}:function(){return i||2.8},y,S,E=um(c,e.type,!0,s),T=function(){return S=!1},v=Ni,M=Ni,C=function(){l=Bi(c,nn),M=Va(Sr?1:0,l),n&&(v=Va(0,Bi(c,On))),y=cs},b=function(){h._gsap.y=Da(parseFloat(h._gsap.y)+f.offset)+"px",h.style.transform="matrix3d(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, "+parseFloat(h._gsap.y)+", 0, 1)",f.offset=f.cacheID=0},L=function(){if(S){requestAnimationFrame(T);var G=Da(o.deltaY/2),F=M(f.v-G);if(h&&F!==f.v+f.offset){f.offset=F-f.v;var P=Da((parseFloat(h&&h._gsap.y)||0)-f.offset);h.style.transform="matrix3d(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, "+P+", 0, 1)",h._gsap.y=P+"px",f.cacheID=it.cache,ar()}return!0}f.offset&&b(),S=!0},D,U,R,N,H=function(){C(),D.isActive()&&D.vars.scrollY>l&&(f()>l?D.progress(1)&&f(l):D.resetTo("scrollY",l))};return h&&Ue.set(h,{y:"+=0"}),e.ignoreCheck=function(O){return Sr&&O.type==="touchmove"&&L()||_>1.05&&O.type!=="touchstart"||o.isGesturing||O.touches&&O.touches.length>1},e.onPress=function(){S=!1;var O=_;_=Da((nt.visualViewport&&nt.visualViewport.scale||1)/p),D.pause(),O!==_&&gc(c,_>1.01?!0:n?!1:"x"),U=g(),R=f(),C(),y=cs},e.onRelease=e.onGestureStart=function(O,G){if(f.offset&&b(),!G)N.restart(!0);else{it.cache++;var F=x(),P,X;n&&(P=g(),X=P+F*.05*-O.velocityX/.227,F*=Uh(g,P,X,Bi(c,On)),D.vars.scrollX=v(X)),P=f(),X=P+F*.05*-O.velocityY/.227,F*=Uh(f,P,X,Bi(c,nn)),D.vars.scrollY=M(X),D.invalidate().duration(F).play(.01),(Sr&&D.vars.scrollY>=l||P>=l-1)&&Ue.to({},{onUpdate:H,duration:F})}a&&a(O)},e.onWheel=function(){D._ts&&D.pause(),yn()-m>1e3&&(y=0,m=yn())},e.onChange=function(O,G,F,P,X){if(cs!==y&&C(),G&&n&&g(v(P[2]===G?U+(O.startX-O.x):g()+G-P[1])),F){f.offset&&b();var ae=X[2]===F,ye=ae?R+O.startY-O.y:f()+F-X[1],Y=M(ye);ae&&ye!==Y&&(R+=Y-ye),f(Y)}(F||G)&&ar()},e.onEnable=function(){gc(c,n?!1:"x"),Qe.addEventListener("refresh",H),cn(nt,"resize",H),f.smooth&&(f.target.style.scrollBehavior="auto",f.smooth=g.smooth=!1),E.enable()},e.onDisable=function(){gc(c,!0),ln(nt,"resize",H),Qe.removeEventListener("refresh",H),E.kill()},e.lockAxis=e.lockAxis!==!1,o=new Xt(e),o.iOS=Sr,Sr&&!f()&&f(1),Sr&&Ue.ticker.add(Ni),N=o._dc,D=Ue.to(o,{ease:"power4",paused:!0,inherit:!1,scrollX:n?"+=0.1":"+=0",scrollY:"+=0.1",modifiers:{scrollY:cm(f,f(),function(){return D.pause()})},onUpdate:ar,onComplete:N.vars.onComplete}),o};Qe.sort=function(r){if(Tn(r))return tt.sort(r);var e=nt.pageYOffset||0;return Qe.getAll().forEach(function(t){return t._sortY=t.trigger?e+t.trigger.getBoundingClientRect().top:t.start+nt.innerHeight}),tt.sort(r||function(t,n){return(t.vars.refreshPriority||0)*-1e6+(t.vars.containerAnimation?1e6:t._sortY)-((n.vars.containerAnimation?1e6:n._sortY)+(n.vars.refreshPriority||0)*-1e6)})};Qe.observe=function(r){return new Xt(r)};Qe.normalizeScroll=function(r){if(typeof r>"u")return In;if(r===!0&&In)return In.enable();if(r===!1){In&&In.kill(),In=r;return}var e=r instanceof Xt?r:Q_(r);return In&&In.target===e.target&&In.kill(),fs(e.target)&&(In=e),e};Qe.core={_getVelocityProp:cu,_inputObserver:um,_scrollers:it,_proxies:Gi,bridge:{ss:function(){vi||ds("scrollStart"),vi=yn()},ref:function(){return Mn}}};Qp()&&Ue.registerPlugin(Qe);var Bh="1.3.30";function fm(r,e,t){return Math.max(r,Math.min(e,t))}function j_(r,e,t){return(1-t)*r+t*e}function eg(r,e,t,n){return j_(r,e,1-Math.exp(-t*n))}function tg(r,e){return(r%e+e)%e}const ng=.05;var ig=class{constructor(){De(this,"isRunning",!1);De(this,"value",0);De(this,"from",0);De(this,"to",0);De(this,"currentTime",0);De(this,"lerp");De(this,"duration");De(this,"easing");De(this,"onUpdate")}advance(r){var t;if(!this.isRunning)return;let e=!1;if(this.duration&&this.easing){this.currentTime+=r;const n=fm(0,this.currentTime/this.duration,1);e=n>=1;const i=e?1:this.easing(n);this.value=this.from+(this.to-this.from)*i}else this.lerp?(this.value=eg(this.value,this.to,this.lerp*60,r),Math.abs(this.to-this.value)<ng&&(this.value=this.to,e=!0)):(this.value=this.to,e=!0);e&&this.stop(),(t=this.onUpdate)==null||t.call(this,this.value,e)}stop(){this.isRunning=!1}fromTo(r,e,{lerp:t,duration:n,easing:i,onStart:s,onUpdate:a}){this.from=this.value=r,this.to=e,this.lerp=t,this.duration=n,this.easing=i,this.currentTime=0,this.isRunning=!0,s==null||s(),this.onUpdate=a}};function rg(r,e){let t;return function(...n){clearTimeout(t),t=setTimeout(()=>{t=void 0,r.apply(this,n)},e)}}var sg=class{constructor(r,e,{autoResize:t=!0,debounce:n=250}={}){De(this,"wrapper");De(this,"content");De(this,"width",0);De(this,"height",0);De(this,"scrollHeight",0);De(this,"scrollWidth",0);De(this,"debouncedResize");De(this,"wrapperResizeObserver");De(this,"contentResizeObserver");De(this,"resize",()=>{this.onWrapperResize(),this.onContentResize()});De(this,"onWrapperResize",()=>{this.wrapper instanceof Window?(this.width=window.innerWidth,this.height=window.innerHeight):(this.width=this.wrapper.clientWidth,this.height=this.wrapper.clientHeight)});De(this,"onContentResize",()=>{this.wrapper instanceof Window?(this.scrollHeight=this.content.scrollHeight,this.scrollWidth=this.content.scrollWidth):(this.scrollHeight=this.wrapper.scrollHeight,this.scrollWidth=this.wrapper.scrollWidth)});this.wrapper=r,this.content=e,t&&(this.debouncedResize=rg(this.resize,n),this.wrapper instanceof Window?window.addEventListener("resize",this.debouncedResize):(this.wrapperResizeObserver=new ResizeObserver(this.debouncedResize),this.wrapperResizeObserver.observe(this.wrapper)),this.contentResizeObserver=new ResizeObserver(this.debouncedResize),this.contentResizeObserver.observe(this.content)),this.resize()}destroy(){var r,e;(r=this.wrapperResizeObserver)==null||r.disconnect(),(e=this.contentResizeObserver)==null||e.disconnect(),this.wrapper===window&&this.debouncedResize&&window.removeEventListener("resize",this.debouncedResize)}get limit(){return{x:this.scrollWidth-this.width,y:this.scrollHeight-this.height}}},hm=class{constructor(){De(this,"events",{})}emit(r,...e){var n;const t=this.events[r]||[];for(let i=0,s=t.length;i<s;i++)(n=t[i])==null||n.call(t,...e)}on(r,e){return this.events[r]?this.events[r].push(e):this.events[r]=[e],()=>{var t;this.events[r]=(t=this.events[r])==null?void 0:t.filter(n=>e!==n)}}off(r,e){var t;this.events[r]=(t=this.events[r])==null?void 0:t.filter(n=>e!==n)}destroy(){this.events={}}};const ag=100/6,pr={passive:!1};function kh(r,e){return r===1?ag:r===2?e:1}var og=class{constructor(r,e={wheelMultiplier:1,touchMultiplier:1}){De(this,"element");De(this,"options");De(this,"touchStart",{x:0,y:0});De(this,"lastDelta",{x:0,y:0});De(this,"window",{width:0,height:0});De(this,"emitter",new hm);De(this,"onTouchStart",r=>{const{clientX:e,clientY:t}=r.targetTouches?r.targetTouches[0]:r;this.touchStart.x=e,this.touchStart.y=t,this.lastDelta={x:0,y:0},this.emitter.emit("scroll",{deltaX:0,deltaY:0,event:r})});De(this,"onTouchMove",r=>{const{clientX:e,clientY:t}=r.targetTouches?r.targetTouches[0]:r,n=-(e-this.touchStart.x)*this.options.touchMultiplier,i=-(t-this.touchStart.y)*this.options.touchMultiplier;this.touchStart.x=e,this.touchStart.y=t,this.lastDelta={x:n,y:i},this.emitter.emit("scroll",{deltaX:n,deltaY:i,event:r})});De(this,"onTouchEnd",r=>{this.emitter.emit("scroll",{deltaX:this.lastDelta.x,deltaY:this.lastDelta.y,event:r})});De(this,"onWheel",r=>{let{deltaX:e,deltaY:t,deltaMode:n}=r;const i=kh(n,this.window.width),s=kh(n,this.window.height);e*=i,t*=s,e*=this.options.wheelMultiplier,t*=this.options.wheelMultiplier,this.emitter.emit("scroll",{deltaX:e,deltaY:t,event:r})});De(this,"onWindowResize",()=>{this.window={width:window.innerWidth,height:window.innerHeight}});this.element=r,this.options=e,window.addEventListener("resize",this.onWindowResize),this.onWindowResize(),this.element.addEventListener("wheel",this.onWheel,pr),this.element.addEventListener("touchstart",this.onTouchStart,pr),this.element.addEventListener("touchmove",this.onTouchMove,pr),this.element.addEventListener("touchend",this.onTouchEnd,pr)}on(r,e){return this.emitter.on(r,e)}destroy(){this.emitter.destroy(),window.removeEventListener("resize",this.onWindowResize),this.element.removeEventListener("wheel",this.onWheel,pr),this.element.removeEventListener("touchstart",this.onTouchStart,pr),this.element.removeEventListener("touchmove",this.onTouchMove,pr),this.element.removeEventListener("touchend",this.onTouchEnd,pr)}};const zh=r=>Math.min(1,1.001-2**(-10*r)),xa=new WeakMap;var lg=class dm{constructor({wrapper:e=window,content:t=document.documentElement,eventsTarget:n=e,smoothWheel:i=!0,syncTouch:s=!1,syncTouchLerp:a=.075,touchInertiaExponent:o=1.7,duration:l,easing:c,lerp:u=.1,infinite:d=!1,orientation:h="vertical",gestureOrientation:f=h==="horizontal"?"both":"vertical",touchMultiplier:g=1,wheelMultiplier:_=1,autoResize:p=!0,prevent:m,virtualScroll:x,overscroll:y=!0,autoRaf:S=!1,anchors:E=!1,autoToggle:T=!1,allowNestedScroll:v=!1,__experimental__naiveDimensions:M=!1,naiveDimensions:C=M,stopInertiaOnNavigate:b=!1,respectReducedMotion:L=!0}={}){De(this,"_isScrolling",!1);De(this,"_isStopped",!1);De(this,"_isLocked",!1);De(this,"_isManuallyLocked",!1);De(this,"_preventNextNativeScrollEvent",!1);De(this,"_resetVelocityTimeout",null);De(this,"_rafId",null);De(this,"_isDraggingSelection",!1);De(this,"nestedInstances",new Set);De(this,"_nestedSweepFrame",0);De(this,"_adopter",null);De(this,"reducedMotionMediaQuery",window.matchMedia("(prefers-reduced-motion: reduce)"));De(this,"isTouching");De(this,"isIos");De(this,"time",0);De(this,"userData",{});De(this,"lastVelocity",0);De(this,"velocity",0);De(this,"direction",0);De(this,"options");De(this,"targetScroll");De(this,"animatedScroll");De(this,"animate",new ig);De(this,"emitter",new hm);De(this,"dimensions");De(this,"virtualScroll");De(this,"onScrollEnd",e=>{e instanceof CustomEvent||(this.isScrolling==="smooth"||this.isScrolling===!1)&&e.stopPropagation()});De(this,"dispatchScrollendEvent",()=>{this.options.wrapper.dispatchEvent(new CustomEvent("scrollend",{bubbles:this.options.wrapper===window,detail:{lenisScrollEnd:!0}}))});De(this,"onTransitionEnd",e=>{var t;(t=e.propertyName)!=null&&t.includes("overflow")&&e.target===this.rootElement&&this.checkOverflow()});De(this,"onClick",e=>{const t=e.composedPath().filter(i=>i instanceof HTMLAnchorElement&&i.href).map(i=>new URL(i.href)),n=new URL(window.location.href);if(this.options.anchors){const i=t.find(s=>n.host===s.host&&n.pathname===s.pathname&&s.hash);if(i){const s=typeof this.options.anchors=="object"&&this.options.anchors?this.options.anchors:void 0,a=decodeURIComponent(i.hash);this.scrollTo(a,s);return}}if(this.options.stopInertiaOnNavigate&&t.some(i=>n.host===i.host&&n.pathname!==i.pathname)){this.internalReset();return}});De(this,"onPointerDown",e=>{e.button===1&&this.internalReset()});De(this,"onVirtualScroll",e=>{if(typeof this.options.virtualScroll=="function"&&this.options.virtualScroll(e)===!1)return;const{deltaX:t,deltaY:n,event:i}=e;if(this.emitter.emit("virtual-scroll",{deltaX:t,deltaY:n,event:i}),i.ctrlKey||i.lenisStopPropagation)return;const s=i.type.includes("touch"),a=i.type.includes("wheel");if(s&&this.isIos&&(i.type==="touchstart"&&(this._isDraggingSelection=this.isTouchOnSelectionHandle(i)),this._isDraggingSelection)){i.type==="touchend"&&(this._isDraggingSelection=!1);return}this.isTouching=i.type==="touchstart"||i.type==="touchmove";const o=t===0&&n===0;if(this.options.syncTouch&&s&&i.type==="touchstart"&&o&&!this.isStopped&&!this.isLocked){this.internalReset();return}const l=this.options.gestureOrientation==="vertical"&&n===0||this.options.gestureOrientation==="horizontal"&&t===0,c=this.options.allowNestedScroll==="smooth";if(o||l&&!c)return;const u=Math.abs(t)>=Math.abs(n)?"horizontal":"vertical";if(this._adopter&&u!==(this.isHorizontal?"horizontal":"vertical"))return;let d=i.composedPath();d=d.slice(0,d.indexOf(this.rootElement));const h=this.options.prevent,f=S=>{var E,T,v,M,C;return typeof h=="function"&&(h==null?void 0:h(S))||((E=S.hasAttribute)==null?void 0:E.call(S,"data-lenis-prevent"))||u==="vertical"&&((T=S.hasAttribute)==null?void 0:T.call(S,"data-lenis-prevent-vertical"))||u==="horizontal"&&((v=S.hasAttribute)==null?void 0:v.call(S,"data-lenis-prevent-horizontal"))||s&&((M=S.hasAttribute)==null?void 0:M.call(S,"data-lenis-prevent-touch"))||a&&((C=S.hasAttribute)==null?void 0:C.call(S,"data-lenis-prevent-wheel"))},g=d.find(S=>S instanceof HTMLElement&&(f(S)||this.options.allowNestedScroll&&this.hasNestedScroll(S,{deltaX:t,deltaY:n})));if(g){c&&(a&&this.options.smoothWheel||s&&this.options.syncTouch)&&!d.slice(d.indexOf(g)).some(S=>S instanceof HTMLElement&&f(S))&&this.isNestedAdoptable(g)&&this.adoptNestedScroller(g,e);return}if(l)return;const _=this.options.syncTouch&&s||this.options.smoothWheel&&a,p=!_&&i.type==="touchmove"&&!i.cancelable;if(this.isStopped||this.isLocked&&!p){i.cancelable&&i.preventDefault();return}if(!_){this.isScrolling="native",this.isLocked=!1,this.animate.stop(),this.settleNativeScrollLater(),i.lenisStopPropagation=!0;return}let m=n;this.options.gestureOrientation==="both"?m=Math.abs(n)>Math.abs(t)?n:t:this.options.gestureOrientation==="horizontal"&&(m=t),(!this.options.overscroll||this.options.infinite||this.options.wrapper!==window&&this.limit>0&&(this.animatedScroll>0&&this.animatedScroll<this.limit||this.animatedScroll===0&&(this._adopter?m:n)>0||this.animatedScroll===this.limit&&(this._adopter?m:n)<0))&&(i.lenisStopPropagation=!0),i.cancelable&&i.preventDefault();const x=s&&this.options.syncTouch,y=s&&i.type==="touchend";y&&(m=Math.sign(m)*Math.abs(this.velocity)**this.options.touchInertiaExponent),this.scrollTo(this.targetScroll+m,{programmatic:!1,...x?{lerp:y?this.options.syncTouchLerp:1}:{lerp:this.options.lerp,duration:this.options.duration,easing:this.options.easing}})});De(this,"onNativeScroll",()=>{if(this._resetVelocityTimeout!==null&&(clearTimeout(this._resetVelocityTimeout),this._resetVelocityTimeout=null),this._preventNextNativeScrollEvent){this._preventNextNativeScrollEvent=!1;return}if(this.isScrolling===!1||this.isScrolling==="native"){const e=this.animatedScroll;this.animatedScroll=this.targetScroll=this.actualScroll,this.lastVelocity=this.velocity,this.velocity=this.animatedScroll-e,this.direction=Math.sign(this.animatedScroll-e),this.isStopped||(this.isScrolling="native"),this.emit(),this.settleNativeScrollLater()}});De(this,"raf",e=>{const t=this.time||e;if(this.time=e,this.animate.advance((e-t)*.001),this.nestedInstances.size>0){for(const n of this.nestedInstances)n.time=t,n.raf(e);++this._nestedSweepFrame>=60&&(this._nestedSweepFrame=0,this.sweepNestedInstances())}this.options.autoRaf&&(this._rafId=this.isAnimating?requestAnimationFrame(this.raf):null)});window.lenisVersion=Bh,window.lenis||(window.lenis={}),window.lenis.version=Bh,h==="horizontal"&&(window.lenis.horizontal=!0),s===!0&&(window.lenis.touch=!0),this.isIos=/(iPad|iPhone|iPod)/g.test(navigator.userAgent),(!e||e===document.documentElement)&&(e=window),typeof l=="number"&&typeof c!="function"?c=zh:typeof c=="function"&&typeof l!="number"&&(l=1),this.options={wrapper:e,content:t,eventsTarget:n,smoothWheel:i,syncTouch:s,syncTouchLerp:a,touchInertiaExponent:o,duration:l,easing:c,lerp:u,infinite:d,gestureOrientation:f,orientation:h,touchMultiplier:g,wheelMultiplier:_,autoResize:p,prevent:m,virtualScroll:x,overscroll:y,autoRaf:S,anchors:E,autoToggle:T,allowNestedScroll:v,naiveDimensions:C,stopInertiaOnNavigate:b,respectReducedMotion:L},this.dimensions=new sg(e,t,{autoResize:p}),this.updateClassName(),this.targetScroll=this.animatedScroll=this.actualScroll,this.options.wrapper.addEventListener("scroll",this.onNativeScroll),this.options.wrapper.addEventListener("scrollend",this.onScrollEnd,{capture:!0}),(this.options.anchors||this.options.stopInertiaOnNavigate)&&this.options.wrapper.addEventListener("click",this.onClick),this.options.wrapper.addEventListener("pointerdown",this.onPointerDown),this.virtualScroll=new og(n,{touchMultiplier:g,wheelMultiplier:_}),this.virtualScroll.on("scroll",this.onVirtualScroll),this.options.autoToggle&&(this.checkOverflow(),this.rootElement.addEventListener("transitionend",this.onTransitionEnd)),xa.set(this.rootElement,this)}static get(e){return xa.get(e)}destroy(){for(const e of this.nestedInstances)e.destroy();this.nestedInstances.clear(),xa.get(this.rootElement)===this&&xa.delete(this.rootElement),this.emitter.destroy(),this._resetVelocityTimeout!==null&&(clearTimeout(this._resetVelocityTimeout),this._resetVelocityTimeout=null),this.options.wrapper.removeEventListener("scroll",this.onNativeScroll),this.options.wrapper.removeEventListener("scrollend",this.onScrollEnd,{capture:!0}),this.options.wrapper.removeEventListener("pointerdown",this.onPointerDown),(this.options.anchors||this.options.stopInertiaOnNavigate)&&this.options.wrapper.removeEventListener("click",this.onClick),this.options.autoToggle&&this.rootElement.removeEventListener("transitionend",this.onTransitionEnd),this.virtualScroll.destroy(),this.dimensions.destroy(),this.cleanUpClassName(),this._rafId&&cancelAnimationFrame(this._rafId)}on(e,t){return this.emitter.on(e,t)}off(e,t){return this.emitter.off(e,t)}get overflow(){const e=this.isHorizontal?"overflow-x":"overflow-y";return getComputedStyle(this.rootElement)[e]}checkOverflow(){["hidden","clip"].includes(this.overflow)?this.internalStop():this.internalStart()}setScroll(e){this.isHorizontal?this.options.wrapper.scrollTo({left:e,behavior:"instant"}):this.options.wrapper.scrollTo({top:e,behavior:"instant"})}isTouchOnSelectionHandle(e){const t=window.getSelection();if(!t||t.isCollapsed||t.rangeCount===0)return!1;const n=e.targetTouches[0]??e.changedTouches[0];if(!n)return!1;const i=t.getRangeAt(0).getClientRects();if(i.length===0)return!1;const s=i[0],a=i[i.length-1],o=40,l=Math.hypot(n.clientX-s.left,n.clientY-s.top)<=o,c=Math.hypot(n.clientX-a.right,n.clientY-a.bottom)<=o;return l||c}resize(){this.sweepNestedInstances(),this.dimensions.resize(),this.animatedScroll=this.targetScroll=this.actualScroll,this.emit()}emit(){this.emitter.emit("scroll",this)}settleNativeScrollLater(){this._resetVelocityTimeout!==null&&clearTimeout(this._resetVelocityTimeout),this._resetVelocityTimeout=setTimeout(()=>{this._resetVelocityTimeout=null,this.isScrolling!=="smooth"&&(this.isScrolling===!1&&this.velocity===0||(this.lastVelocity=this.velocity,this.velocity=0,this.isScrolling=!1,this.emit()))},400)}internalReset(){this.isLocked=!1,this.isScrolling=!1,this.animatedScroll=this.targetScroll=this.actualScroll,this.lastVelocity=this.velocity=0,this.animate.stop()}reset(){this.internalReset(),this.emit()}start(){if(this.isStopped){if(this.options.autoToggle){this.rootElement.style.removeProperty("overflow");return}this.internalStart()}}internalStart(){this.isStopped&&(this.internalReset(),this.isStopped=!1,this.emit())}stop(){if(!this.isStopped){if(this.options.autoToggle){this.rootElement.style.setProperty("overflow","clip");return}this.internalStop()}}internalStop(){this.isStopped||(this.internalReset(),this.isStopped=!0,this.emit())}lock(){this._isManuallyLocked=!0,this.updateClassName()}unlock(){this._isManuallyLocked=!1,this._isLocked=!1,this.updateClassName()}get isAnimating(){if(this.animate.isRunning)return!0;for(const e of this.nestedInstances)if(e.isAnimating)return!0;return!1}startRaf(){if(this._adopter)return this._adopter.startRaf();!this.options.autoRaf||this._rafId!==null||(this._rafId=requestAnimationFrame(e=>{this.time=e-1e3/60,this.raf(e)}))}scrollTo(e,{offset:t=0,immediate:n=!1,lock:i=!1,programmatic:s=!0,lerp:a=s?this.options.lerp:void 0,duration:o=s?this.options.duration:void 0,easing:l=s?this.options.easing:void 0,onStart:c,onComplete:u,force:d=!1,userData:h}={}){if(this.prefersReducedMotion&&(s?n=!0:(a=1,o=void 0,l=void 0)),(this.isStopped||this._isLocked)&&!d)return;let f=e,g=t;if(typeof f=="string"&&["top","left","start","#"].includes(f))f=0;else if(typeof f=="string"&&["bottom","right","end"].includes(f))f=this.limit;else{let _=null;if(typeof f=="string"?(_=f.startsWith("#")?document.getElementById(f.slice(1)):document.querySelector(f),_||(f==="#top"?f=0:console.warn("Lenis: Target not found",f))):f instanceof Element&&(_=f),_){if(this.options.wrapper!==window){const E=this.rootElement.getBoundingClientRect();g-=this.isHorizontal?E.left:E.top}const p=_.getBoundingClientRect(),m=getComputedStyle(_),x=this.isHorizontal?Number.parseFloat(m.scrollMarginLeft):Number.parseFloat(m.scrollMarginTop),y=getComputedStyle(this.rootElement),S=this.isHorizontal?Number.parseFloat(y.scrollPaddingLeft):Number.parseFloat(y.scrollPaddingTop);f=(this.isHorizontal?p.left:p.top)+this.animatedScroll-(Number.isNaN(x)?0:x)-(Number.isNaN(S)?0:S)}}if(typeof f=="number"){if(f+=g,this.options.infinite){if(s){this.targetScroll=this.animatedScroll=this.scroll;const _=f-this.animatedScroll;_>this.limit/2?f-=this.limit:_<-this.limit/2&&(f+=this.limit)}}else f=fm(0,f,this.limit);if(f===this.targetScroll){c==null||c(this),u==null||u(this);return}if(this.userData=h??{},n){this.animatedScroll=this.targetScroll=f,this.setScroll(this.scroll),this.internalReset(),this.preventNextNativeScrollEvent(),this.emit(),u==null||u(this),this.userData={},requestAnimationFrame(()=>{this.dispatchScrollendEvent()});return}s||(this.targetScroll=f),typeof o=="number"&&typeof l!="function"?l=zh:typeof l=="function"&&typeof o!="number"&&(o=1),this.animate.fromTo(this.animatedScroll,f,{duration:o,easing:l,lerp:a,onStart:()=>{i&&(this.isLocked=!0),this.isScrolling="smooth",c==null||c(this)},onUpdate:(_,p)=>{this.isScrolling="smooth",this.lastVelocity=this.velocity,this.velocity=_-this.animatedScroll,this.direction=Math.sign(this.velocity),this.animatedScroll=_,this.setScroll(this.scroll),s&&(this.targetScroll=_),p||this.emit(),p&&(this.internalReset(),this.emit(),u==null||u(this),this.userData={},requestAnimationFrame(()=>{this.dispatchScrollendEvent()}),this.preventNextNativeScrollEvent())}}),this.startRaf()}}preventNextNativeScrollEvent(){this._preventNextNativeScrollEvent=!0,requestAnimationFrame(()=>{this._preventNextNativeScrollEvent=!1})}sweepNestedInstances(){for(const e of this.nestedInstances)e.rootElement.isConnected||(this.nestedInstances.delete(e),e.destroy())}isNestedAdoptable(e){return!(xa.has(e)||e instanceof HTMLInputElement||e instanceof HTMLTextAreaElement||e instanceof HTMLSelectElement||e.isContentEditable)}adoptNestedScroller(e,t){var c;const n=getComputedStyle(e),i=["auto","overlay","scroll"].includes(n.overflowX)&&e.scrollWidth>e.clientWidth,s=["auto","overlay","scroll"].includes(n.overflowY)&&e.scrollHeight>e.clientHeight,a=i&&!s?"horizontal":"vertical",o=(c=window.lenis)==null?void 0:c.horizontal,l=new dm({wrapper:e,content:e.firstElementChild??e,eventsTarget:e,orientation:a,gestureOrientation:a,smoothWheel:this.options.smoothWheel,syncTouch:this.options.syncTouch,syncTouchLerp:this.options.syncTouchLerp,touchInertiaExponent:this.options.touchInertiaExponent,duration:this.options.duration,easing:this.options.easing,lerp:this.options.lerp,touchMultiplier:this.options.touchMultiplier,wheelMultiplier:this.options.wheelMultiplier,autoResize:this.options.autoResize,prevent:this.options.prevent,overscroll:this.options.overscroll,allowNestedScroll:this.options.allowNestedScroll,naiveDimensions:this.options.naiveDimensions,respectReducedMotion:this.options.respectReducedMotion,infinite:!1,anchors:!1,autoToggle:!1,stopInertiaOnNavigate:!1,autoRaf:!1});l._adopter=this,window.lenis&&(window.lenis.horizontal=o),this.nestedInstances.add(l),t.event.type.includes("touch")&&(l.virtualScroll.touchStart.x=this.virtualScroll.touchStart.x,l.virtualScroll.touchStart.y=this.virtualScroll.touchStart.y,l.virtualScroll.lastDelta.x=this.virtualScroll.lastDelta.x,l.virtualScroll.lastDelta.y=this.virtualScroll.lastDelta.y),l.onVirtualScroll(t)}hasNestedScroll(e,{deltaX:t,deltaY:n}){const i=Date.now();e._lenis||(e._lenis={});const s=e._lenis;let a,o,l,c,u,d,h,f,g,_;if(i-(s.time??0)>2e3){s.time=Date.now();const v=window.getComputedStyle(e);if(s.computedStyle=v,a=["auto","overlay","scroll"].includes(v.overflowX),o=["auto","overlay","scroll"].includes(v.overflowY),u=["auto"].includes(v.overscrollBehaviorX),d=["auto"].includes(v.overscrollBehaviorY),s.hasOverflowX=a,s.hasOverflowY=o,!(a||o))return!1;h=e.scrollWidth,f=e.scrollHeight,g=e.clientWidth,_=e.clientHeight,l=h>g,c=f>_,s.isScrollableX=l,s.isScrollableY=c,s.scrollWidth=h,s.scrollHeight=f,s.clientWidth=g,s.clientHeight=_,s.hasOverscrollBehaviorX=u,s.hasOverscrollBehaviorY=d}else l=s.isScrollableX,c=s.isScrollableY,a=s.hasOverflowX,o=s.hasOverflowY,h=s.scrollWidth,f=s.scrollHeight,g=s.clientWidth,_=s.clientHeight,u=s.hasOverscrollBehaviorX,d=s.hasOverscrollBehaviorY;if(!(a&&l||o&&c))return!1;const p=Math.abs(t)>=Math.abs(n)?"horizontal":"vertical";let m,x,y,S,E,T;if(p==="horizontal")m=Math.round(e.scrollLeft),x=h-g,y=t,S=a,E=l,T=u;else if(p==="vertical")m=Math.round(e.scrollTop),x=f-_,y=n,S=o,E=c,T=d;else return!1;return!T&&(m>=x||m<=0)?!0:(y>0?m<x:m>0)&&S&&E}get rootElement(){return this.options.wrapper===window?document.documentElement:this.options.wrapper}get limit(){return this.options.naiveDimensions?this.isHorizontal?this.rootElement.scrollWidth-this.rootElement.clientWidth:this.rootElement.scrollHeight-this.rootElement.clientHeight:this.dimensions.limit[this.isHorizontal?"x":"y"]}get isHorizontal(){return this.options.orientation==="horizontal"}get actualScroll(){const e=this.options.wrapper;return this.isHorizontal?e.scrollX??e.scrollLeft:e.scrollY??e.scrollTop}get scroll(){return this.options.infinite?tg(this.animatedScroll,this.limit):this.animatedScroll}get progress(){return this.limit===0?1:this.scroll/this.limit}get isScrolling(){return this._isScrolling}set isScrolling(e){this._isScrolling!==e&&(this._isScrolling=e,this.updateClassName())}get isStopped(){return this._isStopped}set isStopped(e){this._isStopped!==e&&(this._isStopped=e,this.updateClassName())}get isLocked(){return this._isLocked||this._isManuallyLocked}set isLocked(e){this._isLocked!==e&&(this._isLocked=e,this.updateClassName())}get isSmooth(){return this.isScrolling==="smooth"}get prefersReducedMotion(){return this.options.respectReducedMotion&&this.reducedMotionMediaQuery.matches}get className(){let e="lenis";return this.options.autoToggle&&(e+=" lenis-autoToggle"),this.isStopped&&(e+=" lenis-stopped"),this.isLocked&&(e+=" lenis-locked"),this.isScrolling&&(e+=" lenis-scrolling"),this.isScrolling==="smooth"&&(e+=" lenis-smooth"),e}updateClassName(){this.cleanUpClassName(),this.className.split(" ").forEach(e=>{this.rootElement.classList.add(e)})}cleanUpClassName(){for(const e of Array.from(this.rootElement.classList))(e==="lenis"||e.startsWith("lenis-"))&&this.rootElement.classList.remove(e)}};/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Uf="187",cg=0,Hh=1,ug=2,gl=1,fg=2,Ua=3,ps=0,An=1,nr=2,js=0,Za=1,Gh=2,Vh=3,Wh=4,hg=5,Hs=100,dg=101,pg=102,mg=103,_g=104,gg=200,vg=201,xg=202,Sg=203,pm=204,mm=205,Mg=206,yg=207,Eg=208,bg=209,Tg=210,wg=211,Ag=212,Rg=213,Cg=214,gu=0,vu=1,xu=2,oo=3,Su=4,Mu=5,yu=6,Eu=7,_m=0,Pg=1,Lg=2,or=0,gm=1,vm=2,xm=3,Sm=4,Mm=5,ym=6,Em=7,bm=300,ca=301,lo=302,vc=303,xc=304,co=1e3,rr=1001,bu=1002,pn=1003,Dg=1004,No=1005,Fn=1006,Sc=1007,Rr=1008,mi=1009,Tm=1010,wm=1011,uo=1012,Of=1013,Xi=1014,ki=1015,qi=1016,Ff=1017,Bf=1018,ua=1020,Am=35902,Rm=35899,Cm=1021,Pm=1022,zi=1023,Br=1026,Cr=1027,Lm=1028,kf=1029,ms=1030,zf=1031,Hf=1033,vl=33776,xl=33777,Sl=33778,Ml=33779,Tu=35840,wu=35841,Au=35842,Ru=35843,Cu=36196,Pu=37492,Lu=37496,Du=37488,Iu=37489,Fl=37490,Nu=37491,Uu=37808,Ou=37809,Fu=37810,Bu=37811,ku=37812,zu=37813,Hu=37814,Gu=37815,Vu=37816,Wu=37817,Xu=37818,qu=37819,Yu=37820,$u=37821,Zu=36492,Ku=36494,Ju=36495,Qu=36283,ju=36284,Bl=36285,ef=36286,Ig=3200,Xh=0,Ng=1,yr="",zn="srgb",kl="srgb-linear",zl="linear",bt="srgb",Mc=7680,Ug=519,Og=512,Fg=513,Bg=514,Dm=515,kg=516,zg=517,Im=518,Nm=519,Hg=35044,qh="300 es",Ai=2e3,Hl=2001;function Gg(r){for(let e=r.length-1;e>=0;--e)if(r[e]>=65535)return!0;return!1}function Gl(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function Vg(){const r=Gl("canvas");return r.style.display="block",r}const Yh={};function $h(...r){const e="THREE."+r.shift();console.log(e,...r)}function Um(r){const e=r[0];if(typeof e=="string"&&e.startsWith("TSL:")){const t=r[1];t&&t.isStackTrace?r[0]+=" "+t.getLocation():r[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return r}function $e(...r){r=Um(r);const e="THREE."+r.shift();{const t=r[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...r)}}function mt(...r){r=Um(r);const e="THREE."+r.shift();{const t=r[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...r)}}function yl(...r){const e=r.join(" ");e in Yh||(Yh[e]=!0,$e(...r))}function Wg(r,e,t){return new Promise(function(n,i){function s(){switch(r.clientWaitSync(e,r.SYNC_FLUSH_COMMANDS_BIT,0)){case r.WAIT_FAILED:i();break;case r.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:n()}}setTimeout(s,t)})}const Xg={[gu]:gu,[xu]:yu,[Su]:Su,[oo]:Mu,[vu]:vu,[yu]:xu,[Eu]:Eu,[Mu]:oo};class Ss{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){const n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){const n=this._listeners;if(n===void 0)return;const i=n[e];if(i!==void 0){const s=i.indexOf(t);s!==-1&&i.splice(s,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const n=t[e.type];if(n!==void 0){e.target=this;const i=n.slice(0);for(let s=0,a=i.length;s<a;s++)i[s].call(this,e);e.target=null}}}const xn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],yc=Math.PI/180,tf=180/Math.PI;function po(){const r=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(xn[r&255]+xn[r>>8&255]+xn[r>>16&255]+xn[r>>24&255]+"-"+xn[e&255]+xn[e>>8&255]+"-"+xn[e>>16&15|64]+xn[e>>24&255]+"-"+xn[t&63|128]+xn[t>>8&255]+"-"+xn[t>>16&255]+xn[t>>24&255]+xn[n&255]+xn[n>>8&255]+xn[n>>16&255]+xn[n>>24&255]).toLowerCase()}function ft(r,e,t){return Math.max(e,Math.min(t,r))}function qg(r,e){return(r%e+e)%e}function Ec(r,e,t){return(1-t)*r+t*e}function Yg(r){return Math.pow(2,Math.floor(Math.log(r)/Math.LN2))}function Gf(r){switch(r.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function $g(r,e){if(e.constructor===Float32Array)return r;const t=Gf(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(r/t,-1)}function Zg(r,e){if(e.constructor===Float32Array)return r;const t=Gf(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(r*t)}const Jf=class Jf{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ft(this.x,e.x,t.x),this.y=ft(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ft(this.x,e,t),this.y=ft(this.y,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ft(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(ft(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),i=Math.sin(t),s=this.x-e.x,a=this.y-e.y;return this.x=s*n-a*i+e.x,this.y=s*i+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Jf.prototype.isVector2=!0;let pt=Jf;class da{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,s,a,o){let l=n[i+0],c=n[i+1],u=n[i+2],d=n[i+3],h=s[a+0],f=s[a+1],g=s[a+2],_=s[a+3];if(d!==_||l!==h||c!==f||u!==g){let p=l*h+c*f+u*g+d*_;p<0&&(h=-h,f=-f,g=-g,_=-_,p=-p);let m=1-o;if(p<.9995){const x=Math.acos(p),y=Math.sin(x);m=Math.sin(m*x)/y,o=Math.sin(o*x)/y,l=l*m+h*o,c=c*m+f*o,u=u*m+g*o,d=d*m+_*o}else{l=l*m+h*o,c=c*m+f*o,u=u*m+g*o,d=d*m+_*o;const x=1/Math.sqrt(l*l+c*c+u*u+d*d);l*=x,c*=x,u*=x,d*=x}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,i,s,a){const o=n[i],l=n[i+1],c=n[i+2],u=n[i+3],d=s[a],h=s[a+1],f=s[a+2],g=s[a+3];return e[t]=o*g+u*d+l*f-c*h,e[t+1]=l*g+u*h+c*d-o*f,e[t+2]=c*g+u*f+o*h-l*d,e[t+3]=u*g-o*d-l*h-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,i=e._y,s=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),u=o(i/2),d=o(s/2),h=l(n/2),f=l(i/2),g=l(s/2);switch(a){case"XYZ":this._x=h*u*d+c*f*g,this._y=c*f*d-h*u*g,this._z=c*u*g+h*f*d,this._w=c*u*d-h*f*g;break;case"YXZ":this._x=h*u*d+c*f*g,this._y=c*f*d-h*u*g,this._z=c*u*g-h*f*d,this._w=c*u*d+h*f*g;break;case"ZXY":this._x=h*u*d-c*f*g,this._y=c*f*d+h*u*g,this._z=c*u*g+h*f*d,this._w=c*u*d-h*f*g;break;case"ZYX":this._x=h*u*d-c*f*g,this._y=c*f*d+h*u*g,this._z=c*u*g-h*f*d,this._w=c*u*d+h*f*g;break;case"YZX":this._x=h*u*d+c*f*g,this._y=c*f*d+h*u*g,this._z=c*u*g-h*f*d,this._w=c*u*d-h*f*g;break;case"XZY":this._x=h*u*d-c*f*g,this._y=c*f*d-h*u*g,this._z=c*u*g+h*f*d,this._w=c*u*d+h*f*g;break;default:$e("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],i=t[4],s=t[8],a=t[1],o=t[5],l=t[9],c=t[2],u=t[6],d=t[10],h=n+o+d;if(h>0){const f=.5/Math.sqrt(h+1);this._w=.25/f,this._x=(u-l)*f,this._y=(s-c)*f,this._z=(a-i)*f}else if(n>o&&n>d){const f=2*Math.sqrt(1+n-o-d);this._w=(u-l)/f,this._x=.25*f,this._y=(i+a)/f,this._z=(s+c)/f}else if(o>d){const f=2*Math.sqrt(1+o-n-d);this._w=(s-c)/f,this._x=(i+a)/f,this._y=.25*f,this._z=(l+u)/f}else{const f=2*Math.sqrt(1+d-n-o);this._w=(a-i)/f,this._x=(s+c)/f,this._y=(l+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ft(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,i=e._y,s=e._z,a=e._w,o=t._x,l=t._y,c=t._z,u=t._w;return this._x=n*u+a*o+i*c-s*l,this._y=i*u+a*l+s*o-n*c,this._z=s*u+a*c+n*l-i*o,this._w=a*u-n*o-i*l-s*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,i=e._y,s=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,i=-i,s=-s,a=-a,o=-o);let l=1-t;if(o<.9995){const c=Math.acos(o),u=Math.sin(c);l=Math.sin(l*c)/u,t=Math.sin(t*c)/u,this._x=this._x*l+n*t,this._y=this._y*l+i*t,this._z=this._z*l+s*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+i*t,this._z=this._z*l+s*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const Qf=class Qf{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Zh.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Zh.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*i,this.y=s[1]*t+s[4]*n+s[7]*i,this.z=s[2]*t+s[5]*n+s[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,i=this.z,s=e.elements,a=1/(s[3]*t+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*i+s[12])*a,this.y=(s[1]*t+s[5]*n+s[9]*i+s[13])*a,this.z=(s[2]*t+s[6]*n+s[10]*i+s[14])*a,this}applyQuaternion(e){const t=this.x,n=this.y,i=this.z,s=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*i-o*n),u=2*(o*t-s*i),d=2*(s*n-a*t);return this.x=t+l*c+a*d-o*u,this.y=n+l*u+o*c-s*d,this.z=i+l*d+s*u-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*i,this.y=s[1]*t+s[5]*n+s[9]*i,this.z=s[2]*t+s[6]*n+s[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ft(this.x,e.x,t.x),this.y=ft(this.y,e.y,t.y),this.z=ft(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ft(this.x,e,t),this.y=ft(this.y,e,t),this.z=ft(this.z,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ft(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,i=e.y,s=e.z,a=t.x,o=t.y,l=t.z;return this.x=i*l-s*o,this.y=s*a-n*l,this.z=n*o-i*a,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return bc.copy(this).projectOnVector(e),this.sub(bc)}reflect(e){return this.sub(bc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(ft(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Qf.prototype.isVector3=!0;let Z=Qf;const bc=new Z,Zh=new da,jf=class jf{constructor(e,t,n,i,s,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,s,a,o,l,c)}set(e,t,n,i,s,a,o,l,c){const u=this.elements;return u[0]=e,u[1]=i,u[2]=o,u[3]=t,u[4]=s,u[5]=l,u[6]=n,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,i=t.elements,s=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],u=n[4],d=n[7],h=n[2],f=n[5],g=n[8],_=i[0],p=i[3],m=i[6],x=i[1],y=i[4],S=i[7],E=i[2],T=i[5],v=i[8];return s[0]=a*_+o*x+l*E,s[3]=a*p+o*y+l*T,s[6]=a*m+o*S+l*v,s[1]=c*_+u*x+d*E,s[4]=c*p+u*y+d*T,s[7]=c*m+u*S+d*v,s[2]=h*_+f*x+g*E,s[5]=h*p+f*y+g*T,s[8]=h*m+f*S+g*v,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8];return t*a*u-t*o*c-n*s*u+n*o*l+i*s*c-i*a*l}invert(){const e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],d=u*a-o*c,h=o*l-u*s,f=c*s-a*l,g=t*d+n*h+i*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/g;return e[0]=d*_,e[1]=(i*c-u*n)*_,e[2]=(o*n-i*a)*_,e[3]=h*_,e[4]=(u*t-i*l)*_,e[5]=(i*s-o*t)*_,e[6]=f*_,e[7]=(n*l-c*t)*_,e[8]=(a*t-n*s)*_,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,s,a,o){const l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-i*c,i*l,-i*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return yl("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Tc.makeScale(e,t)),this}rotate(e){return yl("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Tc.makeRotation(-e)),this}translate(e,t){return yl("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Tc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};jf.prototype.isMatrix3=!0;let Ze=jf;const Tc=new Ze,Kh=new Ze().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Jh=new Ze().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Kg(){const r={enabled:!0,workingColorSpace:kl,spaces:{},convert:function(i,s,a){return this.enabled===!1||s===a||!s||!a||(this.spaces[s].transfer===bt&&(i.r=lr(i.r),i.g=lr(i.g),i.b=lr(i.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(i.applyMatrix3(this.spaces[s].toXYZ),i.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===bt&&(i.r=ea(i.r),i.g=ea(i.g),i.b=ea(i.b))),i},workingToColorSpace:function(i,s){return this.convert(i,this.workingColorSpace,s)},colorSpaceToWorking:function(i,s){return this.convert(i,s,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===yr?zl:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,s=this.workingColorSpace){return i.fromArray(this.spaces[s].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,s,a){return i.copy(this.spaces[a].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return r.define({[kl]:{primaries:e,whitePoint:n,transfer:zl,toXYZ:Kh,fromXYZ:Jh,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:zn},outputColorSpaceConfig:{drawingBufferColorSpace:zn}},[zn]:{primaries:e,whitePoint:n,transfer:bt,toXYZ:Kh,fromXYZ:Jh,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:zn}}}),r}const ut=Kg();function lr(r){return r<.04045?r*.0773993808:Math.pow(r*.9478672986+.0521327014,2.4)}function ea(r){return r<.0031308?r*12.92:1.055*Math.pow(r,.41666)-.055}let As;class Jg{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{As===void 0&&(As=Gl("canvas")),As.width=e.width,As.height=e.height;const i=As.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),n=As}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Gl("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const i=n.getImageData(0,0,e.width,e.height),s=i.data;for(let a=0;a<s.length;a++)s[a]=lr(s[a]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(lr(t[n]/255)*255):t[n]=lr(t[n]);return{data:t,width:e.width,height:e.height}}else return $e("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Qg=0;class Vf{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Qg++}),this.uuid=po(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let a=0,o=i.length;a<o;a++)i[a].isDataTexture?s.push(wc(i[a].image)):s.push(wc(i[a]))}else s=wc(i);n.url=s}return t||(e.images[this.uuid]=n),n}}function wc(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?Jg.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:($e("Texture: Unable to serialize Texture."),{})}let jg=0;const Ac=new Z;class Rn extends Ss{constructor(e=Rn.DEFAULT_IMAGE,t=Rn.DEFAULT_MAPPING,n=rr,i=rr,s=Fn,a=Rr,o=zi,l=mi,c=Rn.DEFAULT_ANISOTROPY,u=yr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:jg++}),this.uuid=po(),this.name="",this.source=new Vf(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new pt(0,0),this.repeat=new pt(1,1),this.center=new pt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ze,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Ac).x}get height(){return this.source.getSize(Ac).y}get depth(){return this.source.getSize(Ac).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const n=e[t];if(n===void 0){$e(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const i=this[t];if(i===void 0){$e(`Texture.setValues(): property '${t}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==bm)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case co:e.x=e.x-Math.floor(e.x);break;case rr:e.x=e.x<0?0:1;break;case bu:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case co:e.y=e.y-Math.floor(e.y);break;case rr:e.y=e.y<0?0:1;break;case bu:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Rn.DEFAULT_IMAGE=null;Rn.DEFAULT_MAPPING=bm;Rn.DEFAULT_ANISOTROPY=1;const eh=class eh{constructor(e=0,t=0,n=0,i=1){this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,i=this.z,s=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*i+a[12]*s,this.y=a[1]*t+a[5]*n+a[9]*i+a[13]*s,this.z=a[2]*t+a[6]*n+a[10]*i+a[14]*s,this.w=a[3]*t+a[7]*n+a[11]*i+a[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,s;const l=e.elements,c=l[0],u=l[4],d=l[8],h=l[1],f=l[5],g=l[9],_=l[2],p=l[6],m=l[10];if(Math.abs(u-h)<.01&&Math.abs(d-_)<.01&&Math.abs(g-p)<.01){if(Math.abs(u+h)<.1&&Math.abs(d+_)<.1&&Math.abs(g+p)<.1&&Math.abs(c+f+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const y=(c+1)/2,S=(f+1)/2,E=(m+1)/2,T=(u+h)/4,v=(d+_)/4,M=(g+p)/4;return y>S&&y>E?y<.01?(n=0,i=.707106781,s=.707106781):(n=Math.sqrt(y),i=T/n,s=v/n):S>E?S<.01?(n=.707106781,i=0,s=.707106781):(i=Math.sqrt(S),n=T/i,s=M/i):E<.01?(n=.707106781,i=.707106781,s=0):(s=Math.sqrt(E),n=v/s,i=M/s),this.set(n,i,s,t),this}let x=Math.sqrt((p-g)*(p-g)+(d-_)*(d-_)+(h-u)*(h-u));return Math.abs(x)<.001&&(x=1),this.x=(p-g)/x,this.y=(d-_)/x,this.z=(h-u)/x,this.w=Math.acos((c+f+m-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ft(this.x,e.x,t.x),this.y=ft(this.y,e.y,t.y),this.z=ft(this.z,e.z,t.z),this.w=ft(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ft(this.x,e,t),this.y=ft(this.y,e,t),this.z=ft(this.z,e,t),this.w=ft(this.w,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ft(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};eh.prototype.isVector4=!0;let Gt=eh;class ev extends Ss{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Fn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Gt(0,0,e,t),this.scissorTest=!1,this.viewport=new Gt(0,0,e,t),this.textures=[];const i=n.count;for(let s=0;s<i;s++)this.textures[s]=new Rn({width:e,height:t,depth:n.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){const t={minFilter:Fn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,s=this.textures.length;i<s;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n,this.textures[i].isData3DTexture!==!0&&(this.textures[i].isArrayTexture=this.textures[i].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const i=Object.assign({},e.textures[t].image);this.textures[t].source=new Vf(i)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Vi extends ev{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class Om extends Rn{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=pn,this.minFilter=pn,this.wrapR=rr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class tv extends Rn{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=pn,this.minFilter=pn,this.wrapR=rr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}const Yl=class Yl{constructor(e,t,n,i,s,a,o,l,c,u,d,h,f,g,_,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,s,a,o,l,c,u,d,h,f,g,_,p)}set(e,t,n,i,s,a,o,l,c,u,d,h,f,g,_,p){const m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=i,m[1]=s,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=u,m[10]=d,m[14]=h,m[3]=f,m[7]=g,m[11]=_,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Yl().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const t=this.elements,n=e.elements,i=1/Rs.setFromMatrixColumn(e,0).length(),s=1/Rs.setFromMatrixColumn(e,1).length(),a=1/Rs.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,i=e.y,s=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(i),c=Math.sin(i),u=Math.cos(s),d=Math.sin(s);if(e.order==="XYZ"){const h=a*u,f=a*d,g=o*u,_=o*d;t[0]=l*u,t[4]=-l*d,t[8]=c,t[1]=f+g*c,t[5]=h-_*c,t[9]=-o*l,t[2]=_-h*c,t[6]=g+f*c,t[10]=a*l}else if(e.order==="YXZ"){const h=l*u,f=l*d,g=c*u,_=c*d;t[0]=h+_*o,t[4]=g*o-f,t[8]=a*c,t[1]=a*d,t[5]=a*u,t[9]=-o,t[2]=f*o-g,t[6]=_+h*o,t[10]=a*l}else if(e.order==="ZXY"){const h=l*u,f=l*d,g=c*u,_=c*d;t[0]=h-_*o,t[4]=-a*d,t[8]=g+f*o,t[1]=f+g*o,t[5]=a*u,t[9]=_-h*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){const h=a*u,f=a*d,g=o*u,_=o*d;t[0]=l*u,t[4]=g*c-f,t[8]=h*c+_,t[1]=l*d,t[5]=_*c+h,t[9]=f*c-g,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){const h=a*l,f=a*c,g=o*l,_=o*c;t[0]=l*u,t[4]=_-h*d,t[8]=g*d+f,t[1]=d,t[5]=a*u,t[9]=-o*u,t[2]=-c*u,t[6]=f*d+g,t[10]=h-_*d}else if(e.order==="XZY"){const h=a*l,f=a*c,g=o*l,_=o*c;t[0]=l*u,t[4]=-d,t[8]=c*u,t[1]=h*d+_,t[5]=a*u,t[9]=f*d-g,t[2]=g*d-f,t[6]=o*u,t[10]=_*d+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(nv,e,iv)}lookAt(e,t,n){const i=this.elements;return Jn.subVectors(e,t),Jn.lengthSq()===0&&(Jn.z=1),Jn.normalize(),mr.crossVectors(n,Jn),mr.lengthSq()===0&&(Math.abs(n.z)===1?Jn.x+=1e-4:Jn.z+=1e-4,Jn.normalize(),mr.crossVectors(n,Jn)),mr.normalize(),Uo.crossVectors(Jn,mr),i[0]=mr.x,i[4]=Uo.x,i[8]=Jn.x,i[1]=mr.y,i[5]=Uo.y,i[9]=Jn.y,i[2]=mr.z,i[6]=Uo.z,i[10]=Jn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,i=t.elements,s=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],u=n[1],d=n[5],h=n[9],f=n[13],g=n[2],_=n[6],p=n[10],m=n[14],x=n[3],y=n[7],S=n[11],E=n[15],T=i[0],v=i[4],M=i[8],C=i[12],b=i[1],L=i[5],D=i[9],U=i[13],R=i[2],N=i[6],H=i[10],O=i[14],G=i[3],F=i[7],P=i[11],X=i[15];return s[0]=a*T+o*b+l*R+c*G,s[4]=a*v+o*L+l*N+c*F,s[8]=a*M+o*D+l*H+c*P,s[12]=a*C+o*U+l*O+c*X,s[1]=u*T+d*b+h*R+f*G,s[5]=u*v+d*L+h*N+f*F,s[9]=u*M+d*D+h*H+f*P,s[13]=u*C+d*U+h*O+f*X,s[2]=g*T+_*b+p*R+m*G,s[6]=g*v+_*L+p*N+m*F,s[10]=g*M+_*D+p*H+m*P,s[14]=g*C+_*U+p*O+m*X,s[3]=x*T+y*b+S*R+E*G,s[7]=x*v+y*L+S*N+E*F,s[11]=x*M+y*D+S*H+E*P,s[15]=x*C+y*U+S*O+E*X,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],i=e[8],s=e[12],a=e[1],o=e[5],l=e[9],c=e[13],u=e[2],d=e[6],h=e[10],f=e[14],g=e[3],_=e[7],p=e[11],m=e[15],x=l*f-c*h,y=o*f-c*d,S=o*h-l*d,E=a*f-c*u,T=a*h-l*u,v=a*d-o*u;return t*(_*x-p*y+m*S)-n*(g*x-p*E+m*T)+i*(g*y-_*E+m*v)-s*(g*S-_*T+p*v)}determinantAffine(){const e=this.elements,t=e[0],n=e[4],i=e[8],s=e[1],a=e[5],o=e[9],l=e[2],c=e[6],u=e[10];return t*(a*u-o*c)-n*(s*u-o*l)+i*(s*c-a*l)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],d=e[9],h=e[10],f=e[11],g=e[12],_=e[13],p=e[14],m=e[15],x=t*o-n*a,y=t*l-i*a,S=t*c-s*a,E=n*l-i*o,T=n*c-s*o,v=i*c-s*l,M=u*_-d*g,C=u*p-h*g,b=u*m-f*g,L=d*p-h*_,D=d*m-f*_,U=h*m-f*p,R=x*U-y*D+S*L+E*b-T*C+v*M;if(R===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const N=1/R;return e[0]=(o*U-l*D+c*L)*N,e[1]=(i*D-n*U-s*L)*N,e[2]=(_*v-p*T+m*E)*N,e[3]=(h*T-d*v-f*E)*N,e[4]=(l*b-a*U-c*C)*N,e[5]=(t*U-i*b+s*C)*N,e[6]=(p*S-g*v-m*y)*N,e[7]=(u*v-h*S+f*y)*N,e[8]=(a*D-o*b+c*M)*N,e[9]=(n*b-t*D-s*M)*N,e[10]=(g*T-_*S+m*x)*N,e[11]=(d*S-u*T-f*x)*N,e[12]=(o*C-a*L-l*M)*N,e[13]=(t*L-n*C+i*M)*N,e[14]=(_*y-g*E-p*x)*N,e[15]=(u*E-d*y+h*x)*N,this}scale(e){const t=this.elements,n=e.x,i=e.y,s=e.z;return t[0]*=n,t[4]*=i,t[8]*=s,t[1]*=n,t[5]*=i,t[9]*=s,t[2]*=n,t[6]*=i,t[10]*=s,t[3]*=n,t[7]*=i,t[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),i=Math.sin(t),s=1-n,a=e.x,o=e.y,l=e.z,c=s*a,u=s*o;return this.set(c*a+n,c*o-i*l,c*l+i*o,0,c*o+i*l,u*o+n,u*l-i*a,0,c*l-i*o,u*l+i*a,s*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,s,a){return this.set(1,n,s,0,e,1,a,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){const i=this.elements,s=t._x,a=t._y,o=t._z,l=t._w,c=s+s,u=a+a,d=o+o,h=s*c,f=s*u,g=s*d,_=a*u,p=a*d,m=o*d,x=l*c,y=l*u,S=l*d,E=n.x,T=n.y,v=n.z;return i[0]=(1-(_+m))*E,i[1]=(f+S)*E,i[2]=(g-y)*E,i[3]=0,i[4]=(f-S)*T,i[5]=(1-(h+m))*T,i[6]=(p+x)*T,i[7]=0,i[8]=(g+y)*v,i[9]=(p-x)*v,i[10]=(1-(h+_))*v,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){const i=this.elements;e.x=i[12],e.y=i[13],e.z=i[14];const s=this.determinantAffine();if(s===0)return n.set(1,1,1),t.identity(),this;let a=Rs.set(i[0],i[1],i[2]).length();const o=Rs.set(i[4],i[5],i[6]).length(),l=Rs.set(i[8],i[9],i[10]).length();s<0&&(a=-a),Mi.copy(this);const c=1/a,u=1/o,d=1/l;return Mi.elements[0]*=c,Mi.elements[1]*=c,Mi.elements[2]*=c,Mi.elements[4]*=u,Mi.elements[5]*=u,Mi.elements[6]*=u,Mi.elements[8]*=d,Mi.elements[9]*=d,Mi.elements[10]*=d,t.setFromRotationMatrix(Mi),n.x=a,n.y=o,n.z=l,this}makePerspective(e,t,n,i,s,a,o=Ai,l=!1){const c=this.elements,u=2*s/(t-e),d=2*s/(n-i),h=(t+e)/(t-e),f=(n+i)/(n-i);let g,_;if(l)g=s/(a-s),_=a*s/(a-s);else if(o===Ai)g=-(a+s)/(a-s),_=-2*a*s/(a-s);else if(o===Hl)g=-a/(a-s),_=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=d,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,i,s,a,o=Ai,l=!1){const c=this.elements,u=2/(t-e),d=2/(n-i),h=-(t+e)/(t-e),f=-(n+i)/(n-i);let g,_;if(l)g=1/(a-s),_=a/(a-s);else if(o===Ai)g=-2/(a-s),_=-(a+s)/(a-s);else if(o===Hl)g=-1/(a-s),_=-s/(a-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=0,c[12]=h,c[1]=0,c[5]=d,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=g,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};Yl.prototype.isMatrix4=!0;let Bt=Yl;const Rs=new Z,Mi=new Bt,nv=new Z(0,0,0),iv=new Z(1,1,1),mr=new Z,Uo=new Z,Jn=new Z,Qh=new Bt,jh=new da;class _s{constructor(e=0,t=0,n=0,i=_s.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const i=e.elements,s=i[0],a=i[4],o=i[8],l=i[1],c=i[5],u=i[9],d=i[2],h=i[6],f=i[10];switch(t){case"XYZ":this._y=Math.asin(ft(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ft(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,s),this._z=0);break;case"ZXY":this._x=Math.asin(ft(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-ft(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(h,f),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(ft(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-d,s)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-ft(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-u,f),this._y=0);break;default:$e("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Qh.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Qh,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return jh.setFromEuler(this),this.setFromQuaternion(jh,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}_s.DEFAULT_ORDER="XYZ";class Wf{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let rv=0;const ed=new Z,Cs=new da,$i=new Bt,Oo=new Z,Sa=new Z,sv=new Z,av=new da,td=new Z(1,0,0),nd=new Z(0,1,0),id=new Z(0,0,1),rd={type:"added"},ov={type:"removed"},Ps={type:"childadded",child:null},Rc={type:"childremoved",child:null};class Yn extends Ss{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:rv++}),this.uuid=po(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Yn.DEFAULT_UP.clone();const e=new Z,t=new _s,n=new da,i=new Z(1,1,1);function s(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Bt},normalMatrix:{value:new Ze}}),this.matrix=new Bt,this.matrixWorld=new Bt,this.matrixAutoUpdate=Yn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Yn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Wf,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Cs.setFromAxisAngle(e,t),this.quaternion.multiply(Cs),this}rotateOnWorldAxis(e,t){return Cs.setFromAxisAngle(e,t),this.quaternion.premultiply(Cs),this}rotateX(e){return this.rotateOnAxis(td,e)}rotateY(e){return this.rotateOnAxis(nd,e)}rotateZ(e){return this.rotateOnAxis(id,e)}translateOnAxis(e,t){return ed.copy(e).applyQuaternion(this.quaternion),this.position.add(ed.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(td,e)}translateY(e){return this.translateOnAxis(nd,e)}translateZ(e){return this.translateOnAxis(id,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4($i.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Oo.copy(e):Oo.set(e,t,n);const i=this.parent;this.updateWorldMatrix(!0,!1),Sa.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?$i.lookAt(Sa,Oo,this.up):$i.lookAt(Oo,Sa,this.up),this.quaternion.setFromRotationMatrix($i),i&&($i.extractRotation(i.matrixWorld),Cs.setFromRotationMatrix($i),this.quaternion.premultiply(Cs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(mt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(rd),Ps.child=e,this.dispatchEvent(Ps),Ps.child=null):mt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(ov),Rc.child=e,this.dispatchEvent(Rc),Rc.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),$i.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),$i.multiply(e.parent.matrixWorld)),e.applyMatrix4($i),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(rd),Ps.child=e,this.dispatchEvent(Ps),Ps.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){const a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const i=this.children;for(let s=0,a=i.length;s<a;s++)i[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Sa,e,sv),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Sa,av,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const t=e.x,n=e.y,i=e.z,s=this.matrix.elements;s[12]+=t-s[0]*t-s[4]*n-s[8]*i,s[13]+=n-s[1]*t-s[5]*n-s[9]*i,s[14]+=i-s[2]*t-s[6]*n-s[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){const i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){const s=this.children;for(let a=0,o=s.length;a<o;a++)s[a].updateWorldMatrix(!1,!0,n)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null&&(i.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(i.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(o=>({...o})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){const d=l[c];s(e.shapes,d)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(s(e.materials,this.material[l]));i.material=o}else i.material=s(e.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];i.animations.push(s(e.animations,l))}}if(t){const o=a(e.geometries),l=a(e.materials),c=a(e.textures),u=a(e.images),d=a(e.shapes),h=a(e.skeletons),f=a(e.animations),g=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),d.length>0&&(n.shapes=d),h.length>0&&(n.skeletons=h),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=i,n;function a(o){const l=[];for(const c in o){const u=o[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const i=e.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}Yn.DEFAULT_UP=new Z(0,1,0);Yn.DEFAULT_MATRIX_AUTO_UPDATE=!0;Yn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class Xs extends Yn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const lv={type:"move"};class Cc{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Xs,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Xs,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new Z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new Z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Xs,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new Z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new Z,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,s=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(const _ of e.hand.values()){const p=t.getJointPose(_,n),m=this._getHandJoint(c,_);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}const u=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],h=u.position.distanceTo(d.position),f=.02,g=.005;c.inputState.pinching&&h>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&h<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&s!==null&&(i=s),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(lv)))}return o!==null&&(o.visible=i!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new Xs;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}const Fm={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},_r={h:0,s:0,l:0},Fo={h:0,s:0,l:0};function Pc(r,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?r+(e-r)*6*t:t<1/2?e:t<2/3?r+(e-r)*6*(2/3-t):r}class vt{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=zn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ut.colorSpaceToWorking(this,t),this}setRGB(e,t,n,i=ut.workingColorSpace){return this.r=e,this.g=t,this.b=n,ut.colorSpaceToWorking(this,i),this}setHSL(e,t,n,i=ut.workingColorSpace){if(e=qg(e,1),t=ft(t,0,1),n=ft(n,0,1),t===0)this.r=this.g=this.b=n;else{const s=n<=.5?n*(1+t):n+t-n*t,a=2*n-s;this.r=Pc(a,s,e+1/3),this.g=Pc(a,s,e),this.b=Pc(a,s,e-1/3)}return ut.colorSpaceToWorking(this,i),this}setStyle(e,t=zn){function n(s){s!==void 0&&parseFloat(s)<1&&$e("Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let s;const a=i[1],o=i[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,t);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:$e("Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){const s=i[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(s,16),t);$e("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=zn){const n=Fm[e.toLowerCase()];return n!==void 0?this.setHex(n,t):$e("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=lr(e.r),this.g=lr(e.g),this.b=lr(e.b),this}copyLinearToSRGB(e){return this.r=ea(e.r),this.g=ea(e.g),this.b=ea(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=zn){return ut.workingToColorSpace(Sn.copy(this),e),Math.round(ft(Sn.r*255,0,255))*65536+Math.round(ft(Sn.g*255,0,255))*256+Math.round(ft(Sn.b*255,0,255))}getHexString(e=zn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ut.workingColorSpace){ut.workingToColorSpace(Sn.copy(this),t);const n=Sn.r,i=Sn.g,s=Sn.b,a=Math.max(n,i,s),o=Math.min(n,i,s);let l,c;const u=(o+a)/2;if(o===a)l=0,c=0;else{const d=a-o;switch(c=u<=.5?d/(a+o):d/(2-a-o),a){case n:l=(i-s)/d+(i<s?6:0);break;case i:l=(s-n)/d+2;break;case s:l=(n-i)/d+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=ut.workingColorSpace){return ut.workingToColorSpace(Sn.copy(this),t),e.r=Sn.r,e.g=Sn.g,e.b=Sn.b,e}getStyle(e=zn){ut.workingToColorSpace(Sn.copy(this),e);const t=Sn.r,n=Sn.g,i=Sn.b;return e!==zn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(_r),this.setHSL(_r.h+e,_r.s+t,_r.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(_r),e.getHSL(Fo);const n=Ec(_r.h,Fo.h,t),i=Ec(_r.s,Fo.s,t),s=Ec(_r.l,Fo.l,t);return this.setHSL(n,i,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,i=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*i,this.g=s[1]*t+s[4]*n+s[7]*i,this.b=s[2]*t+s[5]*n+s[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Sn=new vt;vt.NAMES=Fm;class Bm extends Yn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new _s,this.environmentIntensity=1,this.environmentRotation=new _s,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}}const yi=new Z,Zi=new Z,Lc=new Z,Ki=new Z,Ls=new Z,Ds=new Z,sd=new Z,Dc=new Z,Ic=new Z,Nc=new Z,Uc=new Gt,Oc=new Gt,Fc=new Gt;class wi{constructor(e=new Z,t=new Z,n=new Z){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),yi.subVectors(e,t),i.cross(yi);const s=i.lengthSq();return s>0?i.multiplyScalar(1/Math.sqrt(s)):i.set(0,0,0)}static getBarycoord(e,t,n,i,s){yi.subVectors(i,t),Zi.subVectors(n,t),Lc.subVectors(e,t);const a=yi.dot(yi),o=yi.dot(Zi),l=yi.dot(Lc),c=Zi.dot(Zi),u=Zi.dot(Lc),d=a*c-o*o;if(d===0)return s.set(0,0,0),null;const h=1/d,f=(c*l-o*u)*h,g=(a*u-o*l)*h;return s.set(1-f-g,g,f)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,Ki)===null?!1:Ki.x>=0&&Ki.y>=0&&Ki.x+Ki.y<=1}static getInterpolation(e,t,n,i,s,a,o,l){return this.getBarycoord(e,t,n,i,Ki)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,Ki.x),l.addScaledVector(a,Ki.y),l.addScaledVector(o,Ki.z),l)}static getInterpolatedAttribute(e,t,n,i,s,a){return Uc.setScalar(0),Oc.setScalar(0),Fc.setScalar(0),Uc.fromBufferAttribute(e,t),Oc.fromBufferAttribute(e,n),Fc.fromBufferAttribute(e,i),a.setScalar(0),a.addScaledVector(Uc,s.x),a.addScaledVector(Oc,s.y),a.addScaledVector(Fc,s.z),a}static isFrontFacing(e,t,n,i){return yi.subVectors(n,t),Zi.subVectors(e,t),yi.cross(Zi).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return yi.subVectors(this.c,this.b),Zi.subVectors(this.a,this.b),yi.cross(Zi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return wi.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return wi.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,s){return wi.getInterpolation(e,this.a,this.b,this.c,t,n,i,s)}containsPoint(e){return wi.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return wi.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,i=this.b,s=this.c;let a,o;Ls.subVectors(i,n),Ds.subVectors(s,n),Dc.subVectors(e,n);const l=Ls.dot(Dc),c=Ds.dot(Dc);if(l<=0&&c<=0)return t.copy(n);Ic.subVectors(e,i);const u=Ls.dot(Ic),d=Ds.dot(Ic);if(u>=0&&d<=u)return t.copy(i);const h=l*d-u*c;if(h<=0&&l>=0&&u<=0&&l-u>0)return a=l/(l-u),t.copy(n).addScaledVector(Ls,a);Nc.subVectors(e,s);const f=Ls.dot(Nc),g=Ds.dot(Nc);if(g>=0&&f<=g)return t.copy(s);const _=f*c-l*g;if(_<=0&&c>=0&&g<=0)return o=c/(c-g),t.copy(n).addScaledVector(Ds,o);const p=u*g-f*d;if(p<=0&&d-u>=0&&f-g>=0)return sd.subVectors(s,i),o=(d-u)/(d-u+(f-g)),t.copy(i).addScaledVector(sd,o);const m=1/(p+_+h);return a=_*m,o=h*m,t.copy(n).addScaledVector(Ls,a).addScaledVector(Ds,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class mo{constructor(e=new Z(1/0,1/0,1/0),t=new Z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Ei.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Ei.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=Ei.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=s.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Ei):Ei.fromBufferAttribute(s,a),Ei.applyMatrix4(e.matrixWorld),this.expandByPoint(Ei);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Bo.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Bo.copy(n.boundingBox)),Bo.applyMatrix4(e.matrixWorld),this.union(Bo)}const i=e.children;for(let s=0,a=i.length;s<a;s++)this.expandByObject(i[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Ei),Ei.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Ma),ko.subVectors(this.max,Ma),Is.subVectors(e.a,Ma),Ns.subVectors(e.b,Ma),Us.subVectors(e.c,Ma),gr.subVectors(Ns,Is),vr.subVectors(Us,Ns),Xr.subVectors(Is,Us);let t=[0,-gr.z,gr.y,0,-vr.z,vr.y,0,-Xr.z,Xr.y,gr.z,0,-gr.x,vr.z,0,-vr.x,Xr.z,0,-Xr.x,-gr.y,gr.x,0,-vr.y,vr.x,0,-Xr.y,Xr.x,0];return!Bc(t,Is,Ns,Us,ko)||(t=[1,0,0,0,1,0,0,0,1],!Bc(t,Is,Ns,Us,ko))?!1:(zo.crossVectors(gr,vr),t=[zo.x,zo.y,zo.z],Bc(t,Is,Ns,Us,ko))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ei).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Ei).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ji[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ji[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ji[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ji[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ji[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ji[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ji[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ji[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ji),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const Ji=[new Z,new Z,new Z,new Z,new Z,new Z,new Z,new Z],Ei=new Z,Bo=new mo,Is=new Z,Ns=new Z,Us=new Z,gr=new Z,vr=new Z,Xr=new Z,Ma=new Z,ko=new Z,zo=new Z,qr=new Z;function Bc(r,e,t,n,i){for(let s=0,a=r.length-3;s<=a;s+=3){qr.fromArray(r,s);const o=i.x*Math.abs(qr.x)+i.y*Math.abs(qr.y)+i.z*Math.abs(qr.z),l=e.dot(qr),c=t.dot(qr),u=n.dot(qr);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}const Zt=new Z,Ho=new pt;let cv=0;class us extends Ss{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:cv++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Hg,this.updateRanges=[],this.gpuType=ki,this.version=0,this._normalizationScale=e!==void 0?Gf(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Ho.fromBufferAttribute(this,t),Ho.applyMatrix3(e),this.setXY(t,Ho.x,Ho.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Zt.fromBufferAttribute(this,t),Zt.applyMatrix3(e),this.setXYZ(t,Zt.x,Zt.y,Zt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Zt.fromBufferAttribute(this,t),Zt.applyMatrix4(e),this.setXYZ(t,Zt.x,Zt.y,Zt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Zt.fromBufferAttribute(this,t),Zt.applyNormalMatrix(e),this.setXYZ(t,Zt.x,Zt.y,Zt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Zt.fromBufferAttribute(this,t),Zt.transformDirection(e),this.setXYZ(t,Zt.x,Zt.y,Zt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):$g(e,this.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):Zg(e,this.array)}}class km extends us{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class zm extends us{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class un extends us{constructor(e,t,n){super(new Float32Array(e),t,n)}}const uv=new mo,ya=new Z,kc=new Z;class Ql{constructor(e=new Z,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):uv.setFromPoints(e).getCenter(n);let i=0;for(let s=0,a=e.length;s<a;s++)i=Math.max(i,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ya.subVectors(e,this.center);const t=ya.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(ya,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(kc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ya.copy(e.center).add(kc)),this.expandByPoint(ya.copy(e.center).sub(kc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let fv=0;const ui=new Bt,zc=new Yn,Os=new Z,Qn=new mo,Ea=new mo,on=new Z;class Ci extends Ss{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:fv++}),this.uuid=po(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Gg(e)?zm:km)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const s=new Ze().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return ui.makeRotationFromQuaternion(e),this.applyMatrix4(ui),this}rotateX(e){return ui.makeRotationX(e),this.applyMatrix4(ui),this}rotateY(e){return ui.makeRotationY(e),this.applyMatrix4(ui),this}rotateZ(e){return ui.makeRotationZ(e),this.applyMatrix4(ui),this}translate(e,t,n){return ui.makeTranslation(e,t,n),this.applyMatrix4(ui),this}scale(e,t,n){return ui.makeScale(e,t,n),this.applyMatrix4(ui),this}lookAt(e){return zc.lookAt(e),zc.updateMatrix(),this.applyMatrix4(zc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Os).negate(),this.translate(Os.x,Os.y,Os.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let i=0,s=e.length;i<s;i++){const a=e[i];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new un(n,3))}else{const n=Math.min(e.length,t.count);for(let i=0;i<n;i++){const s=e[i];t.setXYZ(i,s.x,s.y,s.z||0)}e.length>t.count&&$e("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new mo);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){mt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new Z(-1/0,-1/0,-1/0),new Z(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){const s=t[n];Qn.setFromBufferAttribute(s),this.morphTargetsRelative?(on.addVectors(this.boundingBox.min,Qn.min),this.boundingBox.expandByPoint(on),on.addVectors(this.boundingBox.max,Qn.max),this.boundingBox.expandByPoint(on)):(this.boundingBox.expandByPoint(Qn.min),this.boundingBox.expandByPoint(Qn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&mt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ql);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){mt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new Z,1/0);return}if(e){const n=this.boundingSphere.center;if(Qn.setFromBufferAttribute(e),t)for(let s=0,a=t.length;s<a;s++){const o=t[s];Ea.setFromBufferAttribute(o),this.morphTargetsRelative?(on.addVectors(Qn.min,Ea.min),Qn.expandByPoint(on),on.addVectors(Qn.max,Ea.max),Qn.expandByPoint(on)):(Qn.expandByPoint(Ea.min),Qn.expandByPoint(Ea.max))}Qn.getCenter(n);let i=0;for(let s=0,a=e.count;s<a;s++)on.fromBufferAttribute(e,s),i=Math.max(i,n.distanceToSquared(on));if(t)for(let s=0,a=t.length;s<a;s++){const o=t[s],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)on.fromBufferAttribute(o,c),l&&(Os.fromBufferAttribute(e,c),on.add(Os)),i=Math.max(i,n.distanceToSquared(on))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&mt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){mt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,i=t.normal,s=t.uv;let a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new us(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));const o=[],l=[],c=new Uint8Array(n.count);for(let C=0;C<n.count;C++)o[C]=new Z,l[C]=new Z;const u=new Z,d=new Z,h=new Z,f=new pt,g=new pt,_=new pt,p=new Z,m=new Z;function x(C,b,L){c[C]=c[b]=c[L]=1,u.fromBufferAttribute(n,C),d.fromBufferAttribute(n,b),h.fromBufferAttribute(n,L),f.fromBufferAttribute(s,C),g.fromBufferAttribute(s,b),_.fromBufferAttribute(s,L),d.sub(u),h.sub(u),g.sub(f),_.sub(f);const D=1/(g.x*_.y-_.x*g.y);isFinite(D)&&(p.copy(d).multiplyScalar(_.y).addScaledVector(h,-g.y).multiplyScalar(D),m.copy(h).multiplyScalar(g.x).addScaledVector(d,-_.x).multiplyScalar(D),o[C].add(p),o[b].add(p),o[L].add(p),l[C].add(m),l[b].add(m),l[L].add(m))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let C=0,b=y.length;C<b;++C){const L=y[C],D=L.start,U=L.count;for(let R=D,N=D+U;R<N;R+=3)x(e.getX(R+0),e.getX(R+1),e.getX(R+2))}const S=new Z,E=new Z,T=new Z,v=new Z;function M(C){T.fromBufferAttribute(i,C),v.copy(T);const b=o[C];S.copy(b),S.sub(T.multiplyScalar(T.dot(b))).normalize(),E.crossVectors(v,b);const D=E.dot(l[C])<0?-1:1;a.setXYZW(C,S.x,S.y,S.z,D)}for(let C=0,b=n.count;C<b;++C)c[C]&&M(C);this._transformed=!0}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new us(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let h=0,f=n.count;h<f;h++)n.setXYZ(h,0,0,0);const i=new Z,s=new Z,a=new Z,o=new Z,l=new Z,c=new Z,u=new Z,d=new Z;if(e)for(let h=0,f=e.count;h<f;h+=3){const g=e.getX(h+0),_=e.getX(h+1),p=e.getX(h+2);i.fromBufferAttribute(t,g),s.fromBufferAttribute(t,_),a.fromBufferAttribute(t,p),u.subVectors(a,s),d.subVectors(i,s),u.cross(d),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,p),o.add(u),l.add(u),c.add(u),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let h=0,f=t.count;h<f;h+=3)i.fromBufferAttribute(t,h+0),s.fromBufferAttribute(t,h+1),a.fromBufferAttribute(t,h+2),u.subVectors(a,s),d.subVectors(i,s),u.cross(d),n.setXYZ(h+0,u.x,u.y,u.z),n.setXYZ(h+1,u.x,u.y,u.z),n.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)on.fromBufferAttribute(e,t),on.normalize(),e.setXYZ(t,on.x,on.y,on.z)}toNonIndexed(){function e(o,l){const c=o.array,u=o.itemSize,d=o.normalized,h=new c.constructor(l.length*u);let f=0,g=0;for(let _=0,p=l.length;_<p;_++){o.isInterleavedBufferAttribute?f=l[_]*o.data.stride+o.offset:f=l[_]*u;for(let m=0;m<u;m++)h[g++]=c[f++]}return new us(h,u,d)}if(this.index===null)return $e("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Ci,n=this.index.array,i=this.attributes;for(const o in i){const l=i[o],c=e(l,n);t.setAttribute(o,c)}const s=this.morphAttributes;for(const o in s){const l=[],c=s[o];for(let u=0,d=c.length;u<d;u++){const h=c[u],f=e(h,n);l.push(f)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const l in n){const c=n[l];e.data.attributes[l]=c.toJSON(e.data)}const i={};let s=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],u=[];for(let d=0,h=c.length;d<h;d++){const f=c[d];u.push(f.toJSON(e.data))}u.length>0&&(i[l]=u,s=!0)}s&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone());const i=e.attributes;for(const c in i){const u=i[c];this.setAttribute(c,u.clone(t))}const s=e.morphAttributes;for(const c in s){const u=[],d=s[c];for(let h=0,f=d.length;h<f;h++)u.push(d[h].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let c=0,u=a.length;c<u;c++){const d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Hc=new Z,hv=new Z,dv=new Ze;class Mr{constructor(e=new Z(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const i=Hc.subVectors(n,t).cross(hv.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){const i=e.delta(Hc),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const a=-(e.start.dot(this.normal)+this.constant)/s;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(i,a)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||dv.getNormalMatrix(e),i=this.coplanarPoint(Hc).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let pv=0;class _o extends Ss{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:pv++}),this.uuid=po(),this.name="",this.type="Material",this.blending=Za,this.side=ps,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=pm,this.blendDst=mm,this.blendEquation=Hs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new vt(0,0,0),this.blendAlpha=0,this.depthFunc=oo,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ug,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Mc,this.stencilZFail=Mc,this.stencilZPass=Mc,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){$e(`Material: parameter '${t}' has value of undefined.`);continue}const i=this[t];if(i===void 0){$e(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector2&&n&&n.isVector2||i&&i.isEuler&&n&&n.isEuler||i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(s){const a=[];for(const o in s){const l=s[o];delete l.metadata,a.push(l)}return a}if(t){const s=i(e.textures),a=i(e.images);s.length>0&&(n.textures=s),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new vt().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Mr().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new pt().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new pt().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const i=t.length;n=new Array(i);for(let s=0;s!==i;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}const Qi=new Z,Gc=new Z,Go=new Z,Vo=new Z;class Xf{constructor(e=new Z,t=new Z(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Qi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Qi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Qi.copy(this.origin).addScaledVector(this.direction,t),Qi.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){Gc.copy(e).add(t).multiplyScalar(.5),Go.copy(t).sub(e).normalize(),Vo.copy(this.origin).sub(Gc);const s=e.distanceTo(t)*.5,a=-this.direction.dot(Go),o=Vo.dot(this.direction),l=-Vo.dot(Go),c=Vo.lengthSq(),u=Math.abs(1-a*a);let d,h,f,g;if(u>0)if(d=a*l-o,h=a*o-l,g=s*u,d>=0)if(h>=-g)if(h<=g){const _=1/u;d*=_,h*=_,f=d*(d+a*h+2*o)+h*(a*d+h+2*l)+c}else h=s,d=Math.max(0,-(a*h+o)),f=-d*d+h*(h+2*l)+c;else h=-s,d=Math.max(0,-(a*h+o)),f=-d*d+h*(h+2*l)+c;else h<=-g?(d=Math.max(0,-(-a*s+o)),h=d>0?-s:Math.min(Math.max(-s,-l),s),f=-d*d+h*(h+2*l)+c):h<=g?(d=0,h=Math.min(Math.max(-s,-l),s),f=h*(h+2*l)+c):(d=Math.max(0,-(a*s+o)),h=d>0?s:Math.min(Math.max(-s,-l),s),f=-d*d+h*(h+2*l)+c);else h=a>0?-s:s,d=Math.max(0,-(a*h+o)),f=-d*d+h*(h+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),i&&i.copy(Gc).addScaledVector(Go,h),f}intersectSphere(e,t){if(e.radius<0)return null;Qi.subVectors(e.center,this.origin);const n=Qi.dot(this.direction),i=Qi.dot(Qi)-n*n,s=e.radius*e.radius;if(i>s)return null;const a=Math.sqrt(s-i),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,s,a,o,l;const c=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,h=this.origin;return c>=0?(n=(e.min.x-h.x)*c,i=(e.max.x-h.x)*c):(n=(e.max.x-h.x)*c,i=(e.min.x-h.x)*c),u>=0?(s=(e.min.y-h.y)*u,a=(e.max.y-h.y)*u):(s=(e.max.y-h.y)*u,a=(e.min.y-h.y)*u),n>a||s>i||((s>n||isNaN(n))&&(n=s),(a<i||isNaN(i))&&(i=a),d>=0?(o=(e.min.z-h.z)*d,l=(e.max.z-h.z)*d):(o=(e.max.z-h.z)*d,l=(e.min.z-h.z)*d),n>l||o>i)||((o>n||n!==n)&&(n=o),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,Qi)!==null}intersectTriangle(e,t,n,i,s){const a=this.origin,o=this.direction,l=o.x,c=o.y,u=o.z,d=e.x-a.x,h=e.y-a.y,f=e.z-a.z,g=t.x-a.x,_=t.y-a.y,p=t.z-a.z,m=n.x-a.x,x=n.y-a.y,y=n.z-a.z,S=Math.abs(l),E=Math.abs(c),T=Math.abs(u);let v,M,C,b,L,D,U,R,N,H,O,G;if(S>=E&&S>=T?(C=l,D=d,N=g,G=m,l>=0?(v=c,M=u,b=h,L=f,U=_,R=p,H=x,O=y):(v=u,M=c,b=f,L=h,U=p,R=_,H=y,O=x)):E>=T?(C=c,D=h,N=_,G=x,c>=0?(v=u,M=l,b=f,L=d,U=p,R=g,H=y,O=m):(v=l,M=u,b=d,L=f,U=g,R=p,H=m,O=y)):(C=u,D=f,N=p,G=y,u>=0?(v=l,M=c,b=d,L=h,U=g,R=_,H=m,O=x):(v=c,M=l,b=h,L=d,U=_,R=g,H=x,O=m)),C===0)return null;const F=v/C,P=M/C,X=1/C,ae=b-F*D,ye=L-P*D,Y=U-F*N,oe=R-P*N,he=H-F*G,Se=O-P*G,ue=he*oe-Se*Y,Pe=ae*Se-ye*he,ct=Y*ye-oe*ae;if(i){if(ue<0||Pe<0||ct<0)return null}else if((ue<0||Pe<0||ct<0)&&(ue>0||Pe>0||ct>0))return null;const Ae=ue+Pe+ct;if(Ae===0)return null;const qe=X*(ue*D+Pe*N+ct*G);return(Ae>0?qe<0:qe>0)?null:this.at(qe/Ae,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class qf extends _o{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new vt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new _s,this.combine=_m,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const ad=new Bt,Yr=new Xf,Wo=new Ql,od=new Z,Xo=new Z,qo=new Z,Yo=new Z,Vc=new Z,$o=new Z,ld=new Z,Zo=new Z;class fr extends Yn{constructor(e=new Ci,t=new qf){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=i.length;s<a;s++){const o=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(e,t){const n=this.geometry,i=n.attributes.position,s=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(i,e);const o=this.morphTargetInfluences;if(s&&o){$o.set(0,0,0);for(let l=0,c=s.length;l<c;l++){const u=o[l],d=s[l];u!==0&&(Vc.fromBufferAttribute(d,e),a?$o.addScaledVector(Vc,u):$o.addScaledVector(Vc.sub(t),u))}t.add($o)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const n=this.geometry,i=this.material,s=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Wo.copy(n.boundingSphere),Wo.applyMatrix4(s),Yr.copy(e.ray).recast(e.near),!(Wo.containsPoint(Yr.origin)===!1&&(Yr.intersectSphere(Wo,od)===null||Yr.origin.distanceToSquared(od)>(e.far-e.near)**2))&&(ad.copy(s).invert(),Yr.copy(e.ray).applyMatrix4(ad),!(n.boundingBox!==null&&Yr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Yr)))}_computeIntersections(e,t,n){let i;const s=this.geometry,a=this.material,o=s.index,l=s.attributes.position,c=s.attributes.uv,u=s.attributes.uv1,d=s.attributes.normal,h=s.groups,f=s.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,_=h.length;g<_;g++){const p=h[g],m=a[p.materialIndex],x=Math.max(p.start,f.start),y=Math.min(o.count,Math.min(p.start+p.count,f.start+f.count));for(let S=x,E=y;S<E;S+=3){const T=o.getX(S),v=o.getX(S+1),M=o.getX(S+2);i=Ko(this,m,e,n,c,u,d,T,v,M),i&&(i.faceIndex=Math.floor(S/3),i.face.materialIndex=p.materialIndex,t.push(i))}}else{const g=Math.max(0,f.start),_=Math.min(o.count,f.start+f.count);for(let p=g,m=_;p<m;p+=3){const x=o.getX(p),y=o.getX(p+1),S=o.getX(p+2);i=Ko(this,a,e,n,c,u,d,x,y,S),i&&(i.faceIndex=Math.floor(p/3),t.push(i))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,_=h.length;g<_;g++){const p=h[g],m=a[p.materialIndex],x=Math.max(p.start,f.start),y=Math.min(l.count,Math.min(p.start+p.count,f.start+f.count));for(let S=x,E=y;S<E;S+=3){const T=S,v=S+1,M=S+2;i=Ko(this,m,e,n,c,u,d,T,v,M),i&&(i.faceIndex=Math.floor(S/3),i.face.materialIndex=p.materialIndex,t.push(i))}}else{const g=Math.max(0,f.start),_=Math.min(l.count,f.start+f.count);for(let p=g,m=_;p<m;p+=3){const x=p,y=p+1,S=p+2;i=Ko(this,a,e,n,c,u,d,x,y,S),i&&(i.faceIndex=Math.floor(p/3),t.push(i))}}}}function mv(r,e,t,n,i,s,a,o){let l;if(e.side===An?l=n.intersectTriangle(a,s,i,!0,o):l=n.intersectTriangle(i,s,a,e.side===ps,o),l===null)return null;Zo.copy(o),Zo.applyMatrix4(r.matrixWorld);const c=t.ray.origin.distanceTo(Zo);return c<t.near||c>t.far?null:{distance:c,point:Zo.clone(),object:r}}function Ko(r,e,t,n,i,s,a,o,l,c){r.getVertexPosition(o,Xo),r.getVertexPosition(l,qo),r.getVertexPosition(c,Yo);const u=mv(r,e,t,n,Xo,qo,Yo,ld);if(u){const d=new Z;wi.getBarycoord(ld,Xo,qo,Yo,d),i&&(u.uv=wi.getInterpolatedAttribute(i,o,l,c,d,new pt)),s&&(u.uv1=wi.getInterpolatedAttribute(s,o,l,c,d,new pt)),a&&(u.normal=wi.getInterpolatedAttribute(a,o,l,c,d,new Z),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));const h={a:o,b:l,c,normal:new Z,materialIndex:0};wi.getNormal(Xo,qo,Yo,h.normal),u.face=h,u.barycoord=d}return u}class _v extends Rn{constructor(e=null,t=1,n=1,i,s,a,o,l,c=pn,u=pn,d,h){super(null,a,o,l,c,u,i,s,d,h),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const $r=new Ql,gv=new pt(.5,.5),Jo=new Z;class Vl{constructor(e=new Mr,t=new Mr,n=new Mr,i=new Mr,s=new Mr,a=new Mr){this.planes=[e,t,n,i,s,a]}set(e,t,n,i,s,a){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(i),o[4].copy(s),o[5].copy(a),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Ai,n=!1){const i=this.planes,s=e.elements,a=s[0],o=s[1],l=s[2],c=s[3],u=s[4],d=s[5],h=s[6],f=s[7],g=s[8],_=s[9],p=s[10],m=s[11],x=s[12],y=s[13],S=s[14],E=s[15];if(i[0].setComponents(c-a,f-u,m-g,E-x).normalize(),i[1].setComponents(c+a,f+u,m+g,E+x).normalize(),i[2].setComponents(c+o,f+d,m+_,E+y).normalize(),i[3].setComponents(c-o,f-d,m-_,E-y).normalize(),n)i[4].setComponents(l,h,p,S).normalize(),i[5].setComponents(c-l,f-h,m-p,E-S).normalize();else if(i[4].setComponents(c-l,f-h,m-p,E-S).normalize(),t===Ai)i[5].setComponents(c+l,f+h,m+p,E+S).normalize();else if(t===Hl)i[5].setComponents(l,h,p,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),$r.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),$r.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere($r)}intersectsSprite(e){$r.center.set(0,0,0);const t=gv.distanceTo(e.center);return $r.radius=.7071067811865476+t,$r.applyMatrix4(e.matrixWorld),this.intersectsSphere($r)}intersectsSphere(e){const t=this.planes,n=e.center,i=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const i=t[n];if(Jo.x=i.normal.x>0?e.max.x:e.min.x,Jo.y=i.normal.y>0?e.max.y:e.min.y,Jo.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(Jo)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const cd=new Bt;class Yf{constructor(){this.coordinateSystem=Ai,this._frustums=[],this._count=0}setFromArrayCamera(e){const t=e.cameras,n=this._frustums;for(let i=0;i<t.length;i++){const s=t[i];cd.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),n[i]===void 0&&(n[i]=new Vl),n[i].setFromProjectionMatrix(cd,s.coordinateSystem,s.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;const t=this._frustums,n=e._frustums;for(let i=0;i<e._count;i++)t[i]===void 0&&(t[i]=new Vl),t[i].copy(n[i]);return this._count=e._count,this}clone(){return new Yf().copy(this)}}class Hm extends _o{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new vt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const Wl=new Z,Xl=new Z,ud=new Bt,ba=new Xf,Qo=new Ql,Wc=new Z,fd=new Z;class vv extends Yn{constructor(e=new Ci,t=new Hm){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[0];for(let i=1,s=t.count;i<s;i++)Wl.fromBufferAttribute(t,i-1),Xl.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=Wl.distanceTo(Xl);e.setAttribute("lineDistance",new un(n,1))}else $e("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const n=this.geometry,i=this.matrixWorld,s=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Qo.copy(n.boundingSphere),Qo.applyMatrix4(i),Qo.radius+=s,e.ray.intersectsSphere(Qo)===!1)return;ud.copy(i).invert(),ba.copy(e.ray).applyMatrix4(ud);const o=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,u=n.index,h=n.attributes.position;if(u!==null){const f=Math.max(0,a.start),g=Math.min(u.count,a.start+a.count);for(let _=f,p=g-1;_<p;_+=c){const m=u.getX(_),x=u.getX(_+1),y=jo(this,e,ba,l,m,x,_);y&&t.push(y)}if(this.isLineLoop){const _=u.getX(g-1),p=u.getX(f),m=jo(this,e,ba,l,_,p,g-1);m&&t.push(m)}}else{const f=Math.max(0,a.start),g=Math.min(h.count,a.start+a.count);for(let _=f,p=g-1;_<p;_+=c){const m=jo(this,e,ba,l,_,_+1,_);m&&t.push(m)}if(this.isLineLoop){const _=jo(this,e,ba,l,g-1,f,g-1);_&&t.push(_)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=i.length;s<a;s++){const o=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}}function jo(r,e,t,n,i,s,a){const o=r.geometry.attributes.position;if(Wl.fromBufferAttribute(o,i),Xl.fromBufferAttribute(o,s),t.distanceSqToSegment(Wl,Xl,Wc,fd)>n)return;Wc.applyMatrix4(r.matrixWorld);const c=e.ray.origin.distanceTo(Wc);if(!(c<e.near||c>e.far))return{distance:c,point:fd.clone().applyMatrix4(r.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:r}}const hd=new Z,dd=new Z;class xv extends vv{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[];for(let i=0,s=t.count;i<s;i+=2)hd.fromBufferAttribute(t,i),dd.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+hd.distanceTo(dd);e.setAttribute("lineDistance",new un(n,1))}else $e("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Gm extends Rn{constructor(e=[],t=ca,n,i,s,a,o,l,c,u){super(e,t,n,i,s,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Vm extends Rn{constructor(e,t,n,i,s,a,o,l,c){super(e,t,n,i,s,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class fa extends Rn{constructor(e,t,n=Xi,i,s,a,o=pn,l=pn,c,u=Br,d=1){if(u!==Br&&u!==Cr)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const h={width:e,height:t,depth:d};super(h,i,s,a,o,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Vf(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}}class Wm extends fa{constructor(e,t=Xi,n=ca,i,s,a=pn,o=pn,l,c=Br){const u={width:e,height:e,depth:1},d=[u,u,u,u,u,u];super(e,e,t,n,i,s,a,o,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class Xm extends Rn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class go extends Ci{constructor(e=1,t=1,n=1,i=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:s,depthSegments:a};const o=this;i=Math.floor(i),s=Math.floor(s),a=Math.floor(a);const l=[],c=[],u=[],d=[];let h=0,f=0;g("z","y","x",-1,-1,n,t,e,a,s,0),g("z","y","x",1,-1,n,t,-e,a,s,1),g("x","z","y",1,1,e,n,t,i,a,2),g("x","z","y",1,-1,e,n,-t,i,a,3),g("x","y","z",1,-1,e,t,n,i,s,4),g("x","y","z",-1,-1,e,t,-n,i,s,5),this.setIndex(l),this.setAttribute("position",new un(c,3)),this.setAttribute("normal",new un(u,3)),this.setAttribute("uv",new un(d,2));function g(_,p,m,x,y,S,E,T,v,M,C){const b=S/v,L=E/M,D=S/2,U=E/2,R=T/2,N=v+1,H=M+1;let O=0,G=0;const F=new Z;for(let P=0;P<H;P++){const X=P*L-U;for(let ae=0;ae<N;ae++){const ye=ae*b-D;F[_]=ye*x,F[p]=X*y,F[m]=R,c.push(F.x,F.y,F.z),F[_]=0,F[p]=0,F[m]=T>0?1:-1,u.push(F.x,F.y,F.z),d.push(ae/v),d.push(1-P/M),O+=1}}for(let P=0;P<M;P++)for(let X=0;X<v;X++){const ae=h+X+N*P,ye=h+X+N*(P+1),Y=h+(X+1)+N*(P+1),oe=h+(X+1)+N*P;l.push(ae,ye,oe),l.push(ye,Y,oe),G+=6}o.addGroup(f,G,C),f+=G,h+=O}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new go(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class $f extends Ci{constructor(e=1,t=1,n=1,i=32,s=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:s,openEnded:a,thetaStart:o,thetaLength:l};const c=this;i=Math.floor(i),s=Math.floor(s);const u=[],d=[],h=[],f=[];let g=0;const _=[],p=n/2;let m=0;x(),a===!1&&(e>0&&y(!0),t>0&&y(!1)),this.setIndex(u),this.setAttribute("position",new un(d,3)),this.setAttribute("normal",new un(h,3)),this.setAttribute("uv",new un(f,2));function x(){const S=new Z,E=new Z;let T=0;const v=(t-e)/n;for(let M=0;M<=s;M++){const C=[],b=M/s,L=b*(t-e)+e;for(let D=0;D<=i;D++){const U=D/i,R=U*l+o,N=Math.sin(R),H=Math.cos(R);E.x=L*N,E.y=-b*n+p,E.z=L*H,d.push(E.x,E.y,E.z),S.set(N,v,H).normalize(),h.push(S.x,S.y,S.z),f.push(U,1-b),C.push(g++)}_.push(C)}for(let M=0;M<i;M++)for(let C=0;C<s;C++){const b=_[C][M],L=_[C+1][M],D=_[C+1][M+1],U=_[C][M+1];(e>0||C!==0)&&(u.push(b,L,U),T+=3),(t>0||C!==s-1)&&(u.push(L,D,U),T+=3)}c.addGroup(m,T,0),m+=T}function y(S){const E=g,T=new pt,v=new Z;let M=0;const C=S===!0?e:t,b=S===!0?1:-1;for(let D=1;D<=i;D++)d.push(0,p*b,0),h.push(0,b,0),f.push(.5,.5),g++;const L=g;for(let D=0;D<=i;D++){const R=D/i*l+o,N=Math.cos(R),H=Math.sin(R);v.x=C*H,v.y=p*b,v.z=C*N,d.push(v.x,v.y,v.z),h.push(0,b,0),T.x=N*.5+.5,T.y=H*.5*b+.5,f.push(T.x,T.y),g++}for(let D=0;D<i;D++){const U=E+D,R=L+D;S===!0?u.push(R,R+1,U):u.push(R+1,R,U),M+=3}c.addGroup(m,M,S===!0?1:2),m+=M}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new $f(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class jl extends Ci{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};const s=e/2,a=t/2,o=Math.floor(n),l=Math.floor(i),c=o+1,u=l+1,d=e/o,h=t/l,f=[],g=[],_=[],p=[];for(let m=0;m<u;m++){const x=m*h-a;for(let y=0;y<c;y++){const S=y*d-s;g.push(S,-x,0),_.push(0,0,1),p.push(y/o),p.push(1-m/l)}}for(let m=0;m<l;m++)for(let x=0;x<o;x++){const y=x+c*m,S=x+c*(m+1),E=x+1+c*(m+1),T=x+1+c*m;f.push(y,S,T),f.push(S,E,T)}this.setIndex(f),this.setAttribute("position",new un(g,3)),this.setAttribute("normal",new un(_,3)),this.setAttribute("uv",new un(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new jl(e.width,e.height,e.widthSegments,e.heightSegments)}}class Zf extends Ci{constructor(e=1,t=32,n=16,i=0,s=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:s,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const l=Math.min(a+o,Math.PI);let c=0;const u=[],d=new Z,h=new Z,f=[],g=[],_=[],p=[];for(let m=0;m<=n;m++){const x=[],y=m/n,S=a+y*o,E=e*Math.cos(S),T=Math.sqrt(e*e-E*E);let v=0;m===0&&a===0?v=.5/t:m===n&&l===Math.PI&&(v=-.5/t);for(let M=0;M<=t;M++){const C=M/t,b=i+C*s;d.x=-T*Math.cos(b),d.y=E,d.z=T*Math.sin(b),g.push(d.x,d.y,d.z),h.copy(d).normalize(),_.push(h.x,h.y,h.z),p.push(C+v,1-y),x.push(c++)}u.push(x)}for(let m=0;m<n;m++)for(let x=0;x<t;x++){const y=u[m][x+1],S=u[m][x],E=u[m+1][x],T=u[m+1][x+1];(m!==0||a>0)&&f.push(y,S,T),(m!==n-1||l<Math.PI)&&f.push(S,E,T)}this.setIndex(f),this.setAttribute("position",new un(g,3)),this.setAttribute("normal",new un(_,3)),this.setAttribute("uv",new un(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Zf(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}function ha(r){const e={};for(const t in r){e[t]={};for(const n in r[t]){const i=r[t][n];if(pd(i))i.isRenderTargetTexture?($e("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone();else if(Array.isArray(i))if(pd(i[0])){const s=[];for(let a=0,o=i.length;a<o;a++)s[a]=i[a].clone();e[t][n]=s}else e[t][n]=i.slice();else e[t][n]=i}}return e}function Dn(r){const e={};for(let t=0;t<r.length;t++){const n=ha(r[t]);for(const i in n)e[i]=n[i]}return e}function pd(r){return r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)}function Sv(r){const e=[];for(let t=0;t<r.length;t++)e.push(r[t].clone());return e}function qm(r){const e=r.getRenderTarget();return e===null?r.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ut.workingColorSpace}const Mv={clone:ha,merge:Dn};var yv=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Ev=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class gs extends _o{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=yv,this.fragmentShader=Ev,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ha(e.uniforms),this.uniformsGroups=Sv(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const i in this.uniforms){const a=this.uniforms[i].value;a&&a.isTexture?t.uniforms[i]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[i]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[i]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[i]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[i]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[i]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[i]={type:"m4",value:a.toArray()}:t.uniforms[i]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(const n in e.uniforms){const i=e.uniforms[n];switch(this.uniforms[n]={},i.type){case"t":this.uniforms[n].value=t[i.value]||null;break;case"c":this.uniforms[n].value=new vt().setHex(i.value);break;case"v2":this.uniforms[n].value=new pt().fromArray(i.value);break;case"v3":this.uniforms[n].value=new Z().fromArray(i.value);break;case"v4":this.uniforms[n].value=new Gt().fromArray(i.value);break;case"m3":this.uniforms[n].value=new Ze().fromArray(i.value);break;case"m4":this.uniforms[n].value=new Bt().fromArray(i.value);break;default:this.uniforms[n].value=i.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class bv extends gs{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Tv extends _o{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Ig,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class wv extends _o{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const el=new Z,tl=new da,Pi=new Z;class Ym extends Yn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Bt,this.projectionMatrix=new Bt,this.projectionMatrixInverse=new Bt,this.coordinateSystem=Ai,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(el,tl,Pi),Pi.x===1&&Pi.y===1&&Pi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(el,tl,Pi.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(el,tl,Pi),Pi.x===1&&Pi.y===1&&Pi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(el,tl,Pi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const xr=new Z,md=new pt,_d=new pt;class pi extends Ym{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=tf*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(yc*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return tf*2*Math.atan(Math.tan(yc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){xr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(xr.x,xr.y).multiplyScalar(-e/xr.z),xr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(xr.x,xr.y).multiplyScalar(-e/xr.z)}getViewSize(e,t){return this.getViewBounds(e,md,_d),t.subVectors(_d,md)}setViewOffset(e,t,n,i,s,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(yc*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,s=-.5*i;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;s+=a.offsetX*i/l,t-=a.offsetY*n/c,i*=a.width/l,n*=a.height/c}const o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+i,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class Av extends Ym{constructor(e=-1,t=1,n=1,i=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let s=n-e,a=n+e,o=i+t,l=i-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,a=s+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}const Fs=-90,Bs=1;class nf extends Yn{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const i=new pi(Fs,Bs,e,t);i.layers=this.layers,this.add(i);const s=new pi(Fs,Bs,e,t);s.layers=this.layers,this.add(s);const a=new pi(Fs,Bs,e,t);a.layers=this.layers,this.add(a);const o=new pi(Fs,Bs,e,t);o.layers=this.layers,this.add(o);const l=new pi(Fs,Bs,e,t);l.layers=this.layers,this.add(l);const c=new pi(Fs,Bs,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,i,s,a,o,l]=t;for(const c of t)this.remove(c);if(e===Ai)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Hl)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[s,a,o,l,c,u]=this.children,d=e.getRenderTarget(),h=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;const _=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let p=!1;e.isWebGLRenderer===!0?p=e.state.buffers.depth.getReversed():p=e.reversedDepthBuffer,e.setRenderTarget(n,0,i),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,1,i),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,i),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,i),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,i),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=_,e.setRenderTarget(n,5,i),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(d,h,f),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class Rv extends pi{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}const gd=new Bt;class Cv{constructor(e,t,n=0,i=1/0){this.ray=new Xf(e,t),this.near=n,this.far=i,this.camera=null,this.layers=new Wf,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):mt("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return gd.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(gd),this}intersectObject(e,t=!0,n=[]){return rf(e,this,n,t),n.sort(vd),n}intersectObjects(e,t=!0,n=[]){for(let i=0,s=e.length;i<s;i++)rf(e[i],this,n,t);return n.sort(vd),n}}function vd(r,e){return r.distance-e.distance}function rf(r,e,t,n){let i=!0;if(r.layers.test(e.layers)&&r.raycast(e,t)===!1&&(i=!1),i===!0&&n===!0){const s=r.children;for(let a=0,o=s.length;a<o;a++)rf(s[a],e,t,!0)}}function xd(r,e,t,n){const i=Pv(n);switch(t){case Cm:return r*e;case Lm:return r*e/i.components*i.byteLength;case kf:return r*e/i.components*i.byteLength;case ms:return r*e*2/i.components*i.byteLength;case zf:return r*e*2/i.components*i.byteLength;case Pm:return r*e*3/i.components*i.byteLength;case zi:return r*e*4/i.components*i.byteLength;case Hf:return r*e*4/i.components*i.byteLength;case vl:case xl:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*8;case Sl:case Ml:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case wu:case Ru:return Math.max(r,16)*Math.max(e,8)/4;case Tu:case Au:return Math.max(r,8)*Math.max(e,8)/2;case Cu:case Pu:case Du:case Iu:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*8;case Lu:case Fl:case Nu:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case Uu:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case Ou:return Math.floor((r+4)/5)*Math.floor((e+3)/4)*16;case Fu:return Math.floor((r+4)/5)*Math.floor((e+4)/5)*16;case Bu:return Math.floor((r+5)/6)*Math.floor((e+4)/5)*16;case ku:return Math.floor((r+5)/6)*Math.floor((e+5)/6)*16;case zu:return Math.floor((r+7)/8)*Math.floor((e+4)/5)*16;case Hu:return Math.floor((r+7)/8)*Math.floor((e+5)/6)*16;case Gu:return Math.floor((r+7)/8)*Math.floor((e+7)/8)*16;case Vu:return Math.floor((r+9)/10)*Math.floor((e+4)/5)*16;case Wu:return Math.floor((r+9)/10)*Math.floor((e+5)/6)*16;case Xu:return Math.floor((r+9)/10)*Math.floor((e+7)/8)*16;case qu:return Math.floor((r+9)/10)*Math.floor((e+9)/10)*16;case Yu:return Math.floor((r+11)/12)*Math.floor((e+9)/10)*16;case $u:return Math.floor((r+11)/12)*Math.floor((e+11)/12)*16;case Zu:case Ku:case Ju:return Math.ceil(r/4)*Math.ceil(e/4)*16;case Qu:case ju:return Math.ceil(r/4)*Math.ceil(e/4)*8;case Bl:case ef:return Math.ceil(r/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Pv(r){switch(r){case mi:case Tm:return{byteLength:1,components:1};case uo:case wm:case qi:return{byteLength:2,components:1};case Ff:case Bf:return{byteLength:2,components:4};case Xi:case Of:case ki:return{byteLength:4,components:1};case Am:case Rm:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${r}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Uf}}));typeof window<"u"&&(window.__THREE__?$e("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Uf);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function $m(){let r=null,e=!1,t=null,n=null;function i(s,a){n=r.requestAnimationFrame(i),t(s,a)}return{start:function(){e!==!0&&t!==null&&r!==null&&(n=r.requestAnimationFrame(i),e=!0)},stop:function(){r!==null&&r.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){r=s}}}function Lv(r){const e=new WeakMap;function t(o,l){const c=o.array,u=o.usage,d=c.byteLength,h=r.createBuffer();r.bindBuffer(l,h),r.bufferData(l,c,u),o.onUploadCallback();let f;if(c instanceof Float32Array)f=r.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=r.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?f=r.HALF_FLOAT:f=r.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=r.SHORT;else if(c instanceof Uint32Array)f=r.UNSIGNED_INT;else if(c instanceof Int32Array)f=r.INT;else if(c instanceof Int8Array)f=r.BYTE;else if(c instanceof Uint8Array)f=r.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=r.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:h,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:d}}function n(o,l,c){const u=l.array,d=l.updateRanges;if(r.bindBuffer(c,o),d.length===0)r.bufferSubData(c,0,u);else{d.sort((f,g)=>f.start-g.start);let h=0;for(let f=1;f<d.length;f++){const g=d[h],_=d[f];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++h,d[h]=_)}d.length=h+1;for(let f=0,g=d.length;f<g;f++){const _=d[f];r.bufferSubData(c,_.start*u.BYTES_PER_ELEMENT,u,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=e.get(o);l&&(r.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const u=e.get(o);(!u||u.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:i,remove:s,update:a}}var Dv=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Iv=`#ifdef USE_ALPHAHASH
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
#endif`,Nv=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Uv=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Ov=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Fv=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Bv=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,kv=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,zv=`#ifdef USE_BATCHING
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
#endif`,Hv=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Gv=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Vv=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Wv=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Xv=`#ifdef USE_IRIDESCENCE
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
#endif`,qv=`#ifdef USE_BUMPMAP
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
#endif`,Yv=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,$v=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Zv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Kv=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Jv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Qv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,jv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,ex=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,tx=`#define PI 3.141592653589793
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
} // validated`,nx=`vec3 transformedNormal = objectNormal;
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
#endif`,ix=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,rx=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,sx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,ax=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,ox="gl_FragColor = linearToOutputTexel( gl_FragColor );",lx=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,cx=`#ifdef USE_ENVMAP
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
#endif`,ux=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,fx=`#ifdef USE_ENVMAP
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
#endif`,hx=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,dx=`#ifdef USE_ENVMAP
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
#endif`,px=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,mx=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,_x=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,gx=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,vx=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,xx=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Sx=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Mx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,yx=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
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
#endif
#include <lightprobes_pars_fragment>`,Ex=`#ifdef USE_ENVMAP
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
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,bx=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Tx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,wx=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Ax=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Rx=`PhysicalMaterial material;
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
#endif`,Cx=`uniform sampler2D dfgLUT;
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
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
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
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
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
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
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
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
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
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Px=`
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
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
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
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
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
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Lx=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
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
#endif`,Dx=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Ix=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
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
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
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
#endif`,Nx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Ux=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ox=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Fx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Bx=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,kx=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,zx=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Hx=`#if defined( USE_POINTS_UV )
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
#endif`,Gx=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Vx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Wx=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Xx=`#if defined( USE_MORPHCOLORS )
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
#endif`,qx=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Yx=`#ifdef USE_MORPHTARGETS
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
#endif`,$x=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Zx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Kx=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Jx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Qx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,jx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,eS=`#ifdef USE_NORMALMAP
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
#endif`,tS=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,nS=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,iS=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,rS=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,sS=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,aS=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,oS=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,lS=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,cS=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,uS=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,fS=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,hS=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,dS=`#if NUM_SPOT_LIGHT_COORDS > 0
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
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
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
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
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
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,pS=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,mS=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,_S=`float getShadowMask() {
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
}`,gS=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,vS=`#ifdef USE_SKINNING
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
#endif`,xS=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,SS=`#ifdef USE_SKINNING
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
#endif`,MS=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,yS=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,ES=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,bS=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,TS=`#ifdef USE_TRANSMISSION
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
#endif`,wS=`#ifdef USE_TRANSMISSION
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
#endif`,AS=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,RS=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,CS=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,PS=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const LS=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,DS=`uniform sampler2D t2D;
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
}`,IS=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,NS=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,US=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,OS=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,FS=`#include <common>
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
}`,BS=`#if DEPTH_PACKING == 3200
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
}`,kS=`#define DISTANCE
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
}`,zS=`#define DISTANCE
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
}`,HS=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,GS=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,VS=`uniform float scale;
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
}`,WS=`uniform vec3 diffuse;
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
}`,XS=`#include <common>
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
}`,qS=`uniform vec3 diffuse;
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
}`,YS=`#define LAMBERT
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
}`,$S=`#define LAMBERT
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
}`,ZS=`#define MATCAP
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
}`,KS=`#define MATCAP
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
}`,JS=`#define NORMAL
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
}`,QS=`#define NORMAL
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
}`,jS=`#define PHONG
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
}`,eM=`#define PHONG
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
}`,tM=`#define STANDARD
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
}`,nM=`#define STANDARD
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
}`,iM=`#define TOON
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
}`,rM=`#define TOON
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
}`,sM=`uniform float size;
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
}`,aM=`uniform vec3 diffuse;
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
}`,oM=`#include <common>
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
}`,lM=`uniform vec3 color;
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
}`,cM=`uniform float rotation;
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
}`,uM=`uniform vec3 diffuse;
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
}`,je={alphahash_fragment:Dv,alphahash_pars_fragment:Iv,alphamap_fragment:Nv,alphamap_pars_fragment:Uv,alphatest_fragment:Ov,alphatest_pars_fragment:Fv,aomap_fragment:Bv,aomap_pars_fragment:kv,batching_pars_vertex:zv,batching_vertex:Hv,begin_vertex:Gv,beginnormal_vertex:Vv,bsdfs:Wv,iridescence_fragment:Xv,bumpmap_pars_fragment:qv,clipping_planes_fragment:Yv,clipping_planes_pars_fragment:$v,clipping_planes_pars_vertex:Zv,clipping_planes_vertex:Kv,color_fragment:Jv,color_pars_fragment:Qv,color_pars_vertex:jv,color_vertex:ex,common:tx,defaultnormal_vertex:nx,displacementmap_pars_vertex:ix,displacementmap_vertex:rx,emissivemap_fragment:sx,emissivemap_pars_fragment:ax,colorspace_fragment:ox,colorspace_pars_fragment:lx,envmap_fragment:cx,envmap_common_pars_fragment:ux,envmap_pars_fragment:fx,envmap_pars_vertex:hx,envmap_physical_pars_fragment:Ex,envmap_vertex:dx,fog_vertex:px,fog_pars_vertex:mx,fog_fragment:_x,fog_pars_fragment:gx,gradientmap_pars_fragment:vx,lightmap_pars_fragment:xx,lights_lambert_fragment:Sx,lights_lambert_pars_fragment:Mx,lights_pars_begin:yx,lights_toon_fragment:bx,lights_toon_pars_fragment:Tx,lights_phong_fragment:wx,lights_phong_pars_fragment:Ax,lights_physical_fragment:Rx,lights_physical_pars_fragment:Cx,lights_fragment_begin:Px,lights_fragment_maps:Lx,lights_fragment_end:Dx,lightprobes_pars_fragment:Ix,logdepthbuf_fragment:Nx,logdepthbuf_pars_fragment:Ux,logdepthbuf_pars_vertex:Ox,logdepthbuf_vertex:Fx,map_fragment:Bx,map_pars_fragment:kx,map_particle_fragment:zx,map_particle_pars_fragment:Hx,metalnessmap_fragment:Gx,metalnessmap_pars_fragment:Vx,morphinstance_vertex:Wx,morphcolor_vertex:Xx,morphnormal_vertex:qx,morphtarget_pars_vertex:Yx,morphtarget_vertex:$x,normal_fragment_begin:Zx,normal_fragment_maps:Kx,normal_pars_fragment:Jx,normal_pars_vertex:Qx,normal_vertex:jx,normalmap_pars_fragment:eS,clearcoat_normal_fragment_begin:tS,clearcoat_normal_fragment_maps:nS,clearcoat_pars_fragment:iS,iridescence_pars_fragment:rS,opaque_fragment:sS,packing:aS,premultiplied_alpha_fragment:oS,project_vertex:lS,dithering_fragment:cS,dithering_pars_fragment:uS,roughnessmap_fragment:fS,roughnessmap_pars_fragment:hS,shadowmap_pars_fragment:dS,shadowmap_pars_vertex:pS,shadowmap_vertex:mS,shadowmask_pars_fragment:_S,skinbase_vertex:gS,skinning_pars_vertex:vS,skinning_vertex:xS,skinnormal_vertex:SS,specularmap_fragment:MS,specularmap_pars_fragment:yS,tonemapping_fragment:ES,tonemapping_pars_fragment:bS,transmission_fragment:TS,transmission_pars_fragment:wS,uv_pars_fragment:AS,uv_pars_vertex:RS,uv_vertex:CS,worldpos_vertex:PS,background_vert:LS,background_frag:DS,backgroundCube_vert:IS,backgroundCube_frag:NS,cube_vert:US,cube_frag:OS,depth_vert:FS,depth_frag:BS,distance_vert:kS,distance_frag:zS,equirect_vert:HS,equirect_frag:GS,linedashed_vert:VS,linedashed_frag:WS,meshbasic_vert:XS,meshbasic_frag:qS,meshlambert_vert:YS,meshlambert_frag:$S,meshmatcap_vert:ZS,meshmatcap_frag:KS,meshnormal_vert:JS,meshnormal_frag:QS,meshphong_vert:jS,meshphong_frag:eM,meshphysical_vert:tM,meshphysical_frag:nM,meshtoon_vert:iM,meshtoon_frag:rM,points_vert:sM,points_frag:aM,shadow_vert:oM,shadow_frag:lM,sprite_vert:cM,sprite_frag:uM},we={common:{diffuse:{value:new vt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ze},alphaMap:{value:null},alphaMapTransform:{value:new Ze},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ze}},envmap:{envMap:{value:null},envMapRotation:{value:new Ze},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ze}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ze}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ze},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ze},normalScale:{value:new pt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ze},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ze}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ze}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ze}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new vt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new vt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ze},alphaTest:{value:0},uvTransform:{value:new Ze}},sprite:{diffuse:{value:new vt(16777215)},opacity:{value:1},center:{value:new pt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ze},alphaMap:{value:null},alphaMapTransform:{value:new Ze},alphaTest:{value:0}}},Ui={basic:{uniforms:Dn([we.common,we.specularmap,we.envmap,we.aomap,we.lightmap,we.fog]),vertexShader:je.meshbasic_vert,fragmentShader:je.meshbasic_frag},lambert:{uniforms:Dn([we.common,we.specularmap,we.envmap,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.fog,we.lights,{emissive:{value:new vt(0)},envMapIntensity:{value:1}}]),vertexShader:je.meshlambert_vert,fragmentShader:je.meshlambert_frag},phong:{uniforms:Dn([we.common,we.specularmap,we.envmap,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.fog,we.lights,{emissive:{value:new vt(0)},specular:{value:new vt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:je.meshphong_vert,fragmentShader:je.meshphong_frag},standard:{uniforms:Dn([we.common,we.envmap,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.roughnessmap,we.metalnessmap,we.fog,we.lights,{emissive:{value:new vt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:je.meshphysical_vert,fragmentShader:je.meshphysical_frag},toon:{uniforms:Dn([we.common,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.gradientmap,we.fog,we.lights,{emissive:{value:new vt(0)}}]),vertexShader:je.meshtoon_vert,fragmentShader:je.meshtoon_frag},matcap:{uniforms:Dn([we.common,we.bumpmap,we.normalmap,we.displacementmap,we.fog,{matcap:{value:null}}]),vertexShader:je.meshmatcap_vert,fragmentShader:je.meshmatcap_frag},points:{uniforms:Dn([we.points,we.fog]),vertexShader:je.points_vert,fragmentShader:je.points_frag},dashed:{uniforms:Dn([we.common,we.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:je.linedashed_vert,fragmentShader:je.linedashed_frag},depth:{uniforms:Dn([we.common,we.displacementmap]),vertexShader:je.depth_vert,fragmentShader:je.depth_frag},normal:{uniforms:Dn([we.common,we.bumpmap,we.normalmap,we.displacementmap,{opacity:{value:1}}]),vertexShader:je.meshnormal_vert,fragmentShader:je.meshnormal_frag},sprite:{uniforms:Dn([we.sprite,we.fog]),vertexShader:je.sprite_vert,fragmentShader:je.sprite_frag},background:{uniforms:{uvTransform:{value:new Ze},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:je.background_vert,fragmentShader:je.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ze}},vertexShader:je.backgroundCube_vert,fragmentShader:je.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:je.cube_vert,fragmentShader:je.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:je.equirect_vert,fragmentShader:je.equirect_frag},distance:{uniforms:Dn([we.common,we.displacementmap,{referencePosition:{value:new Z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:je.distance_vert,fragmentShader:je.distance_frag},shadow:{uniforms:Dn([we.lights,we.fog,{color:{value:new vt(0)},opacity:{value:1}}]),vertexShader:je.shadow_vert,fragmentShader:je.shadow_frag}};Ui.physical={uniforms:Dn([Ui.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ze},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ze},clearcoatNormalScale:{value:new pt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ze},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ze},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ze},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ze},sheen:{value:0},sheenColor:{value:new vt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ze},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ze},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ze},transmissionSamplerSize:{value:new pt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ze},attenuationDistance:{value:0},attenuationColor:{value:new vt(0)},specularColor:{value:new vt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ze},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ze},anisotropyVector:{value:new pt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ze}}]),vertexShader:je.meshphysical_vert,fragmentShader:je.meshphysical_frag};const nl={r:0,b:0,g:0},fM=new Bt,Zm=new Ze;Zm.set(-1,0,0,0,1,0,0,0,1);function hM(r,e,t,n,i,s){const a=new vt(0);let o=i===!0?0:1,l,c,u=null,d=0,h=null;function f(x){let y=x.isScene===!0?x.background:null;if(y&&y.isTexture){const S=x.backgroundBlurriness>0;y=e.get(y,S)}return y}function g(x){let y=!1;const S=f(x);S===null?p(a,o):S&&S.isColor&&(p(S,1),y=!0);const E=r.xr.getEnvironmentBlendMode();E==="additive"?t.buffers.color.setClear(0,0,0,1,s):E==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,s),(r.autoClear||y)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil))}function _(x,y){const S=f(y);S&&S.isCubeTexture?(c===void 0&&(c=new fr(new go(1,1,1),new gs({name:"BackgroundCubeMaterial",uniforms:ha(Ui.backgroundCube.uniforms),vertexShader:Ui.backgroundCube.vertexShader,fragmentShader:Ui.backgroundCube.fragmentShader,side:An,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(E,T,v){this.matrixWorld.copyPosition(v.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=S,c.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(fM.makeRotationFromEuler(y.backgroundRotation)).transpose(),S.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Zm),c.material.toneMapped=ut.getTransfer(S.colorSpace)!==bt,(u!==S||d!==S.version||h!==r.toneMapping)&&(c.material.needsUpdate=!0,u=S,d=S.version,h=r.toneMapping),c.layers.enableAll(),x.unshift(c,c.geometry,c.material,0,0,null)):S&&S.isTexture&&(l===void 0&&(l=new fr(new jl(2,2),new gs({name:"BackgroundMaterial",uniforms:ha(Ui.background.uniforms),vertexShader:Ui.background.vertexShader,fragmentShader:Ui.background.fragmentShader,side:ps,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=S,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=ut.getTransfer(S.colorSpace)!==bt,S.matrixAutoUpdate===!0&&S.updateMatrix(),l.material.uniforms.uvTransform.value.copy(S.matrix),(u!==S||d!==S.version||h!==r.toneMapping)&&(l.material.needsUpdate=!0,u=S,d=S.version,h=r.toneMapping),l.layers.enableAll(),x.unshift(l,l.geometry,l.material,0,0,null))}function p(x,y){x.getRGB(nl,qm(r)),t.buffers.color.setClear(nl.r,nl.g,nl.b,y,s)}function m(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(x,y=1){a.set(x),o=y,p(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(x){o=x,p(a,o)},render:g,addToRenderList:_,dispose:m}}function dM(r,e){const t=r.getParameter(r.MAX_VERTEX_ATTRIBS),n={},i=h(null);let s=i,a=!1;function o(L,D,U,R,N){let H=!1;const O=d(L,R,U,D);s!==O&&(s=O,c(s.object)),H=f(L,R,U,N),H&&g(L,R,U,N),N!==null&&e.update(N,r.ELEMENT_ARRAY_BUFFER),(H||a)&&(a=!1,S(L,D,U,R),N!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,e.get(N).buffer))}function l(){return r.createVertexArray()}function c(L){return r.bindVertexArray(L)}function u(L){return r.deleteVertexArray(L)}function d(L,D,U,R){const N=R.wireframe===!0;let H=n[D.id];H===void 0&&(H={},n[D.id]=H);const O=L.isInstancedMesh===!0?L.id:0;let G=H[O];G===void 0&&(G={},H[O]=G);let F=G[U.id];F===void 0&&(F={},G[U.id]=F);let P=F[N];return P===void 0&&(P=h(l()),F[N]=P),P}function h(L){const D=[],U=[],R=[];for(let N=0;N<t;N++)D[N]=0,U[N]=0,R[N]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:U,attributeDivisors:R,object:L,attributes:{},index:null}}function f(L,D,U,R){const N=s.attributes,H=D.attributes;let O=0;const G=U.getAttributes();for(const F in G)if(G[F].location>=0){const X=N[F];let ae=H[F];if(ae===void 0&&(F==="instanceMatrix"&&L.instanceMatrix&&(ae=L.instanceMatrix),F==="instanceColor"&&L.instanceColor&&(ae=L.instanceColor)),X===void 0||X.attribute!==ae||ae&&X.data!==ae.data)return!0;O++}return s.attributesNum!==O||s.index!==R}function g(L,D,U,R){const N={},H=D.attributes;let O=0;const G=U.getAttributes();for(const F in G)if(G[F].location>=0){let X=H[F];X===void 0&&(F==="instanceMatrix"&&L.instanceMatrix&&(X=L.instanceMatrix),F==="instanceColor"&&L.instanceColor&&(X=L.instanceColor));const ae={};ae.attribute=X,X&&X.data&&(ae.data=X.data),N[F]=ae,O++}s.attributes=N,s.attributesNum=O,s.index=R}function _(){const L=s.newAttributes;for(let D=0,U=L.length;D<U;D++)L[D]=0}function p(L){m(L,0)}function m(L,D){const U=s.newAttributes,R=s.enabledAttributes,N=s.attributeDivisors;U[L]=1,R[L]===0&&(r.enableVertexAttribArray(L),R[L]=1),N[L]!==D&&(r.vertexAttribDivisor(L,D),N[L]=D)}function x(){const L=s.newAttributes,D=s.enabledAttributes;for(let U=0,R=D.length;U<R;U++)D[U]!==L[U]&&(r.disableVertexAttribArray(U),D[U]=0)}function y(L,D,U,R,N,H,O){O===!0?r.vertexAttribIPointer(L,D,U,N,H):r.vertexAttribPointer(L,D,U,R,N,H)}function S(L,D,U,R){_();const N=R.attributes,H=U.getAttributes(),O=D.defaultAttributeValues;for(const G in H){const F=H[G];if(F.location>=0){let P=N[G];if(P===void 0&&(G==="instanceMatrix"&&L.instanceMatrix&&(P=L.instanceMatrix),G==="instanceColor"&&L.instanceColor&&(P=L.instanceColor)),P!==void 0){const X=P.normalized,ae=P.itemSize,ye=e.get(P);if(ye===void 0)continue;const Y=ye.buffer,oe=ye.type,he=ye.bytesPerElement,Se=oe===r.INT||oe===r.UNSIGNED_INT||P.gpuType===Of;if(P.isInterleavedBufferAttribute){const ue=P.data,Pe=ue.isInterleavedBuffer===!0?ue.stride:ue.itemSize,ct=P.offset;if(ue.isInstancedInterleavedBuffer||ue.isInstancedBufferAttribute){for(let Ae=0;Ae<F.locationSize;Ae++)m(F.location+Ae,ue.meshPerAttribute);L.isInstancedMesh!==!0&&R._maxInstanceCount===void 0&&(R._maxInstanceCount=ue.meshPerAttribute*ue.count)}else for(let Ae=0;Ae<F.locationSize;Ae++)p(F.location+Ae);r.bindBuffer(r.ARRAY_BUFFER,Y);for(let Ae=0;Ae<F.locationSize;Ae++)y(F.location+Ae,ae/F.locationSize,oe,X,Pe*he,(ct+ae/F.locationSize*Ae)*he,Se)}else{if(P.isInstancedBufferAttribute){for(let ue=0;ue<F.locationSize;ue++)m(F.location+ue,P.meshPerAttribute);L.isInstancedMesh!==!0&&R._maxInstanceCount===void 0&&(R._maxInstanceCount=P.meshPerAttribute*P.count)}else for(let ue=0;ue<F.locationSize;ue++)p(F.location+ue);r.bindBuffer(r.ARRAY_BUFFER,Y);for(let ue=0;ue<F.locationSize;ue++)y(F.location+ue,ae/F.locationSize,oe,X,ae*he,ae/F.locationSize*ue*he,Se)}}else if(O!==void 0){const X=O[G];if(X!==void 0)switch(X.length){case 2:r.vertexAttrib2fv(F.location,X);break;case 3:r.vertexAttrib3fv(F.location,X);break;case 4:r.vertexAttrib4fv(F.location,X);break;default:r.vertexAttrib1fv(F.location,X)}}}}x()}function E(){C();for(const L in n){const D=n[L];for(const U in D){const R=D[U];for(const N in R){const H=R[N];for(const O in H)u(H[O].object),delete H[O];delete R[N]}}delete n[L]}}function T(L){if(n[L.id]===void 0)return;const D=n[L.id];for(const U in D){const R=D[U];for(const N in R){const H=R[N];for(const O in H)u(H[O].object),delete H[O];delete R[N]}}delete n[L.id]}function v(L){for(const D in n){const U=n[D];for(const R in U){const N=U[R];if(N[L.id]===void 0)continue;const H=N[L.id];for(const O in H)u(H[O].object),delete H[O];delete N[L.id]}}}function M(L){for(const D in n){const U=n[D],R=L.isInstancedMesh===!0?L.id:0,N=U[R];if(N!==void 0){for(const H in N){const O=N[H];for(const G in O)u(O[G].object),delete O[G];delete N[H]}delete U[R],Object.keys(U).length===0&&delete n[D]}}}function C(){b(),a=!0,s!==i&&(s=i,c(s.object))}function b(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:o,reset:C,resetDefaultState:b,dispose:E,releaseStatesOfGeometry:T,releaseStatesOfObject:M,releaseStatesOfProgram:v,initAttributes:_,enableAttribute:p,disableUnusedAttributes:x}}function pM(r,e,t){let n;function i(l){n=l}function s(l,c){r.drawArrays(n,l,c),t.update(c,n,1)}function a(l,c,u){u!==0&&(r.drawArraysInstanced(n,l,c,u),t.update(c,n,u))}function o(l,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,u);let h=0;for(let f=0;f<u;f++)h+=c[f];t.update(h,n,1)}this.setMode=i,this.render=s,this.renderInstances=a,this.renderMultiDraw=o}function mM(r,e,t,n){let i;function s(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){const v=e.get("EXT_texture_filter_anisotropic");i=r.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function a(v){return!(v!==zi&&n.convert(v)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(v){const M=v===qi&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(v!==mi&&v!==ki&&!M&&n.convert(v)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_TYPE))}function l(v){if(v==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const u=l(c);u!==c&&($e("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);const d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),h=t.logarithmicDepthBuffer===!0&&d===!1;t.reversedDepthBuffer===!0&&d===!1&&$e("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&d===!0&&$e("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const f=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),g=r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=r.getParameter(r.MAX_TEXTURE_SIZE),p=r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),m=r.getParameter(r.MAX_VERTEX_ATTRIBS),x=r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),y=r.getParameter(r.MAX_VARYING_VECTORS),S=r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),E=r.getParameter(r.MAX_SAMPLES),T=r.getParameter(r.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:x,maxVaryings:y,maxFragmentUniforms:S,maxSamples:E,samples:T}}function _M(r){const e=this;let t=null,n=0,i=!1,s=!1;const a=new Mr,o=new Ze,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,h){const f=d.length!==0||h||n!==0||i;return i=h,n=d.length,f},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(d,h){t=u(d,h,0)},this.setState=function(d,h,f){const g=d.clippingPlanes,_=d.clipIntersection,p=d.clipShadows,m=r.get(d);if(!i||g===null||g.length===0||s&&!p)s?u(null):c();else{const x=s?0:n,y=x*4;let S=m.clippingState||null;l.value=S,S=u(g,h,y,f);for(let E=0;E!==y;++E)S[E]=t[E];m.clippingState=S,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=x}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(d,h,f,g){const _=d!==null?d.length:0;let p=null;if(_!==0){if(p=l.value,g!==!0||p===null){const m=f+_*4,x=h.matrixWorldInverse;o.getNormalMatrix(x),(p===null||p.length<m)&&(p=new Float32Array(m));for(let y=0,S=f;y!==_;++y,S+=4)a.copy(d[y]).applyMatrix4(x,o),a.normal.toArray(p,S),p[S+3]=a.constant}l.value=p,l.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,p}}class Kf extends Vi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new Gm(i),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new go(5,5,5),s=new gs({name:"CubemapFromEquirect",uniforms:ha(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:An,blending:js});s.uniforms.tEquirect.value=t;const a=new fr(i,s),o=t.minFilter;return t.minFilter===Rr&&(t.minFilter=Fn),new nf(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,i=!0){const s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,i);e.setRenderTarget(s)}}const Sd=256,gM=3,vM=20,Km=256,Jm=16,xM=3,SM=new Z,MM=new vt;class ql{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new nf(1,10,null),this._boxMesh=new fr(new go(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,i=100,s={}){const{size:a=256,position:o=SM}=s,l=this._renderer;this._setSize(a);const c=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);const d=l.autoClear,h=l.autoClearColor,f=l.autoClearDepth,g=l.autoClearStencil,_=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,_===null&&(e.background=l.getClearColor(MM));const p=new nf(n,i,u);return p.position.copy(o),p.update(l,e),l.autoClear=d,l.autoClearColor=h,l.autoClearDepth=f,l.autoClearStencil=g,e.background=_,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ed(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=yd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Sd,Yg(e))}_fromTexture(e,t){e.mapping===ca||e.mapping===lo?this._setSize(e.image.length===0?Sd:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);const n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){const e=this._cubeSize,t=Md(e,!1,!1),n=Math.log2(e)-gM;for(let i=0;i<=n;i++)t.texture.mipmaps.push({width:e>>i,height:e>>i});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){const t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Md(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){const i=this._boxMesh,s=this._cubeCamera;i.material=n,s.renderTarget=e,s.activeMipmapLevel=t;const a=e.width>>t;e.viewport.set(0,0,a,a),s.update(this._renderer,i),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===ca||e.mapping===lo?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ed()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=yd()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=yM(),this._integrationMaterial=EM());const t=this._cubeSize,n=e.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;const s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(t/Jm);for(let a=0;a<=n;a++){const o=ql.lodToRoughness(a,n);if(a>n-xM)s.roughness.value=o,this._renderCube(e,a,this._integrationMaterial);else{const l=o>0?Math.log2(t)+.5*Math.log2(6/(Km*Math.pow(o,4)))+.5:0;i.roughness.value=o,i.lodBias.value=l,this._renderCube(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=bM());const n=this._blurMaterial,i=n.uniforms,s=this._sourceTarget;i.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,i.envMap.value=s.texture,this._renderCube(e,0,n),i.envMap.value=e.texture,this._renderCube(s,0,n)}}function Md(r,e,t){return new Kf(r,{minFilter:Rr,generateMipmaps:e,type:qi,colorSpace:kl,depthBuffer:t})}function vo(r,e,t){return new gs({name:r,uniforms:e,vertexShader:je.cube_vert,fragmentShader:t,side:An,blending:js,depthTest:!1,depthWrite:!1})}function yM(){return vo("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Km}u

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
	`)}function EM(){return vo("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Jm}},`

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
	`)}function bM(){return vo("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${vM}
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
	`)}function yd(){return vo("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Ed(){return vo("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function TM(r){let e=new WeakMap,t=new WeakMap,n=null;function i(h,f=!1){return h==null?null:f?a(h):s(h)}function s(h){if(h&&h.isTexture){const f=h.mapping;if(f===vc||f===xc)if(e.has(h)){const g=e.get(h).texture;return o(g,h.mapping)}else{const g=h.image;if(g&&g.height>0){const _=new Kf(g.height);return _.fromEquirectangularTexture(r,h),e.set(h,_),h.addEventListener("dispose",c),o(_.texture,h.mapping)}else return null}}return h}function a(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){const f=h.mapping,g=f===vc||f===xc,_=f===ca||f===lo;if(g||_){let p=t.get(h);const m=p!==void 0?p.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==m)return n===null&&(n=new ql(r)),p=g?n.fromEquirectangular(h,p):n.fromCubemap(h,p),p.texture.pmremVersion=h.pmremVersion,t.set(h,p),p.texture;if(p!==void 0)return p.texture;{const x=h.image;return g&&x&&x.height>0||_&&x&&l(x)?(n===null&&(n=new ql(r)),p=g?n.fromEquirectangular(h):n.fromCubemap(h),p.texture.pmremVersion=h.pmremVersion,t.set(h,p),h.addEventListener("dispose",u),p.texture):null}}}return h}function o(h,f){return f===vc?h.mapping=ca:f===xc&&(h.mapping=lo),h}function l(h){let f=0;const g=6;for(let _=0;_<g;_++)h[_]!==void 0&&f++;return f===g}function c(h){const f=h.target;f.removeEventListener("dispose",c);const g=e.get(f);g!==void 0&&(e.delete(f),g.dispose())}function u(h){const f=h.target;f.removeEventListener("dispose",u);const g=t.get(f);g!==void 0&&(t.delete(f),g.dispose())}function d(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:d}}function wM(r){const e={};function t(n){if(e[n]!==void 0)return e[n];const i=r.getExtension(n);return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const i=t(n);return i===null&&yl("WebGLRenderer: "+n+" extension not supported."),i}}}function AM(r,e,t,n){const i={},s=new WeakMap,a=new FinalizationRegistry(g=>delete i[g]);function o(g){l(g.target)}function l(g){g.index!==null&&e.remove(g.index);for(const p in g.attributes)e.remove(g.attributes[p]);g.removeEventListener("dispose",o),delete i[g.id],a.unregister(g);const _=s.get(g);_&&(e.remove(_),s.delete(g)),n.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,t.memory.geometries--}function c(g,_){return i[_.id]!==void 0||(_.addEventListener("dispose",o),i[_.id]=new WeakRef(_),a.register(_,_.id,_),t.memory.geometries++),_}function u(g){const _=g.attributes;for(const p in _)e.update(_[p],r.ARRAY_BUFFER)}function d(g){const _=g.index,p=g.attributes.position;let m=0;if(p===void 0)return;const x=_!==null?_.array.length:p.array.length/3-1,y=p.count>=65535?zm:km,S=new y(Math.ceil(x/3)*6,1),E=S.array;if(_!==null){const v=_.array;m=_.version;for(let M=0,C=0;M<x;M+=3){const b=v[M+0],L=v[M+1],D=v[M+2];E[C++]=b,E[C++]=L,E[C++]=L,E[C++]=D,E[C++]=D,E[C++]=b}}else{m=p.version;for(let v=0,M=0;v<x;v+=3){const C=v+0,b=v+1,L=v+2;E[M++]=C,E[M++]=b,E[M++]=b,E[M++]=L,E[M++]=L,E[M++]=C}}S.version=m;const T=s.get(g);T&&e.remove(T),s.set(g,S)}function h(g){const _=s.get(g);if(_){const p=g.index;p!==null&&_.version<p.version&&d(g)}else d(g);return s.get(g)}function f(){for(const g in i){const _=i[g].deref();_!==void 0&&l(_)}}return{get:c,update:u,getWireframeAttribute:h,dispose:f}}function RM(r,e,t){let n;function i(d){n=d}let s,a;function o(d){s=d.type,a=d.bytesPerElement}function l(d,h){r.drawElements(n,h,s,d*a),t.update(h,n,1)}function c(d,h,f){f!==0&&(r.drawElementsInstanced(n,h,s,d*a,f),t.update(h,n,f))}function u(d,h,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,h,0,s,d,0,f);let _=0;for(let p=0;p<f;p++)_+=h[p];t.update(_,n,1)}this.setMode=i,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function CM(r){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,a,o){switch(t.calls++,a){case r.TRIANGLES:t.triangles+=o*(s/3);break;case r.LINES:t.lines+=o*(s/2);break;case r.LINE_STRIP:t.lines+=o*(s-1);break;case r.LINE_LOOP:t.lines+=o*s;break;case r.POINTS:t.points+=o*s;break;default:mt("WebGLInfo: Unknown draw mode:",a);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function PM(r,e,t){const n=new WeakMap,i=new Gt;function s(a,o,l){const c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=u!==void 0?u.length:0;let h=n.get(o);if(h===void 0||h.count!==d){let b=function(){M.dispose(),n.delete(o),o.removeEventListener("dispose",b)};var f=b;h!==void 0&&h.texture.dispose();const g=o.morphAttributes.position!==void 0,_=o.morphAttributes.normal!==void 0,p=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],x=o.morphAttributes.normal||[],y=o.morphAttributes.color||[];let S=0;g===!0&&(S=1),_===!0&&(S=2),p===!0&&(S=3);let E=o.attributes.position.count*S,T=1;E>e.maxTextureSize&&(T=Math.ceil(E/e.maxTextureSize),E=e.maxTextureSize);const v=new Float32Array(E*T*4*d),M=new Om(v,E,T,d);M.type=ki,M.needsUpdate=!0;const C=S*4;for(let L=0;L<d;L++){const D=m[L],U=x[L],R=y[L],N=E*T*4*L;for(let H=0;H<D.count;H++){const O=H*C;g===!0&&(i.fromBufferAttribute(D,H),v[N+O+0]=i.x,v[N+O+1]=i.y,v[N+O+2]=i.z,v[N+O+3]=0),_===!0&&(i.fromBufferAttribute(U,H),v[N+O+4]=i.x,v[N+O+5]=i.y,v[N+O+6]=i.z,v[N+O+7]=0),p===!0&&(i.fromBufferAttribute(R,H),v[N+O+8]=i.x,v[N+O+9]=i.y,v[N+O+10]=i.z,v[N+O+11]=R.itemSize===4?i.w:1)}}h={count:d,texture:M,size:new pt(E,T)},n.set(o,h),o.addEventListener("dispose",b)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(r,"morphTexture",a.morphTexture,t);else{let g=0;for(let p=0;p<c.length;p++)g+=c[p];const _=o.morphTargetsRelative?1:1-g;l.getUniforms().setValue(r,"morphTargetBaseInfluence",_),l.getUniforms().setValue(r,"morphTargetInfluences",c)}l.getUniforms().setValue(r,"morphTargetsTexture",h.texture,t),l.getUniforms().setValue(r,"morphTargetsTextureSize",h.size)}return{update:s}}function LM(r,e,t,n,i){let s=new WeakMap;function a(c){const u=i.render.frame,d=c.geometry,h=e.get(c,d);if(s.get(h)!==u&&(e.update(h),s.set(h,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),s.get(c)!==u&&(t.update(c.instanceMatrix,r.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,r.ARRAY_BUFFER),s.set(c,u))),c.isSkinnedMesh){const f=c.skeleton;s.get(f)!==u&&(f.update(),s.set(f,u))}return h}function o(){s=new WeakMap}function l(c){const u=c.target;u.removeEventListener("dispose",l),n.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:a,dispose:o}}const DM={[gm]:"LINEAR_TONE_MAPPING",[vm]:"REINHARD_TONE_MAPPING",[xm]:"CINEON_TONE_MAPPING",[Sm]:"ACES_FILMIC_TONE_MAPPING",[ym]:"AGX_TONE_MAPPING",[Em]:"NEUTRAL_TONE_MAPPING",[Mm]:"CUSTOM_TONE_MAPPING"};function IM(r,e,t,n,i,s){const a=new Vi(e,t,{type:r,depthBuffer:i,stencilBuffer:s,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let o=null,l=null,c=null;const u=new Ci;u.setAttribute("position",new un([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new un([0,2,0,0,2,0],2));const d=new bv({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),h=new fr(u,d),f=new Av(-1,1,1,-1,0,1);let g=null,_=null,p=!1,m,x=null,y=[],S=!1;this.setSize=function(E,T){a.setSize(E,T),o!==null&&o.setSize(E,T),l!==null&&l.setSize(E,T);for(let v=0;v<y.length;v++){const M=y[v];M.setSize&&M.setSize(E,T)}},this.setEffects=function(E){y=E,S=y.length>0&&y[0].isRenderPass===!0;const T=a.width,v=a.height;y.length>0&&o===null&&(o=new Vi(T,v,{type:qi,depthBuffer:!1,stencilBuffer:!1}),l=new Vi(T,v,{type:qi,depthBuffer:!1,stencilBuffer:!1}));const M=i===!0&&y.some(C=>C.needsDepthTexture===!0);M!==(a.depthTexture!==null)&&(M===!0&&c===null&&(c=new fa(T,v),s===!0&&(c.format=Cr,c.type=ua)),a.dispose(),a.depthTexture=M?c:null,a.resolveDepthBuffer=M,a.storeMultisampledDepthBuffer=M);for(let C=0;C<y.length;C++){const b=y[C];b.setSize&&b.setSize(T,v),M&&b.needsDepthTexture===!0&&b.setDepthTexture&&b.setDepthTexture(c)}},this.begin=function(E,T){if(p||E.toneMapping===or&&y.length===0)return!1;if(x=T,T!==null){const v=T.width,M=T.height;(a.width!==v||a.height!==M)&&this.setSize(v,M)}return S===!1&&E.setRenderTarget(a),m=E.toneMapping,E.toneMapping=or,!0},this.hasRenderPass=function(){return S},this.end=function(E,T){E.toneMapping=m,p=!0;let v=a,M=o;for(let C=0;C<y.length;C++){const b=y[C];b.enabled!==!1&&(b.render(E,M,v,T),b.needsSwap!==!1&&(v=M,M=M===o?l:o))}if(g!==E.outputColorSpace||_!==E.toneMapping){g=E.outputColorSpace,_=E.toneMapping,d.defines={},ut.getTransfer(g)===bt&&(d.defines.SRGB_TRANSFER="");const C=DM[_];C&&(d.defines[C]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=v.texture,E.setRenderTarget(x),E.render(h,f),x=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),u.dispose(),d.dispose()}}const Qm=new Rn,jm=new fa(1,1),e0=new Wm(1),t0=new Om,n0=new tv,i0=new Gm,bd=[],Td=[],wd=new Float32Array(16),Ad=new Float32Array(9),Rd=new Float32Array(4);function pa(r,e,t){const n=r[0];if(n<=0||n>0)return r;const i=e*t;let s=bd[i];if(s===void 0&&(s=new Float32Array(i),bd[i]=s),e!==0){n.toArray(s,0);for(let a=1,o=0;a!==e;++a)o+=t,r[a].toArray(s,o)}return s}function rn(r,e){if(r.length!==e.length)return!1;for(let t=0,n=r.length;t<n;t++)if(r[t]!==e[t])return!1;return!0}function sn(r,e){for(let t=0,n=e.length;t<n;t++)r[t]=e[t]}function ec(r,e){let t=Td[e];t===void 0&&(t=new Int32Array(e),Td[e]=t);for(let n=0;n!==e;++n)t[n]=r.allocateTextureUnit();return t}function NM(r,e){const t=this.cache;t[0]!==e&&(r.uniform1f(this.addr,e),t[0]=e)}function UM(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(rn(t,e))return;r.uniform2fv(this.addr,e),sn(t,e)}}function OM(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(r.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(rn(t,e))return;r.uniform3fv(this.addr,e),sn(t,e)}}function FM(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(rn(t,e))return;r.uniform4fv(this.addr,e),sn(t,e)}}function BM(r,e){const t=this.cache,n=e.elements;if(n===void 0){if(rn(t,e))return;r.uniformMatrix2fv(this.addr,!1,e),sn(t,e)}else{if(rn(t,n))return;Rd.set(n),r.uniformMatrix2fv(this.addr,!1,Rd),sn(t,n)}}function kM(r,e){const t=this.cache,n=e.elements;if(n===void 0){if(rn(t,e))return;r.uniformMatrix3fv(this.addr,!1,e),sn(t,e)}else{if(rn(t,n))return;Ad.set(n),r.uniformMatrix3fv(this.addr,!1,Ad),sn(t,n)}}function zM(r,e){const t=this.cache,n=e.elements;if(n===void 0){if(rn(t,e))return;r.uniformMatrix4fv(this.addr,!1,e),sn(t,e)}else{if(rn(t,n))return;wd.set(n),r.uniformMatrix4fv(this.addr,!1,wd),sn(t,n)}}function HM(r,e){const t=this.cache;t[0]!==e&&(r.uniform1i(this.addr,e),t[0]=e)}function GM(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(rn(t,e))return;r.uniform2iv(this.addr,e),sn(t,e)}}function VM(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(rn(t,e))return;r.uniform3iv(this.addr,e),sn(t,e)}}function WM(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(rn(t,e))return;r.uniform4iv(this.addr,e),sn(t,e)}}function XM(r,e){const t=this.cache;t[0]!==e&&(r.uniform1ui(this.addr,e),t[0]=e)}function qM(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(rn(t,e))return;r.uniform2uiv(this.addr,e),sn(t,e)}}function YM(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(rn(t,e))return;r.uniform3uiv(this.addr,e),sn(t,e)}}function $M(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(rn(t,e))return;r.uniform4uiv(this.addr,e),sn(t,e)}}function tc(r){return r.version===0&&(r.compareFunction=Nm,r.needsUpdate=!0),r}function ZM(r,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i);let s;this.type===r.SAMPLER_2D_SHADOW?s=tc(jm):s=Qm,t.setTexture2D(e||s,i)}function KM(r,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||n0,i)}function JM(r,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i);let s;this.type===r.SAMPLER_CUBE_SHADOW?s=tc(e0):s=i0,t.setTextureCube(e||s,i)}function QM(r,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||t0,i)}function jM(r){switch(r){case 5126:return NM;case 35664:return UM;case 35665:return OM;case 35666:return FM;case 35674:return BM;case 35675:return kM;case 35676:return zM;case 5124:case 35670:return HM;case 35667:case 35671:return GM;case 35668:case 35672:return VM;case 35669:case 35673:return WM;case 5125:return XM;case 36294:return qM;case 36295:return YM;case 36296:return $M;case 35678:case 36198:case 36298:case 36306:case 35682:return ZM;case 35679:case 36299:case 36307:return KM;case 35680:case 36300:case 36308:case 36293:return JM;case 36289:case 36303:case 36311:case 36292:return QM}}function ey(r,e){r.uniform1fv(this.addr,e)}function ty(r,e){const t=pa(e,this.size,2);r.uniform2fv(this.addr,t)}function ny(r,e){const t=pa(e,this.size,3);r.uniform3fv(this.addr,t)}function iy(r,e){const t=pa(e,this.size,4);r.uniform4fv(this.addr,t)}function ry(r,e){const t=pa(e,this.size,4);r.uniformMatrix2fv(this.addr,!1,t)}function sy(r,e){const t=pa(e,this.size,9);r.uniformMatrix3fv(this.addr,!1,t)}function ay(r,e){const t=pa(e,this.size,16);r.uniformMatrix4fv(this.addr,!1,t)}function oy(r,e){r.uniform1iv(this.addr,e)}function ly(r,e){r.uniform2iv(this.addr,e)}function cy(r,e){r.uniform3iv(this.addr,e)}function uy(r,e){r.uniform4iv(this.addr,e)}function fy(r,e){r.uniform1uiv(this.addr,e)}function hy(r,e){r.uniform2uiv(this.addr,e)}function dy(r,e){r.uniform3uiv(this.addr,e)}function py(r,e){r.uniform4uiv(this.addr,e)}function my(r,e,t){const n=this.cache,i=e.length,s=ec(t,i);rn(n,s)||(r.uniform1iv(this.addr,s),sn(n,s));let a;this.type===r.SAMPLER_2D_SHADOW?a=tc(jm):a=Qm;for(let o=0;o!==i;++o)t.setTexture2D(e[o]||a,s[o])}function _y(r,e,t){const n=this.cache,i=e.length,s=ec(t,i);rn(n,s)||(r.uniform1iv(this.addr,s),sn(n,s));for(let a=0;a!==i;++a)t.setTexture3D(e[a]||n0,s[a])}function gy(r,e,t){const n=this.cache,i=e.length,s=ec(t,i);rn(n,s)||(r.uniform1iv(this.addr,s),sn(n,s));let a;this.type===r.SAMPLER_CUBE_SHADOW?a=tc(e0):a=i0;for(let o=0;o!==i;++o)t.setTextureCube(e[o]||a,s[o])}function vy(r,e,t){const n=this.cache,i=e.length,s=ec(t,i);rn(n,s)||(r.uniform1iv(this.addr,s),sn(n,s));for(let a=0;a!==i;++a)t.setTexture2DArray(e[a]||t0,s[a])}function xy(r){switch(r){case 5126:return ey;case 35664:return ty;case 35665:return ny;case 35666:return iy;case 35674:return ry;case 35675:return sy;case 35676:return ay;case 5124:case 35670:return oy;case 35667:case 35671:return ly;case 35668:case 35672:return cy;case 35669:case 35673:return uy;case 5125:return fy;case 36294:return hy;case 36295:return dy;case 36296:return py;case 35678:case 36198:case 36298:case 36306:case 35682:return my;case 35679:case 36299:case 36307:return _y;case 35680:case 36300:case 36308:case 36293:return gy;case 36289:case 36303:case 36311:case 36292:return vy}}class Sy{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=jM(t.type)}}class My{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=xy(t.type)}}class yy{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const i=this.seq;for(let s=0,a=i.length;s!==a;++s){const o=i[s];o.setValue(e,t[o.id],n)}}}const Xc=/(\w+)(\])?(\[|\.)?/g;function Cd(r,e){r.seq.push(e),r.map[e.id]=e}function Ey(r,e,t){const n=r.name,i=n.length;for(Xc.lastIndex=0;;){const s=Xc.exec(n),a=Xc.lastIndex;let o=s[1];const l=s[2]==="]",c=s[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===i){Cd(t,c===void 0?new Sy(o,r,e):new My(o,r,e));break}else{let d=t.map[o];d===void 0&&(d=new yy(o),Cd(t,d)),t=d}}}class El{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){const o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);Ey(o,l,this)}const i=[],s=[];for(const a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?i.push(a):s.push(a);i.length>0&&(this.seq=i.concat(s))}setValue(e,t,n,i){const s=this.map[t];s!==void 0&&s.setValue(e,n,i)}setOptional(e,t,n){const i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let s=0,a=t.length;s!==a;++s){const o=t[s],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,i)}}static seqWithValue(e,t){const n=[];for(let i=0,s=e.length;i!==s;++i){const a=e[i];a.id in t&&n.push(a)}return n}}function Pd(r,e,t){const n=r.createShader(e);return r.shaderSource(n,t),r.compileShader(n),n}const by=37297;let Ty=0;function wy(r,e){const t=r.split(`
`),n=[],i=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let a=i;a<s;a++){const o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}const Ld=new Ze;function Ay(r){ut._getMatrix(Ld,ut.workingColorSpace,r);const e=`mat3( ${Ld.elements.map(t=>t.toFixed(4))} )`;switch(ut.getTransfer(r)){case zl:return[e,"LinearTransferOETF"];case bt:return[e,"sRGBTransferOETF"];default:return $e("WebGLProgram: Unsupported color space: ",r),[e,"LinearTransferOETF"]}}function Dd(r,e,t){const n=r.getShaderParameter(e,r.COMPILE_STATUS),s=(r.getShaderInfoLog(e)||"").trim();if(n&&s==="")return"";const a=/ERROR: 0:(\d+)/.exec(s);if(a){const o=parseInt(a[1]);return t.toUpperCase()+`

`+s+`

`+wy(r.getShaderSource(e),o)}else return s}function Ry(r,e){const t=Ay(e);return[`vec4 ${r}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const Cy={[gm]:"Linear",[vm]:"Reinhard",[xm]:"Cineon",[Sm]:"ACESFilmic",[ym]:"AgX",[Em]:"Neutral",[Mm]:"Custom"};function Py(r,e){const t=Cy[e];return t===void 0?($e("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+r+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+r+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const il=new Z;function Ly(){ut.getLuminanceCoefficients(il);const r=il.x.toFixed(4),e=il.y.toFixed(4),t=il.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${r}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Dy(r){return[r.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",r.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Oa).join(`
`)}function Iy(r){const e=[];for(const t in r){const n=r[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Ny(r,e){const t={},n=r.getProgramParameter(e,r.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){const s=r.getActiveAttrib(e,i),a=s.name;let o=1;s.type===r.FLOAT_MAT2&&(o=2),s.type===r.FLOAT_MAT3&&(o=3),s.type===r.FLOAT_MAT4&&(o=4),t[a]={type:s.type,location:r.getAttribLocation(e,a),locationSize:o}}return t}function Oa(r){return r!==""}function Id(r,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return r.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Nd(r,e){return r.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const Uy=/^[ \t]*#include +<([\w\d./]+)>/gm;function sf(r){return r.replace(Uy,Oy)}function Oy(r,e){const t=je[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return sf(t)}const Fy=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ud(r){return r.replace(Fy,By)}function By(r,e,t,n){let i="";for(let s=parseInt(e);s<parseInt(t);s++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return i}function Od(r){let e=`precision ${r.precision} float;
	precision ${r.precision} int;
	precision ${r.precision} sampler2D;
	precision ${r.precision} samplerCube;
	precision ${r.precision} sampler3D;
	precision ${r.precision} sampler2DArray;
	precision ${r.precision} sampler2DShadow;
	precision ${r.precision} samplerCubeShadow;
	precision ${r.precision} sampler2DArrayShadow;
	precision ${r.precision} isampler2D;
	precision ${r.precision} isampler3D;
	precision ${r.precision} isamplerCube;
	precision ${r.precision} isampler2DArray;
	precision ${r.precision} usampler2D;
	precision ${r.precision} usampler3D;
	precision ${r.precision} usamplerCube;
	precision ${r.precision} usampler2DArray;
	`;return r.precision==="highp"?e+=`
#define HIGH_PRECISION`:r.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:r.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}const ky={[gl]:"SHADOWMAP_TYPE_PCF",[Ua]:"SHADOWMAP_TYPE_VSM"};function zy(r){return ky[r.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const Hy={[lo]:"ENVMAP_MODE_REFRACTION"};function Gy(r){return r.envMap===!1?"ENVMAP_MODE_REFLECTION":Hy[r.envMapMode]||"ENVMAP_MODE_REFLECTION"}const Vy={[_m]:"ENVMAP_BLENDING_MULTIPLY",[Pg]:"ENVMAP_BLENDING_MIX",[Lg]:"ENVMAP_BLENDING_ADD"};function Wy(r){return r.envMap===!1?"ENVMAP_BLENDING_NONE":Vy[r.combine]||"ENVMAP_BLENDING_NONE"}function Xy(r,e,t,n){const i=r.getContext(),s=t.defines;let a=t.vertexShader,o=t.fragmentShader;const l=zy(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=Gy(t),d=Wy(t),h=Dy(t),f=Iy(s),g=i.createProgram();let _,p,m=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(_=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Oa).join(`
`),_.length>0&&(_+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Oa).join(`
`),p.length>0&&(p+=`
`)):(_=[Od(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Oa).join(`
`),p=[Od(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+d:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==or?"#define TONE_MAPPING":"",t.toneMapping!==or?je.tonemapping_pars_fragment:"",t.toneMapping!==or?Py("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",je.colorspace_pars_fragment,Ry("linearToOutputTexel",t.outputColorSpace),Ly(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Oa).join(`
`)),a=sf(a),a=Id(a,t),a=Nd(a,t),o=sf(o),o=Id(o,t),o=Nd(o,t),a=Ud(a),o=Ud(o),t.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,_=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,p=["#define varying in",t.glslVersion===qh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===qh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const x=m+_+a,y=m+p+o,S=Pd(i,i.VERTEX_SHADER,x),E=Pd(i,i.FRAGMENT_SHADER,y);i.attachShader(g,S),i.attachShader(g,E),t.index0AttributeName!==void 0?i.bindAttribLocation(g,0,t.index0AttributeName):t.hasPositionAttribute===!0&&i.bindAttribLocation(g,0,"position"),i.linkProgram(g);function T(b){if(r.debug.checkShaderErrors){const L=i.getProgramInfoLog(g)||"",D=i.getShaderInfoLog(S)||"",U=i.getShaderInfoLog(E)||"",R=L.trim(),N=D.trim(),H=U.trim();let O=!0,G=!0;if(i.getProgramParameter(g,i.LINK_STATUS)===!1)if(O=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(i,g,S,E);else{const F=Dd(i,S,"vertex"),P=Dd(i,E,"fragment");mt("WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(g,i.VALIDATE_STATUS)+`

Material Name: `+b.name+`
Material Type: `+b.type+`

Program Info Log: `+R+`
`+F+`
`+P)}else R!==""?$e("WebGLProgram: Program Info Log:",R):(N===""||H==="")&&(G=!1);G&&(b.diagnostics={runnable:O,programLog:R,vertexShader:{log:N,prefix:_},fragmentShader:{log:H,prefix:p}})}i.deleteShader(S),i.deleteShader(E),v=new El(i,g),M=Ny(i,g)}let v;this.getUniforms=function(){return v===void 0&&T(this),v};let M;this.getAttributes=function(){return M===void 0&&T(this),M};let C=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=i.getProgramParameter(g,by)),C},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Ty++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=S,this.fragmentShader=E,this}let qy=0;class Yy{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){const i=this._getShaderCacheForMaterial(e);return i.has(t)===!1&&(i.add(t),t.usedTimes++),i.has(n)===!1&&(i.add(n),n.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new $y(e),t.set(e,n)),n}}class $y{constructor(e){this.id=qy++,this.code=e,this.usedTimes=0}}function Zy(r){return r===ms||r===Fl||r===Bl}function Ky(r,e,t,n,i,s){const a=new Wf,o=new Yy,l=new Set,c=[],u=new Map,d=n.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(v){return l.add(v),v===0?"uv":`uv${v}`}function g(v,M,C,b,L,D){const U=b.fog,R=L.geometry,N=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?b.environment:null,H=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,O=e.get(v.envMap||N,H),G=h[v.type];let F=n.precision;v.precision!==null&&(F=n.getMaxPrecision(v.precision),F!==v.precision&&$e("WebGLProgram.getParameters:",v.precision,"not supported, using",F,"instead."));const P=R.morphAttributes.position||R.morphAttributes.normal||R.morphAttributes.color,X=P!==void 0?P.length:0;let ae=0;R.morphAttributes.position!==void 0&&(ae=1),R.morphAttributes.normal!==void 0&&(ae=2),R.morphAttributes.color!==void 0&&(ae=3);let ye,Y,oe,he;if(G){const ne=Ui[G];ye=ne.vertexShader,Y=ne.fragmentShader}else{ye=v.vertexShader,Y=v.fragmentShader;const ne=o.getVertexShaderStage(v),Re=o.getFragmentShaderStage(v);o.update(v,ne,Re),oe=ne.id,he=Re.id}const Se=r.getRenderTarget(),ue=r.state.buffers.depth.getReversed(),Pe=L.isInstancedMesh===!0,ct=L.isBatchedMesh===!0,Ae=!!v.map,qe=!!v.matcap,Ie=!!O,ze=Ie&&O.isPMREMTexture===!0,st=!!v.aoMap,at=!!v.lightMap,J=!!v.bumpMap&&v.wireframe===!1,Ye=!!v.normalMap,Mt=!!v.displacementMap,yt=!!v.emissiveMap,re=!!v.metalnessMap,Te=!!v.roughnessMap,Ge=v.anisotropy>0,k=v.clearcoat>0,Oe=v.diffuseRoughness>0,We=v.dispersion>0,He=v.retroreflectivity>0,fe=v.iridescence>0,et=v.sheen>0,Ne=v.transmission>0,Xe=Ge&&!!v.anisotropyMap,I=k&&!!v.clearcoatMap,w=k&&!!v.clearcoatNormalMap,V=k&&!!v.clearcoatRoughnessMap,le=Oe&&!!v.diffuseRoughnessMap,ie=fe&&!!v.iridescenceMap,pe=fe&&!!v.iridescenceThicknessMap,_e=et&&!!v.sheenColorMap,q=et&&!!v.sheenRoughnessMap,ee=!!v.specularMap,me=!!v.specularColorMap,B=!!v.specularIntensityMap,j=Ne&&!!v.transmissionMap,Q=Ne&&!!v.thicknessMap,ge=!!v.gradientMap,de=!!v.alphaMap,ve=v.alphaTest>0,ce=!!v.alphaHash,xe=!!v.extensions;let se=or;v.toneMapped&&(Se===null||Se.isXRRenderTarget===!0)&&(se=r.toneMapping);const te=ze?O.isCompressedCubeTexture?O.image[0].mipmaps:O.mipmaps:null,Me={shaderID:G,shaderType:v.type,shaderName:v.name,vertexShader:ye,fragmentShader:Y,defines:v.defines,customVertexShaderID:oe,customFragmentShaderID:he,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:F,batching:ct,batchingColor:ct&&L._colorsTexture!==null,instancing:Pe,instancingColor:Pe&&L.instanceColor!==null,instancingMorph:Pe&&L.morphTexture!==null,outputColorSpace:Se===null?r.outputColorSpace:Se.isXRRenderTarget===!0?Se.texture.colorSpace:ut.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:Ae,matcap:qe,envMap:Ie,envMapMode:Ie&&O.mapping,envMapPMREM:ze,envMapMaxLod:ze?te.length-1:null,envMapSize:ze?te[0].width:null,aoMap:st,lightMap:at,bumpMap:J,normalMap:Ye,displacementMap:Mt,emissiveMap:yt,normalMapObjectSpace:Ye&&v.normalMapType===Ng,normalMapTangentSpace:Ye&&v.normalMapType===Xh,packedNormalMap:Ye&&v.normalMapType===Xh&&Zy(v.normalMap.format),metalnessMap:re,roughnessMap:Te,anisotropy:Ge,anisotropyMap:Xe,clearcoat:k,clearcoatMap:I,clearcoatNormalMap:w,clearcoatRoughnessMap:V,diffuseRoughness:Oe,diffuseRoughnessMap:le,dispersion:We,retroreflection:He,iridescence:fe,iridescenceMap:ie,iridescenceThicknessMap:pe,sheen:et,sheenColorMap:_e,sheenRoughnessMap:q,specularMap:ee,specularColorMap:me,specularIntensityMap:B,transmission:Ne,transmissionMap:j,thicknessMap:Q,gradientMap:ge,opaque:v.transparent===!1&&v.blending===Za&&v.alphaToCoverage===!1,alphaMap:de,alphaTest:ve,alphaHash:ce,combine:v.combine,mapUv:Ae&&f(v.map.channel),aoMapUv:st&&f(v.aoMap.channel),lightMapUv:at&&f(v.lightMap.channel),bumpMapUv:J&&f(v.bumpMap.channel),normalMapUv:Ye&&f(v.normalMap.channel),displacementMapUv:Mt&&f(v.displacementMap.channel),emissiveMapUv:yt&&f(v.emissiveMap.channel),metalnessMapUv:re&&f(v.metalnessMap.channel),roughnessMapUv:Te&&f(v.roughnessMap.channel),anisotropyMapUv:Xe&&f(v.anisotropyMap.channel),clearcoatMapUv:I&&f(v.clearcoatMap.channel),clearcoatNormalMapUv:w&&f(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:V&&f(v.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:le&&f(v.diffuseRoughnessMap.channel),iridescenceMapUv:ie&&f(v.iridescenceMap.channel),iridescenceThicknessMapUv:pe&&f(v.iridescenceThicknessMap.channel),sheenColorMapUv:_e&&f(v.sheenColorMap.channel),sheenRoughnessMapUv:q&&f(v.sheenRoughnessMap.channel),specularMapUv:ee&&f(v.specularMap.channel),specularColorMapUv:me&&f(v.specularColorMap.channel),specularIntensityMapUv:B&&f(v.specularIntensityMap.channel),transmissionMapUv:j&&f(v.transmissionMap.channel),thicknessMapUv:Q&&f(v.thicknessMap.channel),alphaMapUv:de&&f(v.alphaMap.channel),vertexTangents:!!R.attributes.tangent&&(Ye||Ge),vertexNormals:!!R.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!R.attributes.color&&R.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!R.attributes.uv&&(Ae||de),fog:!!U,useFog:v.fog===!0,fogExp2:!!U&&U.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||R.attributes.normal===void 0&&Ye===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:ue,skinning:L.isSkinnedMesh===!0,hasPositionAttribute:R.attributes.position!==void 0,morphTargets:R.morphAttributes.position!==void 0,morphNormals:R.morphAttributes.normal!==void 0,morphColors:R.morphAttributes.color!==void 0,morphTargetsCount:X,morphTextureStride:ae,numSunLights:M.sun.length,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numSunLightShadows:M.sunShadowMap.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numLightProbeGrids:D.filter(ne=>ne.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:v.dithering,shadowMapEnabled:r.shadowMap.enabled&&C.length>0,shadowMapType:r.shadowMap.type,toneMapping:se,decodeVideoTexture:Ae&&v.map.isVideoTexture===!0&&ut.getTransfer(v.map.colorSpace)===bt,decodeVideoTextureEmissive:yt&&v.emissiveMap.isVideoTexture===!0&&ut.getTransfer(v.emissiveMap.colorSpace)===bt,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===nr,flipSided:v.side===An,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:xe&&v.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(xe&&v.extensions.multiDraw===!0||ct)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return Me.vertexUv1s=l.has(1),Me.vertexUv2s=l.has(2),Me.vertexUv3s=l.has(3),l.clear(),Me}function _(v){const M=[];if(v.shaderID?M.push(v.shaderID):(M.push(v.customVertexShaderID),M.push(v.customFragmentShaderID)),v.defines!==void 0)for(const C in v.defines)M.push(C),M.push(v.defines[C]);return v.isRawShaderMaterial===!1&&(p(M,v),m(M,v),M.push(r.outputColorSpace)),M.push(v.customProgramCacheKey),M.join()}function p(v,M){v.push(M.precision),v.push(M.outputColorSpace),v.push(M.envMapMode),v.push(M.envMapPMREM),v.push(M.envMapMaxLod),v.push(M.envMapSize),v.push(M.mapUv),v.push(M.alphaMapUv),v.push(M.lightMapUv),v.push(M.aoMapUv),v.push(M.bumpMapUv),v.push(M.normalMapUv),v.push(M.displacementMapUv),v.push(M.emissiveMapUv),v.push(M.metalnessMapUv),v.push(M.roughnessMapUv),v.push(M.anisotropyMapUv),v.push(M.clearcoatMapUv),v.push(M.clearcoatNormalMapUv),v.push(M.clearcoatRoughnessMapUv),v.push(M.diffuseRoughnessMapUv),v.push(M.iridescenceMapUv),v.push(M.iridescenceThicknessMapUv),v.push(M.sheenColorMapUv),v.push(M.sheenRoughnessMapUv),v.push(M.specularMapUv),v.push(M.specularColorMapUv),v.push(M.specularIntensityMapUv),v.push(M.transmissionMapUv),v.push(M.thicknessMapUv),v.push(M.combine),v.push(M.fogExp2),v.push(M.sizeAttenuation),v.push(M.morphTargetsCount),v.push(M.numSunLights),v.push(M.numDirLights),v.push(M.numPointLights),v.push(M.numSpotLights),v.push(M.numSpotLightMaps),v.push(M.numHemiLights),v.push(M.numRectAreaLights),v.push(M.numSunLightShadows),v.push(M.numDirLightShadows),v.push(M.numPointLightShadows),v.push(M.numSpotLightShadows),v.push(M.numSpotLightShadowsWithMaps),v.push(M.numLightProbes),v.push(M.numLightProbeGrids),v.push(M.shadowMapType),v.push(M.toneMapping),v.push(M.numClippingPlanes),v.push(M.numClipIntersection),v.push(M.depthPacking)}function m(v,M){a.disableAll(),M.instancing&&a.enable(0),M.instancingColor&&a.enable(1),M.instancingMorph&&a.enable(2),M.matcap&&a.enable(3),M.envMap&&a.enable(4),M.normalMapObjectSpace&&a.enable(5),M.normalMapTangentSpace&&a.enable(6),M.clearcoat&&a.enable(7),M.iridescence&&a.enable(8),M.alphaTest&&a.enable(9),M.vertexColors&&a.enable(10),M.vertexAlphas&&a.enable(11),M.vertexUv1s&&a.enable(12),M.vertexUv2s&&a.enable(13),M.vertexUv3s&&a.enable(14),M.vertexTangents&&a.enable(15),M.anisotropy&&a.enable(16),M.alphaHash&&a.enable(17),M.batching&&a.enable(18),M.dispersion&&a.enable(19),M.retroreflection&&a.enable(24),M.diffuseRoughness&&a.enable(25),M.batchingColor&&a.enable(20),M.gradientMap&&a.enable(21),M.packedNormalMap&&a.enable(22),M.vertexNormals&&a.enable(23),v.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reversedDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),M.numLightProbeGrids>0&&a.enable(22),M.hasPositionAttribute&&a.enable(23),v.push(a.mask)}function x(v){const M=h[v.type];let C;if(M){const b=Ui[M];C=Mv.clone(b.uniforms)}else C=v.uniforms;return C}function y(v,M){let C=u.get(M);return C!==void 0?++C.usedTimes:(C=new Xy(r,M,v,i),c.push(C),u.set(M,C)),C}function S(v){if(--v.usedTimes===0){const M=c.indexOf(v);c[M]=c[c.length-1],c.pop(),u.delete(v.cacheKey),v.destroy()}}function E(v){o.remove(v)}function T(){o.dispose()}return{getParameters:g,getProgramCacheKey:_,getUniforms:x,acquireProgram:y,releaseProgram:S,releaseShaderCache:E,programs:c,dispose:T}}function Jy(){let r=new WeakMap;function e(a){return r.has(a)}function t(a){let o=r.get(a);return o===void 0&&(o={},r.set(a,o)),o}function n(a){r.delete(a)}function i(a,o,l){r.get(a)[o]=l}function s(){r=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:s}}function Qy(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.material.id!==e.material.id?r.material.id-e.material.id:r.materialVariant!==e.materialVariant?r.materialVariant-e.materialVariant:r.z!==e.z?r.z-e.z:r.id-e.id}function Fd(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.z!==e.z?e.z-r.z:r.id-e.id}function Bd(){const r=[];let e=0;const t=[],n=[],i=[];function s(){e=0,t.length=0,n.length=0,i.length=0}function a(h){let f=0;return h.isInstancedMesh&&(f+=2),h.isSkinnedMesh&&(f+=1),f}function o(h,f,g,_,p,m){let x=r[e];return x===void 0?(x={id:h.id,object:h,geometry:f,material:g,materialVariant:a(h),groupOrder:_,renderOrder:h.renderOrder,z:p,group:m},r[e]=x):(x.id=h.id,x.object=h,x.geometry=f,x.material=g,x.materialVariant=a(h),x.groupOrder=_,x.renderOrder=h.renderOrder,x.z=p,x.group=m),e++,x}function l(h,f,g,_,p,m,x){x.reversedDepth===!0&&(p=-p);const y=o(h,f,g,_,p,m);g.transmission>0?n.push(y):g.transparent===!0?i.push(y):t.push(y)}function c(h,f,g,_,p,m){const x=o(h,f,g,_,p,m);g.transmission>0?n.unshift(x):g.transparent===!0?i.unshift(x):t.unshift(x)}function u(h,f){t.length>1&&t.sort(h||Qy),n.length>1&&n.sort(f||Fd),i.length>1&&i.sort(f||Fd)}function d(){for(let h=e,f=r.length;h<f;h++){const g=r[h];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:n,transparent:i,init:s,push:l,unshift:c,finish:d,sort:u}}function jy(){let r=new WeakMap;function e(n,i){const s=r.get(n);let a;return s===void 0?(a=new Bd,r.set(n,[a])):i>=s.length?(a=new Bd,s.push(a)):a=s[i],a}function t(){r=new WeakMap}return{get:e,dispose:t}}function e1(){const r={};return{get:function(e){if(r[e.id]!==void 0)return r[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new Z,color:new vt};break;case"SpotLight":t={position:new Z,direction:new Z,color:new vt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new Z,color:new vt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new Z,skyColor:new vt,groundColor:new vt};break;case"RectAreaLight":t={color:new vt,position:new Z,halfWidth:new Z,halfHeight:new Z};break}return r[e.id]=t,t}}}function t1(){const r={};return{get:function(e){if(r[e.id]!==void 0)return r[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pt};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pt};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pt,shadowCameraNear:1,shadowCameraFar:1e3};break}return r[e.id]=t,t}}}let n1=0;function i1(r,e){return(e.castShadow?2:0)-(r.castShadow?2:0)+(e.map?1:0)-(r.map?1:0)}function r1(r){const e=new e1,t=t1(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new Z);const i=new Z,s=new Bt,a=new Bt;function o(c){let u=0,d=0,h=0;for(let D=0;D<9;D++)n.probe[D].set(0,0,0);let f=0,g=0,_=0,p=0,m=0,x=0,y=0,S=0,E=0,T=0,v=0,M=0,C=0,b=0;c.sort(i1);for(let D=0,U=c.length;D<U;D++){const R=c[D],N=R.color,H=R.intensity,O=R.distance;let G=null;if(R.shadow&&R.shadow.map&&(R.shadow.map.texture.format===ms?G=R.shadow.map.texture:G=R.shadow.map.depthTexture||R.shadow.map.texture),R.isAmbientLight)u+=N.r*H,d+=N.g*H,h+=N.b*H;else if(R.isLightProbe){for(let F=0;F<9;F++)n.probe[F].addScaledVector(R.sh.coefficients[F],H);b++}else if(R.isSunLight){const F=e.get(R);if(F.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){const P=R.shadow,X=t.get(R);X.shadowIntensity=P.intensity,X.shadowBias=P.bias,X.shadowNormalBias=P.normalBias,X.shadowRadius=P.radius,X.shadowMapSize.copy(P.mapSize).multiply(P.getFrameExtents()),n.sunShadow[g]=X,n.sunShadowMap[g]=G;const ae=P.getViewportCount();for(let ye=0;ye<ae;ye++)n.sunShadowMatrix[_+ye]=P.getMatrix(ye),n.sunShadowCascade[_+ye]=P._cascadeData[ye];_+=ae,g++}n.sun[f]=F,f++}else if(R.isDirectionalLight){const F=e.get(R);if(F.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){const P=R.shadow,X=t.get(R);X.shadowIntensity=P.intensity,X.shadowBias=P.bias,X.shadowNormalBias=P.normalBias,X.shadowRadius=P.radius,X.shadowMapSize=P.mapSize,n.directionalShadow[p]=X,n.directionalShadowMap[p]=G,n.directionalShadowMatrix[p]=R.shadow.matrix,E++}n.directional[p]=F,p++}else if(R.isSpotLight){const F=e.get(R);F.position.setFromMatrixPosition(R.matrixWorld),F.color.copy(N).multiplyScalar(H),F.distance=O,F.coneCos=Math.cos(R.angle),F.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),F.decay=R.decay,n.spot[x]=F;const P=R.shadow;if(R.map&&(n.spotLightMap[M]=R.map,M++,P.updateMatrices(R),R.castShadow&&C++),n.spotLightMatrix[x]=P.matrix,R.castShadow){const X=t.get(R);X.shadowIntensity=P.intensity,X.shadowBias=P.bias,X.shadowNormalBias=P.normalBias,X.shadowRadius=P.radius,X.shadowMapSize=P.mapSize,n.spotShadow[x]=X,n.spotShadowMap[x]=G,v++}x++}else if(R.isRectAreaLight){const F=e.get(R);F.color.copy(N).multiplyScalar(H),F.halfWidth.set(R.width*.5,0,0),F.halfHeight.set(0,R.height*.5,0),n.rectArea[y]=F,y++}else if(R.isPointLight){const F=e.get(R);if(F.color.copy(R.color).multiplyScalar(R.intensity),F.distance=R.distance,F.decay=R.decay,R.castShadow){const P=R.shadow,X=t.get(R);X.shadowIntensity=P.intensity,X.shadowBias=P.bias,X.shadowNormalBias=P.normalBias,X.shadowRadius=P.radius,X.shadowMapSize=P.mapSize,X.shadowCameraNear=P.camera.near,X.shadowCameraFar=P.camera.far,n.pointShadow[m]=X,n.pointShadowMap[m]=G,n.pointShadowMatrix[m]=R.shadow.matrix,T++}n.point[m]=F,m++}else if(R.isHemisphereLight){const F=e.get(R);F.skyColor.copy(R.color).multiplyScalar(H),F.groundColor.copy(R.groundColor).multiplyScalar(H),n.hemi[S]=F,S++}}y>0&&(r.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=we.LTC_FLOAT_1,n.rectAreaLTC2=we.LTC_FLOAT_2):(n.rectAreaLTC1=we.LTC_HALF_1,n.rectAreaLTC2=we.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=d,n.ambient[2]=h;const L=n.hash;(L.sunLength!==f||L.directionalLength!==p||L.pointLength!==m||L.spotLength!==x||L.rectAreaLength!==y||L.hemiLength!==S||L.numSunShadows!==g||L.numDirectionalShadows!==E||L.numPointShadows!==T||L.numSpotShadows!==v||L.numSpotMaps!==M||L.numLightProbes!==b)&&(n.sun.length=f,n.directional.length=p,n.spot.length=x,n.rectArea.length=y,n.point.length=m,n.hemi.length=S,n.sunShadow.length=g,n.sunShadowMap.length=g,n.sunShadowMatrix.length=_,n.sunShadowCascade.length=_,n.directionalShadow.length=E,n.directionalShadowMap.length=E,n.directionalShadowMatrix.length=E,n.pointShadow.length=T,n.pointShadowMap.length=T,n.pointShadowMatrix.length=T,n.spotShadow.length=v,n.spotShadowMap.length=v,n.spotLightMatrix.length=v+M-C,n.spotLightMap.length=M,n.numSpotLightShadowsWithMaps=C,n.numLightProbes=b,L.sunLength=f,L.directionalLength=p,L.pointLength=m,L.spotLength=x,L.rectAreaLength=y,L.hemiLength=S,L.numSunShadows=g,L.numDirectionalShadows=E,L.numPointShadows=T,L.numSpotShadows=v,L.numSpotMaps=M,L.numLightProbes=b,n.version=n1++)}function l(c,u){let d=0,h=0,f=0,g=0,_=0,p=0;const m=u.matrixWorldInverse;for(let x=0,y=c.length;x<y;x++){const S=c[x];if(S.isSunLight){const E=n.sun[d];E.direction.setFromMatrixPosition(S.matrixWorld),E.direction.transformDirection(m),d++}else if(S.isDirectionalLight){const E=n.directional[h];E.direction.setFromMatrixPosition(S.matrixWorld),i.setFromMatrixPosition(S.target.matrixWorld),E.direction.sub(i),E.direction.transformDirection(m),h++}else if(S.isSpotLight){const E=n.spot[g];E.position.setFromMatrixPosition(S.matrixWorld),E.position.applyMatrix4(m),E.direction.setFromMatrixPosition(S.matrixWorld),i.setFromMatrixPosition(S.target.matrixWorld),E.direction.sub(i),E.direction.transformDirection(m),g++}else if(S.isRectAreaLight){const E=n.rectArea[_];E.position.setFromMatrixPosition(S.matrixWorld),E.position.applyMatrix4(m),a.identity(),s.copy(S.matrixWorld),s.premultiply(m),a.extractRotation(s),E.halfWidth.set(S.width*.5,0,0),E.halfHeight.set(0,S.height*.5,0),E.halfWidth.applyMatrix4(a),E.halfHeight.applyMatrix4(a),_++}else if(S.isPointLight){const E=n.point[f];E.position.setFromMatrixPosition(S.matrixWorld),E.position.applyMatrix4(m),f++}else if(S.isHemisphereLight){const E=n.hemi[p];E.direction.setFromMatrixPosition(S.matrixWorld),E.direction.transformDirection(m),p++}}}return{setup:o,setupView:l,state:n}}function kd(r){const e=new r1(r),t=[],n=[],i=[];function s(d){u.camera=d,t.length=0,n.length=0,i.length=0}function a(d){d.isLightProbeGrid?i.push(d):t.push(d)}function o(d){n.push(d)}function l(){e.setup(t),i.sort((d,h)=>d.priority-h.priority||d.id-h.id)}function c(d){e.setupView(t,d)}const u={lightsArray:t,shadowsArray:n,lightProbeGridArray:i,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:u,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function s1(r){let e=new WeakMap;function t(i,s=0){const a=e.get(i);let o;return a===void 0?(o=new kd(r),e.set(i,[o])):s>=a.length?(o=new kd(r),a.push(o)):o=a[s],o}function n(){e=new WeakMap}return{get:t,dispose:n}}const a1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,o1=`uniform sampler2D shadow_pass;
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
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,l1=[new Z(1,0,0),new Z(-1,0,0),new Z(0,1,0),new Z(0,-1,0),new Z(0,0,1),new Z(0,0,-1)],c1=[new Z(0,-1,0),new Z(0,-1,0),new Z(0,0,1),new Z(0,0,-1),new Z(0,-1,0),new Z(0,-1,0)],zd=new Bt,Ta=new Z,qc=new Z;function u1(r,e,t){let n=new Vl;const i=new pt,s=new pt,a=new Gt,o=new Tv,l=new wv,c={},u=t.maxTextureSize,d={[ps]:An,[An]:ps,[nr]:nr},h=new gs({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new pt},radius:{value:4}},vertexShader:a1,fragmentShader:o1}),f=h.clone();f.defines.HORIZONTAL_PASS=1;const g=new Ci;g.setAttribute("position",new us(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new fr(g,h),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=gl;let m=this.type;this.render=function(T,v,M){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||T.length===0)return;this.type===fg&&($e("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=gl);const C=r.getRenderTarget(),b=r.getActiveCubeFace(),L=r.getActiveMipmapLevel(),D=r.state;D.setBlending(js),D.buffers.depth.getReversed()===!0?D.buffers.color.setClear(0,0,0,0):D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);const U=m!==this.type;U&&v.traverse(function(R){R.material&&(Array.isArray(R.material)?R.material.forEach(N=>N.needsUpdate=!0):R.material.needsUpdate=!0)});for(let R=0,N=T.length;R<N;R++){const H=T[R],O=H.shadow;if(O===void 0){$e("WebGLShadowMap:",H,"has no shadow.");continue}if(O.autoUpdate===!1&&O.needsUpdate===!1)continue;i.copy(O.mapSize);const G=O.getFrameExtents();i.multiply(G),s.copy(O.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(s.x=Math.floor(u/G.x),i.x=s.x*G.x,O.mapSize.x=s.x),i.y>u&&(s.y=Math.floor(u/G.y),i.y=s.y*G.y,O.mapSize.y=s.y));const F=r.state.buffers.depth.getReversed();if(O.camera._reversedDepth=F,O.map===null||U===!0){if(O.map!==null&&(O.map.depthTexture!==null&&(O.map.depthTexture.dispose(),O.map.depthTexture=null),O.map.dispose()),this.type===Ua){if(H.isPointLight){$e("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}O.map=new Vi(i.x,i.y,{format:ms,type:qi,minFilter:Fn,magFilter:Fn,generateMipmaps:!1}),O.map.texture.name=H.name+".shadowMap",O.map.depthTexture=new fa(i.x,i.y,ki),O.map.depthTexture.name=H.name+".shadowMapDepth",O.map.depthTexture.format=Br,O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=pn,O.map.depthTexture.magFilter=pn}else H.isPointLight?(O.map=new Kf(i.x),O.map.depthTexture=new Wm(i.x,Xi)):(O.map=new Vi(i.x,i.y),O.map.depthTexture=new fa(i.x,i.y,Xi)),O.map.depthTexture.name=H.name+".shadowMap",O.map.depthTexture.format=Br,this.type===gl?(O.map.depthTexture.compareFunction=F?Im:Dm,O.map.depthTexture.minFilter=Fn,O.map.depthTexture.magFilter=Fn):(O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=pn,O.map.depthTexture.magFilter=pn);O.camera.updateProjectionMatrix()}O.map.isWebGLCubeRenderTarget!==!0&&(O.map.width!==i.x||O.map.height!==i.y)&&O.map.setSize(i.x,i.y);const P=O.map.isWebGLCubeRenderTarget?6:O.getViewportCount();H.isPointLight!==!0&&O.updateMatrices(H,M);const X=O.camera.layers.mask&4294967294?O.camera.layers:M.layers;for(let ae=0;ae<P;ae++){const ye=O.getCamera(ae);if(H.isPointLight){const Y=O.camera,oe=O.matrix,he=H.distance||Y.far;he!==Y.far&&(Y.far=he,Y.updateProjectionMatrix()),Ta.setFromMatrixPosition(H.matrixWorld),Y.position.copy(Ta),qc.copy(Y.position),qc.add(l1[ae]),Y.up.copy(c1[ae]),Y.lookAt(qc),Y.updateMatrixWorld(),oe.makeTranslation(-Ta.x,-Ta.y,-Ta.z),zd.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),O._frustum.setFromProjectionMatrix(zd,Y.coordinateSystem,Y.reversedDepth)}if(O.map.isWebGLCubeRenderTarget)r.setRenderTarget(O.map,ae),r.clear();else{ae===0&&(r.setRenderTarget(O.map),r.clear());const Y=O.getViewport(ae);a.set(s.x*Y.x,s.y*Y.y,s.x*Y.z,s.y*Y.w),D.viewport(a)}n=O.getFrustum(ae),S(v,M,ye,H,X,this.type)}O.isPointLightShadow!==!0&&this.type===Ua&&x(O,M),O.needsUpdate=!1}m=this.type,p.needsUpdate=!1,r.setRenderTarget(C,b,L)};function x(T,v){const M=e.update(_);h.defines.VSM_SAMPLES!==T.blurSamples&&(h.defines.VSM_SAMPLES=T.blurSamples,f.defines.VSM_SAMPLES=T.blurSamples,h.needsUpdate=!0,f.needsUpdate=!0),T.mapPass===null?T.mapPass=new Vi(i.x,i.y,{format:ms,type:qi}):(T.mapPass.width!==T.map.width||T.mapPass.height!==T.map.height)&&T.mapPass.setSize(T.map.width,T.map.height),h.uniforms.shadow_pass.value=T.map.depthTexture,h.uniforms.resolution.value.set(T.map.width,T.map.height),h.uniforms.radius.value=T.radius,r.setRenderTarget(T.mapPass),r.clear(),r.renderBufferDirect(v,null,M,h,_,null),f.uniforms.shadow_pass.value=T.mapPass.texture,f.uniforms.resolution.value.set(T.map.width,T.map.height),f.uniforms.radius.value=T.radius,r.setRenderTarget(T.map),r.clear(),r.renderBufferDirect(v,null,M,f,_,null)}function y(T,v,M,C){let b=null;const L=M.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(L!==void 0)b=L;else if(b=M.isPointLight===!0?l:o,r.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){const D=b.uuid,U=v.uuid;let R=c[D];R===void 0&&(R={},c[D]=R);let N=R[U];N===void 0&&(N=b.clone(),R[U]=N,v.addEventListener("dispose",E)),b=N}if(b.visible=v.visible,b.wireframe=v.wireframe,C===Ua?b.side=v.shadowSide!==null?v.shadowSide:v.side:b.side=v.shadowSide!==null?v.shadowSide:d[v.side],b.alphaMap=v.alphaMap,b.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,b.map=v.map,b.clipShadows=v.clipShadows,b.clippingPlanes=v.clippingPlanes,b.clipIntersection=v.clipIntersection,b.displacementMap=v.displacementMap,b.displacementScale=v.displacementScale,b.displacementBias=v.displacementBias,b.wireframeLinewidth=v.wireframeLinewidth,b.linewidth=v.linewidth,M.isPointLight===!0&&b.isMeshDistanceMaterial===!0){const D=r.properties.get(b);D.light=M}return b}function S(T,v,M,C,b,L){if(T.visible===!1)return;if(T.layers.test(b)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&L===Ua)&&(!T.frustumCulled||T.intersectsFrustum(n))){T.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,T.matrixWorld);const R=e.update(T),N=T.material;if(Array.isArray(N)){const H=R.groups;for(let O=0,G=H.length;O<G;O++){const F=H[O],P=N[F.materialIndex];if(P&&P.visible){const X=y(T,P,C,L);T.onBeforeShadow(r,T,v,M,R,X,F),r.renderBufferDirect(M,null,R,X,T,F),T.onAfterShadow(r,T,v,M,R,X,F)}}}else if(N.visible){const H=y(T,N,C,L);T.onBeforeShadow(r,T,v,M,R,H,null),r.renderBufferDirect(M,null,R,H,T,null),T.onAfterShadow(r,T,v,M,R,H,null)}}const U=T.children;for(let R=0,N=U.length;R<N;R++)S(U[R],v,M,C,b,L)}function E(T){T.target.removeEventListener("dispose",E);for(const M in c){const C=c[M],b=T.target.uuid;b in C&&(C[b].dispose(),delete C[b])}}}function f1(r,e){function t(){let B=!1;const j=new Gt;let Q=null;const ge=new Gt(0,0,0,0);return{setMask:function(de){Q!==de&&!B&&(r.colorMask(de,de,de,de),Q=de)},setLocked:function(de){B=de},setClear:function(de,ve,ce,xe,se){se===!0&&(de*=xe,ve*=xe,ce*=xe),j.set(de,ve,ce,xe),ge.equals(j)===!1&&(r.clearColor(de,ve,ce,xe),ge.copy(j))},reset:function(){B=!1,Q=null,ge.set(-1,0,0,0)}}}function n(){let B=!1,j=!1,Q=null,ge=null,de=null;return{setReversed:function(ve){if(j!==ve){const ce=e.get("EXT_clip_control");ve?ce.clipControlEXT(ce.LOWER_LEFT_EXT,ce.ZERO_TO_ONE_EXT):ce.clipControlEXT(ce.LOWER_LEFT_EXT,ce.NEGATIVE_ONE_TO_ONE_EXT),j=ve;const xe=de;de=null,this.setClear(xe)}},getReversed:function(){return j},setTest:function(ve){ve?ue(r.DEPTH_TEST):Pe(r.DEPTH_TEST)},setMask:function(ve){Q!==ve&&!B&&(r.depthMask(ve),Q=ve)},setFunc:function(ve){if(j&&(ve=Xg[ve]),ge!==ve){switch(ve){case gu:r.depthFunc(r.NEVER);break;case vu:r.depthFunc(r.ALWAYS);break;case xu:r.depthFunc(r.LESS);break;case oo:r.depthFunc(r.LEQUAL);break;case Su:r.depthFunc(r.EQUAL);break;case Mu:r.depthFunc(r.GEQUAL);break;case yu:r.depthFunc(r.GREATER);break;case Eu:r.depthFunc(r.NOTEQUAL);break;default:r.depthFunc(r.LEQUAL)}ge=ve}},setLocked:function(ve){B=ve},setClear:function(ve){de!==ve&&(de=ve,j&&(ve=1-ve),r.clearDepth(ve))},reset:function(){B=!1,Q=null,ge=null,de=null,j=!1}}}function i(){let B=!1,j=null,Q=null,ge=null,de=null,ve=null,ce=null,xe=null,se=null;return{setTest:function(te){B||(te?ue(r.STENCIL_TEST):Pe(r.STENCIL_TEST))},setMask:function(te){j!==te&&!B&&(r.stencilMask(te),j=te)},setFunc:function(te,Me,ne){(Q!==te||ge!==Me||de!==ne)&&(r.stencilFunc(te,Me,ne),Q=te,ge=Me,de=ne)},setOp:function(te,Me,ne){(ve!==te||ce!==Me||xe!==ne)&&(r.stencilOp(te,Me,ne),ve=te,ce=Me,xe=ne)},setLocked:function(te){B=te},setClear:function(te){se!==te&&(r.clearStencil(te),se=te)},reset:function(){B=!1,j=null,Q=null,ge=null,de=null,ve=null,ce=null,xe=null,se=null}}}const s=new t,a=new n,o=new i;let l={};const c=new WeakMap;let u={},d={},h={},f=new WeakMap,g=[],_=null,p=!1,m=null,x=null,y=null,S=null,E=null,T=null,v=null,M=new vt(0,0,0),C=0,b=!1,L=null,D=null,U=null,R=null,N=null;const H=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let O=!1,G=0;const F=r.getParameter(r.VERSION);F.indexOf("WebGL")!==-1?(G=parseFloat(/^WebGL (\d)/.exec(F)[1]),O=G>=1):F.indexOf("OpenGL ES")!==-1&&(G=parseFloat(/^OpenGL ES (\d)/.exec(F)[1]),O=G>=2);let P=null,X={};const ae=r.getParameter(r.SCISSOR_BOX),ye=r.getParameter(r.VIEWPORT),Y=new Gt().fromArray(ae),oe=new Gt().fromArray(ye);function he(B,j,Q,ge){const de=new Uint8Array(4),ve=r.createTexture();r.bindTexture(B,ve),r.texParameteri(B,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(B,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let ce=0;ce<Q;ce++)B===r.TEXTURE_3D||B===r.TEXTURE_2D_ARRAY?r.texImage3D(j,0,r.RGBA,1,1,ge,0,r.RGBA,r.UNSIGNED_BYTE,de):r.texImage2D(j+ce,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,de);return ve}const Se={};Se[r.TEXTURE_2D]=he(r.TEXTURE_2D,r.TEXTURE_2D,1),Se[r.TEXTURE_CUBE_MAP]=he(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),Se[r.TEXTURE_2D_ARRAY]=he(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),Se[r.TEXTURE_3D]=he(r.TEXTURE_3D,r.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ue(r.DEPTH_TEST),a.setFunc(oo),J(!1),Ye(Hh),ue(r.CULL_FACE),st(js);function ue(B){u[B]!==!0&&(r.enable(B),u[B]=!0)}function Pe(B){u[B]!==!1&&(r.disable(B),u[B]=!1)}function ct(B,j){return h[B]!==j?(r.bindFramebuffer(B,j),h[B]=j,B===r.DRAW_FRAMEBUFFER&&(h[r.FRAMEBUFFER]=j),B===r.FRAMEBUFFER&&(h[r.DRAW_FRAMEBUFFER]=j),!0):!1}function Ae(B,j){let Q=g,ge=!1;if(B){Q=f.get(j),Q===void 0&&(Q=[],f.set(j,Q));const de=B.textures;if(Q.length!==de.length||Q[0]!==r.COLOR_ATTACHMENT0){for(let ve=0,ce=de.length;ve<ce;ve++)Q[ve]=r.COLOR_ATTACHMENT0+ve;Q.length=de.length,ge=!0}}else Q[0]!==r.BACK&&(Q[0]=r.BACK,ge=!0);ge&&r.drawBuffers(Q)}function qe(B){return _!==B?(r.useProgram(B),_=B,!0):!1}const Ie={[Hs]:r.FUNC_ADD,[dg]:r.FUNC_SUBTRACT,[pg]:r.FUNC_REVERSE_SUBTRACT};Ie[mg]=r.MIN,Ie[_g]=r.MAX;const ze={[gg]:r.ZERO,[vg]:r.ONE,[xg]:r.SRC_COLOR,[pm]:r.SRC_ALPHA,[Tg]:r.SRC_ALPHA_SATURATE,[Eg]:r.DST_COLOR,[Mg]:r.DST_ALPHA,[Sg]:r.ONE_MINUS_SRC_COLOR,[mm]:r.ONE_MINUS_SRC_ALPHA,[bg]:r.ONE_MINUS_DST_COLOR,[yg]:r.ONE_MINUS_DST_ALPHA,[wg]:r.CONSTANT_COLOR,[Ag]:r.ONE_MINUS_CONSTANT_COLOR,[Rg]:r.CONSTANT_ALPHA,[Cg]:r.ONE_MINUS_CONSTANT_ALPHA};function st(B,j,Q,ge,de,ve,ce,xe,se,te){if(B===js){p===!0&&(Pe(r.BLEND),p=!1);return}if(p===!1&&(ue(r.BLEND),p=!0),B!==hg){if(B!==m||te!==b){if((x!==Hs||E!==Hs)&&(r.blendEquation(r.FUNC_ADD),x=Hs,E=Hs),te)switch(B){case Za:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case Gh:r.blendFunc(r.ONE,r.ONE);break;case Vh:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case Wh:r.blendFuncSeparate(r.DST_COLOR,r.ONE_MINUS_SRC_ALPHA,r.ZERO,r.ONE);break;default:mt("WebGLState: Invalid blending: ",B);break}else switch(B){case Za:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case Gh:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE,r.ONE,r.ONE);break;case Vh:mt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Wh:mt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:mt("WebGLState: Invalid blending: ",B);break}y=null,S=null,T=null,v=null,M.set(0,0,0),C=0,m=B,b=te}return}de=de||j,ve=ve||Q,ce=ce||ge,(j!==x||de!==E)&&(r.blendEquationSeparate(Ie[j],Ie[de]),x=j,E=de),(Q!==y||ge!==S||ve!==T||ce!==v)&&(r.blendFuncSeparate(ze[Q],ze[ge],ze[ve],ze[ce]),y=Q,S=ge,T=ve,v=ce),(xe.equals(M)===!1||se!==C)&&(r.blendColor(xe.r,xe.g,xe.b,se),M.copy(xe),C=se),m=B,b=!1}function at(B,j){B.side===nr?Pe(r.CULL_FACE):ue(r.CULL_FACE);let Q=B.side===An;j&&(Q=!Q),J(Q),B.blending===Za&&B.transparent===!1?st(js):st(B.blending,B.blendEquation,B.blendSrc,B.blendDst,B.blendEquationAlpha,B.blendSrcAlpha,B.blendDstAlpha,B.blendColor,B.blendAlpha,B.premultipliedAlpha),a.setFunc(B.depthFunc),a.setTest(B.depthTest),a.setMask(B.depthWrite),s.setMask(B.colorWrite);const ge=B.stencilWrite;o.setTest(ge),ge&&(o.setMask(B.stencilWriteMask),o.setFunc(B.stencilFunc,B.stencilRef,B.stencilFuncMask),o.setOp(B.stencilFail,B.stencilZFail,B.stencilZPass)),yt(B.polygonOffset,B.polygonOffsetFactor,B.polygonOffsetUnits),B.alphaToCoverage===!0?ue(r.SAMPLE_ALPHA_TO_COVERAGE):Pe(r.SAMPLE_ALPHA_TO_COVERAGE)}function J(B){L!==B&&(B?r.frontFace(r.CW):r.frontFace(r.CCW),L=B)}function Ye(B){B!==cg?(ue(r.CULL_FACE),B!==D&&(B===Hh?r.cullFace(r.BACK):B===ug?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):Pe(r.CULL_FACE),D=B}function Mt(B){B!==U&&(O&&r.lineWidth(B),U=B)}function yt(B,j,Q){B?(ue(r.POLYGON_OFFSET_FILL),(R!==j||N!==Q)&&(R=j,N=Q,a.getReversed()&&(j=-j,Q=-Q),r.polygonOffset(j,Q))):Pe(r.POLYGON_OFFSET_FILL)}function re(B){B?ue(r.SCISSOR_TEST):Pe(r.SCISSOR_TEST)}function Te(B){B===void 0&&(B=r.TEXTURE0+H-1),P!==B&&(r.activeTexture(B),P=B)}function Ge(B,j,Q){Q===void 0&&(P===null?Q=r.TEXTURE0+H-1:Q=P);let ge=X[Q];ge===void 0&&(ge={type:void 0,texture:void 0},X[Q]=ge),(ge.type!==B||ge.texture!==j)&&(P!==Q&&(r.activeTexture(Q),P=Q),r.bindTexture(B,j||Se[B]),ge.type=B,ge.texture=j)}function k(){const B=X[P];B!==void 0&&B.type!==void 0&&(r.bindTexture(B.type,null),B.type=void 0,B.texture=void 0)}function Oe(){try{r.compressedTexImage2D(...arguments)}catch(B){mt("WebGLState:",B)}}function We(){try{r.compressedTexImage3D(...arguments)}catch(B){mt("WebGLState:",B)}}function He(){try{r.texSubImage2D(...arguments)}catch(B){mt("WebGLState:",B)}}function fe(){try{r.texSubImage3D(...arguments)}catch(B){mt("WebGLState:",B)}}function et(){try{r.compressedTexSubImage2D(...arguments)}catch(B){mt("WebGLState:",B)}}function Ne(){try{r.compressedTexSubImage3D(...arguments)}catch(B){mt("WebGLState:",B)}}function Xe(){try{r.texStorage2D(...arguments)}catch(B){mt("WebGLState:",B)}}function I(){try{r.texStorage3D(...arguments)}catch(B){mt("WebGLState:",B)}}function w(){try{r.texImage2D(...arguments)}catch(B){mt("WebGLState:",B)}}function V(){try{r.texImage3D(...arguments)}catch(B){mt("WebGLState:",B)}}function le(B){return d[B]!==void 0?d[B]:r.getParameter(B)}function ie(B,j){d[B]!==j&&(r.pixelStorei(B,j),d[B]=j)}function pe(B){Y.equals(B)===!1&&(r.scissor(B.x,B.y,B.z,B.w),Y.copy(B))}function _e(B){oe.equals(B)===!1&&(r.viewport(B.x,B.y,B.z,B.w),oe.copy(B))}function q(B,j){let Q=c.get(j);Q===void 0&&(Q=new WeakMap,c.set(j,Q));let ge=Q.get(B);ge===void 0&&(ge=r.getUniformBlockIndex(j,B.name),r.uniformBlockBinding(j,ge,ge),Q.set(B,ge))}function ee(B,j,Q){const de=c.get(j).get(B);l[de]!==Q&&(r.bindBufferBase(r.UNIFORM_BUFFER,de,Q),l[de]=Q)}function me(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),a.setReversed(!1),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),r.pixelStorei(r.PACK_ALIGNMENT,4),r.pixelStorei(r.UNPACK_ALIGNMENT,4),r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,!1),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,r.BROWSER_DEFAULT_WEBGL),r.pixelStorei(r.PACK_ROW_LENGTH,0),r.pixelStorei(r.PACK_SKIP_PIXELS,0),r.pixelStorei(r.PACK_SKIP_ROWS,0),r.pixelStorei(r.UNPACK_ROW_LENGTH,0),r.pixelStorei(r.UNPACK_IMAGE_HEIGHT,0),r.pixelStorei(r.UNPACK_SKIP_PIXELS,0),r.pixelStorei(r.UNPACK_SKIP_ROWS,0),r.pixelStorei(r.UNPACK_SKIP_IMAGES,0),u={},d={},P=null,X={},h={},l={},f=new WeakMap,g=[],_=null,p=!1,m=null,x=null,y=null,S=null,E=null,T=null,v=null,M=new vt(0,0,0),C=0,b=!1,L=null,D=null,U=null,R=null,N=null,Y.set(0,0,r.canvas.width,r.canvas.height),oe.set(0,0,r.canvas.width,r.canvas.height),s.reset(),a.reset(),o.reset()}return{buffers:{color:s,depth:a,stencil:o},enable:ue,disable:Pe,bindFramebuffer:ct,drawBuffers:Ae,useProgram:qe,setBlending:st,setMaterial:at,setFlipSided:J,setCullFace:Ye,setLineWidth:Mt,setPolygonOffset:yt,setScissorTest:re,activeTexture:Te,bindTexture:Ge,unbindTexture:k,compressedTexImage2D:Oe,compressedTexImage3D:We,texImage2D:w,texImage3D:V,pixelStorei:ie,getParameter:le,updateUBOMapping:q,uniformBlockBinding:ee,texStorage2D:Xe,texStorage3D:I,texSubImage2D:He,texSubImage3D:fe,compressedTexSubImage2D:et,compressedTexSubImage3D:Ne,scissor:pe,viewport:_e,reset:me}}function h1(r,e,t,n,i,s,a){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new pt,u=new WeakMap,d=new Set;let h;const f=new WeakMap,g=new Set,_=new FinalizationRegistry(I=>g.delete(I));let p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(I,w){return p?new OffscreenCanvas(I,w):Gl("canvas")}function x(I,w,V){let le=1;const ie=Xe(I);if((ie.width>V||ie.height>V)&&(le=V/Math.max(ie.width,ie.height)),le<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){const pe=Math.floor(le*ie.width),_e=Math.floor(le*ie.height);h===void 0&&(h=m(pe,_e));const q=w?m(pe,_e):h;return q.width=pe,q.height=_e,q.getContext("2d").drawImage(I,0,0,pe,_e),$e("WebGLRenderer: Texture has been resized from ("+ie.width+"x"+ie.height+") to ("+pe+"x"+_e+")."),q}else return"data"in I&&$e("WebGLRenderer: Image in DataTexture is too big ("+ie.width+"x"+ie.height+")."),I;return I}function y(I){return I.generateMipmaps}function S(I){r.generateMipmap(I)}function E(I){return I.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?r.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?r.TEXTURE_2D_ARRAY:r.TEXTURE_2D}function T(I,w,V,le,ie,pe=!1){if(I!==null){if(r[I]!==void 0)return r[I];$e("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let _e;le&&(_e=e.get("EXT_texture_norm16"),_e||$e("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let q=w;if(w===r.RED&&(V===r.FLOAT&&(q=r.R32F),V===r.HALF_FLOAT&&(q=r.R16F),V===r.UNSIGNED_BYTE&&(q=r.R8),V===r.UNSIGNED_SHORT&&_e&&(q=_e.R16_EXT),V===r.SHORT&&_e&&(q=_e.R16_SNORM_EXT)),w===r.RED_INTEGER&&(V===r.UNSIGNED_BYTE&&(q=r.R8UI),V===r.UNSIGNED_SHORT&&(q=r.R16UI),V===r.UNSIGNED_INT&&(q=r.R32UI),V===r.BYTE&&(q=r.R8I),V===r.SHORT&&(q=r.R16I),V===r.INT&&(q=r.R32I)),w===r.RG&&(V===r.FLOAT&&(q=r.RG32F),V===r.HALF_FLOAT&&(q=r.RG16F),V===r.UNSIGNED_BYTE&&(q=r.RG8),V===r.UNSIGNED_SHORT&&_e&&(q=_e.RG16_EXT),V===r.SHORT&&_e&&(q=_e.RG16_SNORM_EXT)),w===r.RG_INTEGER&&(V===r.UNSIGNED_BYTE&&(q=r.RG8UI),V===r.UNSIGNED_SHORT&&(q=r.RG16UI),V===r.UNSIGNED_INT&&(q=r.RG32UI),V===r.BYTE&&(q=r.RG8I),V===r.SHORT&&(q=r.RG16I),V===r.INT&&(q=r.RG32I)),w===r.RGB_INTEGER&&(V===r.UNSIGNED_BYTE&&(q=r.RGB8UI),V===r.UNSIGNED_SHORT&&(q=r.RGB16UI),V===r.UNSIGNED_INT&&(q=r.RGB32UI),V===r.BYTE&&(q=r.RGB8I),V===r.SHORT&&(q=r.RGB16I),V===r.INT&&(q=r.RGB32I)),w===r.RGBA_INTEGER&&(V===r.UNSIGNED_BYTE&&(q=r.RGBA8UI),V===r.UNSIGNED_SHORT&&(q=r.RGBA16UI),V===r.UNSIGNED_INT&&(q=r.RGBA32UI),V===r.BYTE&&(q=r.RGBA8I),V===r.SHORT&&(q=r.RGBA16I),V===r.INT&&(q=r.RGBA32I)),w===r.RGB&&(V===r.UNSIGNED_SHORT&&_e&&(q=_e.RGB16_EXT),V===r.SHORT&&_e&&(q=_e.RGB16_SNORM_EXT),V===r.UNSIGNED_INT_5_9_9_9_REV&&(q=r.RGB9_E5),V===r.UNSIGNED_INT_10F_11F_11F_REV&&(q=r.R11F_G11F_B10F)),w===r.RGBA){const ee=pe?zl:ut.getTransfer(ie);V===r.FLOAT&&(q=r.RGBA32F),V===r.HALF_FLOAT&&(q=r.RGBA16F),V===r.UNSIGNED_BYTE&&(q=ee===bt?r.SRGB8_ALPHA8:r.RGBA8),V===r.UNSIGNED_SHORT&&_e&&(q=_e.RGBA16_EXT),V===r.SHORT&&_e&&(q=_e.RGBA16_SNORM_EXT),V===r.UNSIGNED_SHORT_4_4_4_4&&(q=r.RGBA4),V===r.UNSIGNED_SHORT_5_5_5_1&&(q=r.RGB5_A1)}return(q===r.R16F||q===r.R32F||q===r.RG16F||q===r.RG32F||q===r.RGBA16F||q===r.RGBA32F)&&e.get("EXT_color_buffer_float"),q}function v(I,w){let V;return I?w===null||w===Xi||w===ua?V=r.DEPTH24_STENCIL8:w===ki?V=r.DEPTH32F_STENCIL8:w===uo&&(V=r.DEPTH24_STENCIL8,$e("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===Xi||w===ua?V=r.DEPTH_COMPONENT24:w===ki?V=r.DEPTH_COMPONENT32F:w===uo&&(V=r.DEPTH_COMPONENT16),V}function M(I,w){return y(I)===!0||I.isFramebufferTexture&&I.minFilter!==pn&&I.minFilter!==Fn?Math.log2(Math.max(w.width,w.height))+1:I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?w.mipmaps.length:1}function C(I){const w=new WeakRef(I);n.get(I).__ref=w,g.add(w),_.register(I,w,w)}function b(I){const w=n.get(I).__ref;w!==void 0&&(g.delete(w),_.unregister(w))}function L(I){U(I.target)}function D(I){R(I.target)}function U(I){I.removeEventListener("dispose",L),b(I),H(I),I.isVideoTexture&&u.delete(I),I.isHTMLTexture&&d.delete(I)}function R(I){I.removeEventListener("dispose",D),b(I),G(I)}function N(){for(const I of g){const w=I.deref();w!==void 0&&(w.isRenderTarget===!0?R(w):U(w))}g.clear(),d.clear()}function H(I){const w=n.get(I);if(w.__webglInit===void 0)return;const V=I.source,le=f.get(V);if(le){const ie=le[w.__cacheKey];ie.usedTimes--,ie.usedTimes===0&&O(I),Object.keys(le).length===0&&f.delete(V)}n.remove(I)}function O(I){const w=n.get(I);r.deleteTexture(w.__webglTexture);const V=I.source,le=f.get(V);delete le[w.__cacheKey],a.memory.textures--}function G(I){const w=n.get(I);w.__depthDisposeCallback&&w.__depthDisposeCallback();const V=I.depthTexture;if(V&&V.renderTarget===I&&U(V),I.isWebGLCubeRenderTarget)for(let ie=0;ie<6;ie++){if(Array.isArray(w.__webglFramebuffer[ie]))for(let pe=0;pe<w.__webglFramebuffer[ie].length;pe++)r.deleteFramebuffer(w.__webglFramebuffer[ie][pe]);else r.deleteFramebuffer(w.__webglFramebuffer[ie]);w.__webglDepthbuffer&&r.deleteRenderbuffer(w.__webglDepthbuffer[ie])}else{if(Array.isArray(w.__webglFramebuffer))for(let ie=0;ie<w.__webglFramebuffer.length;ie++)r.deleteFramebuffer(w.__webglFramebuffer[ie]);else r.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&r.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&r.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let ie=0;ie<w.__webglColorRenderbuffer.length;ie++)w.__webglColorRenderbuffer[ie]&&r.deleteRenderbuffer(w.__webglColorRenderbuffer[ie]);w.__webglDepthRenderbuffer&&r.deleteRenderbuffer(w.__webglDepthRenderbuffer)}const le=I.textures;for(let ie=0,pe=le.length;ie<pe;ie++){const _e=n.get(le[ie]);_e.__webglTexture&&(r.deleteTexture(_e.__webglTexture),a.memory.textures--),n.remove(le[ie])}n.remove(I)}let F=0;function P(){F=0}function X(){return F}function ae(I){F=I}function ye(){const I=F;return I>=i.maxTextures&&$e("WebGLTextures: Trying to use "+(I+1)+" texture units while this GPU supports only "+i.maxTextures),F+=1,I}function Y(I){const w=[];return w.push(I.wrapS),w.push(I.wrapT),w.push(I.wrapR||0),w.push(I.magFilter),w.push(I.minFilter),w.push(I.anisotropy),w.push(I.internalFormat),w.push(I.format),w.push(I.type),w.push(I.generateMipmaps),w.push(I.mipmapsAutoUpdate),w.push(I.premultiplyAlpha),w.push(I.flipY),w.push(I.unpackAlignment),w.push(I.colorSpace),w.join()}function oe(I,w){const V=n.get(I);if(I.isVideoTexture&&et(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&V.__version!==I.version){const le=I.image;if(le===null)$e("WebGLRenderer: Texture marked for update but no image data found.");else if(le.complete===!1)$e("WebGLRenderer: Texture marked for update but image is incomplete");else{at(V,I,w);return}}else I.isExternalTexture&&(V.__webglTexture=I.sourceTexture?I.sourceTexture:null);t.bindTexture(r.TEXTURE_2D,V.__webglTexture,r.TEXTURE0+w)}function he(I,w){const V=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&V.__version!==I.version){at(V,I,w);return}else I.isExternalTexture&&(V.__webglTexture=I.sourceTexture?I.sourceTexture:null);t.bindTexture(r.TEXTURE_2D_ARRAY,V.__webglTexture,r.TEXTURE0+w)}function Se(I,w){const V=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&V.__version!==I.version){at(V,I,w);return}t.bindTexture(r.TEXTURE_3D,V.__webglTexture,r.TEXTURE0+w)}function ue(I,w){const V=n.get(I);if(I.version>0&&V.__version!==I.version){J(V,I,w);return}t.bindTexture(r.TEXTURE_CUBE_MAP,V.__webglTexture,r.TEXTURE0+w)}const Pe={[co]:r.REPEAT,[rr]:r.CLAMP_TO_EDGE,[bu]:r.MIRRORED_REPEAT},ct={[pn]:r.NEAREST,[Dg]:r.NEAREST_MIPMAP_NEAREST,[No]:r.NEAREST_MIPMAP_LINEAR,[Fn]:r.LINEAR,[Sc]:r.LINEAR_MIPMAP_NEAREST,[Rr]:r.LINEAR_MIPMAP_LINEAR},Ae={[Og]:r.NEVER,[Nm]:r.ALWAYS,[Fg]:r.LESS,[Dm]:r.LEQUAL,[Bg]:r.EQUAL,[Im]:r.GEQUAL,[kg]:r.GREATER,[zg]:r.NOTEQUAL};function qe(I,w){if(w.type===ki&&e.has("OES_texture_float_linear")===!1&&(w.magFilter===Fn||w.magFilter===Sc||w.magFilter===No||w.magFilter===Rr||w.minFilter===Fn||w.minFilter===Sc||w.minFilter===No||w.minFilter===Rr)&&$e("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),r.texParameteri(I,r.TEXTURE_WRAP_S,Pe[w.wrapS]),r.texParameteri(I,r.TEXTURE_WRAP_T,Pe[w.wrapT]),(I===r.TEXTURE_3D||I===r.TEXTURE_2D_ARRAY)&&r.texParameteri(I,r.TEXTURE_WRAP_R,Pe[w.wrapR]),r.texParameteri(I,r.TEXTURE_MAG_FILTER,ct[w.magFilter]),r.texParameteri(I,r.TEXTURE_MIN_FILTER,ct[w.minFilter]),w.compareFunction&&(r.texParameteri(I,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(I,r.TEXTURE_COMPARE_FUNC,Ae[w.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===pn||w.minFilter!==No&&w.minFilter!==Rr||w.type===ki&&e.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){const V=e.get("EXT_texture_filter_anisotropic");r.texParameterf(I,V.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,i.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}function Ie(I,w){let V=!1;I.__webglInit===void 0&&(I.__webglInit=!0,w.addEventListener("dispose",L),C(w));const le=w.source;let ie=f.get(le);ie===void 0&&(ie={},f.set(le,ie));const pe=Y(w);if(pe!==I.__cacheKey){ie[pe]===void 0&&(ie[pe]={texture:r.createTexture(),usedTimes:0},a.memory.textures++,V=!0),ie[pe].usedTimes++;const _e=ie[I.__cacheKey];_e!==void 0&&(ie[I.__cacheKey].usedTimes--,_e.usedTimes===0&&O(w)),I.__cacheKey=pe,I.__webglTexture=ie[pe].texture}return V}function ze(I,w,V){return Math.floor(Math.floor(I/V)/w)}function st(I,w,V,le){const pe=I.updateRanges;if(pe.length===0)t.texSubImage2D(r.TEXTURE_2D,0,0,0,w.width,w.height,V,le,w.data);else{pe.sort((B,j)=>B.start-j.start);let _e=0;for(let B=1;B<pe.length;B++){const j=pe[_e],Q=pe[B],ge=j.start+j.count,de=ze(Q.start,w.width,4),ve=ze(j.start,w.width,4);Q.start<=ge+1&&de===ve&&ze(Q.start+Q.count-1,w.width,4)===de?j.count=Math.max(j.count,Q.start+Q.count-j.start):(++_e,pe[_e]=Q)}pe.length=_e+1;const q=t.getParameter(r.UNPACK_ROW_LENGTH),ee=t.getParameter(r.UNPACK_SKIP_PIXELS),me=t.getParameter(r.UNPACK_SKIP_ROWS);t.pixelStorei(r.UNPACK_ROW_LENGTH,w.width);for(let B=0,j=pe.length;B<j;B++){const Q=pe[B],ge=Math.floor(Q.start/4),de=Math.ceil(Q.count/4),ve=ge%w.width,ce=Math.floor(ge/w.width),xe=de,se=1;t.pixelStorei(r.UNPACK_SKIP_PIXELS,ve),t.pixelStorei(r.UNPACK_SKIP_ROWS,ce),t.texSubImage2D(r.TEXTURE_2D,0,ve,ce,xe,se,V,le,w.data)}I.clearUpdateRanges(),t.pixelStorei(r.UNPACK_ROW_LENGTH,q),t.pixelStorei(r.UNPACK_SKIP_PIXELS,ee),t.pixelStorei(r.UNPACK_SKIP_ROWS,me)}}function at(I,w,V){let le=r.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(le=r.TEXTURE_2D_ARRAY),w.isData3DTexture&&(le=r.TEXTURE_3D);const ie=Ie(I,w),pe=w.source;t.bindTexture(le,I.__webglTexture,r.TEXTURE0+V);const _e=n.get(pe);if(pe.version!==_e.__version||ie===!0){if(t.activeTexture(r.TEXTURE0+V),(typeof ImageBitmap<"u"&&w.image instanceof ImageBitmap)===!1){const se=ut.getPrimaries(ut.workingColorSpace),te=w.colorSpace===yr?null:ut.getPrimaries(w.colorSpace),Me=w.colorSpace===yr||se===te?r.NONE:r.BROWSER_DEFAULT_WEBGL;t.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,w.flipY),t.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),t.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,Me)}t.pixelStorei(r.UNPACK_ALIGNMENT,w.unpackAlignment);let ee=x(w.image,!1,i.maxTextureSize);ee=Ne(w,ee);const me=s.convert(w.format,w.colorSpace),B=s.convert(w.type);let j=T(w.internalFormat,me,B,w.normalized,w.colorSpace,w.isVideoTexture);qe(le,w);let Q;const ge=w.mipmaps,de=w.isVideoTexture!==!0,ve=_e.__version===void 0||ie===!0,ce=pe.dataReady,xe=M(w,ee);if(w.isDepthTexture)j=v(w.format===Cr,w.type),ve&&(de?t.texStorage2D(r.TEXTURE_2D,1,j,ee.width,ee.height):t.texImage2D(r.TEXTURE_2D,0,j,ee.width,ee.height,0,me,B,null));else if(w.isDataTexture)if(ge.length>0){de&&ve&&t.texStorage2D(r.TEXTURE_2D,xe,j,ge[0].width,ge[0].height);for(let se=0,te=ge.length;se<te;se++)Q=ge[se],de?ce&&t.texSubImage2D(r.TEXTURE_2D,se,0,0,Q.width,Q.height,me,B,Q.data):t.texImage2D(r.TEXTURE_2D,se,j,Q.width,Q.height,0,me,B,Q.data);w.generateMipmaps=!1}else de?(ve&&t.texStorage2D(r.TEXTURE_2D,xe,j,ee.width,ee.height),ce&&st(w,ee,me,B)):t.texImage2D(r.TEXTURE_2D,0,j,ee.width,ee.height,0,me,B,ee.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){de&&ve&&t.texStorage3D(r.TEXTURE_2D_ARRAY,xe,j,ge[0].width,ge[0].height,ee.depth);for(let se=0,te=ge.length;se<te;se++)if(Q=ge[se],w.format!==zi)if(me!==null)if(de){if(ce)if(w.layerUpdates.size>0){const Me=xd(Q.width,Q.height,w.format,w.type);for(const ne of w.layerUpdates){const Re=Q.data.subarray(ne*Me/Q.data.BYTES_PER_ELEMENT,(ne+1)*Me/Q.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,se,0,0,ne,Q.width,Q.height,1,me,Re)}}else t.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,se,0,0,0,Q.width,Q.height,ee.depth,me,Q.data)}else t.compressedTexImage3D(r.TEXTURE_2D_ARRAY,se,j,Q.width,Q.height,ee.depth,0,Q.data,0,0);else $e("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else de?ce&&t.texSubImage3D(r.TEXTURE_2D_ARRAY,se,0,0,0,Q.width,Q.height,ee.depth,me,B,Q.data):t.texImage3D(r.TEXTURE_2D_ARRAY,se,j,Q.width,Q.height,ee.depth,0,me,B,Q.data);w.layerUpdates.size>0&&w.clearLayerUpdates()}else{de&&ve&&t.texStorage2D(r.TEXTURE_2D,xe,j,ge[0].width,ge[0].height);for(let se=0,te=ge.length;se<te;se++)Q=ge[se],w.format!==zi?me!==null?de?ce&&t.compressedTexSubImage2D(r.TEXTURE_2D,se,0,0,Q.width,Q.height,me,Q.data):t.compressedTexImage2D(r.TEXTURE_2D,se,j,Q.width,Q.height,0,Q.data):$e("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):de?ce&&t.texSubImage2D(r.TEXTURE_2D,se,0,0,Q.width,Q.height,me,B,Q.data):t.texImage2D(r.TEXTURE_2D,se,j,Q.width,Q.height,0,me,B,Q.data)}else if(w.isDataArrayTexture)if(de){if(ve&&t.texStorage3D(r.TEXTURE_2D_ARRAY,xe,j,ee.width,ee.height,ee.depth),ce)if(w.layerUpdates.size>0){const se=xd(ee.width,ee.height,w.format,w.type);for(const te of w.layerUpdates){const Me=ee.data.subarray(te*se/ee.data.BYTES_PER_ELEMENT,(te+1)*se/ee.data.BYTES_PER_ELEMENT);t.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,te,ee.width,ee.height,1,me,B,Me)}w.clearLayerUpdates()}else t.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,ee.width,ee.height,ee.depth,me,B,ee.data)}else t.texImage3D(r.TEXTURE_2D_ARRAY,0,j,ee.width,ee.height,ee.depth,0,me,B,ee.data);else if(w.isData3DTexture)de?(ve&&t.texStorage3D(r.TEXTURE_3D,xe,j,ee.width,ee.height,ee.depth),ce&&t.texSubImage3D(r.TEXTURE_3D,0,0,0,0,ee.width,ee.height,ee.depth,me,B,ee.data)):t.texImage3D(r.TEXTURE_3D,0,j,ee.width,ee.height,ee.depth,0,me,B,ee.data);else if(w.isFramebufferTexture){if(ve)if(de)t.texStorage2D(r.TEXTURE_2D,xe,j,ee.width,ee.height);else{let se=ee.width,te=ee.height;for(let Me=0;Me<xe;Me++)t.texImage2D(r.TEXTURE_2D,Me,j,se,te,0,me,B,null),se>>=1,te>>=1}}else if(w.isHTMLTexture){if("texElementImage2D"in r){const se=r.canvas;if(se.hasAttribute("layoutsubtree")||se.setAttribute("layoutsubtree","true"),ee.parentNode!==se){se.appendChild(ee),d.add(w),se.onpaint=te=>{const Me=te.changedElements;for(const ne of d)Me.includes(ne.image)&&(ne.needsUpdate=!0)},se.requestPaint();return}if(r.texElementImage2D.length===3)r.texElementImage2D(r.TEXTURE_2D,r.RGBA8,ee);else{const Me=r.RGBA,ne=r.RGBA,Re=r.UNSIGNED_BYTE;r.texElementImage2D(r.TEXTURE_2D,0,Me,ne,Re,ee)}r.texParameteri(r.TEXTURE_2D,r.TEXTURE_MIN_FILTER,r.LINEAR),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_S,r.CLAMP_TO_EDGE),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_T,r.CLAMP_TO_EDGE)}}else if(ge.length>0){if(de&&ve){const se=Xe(ge[0]);t.texStorage2D(r.TEXTURE_2D,xe,j,se.width,se.height)}for(let se=0,te=ge.length;se<te;se++)Q=ge[se],de?ce&&t.texSubImage2D(r.TEXTURE_2D,se,0,0,me,B,Q):t.texImage2D(r.TEXTURE_2D,se,j,me,B,Q);w.generateMipmaps=!1}else if(de){if(ve){const se=Xe(ee);t.texStorage2D(r.TEXTURE_2D,xe,j,se.width,se.height)}ce&&t.texSubImage2D(r.TEXTURE_2D,0,0,0,me,B,ee)}else t.texImage2D(r.TEXTURE_2D,0,j,me,B,ee);y(w)&&w.mipmapsAutoUpdate===!0&&S(le),_e.__version=pe.version,w.onUpdate&&w.onUpdate(w)}I.__version=w.version}function J(I,w,V){if(w.image.length!==6)return;const le=Ie(I,w),ie=w.source;t.bindTexture(r.TEXTURE_CUBE_MAP,I.__webglTexture,r.TEXTURE0+V);const pe=n.get(ie);if(ie.version!==pe.__version||le===!0){t.activeTexture(r.TEXTURE0+V);const _e=ut.getPrimaries(ut.workingColorSpace),q=w.colorSpace===yr?null:ut.getPrimaries(w.colorSpace),ee=w.colorSpace===yr||_e===q?r.NONE:r.BROWSER_DEFAULT_WEBGL;t.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,w.flipY),t.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),t.pixelStorei(r.UNPACK_ALIGNMENT,w.unpackAlignment),t.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,ee);const me=w.isCompressedTexture||w.image[0].isCompressedTexture,B=w.image[0]&&w.image[0].isDataTexture,j=[];for(let ne=0;ne<6;ne++)!me&&!B?j[ne]=x(w.image[ne],!0,i.maxCubemapSize):j[ne]=B?w.image[ne].image:w.image[ne],j[ne]=Ne(w,j[ne]);const Q=j[0],ge=s.convert(w.format,w.colorSpace),de=s.convert(w.type);let ve=T(w.internalFormat,ge,de,w.normalized,w.colorSpace);const ce=w.isVideoTexture!==!0,xe=pe.__version===void 0||le===!0,se=ie.dataReady;let te=M(w,Q);qe(r.TEXTURE_CUBE_MAP,w);let Me;if(w.isDepthTexture){if(ve=v(w.format===Cr,w.type),xe)if(ce)t.texStorage2D(r.TEXTURE_CUBE_MAP,1,ve,Q.width,Q.height);else for(let ne=0;ne<6;ne++)t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0,ve,Q.width,Q.height,0,ge,de,null)}else if(me){ce&&xe&&t.texStorage2D(r.TEXTURE_CUBE_MAP,te,ve,Q.width,Q.height);for(let ne=0;ne<6;ne++){Me=j[ne].mipmaps;for(let Re=0;Re<Me.length;Re++){const rt=Me[Re];w.format!==zi?ge!==null?ce?se&&t.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ne,Re,0,0,rt.width,rt.height,ge,rt.data):t.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ne,Re,ve,rt.width,rt.height,0,rt.data):$e("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ce?se&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ne,Re,0,0,rt.width,rt.height,ge,de,rt.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ne,Re,ve,rt.width,rt.height,0,ge,de,rt.data)}}}else{if(Me=w.mipmaps,ce&&xe){Me.length>0&&te++;const ne=Xe(j[0]);t.texStorage2D(r.TEXTURE_CUBE_MAP,te,ve,ne.width,ne.height)}for(let ne=0;ne<6;ne++)if(B){ce?se&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0,0,0,j[ne].width,j[ne].height,ge,de,j[ne].data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0,ve,j[ne].width,j[ne].height,0,ge,de,j[ne].data);for(let Re=0;Re<Me.length;Re++){const Ke=Me[Re].image[ne].image;ce?se&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ne,Re+1,0,0,Ke.width,Ke.height,ge,de,Ke.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ne,Re+1,ve,Ke.width,Ke.height,0,ge,de,Ke.data)}}else{ce?se&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0,0,0,ge,de,j[ne]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0,ve,ge,de,j[ne]);for(let Re=0;Re<Me.length;Re++){const rt=Me[Re];ce?se&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ne,Re+1,0,0,ge,de,rt.image[ne]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ne,Re+1,ve,ge,de,rt.image[ne])}}}y(w)&&w.mipmapsAutoUpdate===!0&&S(r.TEXTURE_CUBE_MAP),pe.__version=ie.version,w.onUpdate&&w.onUpdate(w)}I.__version=w.version}function Ye(I,w,V,le,ie,pe){const _e=s.convert(V.format,V.colorSpace),q=s.convert(V.type),ee=T(V.internalFormat,_e,q,V.normalized,V.colorSpace),me=n.get(w),B=n.get(V);if(B.__renderTarget=w,!me.__hasExternalTextures){const j=Math.max(1,w.width>>pe),Q=Math.max(1,w.height>>pe);ie===r.TEXTURE_3D||ie===r.TEXTURE_2D_ARRAY?t.texImage3D(ie,pe,ee,j,Q,w.depth,0,_e,q,null):t.texImage2D(ie,pe,ee,j,Q,0,_e,q,null)}t.bindFramebuffer(r.FRAMEBUFFER,I),fe(w)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,le,ie,B.__webglTexture,0,He(w)):(ie===r.TEXTURE_2D||ie>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&ie<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,le,ie,B.__webglTexture,pe),t.bindFramebuffer(r.FRAMEBUFFER,null)}function Mt(I,w,V){if(r.bindRenderbuffer(r.RENDERBUFFER,I),w.depthBuffer){const le=w.depthTexture,ie=le&&le.isDepthTexture?le.type:null,pe=v(w.stencilBuffer,ie),_e=w.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;fe(w)?o.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,He(w),pe,w.width,w.height):V?r.renderbufferStorageMultisample(r.RENDERBUFFER,He(w),pe,w.width,w.height):r.renderbufferStorage(r.RENDERBUFFER,pe,w.width,w.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,_e,r.RENDERBUFFER,I)}else{const le=w.textures;for(let ie=0;ie<le.length;ie++){const pe=le[ie],_e=s.convert(pe.format,pe.colorSpace),q=s.convert(pe.type),ee=T(pe.internalFormat,_e,q,pe.normalized,pe.colorSpace);fe(w)?o.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,He(w),ee,w.width,w.height):V?r.renderbufferStorageMultisample(r.RENDERBUFFER,He(w),ee,w.width,w.height):r.renderbufferStorage(r.RENDERBUFFER,ee,w.width,w.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function yt(I,w,V){const le=w.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(r.FRAMEBUFFER,I),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const ie=n.get(w.depthTexture);ie.__renderTarget=w;const pe=le?w.depthTexture.image[0]:w.depthTexture.image;(!ie.__webglTexture||pe.width!==w.width||pe.height!==w.height)&&(pe.width=w.width,pe.height=w.height,w.depthTexture.needsUpdate=!0),le?ue(w.depthTexture,0):oe(w.depthTexture,0);const _e=ie.__webglTexture,q=He(w),ee=le?r.TEXTURE_CUBE_MAP_POSITIVE_X+V:r.TEXTURE_2D,me=w.depthTexture.format===Cr?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;if(w.depthTexture.format===Br)fe(w)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,me,ee,_e,0,q):r.framebufferTexture2D(r.FRAMEBUFFER,me,ee,_e,0);else if(w.depthTexture.format===Cr)fe(w)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,me,ee,_e,0,q):r.framebufferTexture2D(r.FRAMEBUFFER,me,ee,_e,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function re(I){const w=n.get(I),V=I.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==I.depthTexture){const le=I.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),le){const ie=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,le.removeEventListener("dispose",ie)};le.addEventListener("dispose",ie),w.__depthDisposeCallback=ie}w.__boundDepthTexture=le}if(I.depthTexture&&!w.__autoAllocateDepthBuffer)if(V)for(let le=0;le<6;le++)yt(w.__webglFramebuffer[le],I,le);else I.texture.mipmaps.length>0?yt(w.__webglFramebuffer[0],I,0):yt(w.__webglFramebuffer,I,0);else if(V){w.__webglDepthbuffer=[];for(let le=0;le<6;le++)if(t.bindFramebuffer(r.FRAMEBUFFER,w.__webglFramebuffer[le]),w.__webglDepthbuffer[le]===void 0)w.__webglDepthbuffer[le]=r.createRenderbuffer(),Mt(w.__webglDepthbuffer[le],I,!1);else{const ie=I.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,pe=w.__webglDepthbuffer[le];r.bindRenderbuffer(r.RENDERBUFFER,pe),r.framebufferRenderbuffer(r.FRAMEBUFFER,ie,r.RENDERBUFFER,pe)}}else if(I.texture.mipmaps.length>0?t.bindFramebuffer(r.FRAMEBUFFER,w.__webglFramebuffer[0]):t.bindFramebuffer(r.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=r.createRenderbuffer(),Mt(w.__webglDepthbuffer,I,!1);else{const ie=I.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,pe=w.__webglDepthbuffer;r.bindRenderbuffer(r.RENDERBUFFER,pe),r.framebufferRenderbuffer(r.FRAMEBUFFER,ie,r.RENDERBUFFER,pe)}t.bindFramebuffer(r.FRAMEBUFFER,null)}function Te(I,w,V){const le=n.get(I);w!==void 0&&Ye(le.__webglFramebuffer,I,I.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),V!==void 0&&re(I)}function Ge(I){const w=I.texture,V=n.get(I),le=n.get(w);I.addEventListener("dispose",D),C(I);const ie=I.textures,pe=I.isWebGLCubeRenderTarget===!0,_e=ie.length>1;if(_e||(le.__webglTexture===void 0&&(le.__webglTexture=r.createTexture()),le.__version=w.version,a.memory.textures++),pe){V.__webglFramebuffer=[];for(let q=0;q<6;q++)if(w.mipmaps.length>0){V.__webglFramebuffer[q]=[];for(let ee=0;ee<w.mipmaps.length;ee++)V.__webglFramebuffer[q][ee]=r.createFramebuffer()}else V.__webglFramebuffer[q]=r.createFramebuffer()}else{if(w.mipmaps.length>0){V.__webglFramebuffer=[];for(let q=0;q<w.mipmaps.length;q++)V.__webglFramebuffer[q]=r.createFramebuffer()}else V.__webglFramebuffer=r.createFramebuffer();if(_e)for(let q=0,ee=ie.length;q<ee;q++){const me=n.get(ie[q]);me.__webglTexture===void 0&&(me.__webglTexture=r.createTexture(),a.memory.textures++)}if(I.samples>0&&fe(I)===!1){V.__webglMultisampledFramebuffer=r.createFramebuffer(),V.__webglColorRenderbuffer=[],t.bindFramebuffer(r.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let q=0;q<ie.length;q++){const ee=ie[q];V.__webglColorRenderbuffer[q]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,V.__webglColorRenderbuffer[q]);const me=s.convert(ee.format,ee.colorSpace),B=s.convert(ee.type),j=T(ee.internalFormat,me,B,ee.normalized,ee.colorSpace,I.isXRRenderTarget===!0),Q=He(I);r.renderbufferStorageMultisample(r.RENDERBUFFER,Q,j,I.width,I.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+q,r.RENDERBUFFER,V.__webglColorRenderbuffer[q])}r.bindRenderbuffer(r.RENDERBUFFER,null),I.depthBuffer&&(V.__webglDepthRenderbuffer=r.createRenderbuffer(),Mt(V.__webglDepthRenderbuffer,I,!0)),t.bindFramebuffer(r.FRAMEBUFFER,null)}}if(pe){t.bindTexture(r.TEXTURE_CUBE_MAP,le.__webglTexture),qe(r.TEXTURE_CUBE_MAP,w);for(let q=0;q<6;q++)if(w.mipmaps.length>0)for(let ee=0;ee<w.mipmaps.length;ee++)Ye(V.__webglFramebuffer[q][ee],I,w,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+q,ee);else Ye(V.__webglFramebuffer[q],I,w,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+q,0);y(w)?S(r.TEXTURE_CUBE_MAP):w.mipmaps.length>0&&r.texParameteri(r.TEXTURE_CUBE_MAP,r.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),t.unbindTexture()}else if(_e){for(let q=0,ee=ie.length;q<ee;q++){const me=ie[q],B=n.get(me);let j=r.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(j=I.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),t.bindTexture(j,B.__webglTexture),qe(j,me),Ye(V.__webglFramebuffer,I,me,r.COLOR_ATTACHMENT0+q,j,0),y(me)&&S(j)}t.unbindTexture()}else{let q=r.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(q=I.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),t.bindTexture(q,le.__webglTexture),qe(q,w),w.mipmaps.length>0)for(let ee=0;ee<w.mipmaps.length;ee++)Ye(V.__webglFramebuffer[ee],I,w,r.COLOR_ATTACHMENT0,q,ee);else Ye(V.__webglFramebuffer,I,w,r.COLOR_ATTACHMENT0,q,0);y(w)?S(q):w.mipmaps.length>0&&r.texParameteri(q,r.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),t.unbindTexture()}I.depthBuffer&&re(I)}function k(I){const w=I.textures;for(let V=0,le=w.length;V<le;V++){const ie=w[V];if(y(ie)&&ie.mipmapsAutoUpdate===!0){const pe=E(I),_e=n.get(ie).__webglTexture;t.bindTexture(pe,_e),S(pe),t.unbindTexture()}}}const Oe=[];function We(I){if(I.samples>0){if(fe(I)===!1){const w=I.textures,V=I.width,le=I.height;let ie=r.COLOR_BUFFER_BIT;const pe=I.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,_e=n.get(I),q=w.length>1;if(q)for(let me=0;me<w.length;me++)t.bindFramebuffer(r.FRAMEBUFFER,_e.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+me,r.RENDERBUFFER,null),t.bindFramebuffer(r.FRAMEBUFFER,_e.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+me,r.TEXTURE_2D,null,0);t.bindFramebuffer(r.READ_FRAMEBUFFER,_e.__webglMultisampledFramebuffer),I.texture.mipmaps.length>0?t.bindFramebuffer(r.DRAW_FRAMEBUFFER,_e.__webglFramebuffer[0]):t.bindFramebuffer(r.DRAW_FRAMEBUFFER,_e.__webglFramebuffer);for(let me=0;me<w.length;me++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(ie|=r.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(ie|=r.STENCIL_BUFFER_BIT)),q){r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,_e.__webglColorRenderbuffer[me]);const B=n.get(w[me]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,B,0)}r.blitFramebuffer(0,0,V,le,0,0,V,le,ie,r.NEAREST),l===!0&&(Oe.length=0,Oe.push(r.COLOR_ATTACHMENT0+me),I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&Oe.push(pe),r.invalidateFramebuffer(r.READ_FRAMEBUFFER,Oe))}if(t.bindFramebuffer(r.READ_FRAMEBUFFER,null),t.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),q)for(let me=0;me<w.length;me++){t.bindFramebuffer(r.FRAMEBUFFER,_e.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+me,r.RENDERBUFFER,_e.__webglColorRenderbuffer[me]);const B=n.get(w[me]).__webglTexture;t.bindFramebuffer(r.FRAMEBUFFER,_e.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+me,r.TEXTURE_2D,B,0)}t.bindFramebuffer(r.DRAW_FRAMEBUFFER,_e.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&l){const w=I.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[w])}}}function He(I){return Math.min(i.maxSamples,I.samples)}function fe(I){const w=n.get(I);return I.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function et(I){const w=a.render.frame;u.get(I)!==w&&(u.set(I,w),I.update())}function Ne(I,w){const V=I.colorSpace,le=I.format,ie=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||V!==kl&&V!==yr&&(ut.getTransfer(V)===bt?(le!==zi||ie!==mi)&&$e("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):mt("WebGLTextures: Unsupported texture color space:",V)),w}function Xe(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(c.width=I.naturalWidth||I.width,c.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(c.width=I.displayWidth,c.height=I.displayHeight):(c.width=I.width,c.height=I.height),c}this.allocateTextureUnit=ye,this.resetTextureUnits=P,this.getTextureUnits=X,this.setTextureUnits=ae,this.setTexture2D=oe,this.setTexture2DArray=he,this.setTexture3D=Se,this.setTextureCube=ue,this.rebindTextures=Te,this.setupRenderTarget=Ge,this.updateRenderTargetMipmap=k,this.updateMultisampleRenderTarget=We,this.setupDepthRenderbuffer=re,this.setupFrameBufferTexture=Ye,this.useMultisampledRTT=fe,this.dispose=N}function d1(r,e){function t(n,i=yr){let s;const a=ut.getTransfer(i);if(n===mi)return r.UNSIGNED_BYTE;if(n===Ff)return r.UNSIGNED_SHORT_4_4_4_4;if(n===Bf)return r.UNSIGNED_SHORT_5_5_5_1;if(n===Am)return r.UNSIGNED_INT_5_9_9_9_REV;if(n===Rm)return r.UNSIGNED_INT_10F_11F_11F_REV;if(n===Tm)return r.BYTE;if(n===wm)return r.SHORT;if(n===uo)return r.UNSIGNED_SHORT;if(n===Of)return r.INT;if(n===Xi)return r.UNSIGNED_INT;if(n===ki)return r.FLOAT;if(n===qi)return r.HALF_FLOAT;if(n===Cm)return r.ALPHA;if(n===Pm)return r.RGB;if(n===zi)return r.RGBA;if(n===Br)return r.DEPTH_COMPONENT;if(n===Cr)return r.DEPTH_STENCIL;if(n===Lm)return r.RED;if(n===kf)return r.RED_INTEGER;if(n===ms)return r.RG;if(n===zf)return r.RG_INTEGER;if(n===Hf)return r.RGBA_INTEGER;if(n===vl||n===xl||n===Sl||n===Ml)if(a===bt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===vl)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===xl)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Sl)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ml)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===vl)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===xl)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Sl)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ml)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Tu||n===wu||n===Au||n===Ru)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===Tu)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===wu)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Au)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ru)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Cu||n===Pu||n===Lu||n===Du||n===Iu||n===Fl||n===Nu)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(n===Cu||n===Pu)return a===bt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===Lu)return a===bt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(n===Du)return s.COMPRESSED_R11_EAC;if(n===Iu)return s.COMPRESSED_SIGNED_R11_EAC;if(n===Fl)return s.COMPRESSED_RG11_EAC;if(n===Nu)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Uu||n===Ou||n===Fu||n===Bu||n===ku||n===zu||n===Hu||n===Gu||n===Vu||n===Wu||n===Xu||n===qu||n===Yu||n===$u)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(n===Uu)return a===bt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ou)return a===bt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Fu)return a===bt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Bu)return a===bt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===ku)return a===bt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===zu)return a===bt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Hu)return a===bt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Gu)return a===bt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Vu)return a===bt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Wu)return a===bt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Xu)return a===bt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===qu)return a===bt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Yu)return a===bt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===$u)return a===bt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Zu||n===Ku||n===Ju)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(n===Zu)return a===bt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ku)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ju)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Qu||n===ju||n===Bl||n===ef)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(n===Qu)return s.COMPRESSED_RED_RGTC1_EXT;if(n===ju)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Bl)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===ef)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ua?r.UNSIGNED_INT_24_8:r[n]!==void 0?r[n]:null}return{convert:t}}const p1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,m1=`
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

}`;class _1{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const n=new Xm(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new gs({vertexShader:p1,fragmentShader:m1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new fr(new jl(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class g1 extends Ss{constructor(e,t){super();const n=this;let i=null,s=1,a=null,o="local-floor",l=1,c=null,u=null,d=null,h=null,f=null,g=null;const _=typeof XRWebGLBinding<"u",p=new _1,m={},x=t.getContextAttributes();let y=null,S=null;const E=[],T=[],v=new pt;let M=null,C=null;const b=new pi;b.viewport=new Gt;const L=new pi;L.viewport=new Gt;const D=[b,L],U=new Rv;let R=null,N=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let oe=E[Y];return oe===void 0&&(oe=new Cc,E[Y]=oe),oe.getTargetRaySpace()},this.getControllerGrip=function(Y){let oe=E[Y];return oe===void 0&&(oe=new Cc,E[Y]=oe),oe.getGripSpace()},this.getHand=function(Y){let oe=E[Y];return oe===void 0&&(oe=new Cc,E[Y]=oe),oe.getHandSpace()};function H(Y){const oe=T.indexOf(Y.inputSource);if(oe===-1)return;const he=E[oe];he!==void 0&&(he.update(Y.inputSource,Y.frame,c||a),he.dispatchEvent({type:Y.type,data:Y.inputSource}))}function O(){i.removeEventListener("select",H),i.removeEventListener("selectstart",H),i.removeEventListener("selectend",H),i.removeEventListener("squeeze",H),i.removeEventListener("squeezestart",H),i.removeEventListener("squeezeend",H),i.removeEventListener("end",O),i.removeEventListener("inputsourceschange",G);for(let Y=0;Y<E.length;Y++){const oe=T[Y];oe!==null&&(T[Y]=null,E[Y].disconnect(oe))}R=null,N=null,p.reset();for(const Y in m)delete m[Y];if(e.setRenderTarget(y),f=null,h=null,d=null,i=null,S=null,ye.stop(),n.isPresenting=!1,e.setPixelRatio(M),e.setSize(v.width,v.height,!1),C!==null){const Y=C.camera;Y.fov=C.fov,Y.zoom=C.zoom,Y.updateProjectionMatrix(),C=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){s=Y,n.isPresenting===!0&&$e("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){o=Y,n.isPresenting===!0&&$e("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(Y){c=Y},this.getBaseLayer=function(){return h!==null?h:f},this.getBinding=function(){return d===null&&_&&(d=new XRWebGLBinding(i,t)),d},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function(Y){if(i=Y,i!==null){if(y=e.getRenderTarget(),i.addEventListener("select",H),i.addEventListener("selectstart",H),i.addEventListener("selectend",H),i.addEventListener("squeeze",H),i.addEventListener("squeezestart",H),i.addEventListener("squeezeend",H),i.addEventListener("end",O),i.addEventListener("inputsourceschange",G),x.xrCompatible!==!0&&await t.makeXRCompatible(),M=e.getPixelRatio(),e.getSize(v),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let he=null,Se=null,ue=null;x.depth&&(ue=x.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,he=x.stencil?Cr:Br,Se=x.stencil?ua:Xi);const Pe={colorFormat:t.RGBA8,depthFormat:ue,scaleFactor:s};d=this.getBinding(),h=d.createProjectionLayer(Pe),i.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),S=new Vi(h.textureWidth,h.textureHeight,{format:zi,type:mi,depthTexture:new fa(h.textureWidth,h.textureHeight,Se,void 0,void 0,void 0,void 0,void 0,void 0,he),stencilBuffer:x.stencil,colorSpace:e.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{const he={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:s};f=new XRWebGLLayer(i,t,he),i.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),S=new Vi(f.framebufferWidth,f.framebufferHeight,{format:zi,type:mi,colorSpace:e.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await i.requestReferenceSpace(o),ye.setContext(i),ye.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function G(Y){for(let oe=0;oe<Y.removed.length;oe++){const he=Y.removed[oe],Se=T.indexOf(he);Se>=0&&(T[Se]=null,E[Se].disconnect(he))}for(let oe=0;oe<Y.added.length;oe++){const he=Y.added[oe];let Se=T.indexOf(he);if(Se===-1){for(let Pe=0;Pe<E.length;Pe++)if(Pe>=T.length){T.push(he),Se=Pe;break}else if(T[Pe]===null){T[Pe]=he,Se=Pe;break}if(Se===-1)break}const ue=E[Se];ue&&ue.connect(he)}}function F(Y,oe){oe===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(oe.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(i===null)return;let oe=Y.near,he=Y.far;p.texture!==null&&(p.depthNear>0&&(oe=p.depthNear),p.depthFar>0&&(he=p.depthFar)),U.near=L.near=b.near=oe,U.far=L.far=b.far=he,(R!==U.near||N!==U.far)&&(i.updateRenderState({depthNear:U.near,depthFar:U.far}),R=U.near,N=U.far),U.layers.mask=Y.layers.mask|6,b.layers.mask=U.layers.mask&-5,L.layers.mask=U.layers.mask&-3;const Se=Y.parent,ue=U.cameras;F(U,Se);for(let Pe=0;Pe<ue.length;Pe++)F(ue[Pe],Se);U.projectionMatrix.copy(b.projectionMatrix),U.projectionMatrixInverse.copy(b.projectionMatrixInverse),C===null&&Y.isPerspectiveCamera&&(C={camera:Y,fov:Y.fov,zoom:Y.zoom}),P(Y,U,Se)};function P(Y,oe,he){he===null?Y.matrix.copy(oe.matrixWorld):(Y.matrix.copy(he.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(oe.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(oe.projectionMatrix),Y.projectionMatrixInverse.copy(oe.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=tf*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return U},this.getFoveation=function(){if(!(h===null&&f===null))return l},this.setFoveation=function(Y){l=Y,h!==null&&(h.fixedFoveation=Y),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=Y)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(U)},this.getCameraTexture=function(Y){return m[Y]};let X=null;function ae(Y,oe){if(u=oe.getViewerPose(c||a),g=oe,u!==null){const he=u.views;f!==null&&(e.setRenderTargetFramebuffer(S,f.framebuffer),e.setRenderTarget(S));let Se=!1;he.length!==U.cameras.length&&(U.cameras.length=0,Se=!0);for(let Ae=0;Ae<he.length;Ae++){const qe=he[Ae];let Ie=null;if(f!==null)Ie=f.getViewport(qe);else{const st=d.getViewSubImage(h,qe);Ie=st.viewport,Ae===0&&(e.setRenderTargetTextures(S,st.colorTexture,st.depthStencilTexture),e.setRenderTarget(S))}let ze=D[Ae];ze===void 0&&(ze=new pi,ze.layers.enable(Ae),ze.viewport=new Gt,D[Ae]=ze),ze.matrix.fromArray(qe.transform.matrix),ze.matrix.decompose(ze.position,ze.quaternion,ze.scale),ze.projectionMatrix.fromArray(qe.projectionMatrix),ze.projectionMatrixInverse.copy(ze.projectionMatrix).invert(),ze.viewport.set(Ie.x,Ie.y,Ie.width,Ie.height),Ae===0&&(U.matrix.copy(ze.matrix),U.matrix.decompose(U.position,U.quaternion,U.scale)),Se===!0&&U.cameras.push(ze)}const ue=i.enabledFeatures;if(ue&&ue.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&_){d=n.getBinding();const Ae=d.getDepthInformation(he[0]);Ae&&Ae.isValid&&Ae.texture&&p.init(Ae,i.renderState)}if(ue&&ue.includes("camera-access")&&_){e.state.unbindTexture(),d=n.getBinding();for(let Ae=0;Ae<he.length;Ae++){const qe=he[Ae].camera;if(qe){let Ie=m[qe];Ie||(Ie=new Xm,m[qe]=Ie);const ze=d.getCameraImage(qe);Ie.sourceTexture=ze}}}}for(let he=0;he<E.length;he++){const Se=T[he],ue=E[he];Se!==null&&ue!==void 0&&ue.update(Se,oe,c||a)}X&&X(Y,oe),oe.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:oe}),g=null}const ye=new $m;ye.setAnimationLoop(ae),this.setAnimationLoop=function(Y){X=Y},this.dispose=function(){}}}const v1=new Bt,r0=new Ze;r0.set(-1,0,0,0,1,0,0,0,1);function x1(r,e){function t(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function n(p,m){m.color.getRGB(p.fogColor.value,qm(r)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function i(p,m,x,y,S){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?s(p,m):m.isMeshLambertMaterial?(s(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(s(p,m),d(p,m)):m.isMeshPhongMaterial?(s(p,m),u(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(s(p,m),h(p,m),m.isMeshPhysicalMaterial&&f(p,m,S)):m.isMeshMatcapMaterial?(s(p,m),g(p,m)):m.isMeshDepthMaterial?s(p,m):m.isMeshDistanceMaterial?(s(p,m),_(p,m)):m.isMeshNormalMaterial?s(p,m):m.isLineBasicMaterial?(a(p,m),m.isLineDashedMaterial&&o(p,m)):m.isPointsMaterial?l(p,m,x,y):m.isSpriteMaterial?c(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function s(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,t(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===An&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,t(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===An&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,t(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,t(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);const x=e.get(m),y=x.envMap,S=x.envMapRotation;y&&(p.envMap.value=y,p.envMapRotation.value.setFromMatrix4(v1.makeRotationFromEuler(S)).transpose(),y.isCubeTexture&&y.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(r0),p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,p.aoMapTransform))}function a(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform))}function o(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function l(p,m,x,y){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*x,p.scale.value=y*.5,m.map&&(p.map.value=m.map,t(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function c(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function u(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function d(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function h(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function f(p,m,x){p.ior.value=m.ior,m.diffuseRoughness>0&&(p.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=m.diffuseRoughnessMap,t(m.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===An&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.retroreflectivity>0&&(p.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=x.texture,p.transmissionSamplerSize.value.set(x.width,x.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,m){m.matcap&&(p.matcap.value=m.matcap)}function _(p,m){const x=e.get(m).light;p.referencePosition.value.setFromMatrixPosition(x.matrixWorld),p.nearDistance.value=x.shadow.camera.near,p.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function S1(r,e,t,n){let i={},s={};function a(x,y){const S=y.program;n.uniformBlockBinding(x,S,i[x.id])}function o(x,y){let S=i[x.id];S===void 0&&(g(x),S=l(x),i[x.id]=S,x.addEventListener("dispose",p));const E=y.program;n.updateUBOMapping(x,E);const T=e.render.frame;s[x.id]!==T&&(c(x),s[x.id]=T)}function l(x){const y=r.createBuffer(),S=x.__size,E=x.usage;return r.bindBuffer(r.UNIFORM_BUFFER,y),r.bufferData(r.UNIFORM_BUFFER,S,E),r.bindBuffer(r.UNIFORM_BUFFER,null),y}function c(x){const y=i[x.id],S=x.uniforms,E=x.__cache;r.bindBuffer(r.UNIFORM_BUFFER,y);for(let T=0,v=S.length;T<v;T++){const M=S[T];if(Array.isArray(M))for(let C=0,b=M.length;C<b;C++)u(M[C],T,C,E);else u(M,T,0,E)}r.bindBuffer(r.UNIFORM_BUFFER,null)}function u(x,y,S,E){if(h(x,y,S,E)===!0){const T=x.__offset,v=x.value;if(Array.isArray(v)){let M=0;for(let C=0;C<v.length;C++){const b=v[C],L=_(b,!0);d(b,x.__data,M),M+=L.storage/Float32Array.BYTES_PER_ELEMENT}}else d(v,x.__data,0);r.bufferSubData(r.UNIFORM_BUFFER,T,x.__data)}}function d(x,y,S){typeof x=="number"||typeof x=="boolean"?y[S]=x:x.isMatrix3?(y[S]=x.elements[0],y[S+1]=x.elements[1],y[S+2]=x.elements[2],y[S+3]=0,y[S+4]=x.elements[3],y[S+5]=x.elements[4],y[S+6]=x.elements[5],y[S+7]=0,y[S+8]=x.elements[6],y[S+9]=x.elements[7],y[S+10]=x.elements[8],y[S+11]=0):ArrayBuffer.isView(x)?y.set(x.subarray(0,y.length-S),S):x.toArray(y,S)}function h(x,y,S,E){const T=x.value,v=y+"_"+S;if(Array.isArray(T)){E[v]===void 0&&(E[v]=[]);const M=E[v];let C=!1;for(let b=0;b<T.length;b++)f(T[b],M,b)===!0&&(C=!0);return C}return f(T,E,v)}function f(x,y,S){if(y[S]===void 0)return typeof x=="number"||typeof x=="boolean"?y[S]=x:ArrayBuffer.isView(x)?y[S]=x.slice():y[S]=x.clone(),!0;{const E=y[S];if(typeof x=="number"||typeof x=="boolean"){if(E!==x)return y[S]=x,!0}else{if(ArrayBuffer.isView(x))return!0;if(E.equals(x)===!1)return E.copy(x),!0}}return!1}function g(x){const y=x.uniforms;let S=0;const E=16;for(let v=0,M=y.length;v<M;v++){const C=Array.isArray(y[v])?y[v]:[y[v]];for(let b=0,L=C.length;b<L;b++){const D=C[b],U=Array.isArray(D.value)?D.value:[D.value],R=Array.isArray(y[v])||Array.isArray(D.value);let N=S;for(let O=0,G=U.length;O<G;O++){const F=U[O],P=_(F,R),X=S%E,ae=X%P.boundary,ye=X+ae;S+=ae,ye!==0&&E-ye<P.storage&&(S+=E-ye),O===0&&(N=S),S+=P.storage}const H=D.type==="int"?Int32Array:D.type==="uint"?Uint32Array:Float32Array;D.__data=new H((S-N)/Float32Array.BYTES_PER_ELEMENT),D.__offset=N}}const T=S%E;return T>0&&(S+=E-T),x.__size=S,x.__cache={},this}function _(x,y){const S={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(S.boundary=4,S.storage=4):x.isVector2?(S.boundary=8,S.storage=8):x.isVector3||x.isColor?(S.boundary=16,S.storage=12):x.isVector4?(S.boundary=16,S.storage=16):x.isMatrix3?(S.boundary=16,S.storage=48):x.isMatrix4?(S.boundary=16,S.storage=64):x.isTexture?$e("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(x)?(S.boundary=16,S.storage=x.byteLength):$e("WebGLRenderer: Unsupported uniform value type.",x),y===!0&&(S.boundary=16,S.storage=Math.ceil(S.storage/16)*16),S}function p(x){const y=x.target;y.removeEventListener("dispose",p),r.deleteBuffer(i[y.id]),delete i[y.id],delete s[y.id]}function m(){for(const x in i)r.deleteBuffer(i[x]);i={},s={}}return{bind:a,update:o,dispose:m}}const M1=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let Li=null;function y1(){return Li===null&&(Li=new _v(M1,16,16,ms,qi),Li.name="DFG_LUT",Li.minFilter=Fn,Li.magFilter=Fn,Li.wrapS=rr,Li.wrapT=rr,Li.generateMipmaps=!1,Li.needsUpdate=!0),Li}class s0{constructor(e={}){const{canvas:t=Vg(),context:n=null,depth:i=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:h=!1,outputBufferType:f=mi}=e;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=a;const _=f,p=new Set([Hf,zf,kf]),m=new Set([mi,Xi,uo,ua,Ff,Bf]),x=new Uint32Array(4),y=new Int32Array(4),S={textures:[],min:[],max:[],resolution:[]};let E=null,T=null;const v=[],M=[];let C=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=or,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const b=this;let L=!1,D=null,U=null,R=null,N=null;this._outputColorSpace=zn;let H=0,O=0,G=null,F=-1,P=null;const X=new Gt,ae=new Gt;let ye=null;const Y=new vt(0);let oe=0,he=t.width,Se=t.height,ue=1,Pe=null,ct=null;const Ae=new Gt(0,0,he,Se),qe=new Gt(0,0,he,Se);let Ie=!1;const ze=new Vl,st=new Yf;let at=!1,J=!1;const Ye=new Bt,Mt=new Z,yt=new Gt,re={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Te=!1;function Ge(){return G===null?ue:1}let k=n;function Oe(A,z){return t.getContext(A,z)}let We,He,fe,et,Ne,Xe,I,w,V,le,ie,pe,_e,q,ee,me,B,j,Q,ge,de,ve,ce;try{const A={alpha:!0,depth:i,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Uf}`),t.addEventListener("webglcontextlost",te,!1),t.addEventListener("webglcontextrestored",Me,!1),t.addEventListener("webglcontextcreationerror",ne,!1),k===null){const z="webgl2";if(k=Oe(z,A),k===null)throw Oe(z)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}xe()}catch(A){throw t.removeEventListener("webglcontextlost",te,!1),t.removeEventListener("webglcontextrestored",Me,!1),t.removeEventListener("webglcontextcreationerror",ne,!1),mt("WebGLRenderer: "+A.message),A}function xe(){We=new wM(k),We.init(),de=new d1(k,We),He=new mM(k,We,e,de),fe=new f1(k,We),He.reversedDepthBuffer&&h&&fe.buffers.depth.setReversed(!0),U=k.createFramebuffer(),R=k.createFramebuffer(),N=k.createFramebuffer(),et=new CM(k),Ne=new Jy,Xe=new h1(k,We,fe,Ne,He,de,et),I=new TM(b),w=new Lv(k),ve=new dM(k,w),V=new AM(k,w,et,ve),le=new LM(k,V,w,ve,et),j=new PM(k,He,Xe),ee=new _M(Ne),ie=new Ky(b,I,We,He,ve,ee),pe=new x1(b,Ne),_e=new jy,q=new s1(We),B=new hM(b,I,fe,le,g,l),me=new u1(b,le,He),ce=new S1(k,et,He,fe),Q=new pM(k,We,et),ge=new RM(k,We,et),et.programs=ie.programs,b.capabilities=He,b.extensions=We,b.properties=Ne,b.renderLists=_e,b.shadowMap=me,b.state=fe,b.info=et}_!==mi&&(C=new IM(_,t.width,t.height,o,i,s));const se=new g1(b,k);this.xr=se,this.getContext=function(){return k},this.getContextAttributes=function(){return k.getContextAttributes()},this.forceContextLoss=function(){const A=We.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){const A=We.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return ue},this.setPixelRatio=function(A){A!==void 0&&(ue=A,this.setSize(he,Se,!1))},this.getSize=function(A){return A.set(he,Se)},this.setSize=function(A,z,K=!0){if(se.isPresenting){$e("WebGLRenderer: Can't change size while VR device is presenting.");return}he=A,Se=z,t.width=Math.floor(A*ue),t.height=Math.floor(z*ue),K===!0&&(t.style.width=A+"px",t.style.height=z+"px"),C!==null&&C.setSize(t.width,t.height),this.setViewport(0,0,A,z)},this.getDrawingBufferSize=function(A){return A.set(he*ue,Se*ue).floor()},this.setDrawingBufferSize=function(A,z,K){he=A,Se=z,ue=K,t.width=Math.floor(A*K),t.height=Math.floor(z*K),this.setViewport(0,0,A,z)},this.setEffects=function(A){if(_===mi){mt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let z=0;z<A.length;z++)if(A[z].isOutputPass===!0){$e("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}C.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy(X)},this.getViewport=function(A){return A.copy(Ae)},this.setViewport=function(A,z,K,W){A.isVector4?Ae.set(A.x,A.y,A.z,A.w):Ae.set(A,z,K,W),fe.viewport(X.copy(Ae).multiplyScalar(Ge()).round())},this.getScissor=function(A){return A.copy(qe)},this.setScissor=function(A,z,K,W){A.isVector4?qe.set(A.x,A.y,A.z,A.w):qe.set(A,z,K,W),fe.scissor(ae.copy(qe).multiplyScalar(Ge()).round())},this.getScissorTest=function(){return Ie},this.setScissorTest=function(A){fe.setScissorTest(Ie=A)},this.setOpaqueSort=function(A){Pe=A},this.setTransparentSort=function(A){ct=A},this.getClearColor=function(A){return A.copy(B.getClearColor())},this.setClearColor=function(){B.setClearColor(...arguments)},this.getClearAlpha=function(){return B.getClearAlpha()},this.setClearAlpha=function(){B.setClearAlpha(...arguments)},this.clear=function(A=!0,z=!0,K=!0){let W=0;if(A){let $=!1;if(G!==null){const be=G.texture.format;$=p.has(be)}if($){const be=G.texture.type,Fe=m.has(be),Ee=B.getClearColor(),Ce=B.getClearAlpha(),Ve=Ee.r,Je=Ee.g,ot=Ee.b;Fe?(x[0]=Ve,x[1]=Je,x[2]=ot,x[3]=Ce,k.clearBufferuiv(k.COLOR,0,x)):(y[0]=Ve,y[1]=Je,y[2]=ot,y[3]=Ce,k.clearBufferiv(k.COLOR,0,y))}else W|=k.COLOR_BUFFER_BIT}z&&(W|=k.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),K&&(W|=k.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),W!==0&&k.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),D=A},this.dispose=function(){t.removeEventListener("webglcontextlost",te,!1),t.removeEventListener("webglcontextrestored",Me,!1),t.removeEventListener("webglcontextcreationerror",ne,!1),B.dispose(),_e.dispose(),q.dispose(),Xe.dispose(),Ne.dispose(),I.dispose(),le.dispose(),V.dispose(),ve.dispose(),ce.dispose(),ie.dispose(),se.dispose(),se.removeEventListener("sessionstart",wt),se.removeEventListener("sessionend",xt),Qt.stop()};function te(A){A.preventDefault(),$h("WebGLRenderer: Context Lost."),L=!0}function Me(){$h("WebGLRenderer: Context Restored."),L=!1;const A=et.autoReset,z=me.enabled,K=me.autoUpdate,W=me.needsUpdate,$=me.type;xe(),et.autoReset=A,me.enabled=z,me.autoUpdate=K,me.needsUpdate=W,me.type=$}function ne(A){mt("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function Re(A){const z=A.target;z.removeEventListener("dispose",Re),rt(z)}function rt(A){Ke(A),Ne.remove(A)}function Ke(A){const z=Ne.get(A).programs;z!==void 0&&(z.forEach(function(K){ie.releaseProgram(K)}),A.isShaderMaterial&&ie.releaseShaderCache(A))}this.renderBufferDirect=function(A,z,K,W,$,be){z===null&&(z=re);const Fe=$.isMesh&&$.matrixWorld.determinantAffine()<0,Ee=ci(A,z,K,W,$);fe.setMaterial(W,Fe);let Ce=K.index,Ve=1;if(W.wireframe===!0){if(Ce=V.getWireframeAttribute(K),Ce===void 0)return;Ve=2}const Je=K.drawRange,ot=K.attributes.position;let Be=Je.start*Ve,lt=(Je.start+Je.count)*Ve;be!==null&&(Be=Math.max(Be,be.start*Ve),lt=Math.min(lt,(be.start+be.count)*Ve)),Ce!==null?(Be=Math.max(Be,0),lt=Math.min(lt,Ce.count)):ot!=null&&(Be=Math.max(Be,0),lt=Math.min(lt,ot.count));const $t=lt-Be;if($t<0||$t===1/0)return;ve.setup($,W,Ee,K,Ce);let Pt,Rt=Q;if(Ce!==null&&(Pt=w.get(Ce),Rt=ge,Rt.setIndex(Pt)),$.isMesh)W.wireframe===!0?(fe.setLineWidth(W.wireframeLinewidth*Ge()),Rt.setMode(k.LINES)):Rt.setMode(k.TRIANGLES);else if($.isLine){let gn=W.linewidth;gn===void 0&&(gn=1),fe.setLineWidth(gn*Ge()),$.isLineSegments?Rt.setMode(k.LINES):$.isLineLoop?Rt.setMode(k.LINE_LOOP):Rt.setMode(k.LINE_STRIP)}else $.isPoints?Rt.setMode(k.POINTS):$.isSprite&&Rt.setMode(k.TRIANGLES);if($.isBatchedMesh)if(We.get("WEBGL_multi_draw"))Rt.renderMultiDraw($._multiDrawStarts,$._multiDrawCounts,$._multiDrawCount);else{const gn=$._multiDrawStarts,ke=$._multiDrawCounts,Cn=$._multiDrawCount,_t=Ce?w.get(Ce).bytesPerElement:1,Hr=Ne.get(W).currentProgram.getUniforms();for(let vn=0;vn<Cn;vn++)Hr.setValue(k,"_gl_DrawID",vn),Rt.render(gn[vn]/_t,ke[vn])}else if($.isInstancedMesh)Rt.renderInstances(Be,$t,$.count);else if(K.isInstancedBufferGeometry){const gn=K._maxInstanceCount!==void 0?K._maxInstanceCount:1/0,ke=Math.min(K.instanceCount,gn);Rt.renderInstances(Be,$t,ke)}else Rt.render(Be,$t)};function Lt(A,z,K,W){D!==null&&A.isNodeMaterial&&D.setObject(W,A),at===!0&&ee.setState(A,K,!1),A.transparent===!0&&A.side===nr&&A.forceSinglePass===!1?(A.side=An,A.needsUpdate=!0,Kn(A,z,W),A.side=ps,A.needsUpdate=!0,Kn(A,z,W),A.side=nr):Kn(A,z,W)}this.compile=function(A,z,K=null){K===null&&(K=A),D!==null&&D.renderStart(A,z,K),T=q.get(K),T.init(z),M.push(T),K.traverseVisible(function($){$.isLight&&$.layers.test(z.layers)&&(T.pushLight($),$.castShadow&&T.pushShadow($))}),A!==K&&A.traverseVisible(function($){$.isLight&&$.layers.test(z.layers)&&(T.pushLight($),$.castShadow&&T.pushShadow($))}),T.setupLights(),D!==null&&D.updateLights(T.state.lightsArray),J=this.localClippingEnabled,at=ee.init(this.clippingPlanes,J),at===!0&&ee.setGlobalState(this.clippingPlanes,z),D!==null&&me.render(T.state.shadowsArray,K,z);const W=new Set;return A.traverse(function($){if(!($.isMesh||$.isPoints||$.isLine||$.isSprite))return;const be=$.material;if(be)if(Array.isArray(be))for(let Fe=0;Fe<be.length;Fe++){const Ee=be[Fe];Lt(Ee,K,z,$),W.add(Ee)}else Lt(be,K,z,$),W.add(be)}),T=M.pop(),D!==null&&D.renderEnd(),W},this.compileAsync=function(A,z,K=null){const W=this.compile(A,z,K);return new Promise($=>{function be(){if(W.forEach(function(Fe){const Ce=Ne.get(Fe).currentProgram;(Ce===void 0||Ce.isReady())&&W.delete(Fe)}),W.size===0){$(A);return}setTimeout(be,10)}We.get("KHR_parallel_shader_compile")!==null?be():setTimeout(be,10)})};let qt=null;function Dt(A){qt&&qt(A)}function wt(){Qt.stop()}function xt(){Qt.start()}const Qt=new $m;Qt.setAnimationLoop(Dt),typeof self<"u"&&Qt.setContext(self),this.setAnimationLoop=function(A){qt=A,se.setAnimationLoop(A),A===null?Qt.stop():Qt.start()},se.addEventListener("sessionstart",wt),se.addEventListener("sessionend",xt),this.render=function(A,z){if(z!==void 0&&z.isCamera!==!0){mt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;D!==null&&D.renderStart(A,z);const K=se.enabled===!0&&se.isPresenting===!0,W=C!==null&&(G===null||K)&&C.begin(b,G);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),z.parent===null&&z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),se.enabled===!0&&se.isPresenting===!0&&(C===null||C.isCompositing()===!1)&&(se.cameraAutoUpdate===!0&&se.updateCamera(z),z=se.getCamera()),A.isScene===!0&&A.onBeforeRender(b,A,z,G),T=q.get(A,M.length),T.init(z),T.state.textureUnits=Xe.getTextureUnits(),M.push(T),Ye.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),z.isArrayCamera?st.setFromArrayCamera(z):ze.setFromProjectionMatrix(Ye,Ai,z.reversedDepth),J=this.localClippingEnabled,at=ee.init(this.clippingPlanes,J),E=_e.get(A,v.length),E.init(),v.push(E),this.info.render.frame++,se.enabled===!0&&se.isPresenting===!0){const Fe=b.xr.getDepthSensingMesh();Fe!==null&&At(Fe,z,-1/0,b.sortObjects)}At(A,z,0,b.sortObjects),E.finish(),D!==null&&D.updateLights(T.state.lightsArray),b.sortObjects===!0&&E.sort(Pe,ct),Te=se.enabled===!1||se.isPresenting===!1||se.hasDepthSensing()===!1,Te&&B.addToRenderList(E,A),this.info.autoReset===!0&&this.info.reset(),at===!0&&ee.beginShadows();const $=T.state.shadowsArray;if(me.render($,A,z),at===!0&&ee.endShadows(),(W&&C.hasRenderPass())===!1){const Fe=E.opaque,Ee=E.transmissive;if(T.setupLights(),z.isArrayCamera){const Ce=z.cameras;if(Ee.length>0)for(let Ve=0,Je=Ce.length;Ve<Je;Ve++){const ot=Ce[Ve];Zn(Fe,Ee,A,ot)}Te&&B.render(A);for(let Ve=0,Je=Ce.length;Ve<Je;Ve++){const ot=Ce[Ve];_n(E,A,ot,ot.viewport)}}else Ee.length>0&&Zn(Fe,Ee,A,z),Te&&B.render(A),_n(E,A,z)}G!==null&&O===0&&(Xe.updateMultisampleRenderTarget(G),Xe.updateRenderTargetMipmap(G)),W&&C.end(b),A.isScene===!0&&A.onAfterRender(b,A,z),ve.resetDefaultState(),F=-1,P=null,M.pop(),M.length>0?(T=M[M.length-1],Xe.setTextureUnits(T.state.textureUnits),at===!0&&ee.setGlobalState(b.clippingPlanes,T.state.camera)):T=null,v.pop(),v.length>0?E=v[v.length-1]:E=null,D!==null&&D.renderEnd()};function At(A,z,K,W){if(A.visible===!1)return;if(A.layers.test(z.layers)){if(A.isGroup)K=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(z);else if(A.isLight)T.pushLight(A),A.castShadow&&T.pushShadow(A);else if(A.isSprite){const Fe=z.isArrayCamera?st:ze;if(!A.frustumCulled||A.intersectsFrustum(Fe)){W&&yt.setFromMatrixPosition(A.matrixWorld).applyMatrix4(Ye);const Ee=le.update(A),Ce=A.material;Ce.visible&&E.push(A,Ee,Ce,K,yt.z,null,z)}}else if(A.isMesh||A.isLine||A.isPoints){const Fe=z.isArrayCamera?st:ze;if(!A.frustumCulled||A.intersectsFrustum(Fe)){const Ee=le.update(A),Ce=A.material;if(W&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),yt.copy(A.boundingSphere.center)):(Ee.boundingSphere===null&&Ee.computeBoundingSphere(),yt.copy(Ee.boundingSphere.center)),yt.applyMatrix4(A.matrixWorld).applyMatrix4(Ye)),Array.isArray(Ce)){const Ve=Ee.groups;for(let Je=0,ot=Ve.length;Je<ot;Je++){const Be=Ve[Je],lt=Ce[Be.materialIndex];lt&&lt.visible&&E.push(A,Ee,lt,K,yt.z,Be,z)}}else Ce.visible&&E.push(A,Ee,Ce,K,yt.z,null,z)}}}const be=A.children;for(let Fe=0,Ee=be.length;Fe<Ee;Fe++)At(be[Fe],z,K,W)}function _n(A,z,K,W){const{opaque:$,transmissive:be,transparent:Fe}=A;T.setupLightsView(K),at===!0&&ee.setGlobalState(b.clippingPlanes,K),W&&fe.viewport(X.copy(W)),$.length>0&&kt($,z,K),be.length>0&&kt(be,z,K),Fe.length>0&&kt(Fe,z,K),fe.buffers.depth.setTest(!0),fe.buffers.depth.setMask(!0),fe.buffers.color.setMask(!0),fe.setPolygonOffset(!1)}function Zn(A,z,K,W){if((K.isScene===!0?K.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[W.id]===void 0){const Be=We.has("EXT_color_buffer_half_float")||We.has("EXT_color_buffer_float");T.state.transmissionRenderTarget[W.id]=new Vi(1,1,{generateMipmaps:!0,type:Be?qi:mi,minFilter:Rr,samples:Math.max(4,He.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ut.workingColorSpace})}const be=T.state.transmissionRenderTarget[W.id],Fe=W.viewport||X;be.setSize(Fe.z*b.transmissionResolutionScale,Fe.w*b.transmissionResolutionScale);const Ee=b.getRenderTarget(),Ce=b.getActiveCubeFace(),Ve=b.getActiveMipmapLevel();b.setRenderTarget(be),b.getClearColor(Y),oe=b.getClearAlpha(),oe<1&&b.setClearColor(16777215,.5),b.clear(),Te&&B.render(K);const Je=b.toneMapping;b.toneMapping=or;const ot=W.viewport;if(W.viewport!==void 0&&(W.viewport=void 0),T.setupLightsView(W),at===!0&&ee.setGlobalState(b.clippingPlanes,W),kt(A,K,W),Xe.updateMultisampleRenderTarget(be),Xe.updateRenderTargetMipmap(be),We.has("WEBGL_multisampled_render_to_texture")===!1){let Be=!1;for(let lt=0,$t=z.length;lt<$t;lt++){const Pt=z[lt],{object:Rt,geometry:gn,material:ke,group:Cn}=Pt;if(ke.side===nr&&Rt.layers.test(W.layers)){const _t=ke.side;ke.side=An,ke.needsUpdate=!0,Yt(Rt,K,W,gn,ke,Cn),ke.side=_t,ke.needsUpdate=!0,Be=!0}}Be===!0&&(Xe.updateMultisampleRenderTarget(be),Xe.updateRenderTargetMipmap(be))}b.setRenderTarget(Ee,Ce,Ve),b.setClearColor(Y,oe),ot!==void 0&&(W.viewport=ot),b.toneMapping=Je}function kt(A,z,K){const W=z.isScene===!0?z.overrideMaterial:null;for(let $=0,be=A.length;$<be;$++){const Fe=A[$],{object:Ee,geometry:Ce,group:Ve}=Fe;let Je=Fe.material;Je.allowOverride===!0&&W!==null&&(Je=W),Ee.layers.test(K.layers)&&Yt(Ee,z,K,Ce,Je,Ve)}}function Yt(A,z,K,W,$,be){D!==null&&$.isNodeMaterial&&D.setObject(A,$),A.onBeforeRender(b,z,K,W,$,be),A.modelViewMatrix.multiplyMatrices(K.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),$.onBeforeRender(b,z,K,W,A,be),$.transparent===!0&&$.side===nr&&$.forceSinglePass===!1?($.side=An,$.needsUpdate=!0,b.renderBufferDirect(K,z,W,$,A,be),$.side=ps,$.needsUpdate=!0,b.renderBufferDirect(K,z,W,$,A,be),$.side=nr):b.renderBufferDirect(K,z,W,$,A,be),A.onAfterRender(b,z,K,W,$,be)}function jt(A){let z=0;for(const K of A)K.texture!==null&&z++;return z}function Kn(A,z,K){z.isScene!==!0&&(z=re);const W=Ne.get(A),$=T.state.lights,be=T.state.shadowsArray,Fe=$.state.version,Ee=ie.getParameters(A,$.state,be,z,K,T.state.lightProbeGridArray),Ce=ie.getProgramCacheKey(Ee);let Ve=W.programs;W.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?z.environment:null,W.fog=z.fog;const Je=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;W.envMap=I.get(A.envMap||W.environment,Je),W.envMapRotation=W.environment!==null&&A.envMap===null?z.environmentRotation:A.envMapRotation,Ve===void 0&&(A.addEventListener("dispose",Re),Ve=new Map,W.programs=Ve,W.programVariants=new Map);let ot=Ve.get(Ce);if(ot!==void 0){if(W.currentProgram===ot&&W.lightsStateVersion===Fe)return zt(A,Ee),ot}else Ee.uniforms=ie.getUniforms(A),D!==null&&A.isNodeMaterial&&D.build(A,K,Ee),A.onBeforeCompile(Ee,b),ot=ie.acquireProgram(Ee,Ce),Ve.set(Ce,ot),W.uniforms=Ee.uniforms;const Be=W.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Be.clippingPlanes=ee.uniform),zt(A,Ee),W.needsLights=xo(A),W.lightsStateVersion=Fe,W.needsLights&&(Be.ambientLightColor.value=$.state.ambient,Be.lightProbe.value=$.state.probe,Be.sunLights.value=$.state.sun,Be.sunLightShadows.value=$.state.sunShadow,Be.directionalLights.value=$.state.directional,Be.directionalLightShadows.value=$.state.directionalShadow,Be.spotLights.value=$.state.spot,Be.spotLightShadows.value=$.state.spotShadow,Be.rectAreaLights.value=$.state.rectArea,Be.ltc_1.value=$.state.rectAreaLTC1,Be.ltc_2.value=$.state.rectAreaLTC2,Be.pointLights.value=$.state.point,Be.pointLightShadows.value=$.state.pointShadow,Be.hemisphereLights.value=$.state.hemi,Be.sunShadowMatrix.value=$.state.sunShadowMatrix,Be.sunShadowCascade.value=$.state.sunShadowCascade,Be.directionalShadowMatrix.value=$.state.directionalShadowMatrix,Be.spotLightMatrix.value=$.state.spotLightMatrix,Be.spotLightMap.value=$.state.spotLightMap,Be.pointShadowMatrix.value=$.state.pointShadowMatrix),W.numLightProbeGrids=jt(T.state.lightProbeGridArray),W.currentProgram=ot,W.uniformsList=null,ot}function ys(A,z,K,W,$){const be=Ne.get(A),Fe=be.currentProgram.id+","+W+","+$;let Ee=be.programVariants.get(Fe);return Ee===void 0?(Ee=Kn(A,z,K),be.programVariants.set(Fe,Ee)):(be.currentProgram=Ee,be.uniformsList=null,be.outputColorSpace=W,be.toneMapping=$),Ee}function en(A){if(A.uniformsList===null){const z=A.currentProgram.getUniforms();A.uniformsList=El.seqWithValue(z.seq,A.uniforms)}return A.uniformsList}function zt(A,z){const K=Ne.get(A);K.outputColorSpace=z.outputColorSpace,K.batching=z.batching,K.batchingColor=z.batchingColor,K.instancing=z.instancing,K.instancingColor=z.instancingColor,K.instancingMorph=z.instancingMorph,K.skinning=z.skinning,K.morphTargets=z.morphTargets,K.morphNormals=z.morphNormals,K.morphColors=z.morphColors,K.morphTargetsCount=z.morphTargetsCount,K.numClippingPlanes=z.numClippingPlanes,K.numIntersection=z.numClipIntersection,K.vertexAlphas=z.vertexAlphas,K.vertexTangents=z.vertexTangents,K.toneMapping=z.toneMapping}function ci(A,z,K,W,$){z.isScene!==!0&&(z=re),Xe.resetTextureUnits();const be=z.fog,Fe=W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial?z.environment:null,Ee=G===null?b.outputColorSpace:G.isXRRenderTarget===!0?G.texture.colorSpace:ut.workingColorSpace,Ce=W.isMeshStandardMaterial||W.isMeshLambertMaterial&&!W.envMap||W.isMeshPhongMaterial&&!W.envMap,Ve=I.get(W.envMap||Fe,Ce),Je=W.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,ot=!!K.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),Be=!!K.morphAttributes.position,lt=!!K.morphAttributes.normal,$t=!!K.morphAttributes.color;let Pt=or;W.toneMapped&&(G===null||G.isXRRenderTarget===!0)&&(Pt=b.toneMapping);const Rt=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,gn=Rt!==void 0?Rt.length:0,ke=Ne.get(W),Cn=T.state.lights;if(at===!0&&(J===!0||A!==P)){const Nt=A===P&&W.id===F;ee.setState(W,A,Nt)}let _t=!1,Hr=!1;W.version===ke.__version?ke.needsLights&&ke.lightsStateVersion!==Cn.state.version||$.isBatchedMesh&&ke.batching===!1||!$.isBatchedMesh&&ke.batching===!0||$.isBatchedMesh&&ke.batchingColor===!0&&$._colorsTexture===null||$.isBatchedMesh&&ke.batchingColor===!1&&$._colorsTexture!==null||$.isInstancedMesh&&ke.instancing===!1||!$.isInstancedMesh&&ke.instancing===!0||$.isSkinnedMesh&&ke.skinning===!1||!$.isSkinnedMesh&&ke.skinning===!0||$.isInstancedMesh&&ke.instancingColor===!0&&$.instanceColor===null||$.isInstancedMesh&&ke.instancingColor===!1&&$.instanceColor!==null||$.isInstancedMesh&&ke.instancingMorph===!0&&$.morphTexture===null||$.isInstancedMesh&&ke.instancingMorph===!1&&$.morphTexture!==null||ke.envMap!==Ve||W.fog===!0&&ke.fog!==be||ke.numClippingPlanes!==void 0&&(ke.numClippingPlanes!==ee.numPlanes||ke.numIntersection!==ee.numIntersection)||ke.vertexAlphas!==Je||ke.vertexTangents!==ot||ke.morphTargets!==Be||ke.morphNormals!==lt||ke.morphColors!==$t||ke.morphTargetsCount!==gn||ke.numLightProbeGrids!==jt(T.state.lightProbeGridArray)?_t=!0:(ke.outputColorSpace!==Ee||ke.toneMapping!==Pt)&&(Hr=!0):(_t=!0,ke.__version=W.version);let vn=ke.currentProgram;(_t===!0||Hr===!0)&&(vn=Hr===!0?ys(W,z,$,Ee,Pt):Kn(W,z,$),D&&W.isNodeMaterial&&D.onUpdateProgram(W,vn,ke));let So=!1,dr=!1,Gr=!1;const dt=vn.getUniforms(),hn=ke.uniforms;if(fe.useProgram(vn.program)&&(So=!0,dr=!0,Gr=!0),W.id!==F&&(F=W.id,dr=!0),So||P!==A){fe.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),dt.setValue(k,"projectionMatrix",A.projectionMatrix),dt.setValue(k,"viewMatrix",A.matrixWorldInverse);const an=dt.map.cameraPosition;an!==void 0&&an.setValue(k,Mt.setFromMatrixPosition(A.matrixWorld)),He.logarithmicDepthBuffer&&dt.setValue(k,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)&&dt.setValue(k,"isOrthographic",A.isOrthographicCamera===!0),P!==A&&(P=A,dr=!0,Gr=!0)}if(ke.needsLights&&(Cn.state.sunShadowMap.length>0&&dt.setValue(k,"sunShadowMap",Cn.state.sunShadowMap,Xe),Cn.state.directionalShadowMap.length>0&&dt.setValue(k,"directionalShadowMap",Cn.state.directionalShadowMap,Xe),Cn.state.spotShadowMap.length>0&&dt.setValue(k,"spotShadowMap",Cn.state.spotShadowMap,Xe),Cn.state.pointShadowMap.length>0&&dt.setValue(k,"pointShadowMap",Cn.state.pointShadowMap,Xe)),$.isSkinnedMesh){dt.setOptional(k,$,"bindMatrix"),dt.setOptional(k,$,"bindMatrixInverse");const Nt=$.skeleton;Nt&&(Nt.boneTexture===null&&Nt.computeBoneTexture(),dt.setValue(k,"boneTexture",Nt.boneTexture,Xe))}$.isBatchedMesh&&(dt.setOptional(k,$,"batchingTexture"),dt.setValue(k,"batchingTexture",$._matricesTexture,Xe),dt.setOptional(k,$,"batchingIdTexture"),dt.setValue(k,"batchingIdTexture",$._indirectTexture,Xe),dt.setOptional(k,$,"batchingColorTexture"),$._colorsTexture!==null&&dt.setValue(k,"batchingColorTexture",$._colorsTexture,Xe));const Si=K.morphAttributes;if((Si.position!==void 0||Si.normal!==void 0||Si.color!==void 0)&&j.update($,K,vn),(dr||ke.receiveShadow!==$.receiveShadow)&&(ke.receiveShadow=$.receiveShadow,dt.setValue(k,"receiveShadow",$.receiveShadow)),(W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial)&&W.envMap===null&&z.environment!==null&&(hn.envMapIntensity.value=z.environmentIntensity),hn.dfgLUT!==void 0&&(hn.dfgLUT.value=y1()),dr){if(dt.setValue(k,"toneMappingExposure",b.toneMappingExposure),ke.needsLights&&ma(hn,Gr),be&&W.fog===!0&&pe.refreshFogUniforms(hn,be),pe.refreshMaterialUniforms(hn,W,ue,Se,T.state.transmissionRenderTarget[A.id]),ke.needsLights&&ke.numLightProbeGrids>0){const Nt=S;let an=0;for(const Yi of T.state.lightProbeGridArray)Yi.texture!==null&&(Nt.textures[an]=Yi.texture,Nt.min[an]=Yi.boundingBox.min,Nt.max[an]=Yi.boundingBox.max,Nt.resolution[an]=Yi.resolution,an++);for(const Yi in Nt)Nt[Yi].length=an;hn.probesSH.value=Nt.textures,hn.probesMin.value=Nt.min,hn.probesMax.value=Nt.max,hn.probesResolution.value=Nt.resolution}El.upload(k,en(ke),hn,Xe)}if(W.isShaderMaterial&&W.uniformsNeedUpdate===!0&&(El.upload(k,en(ke),hn,Xe),W.uniformsNeedUpdate=!1),W.isSpriteMaterial&&dt.setValue(k,"center",$.center),dt.setValue(k,"modelViewMatrix",$.modelViewMatrix),dt.setValue(k,"normalMatrix",$.normalMatrix),dt.setValue(k,"modelMatrix",$.matrixWorld),W.uniformsGroups!==void 0){const Nt=W.uniformsGroups;for(let an=0,Yi=Nt.length;an<Yi;an++){const th=Nt[an];ce.update(th,vn),ce.bind(th,vn)}}return vn}function ma(A,z){A.ambientLightColor.needsUpdate=z,A.lightProbe.needsUpdate=z,A.sunLights.needsUpdate=z,A.sunLightShadows.needsUpdate=z,A.directionalLights.needsUpdate=z,A.directionalLightShadows.needsUpdate=z,A.pointLights.needsUpdate=z,A.pointLightShadows.needsUpdate=z,A.spotLights.needsUpdate=z,A.spotLightShadows.needsUpdate=z,A.rectAreaLights.needsUpdate=z,A.hemisphereLights.needsUpdate=z}function xo(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return H},this.getActiveMipmapLevel=function(){return O},this.getRenderTarget=function(){return G},this.setRenderTargetTextures=function(A,z,K){const W=Ne.get(A);W.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,W.__autoAllocateDepthBuffer===!1&&(W.__useRenderToTexture=!1),Ne.get(A.texture).__webglTexture=z,Ne.get(A.depthTexture).__webglTexture=W.__autoAllocateDepthBuffer?void 0:K,W.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,z){const K=Ne.get(A);K.__webglFramebuffer=z,K.__useDefaultFramebuffer=z===void 0},this.setRenderTarget=function(A,z=0,K=0){G=A,H=z,O=K;let W=null,$=!1,be=!1;if(A){const Ee=Ne.get(A);if(Ee.__useDefaultFramebuffer!==void 0){fe.bindFramebuffer(k.FRAMEBUFFER,Ee.__webglFramebuffer),X.copy(A.viewport),ae.copy(A.scissor),ye=A.scissorTest,fe.viewport(X),fe.scissor(ae),fe.setScissorTest(ye),F=-1;return}else if(Ee.__webglFramebuffer===void 0)Xe.setupRenderTarget(A);else if(Ee.__hasExternalTextures)Xe.rebindTextures(A,Ne.get(A.texture).__webglTexture,Ne.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){const Je=A.depthTexture;if(Ee.__boundDepthTexture!==Je){if(Je!==null&&Ne.has(Je)&&(A.width!==Je.image.width||A.height!==Je.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Xe.setupDepthRenderbuffer(A)}}const Ce=A.texture;(Ce.isData3DTexture||Ce.isDataArrayTexture||Ce.isCompressedArrayTexture)&&(be=!0);const Ve=Ne.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(Ve[z])?W=Ve[z][K]:W=Ve[z],$=!0):A.samples>0&&Xe.useMultisampledRTT(A)===!1?W=Ne.get(A).__webglMultisampledFramebuffer:Array.isArray(Ve)?W=Ve[K]:W=Ve,X.copy(A.viewport),ae.copy(A.scissor),ye=A.scissorTest}else X.copy(Ae).multiplyScalar(ue).floor(),ae.copy(qe).multiplyScalar(ue).floor(),ye=Ie;if(K!==0&&(W=U),fe.bindFramebuffer(k.FRAMEBUFFER,W)&&fe.drawBuffers(A,W),fe.viewport(X),fe.scissor(ae),fe.setScissorTest(ye),$){const Ee=Ne.get(A.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_CUBE_MAP_POSITIVE_X+z,Ee.__webglTexture,K)}else if(be){const Ee=z;for(let Ce=0;Ce<A.textures.length;Ce++){const Ve=Ne.get(A.textures[Ce]);k.framebufferTextureLayer(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0+Ce,Ve.__webglTexture,K,Ee)}}else if(A!==null&&K!==0){const Ee=Ne.get(A.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,Ee.__webglTexture,K)}F=-1};function hr(A){const z=Ne.get(A);return(z.__readFormat!==A.format||z.__readType!==A.type)&&(z.__readFormat=A.format,z.__readType=A.type,z.__formatReadable=He.textureFormatReadable(A.format),z.__typeReadable=He.textureTypeReadable(A.type)),z}this.readRenderTargetPixels=function(A,z,K,W,$,be,Fe,Ee=0){if(!(A&&A.isWebGLRenderTarget)){mt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ce=Ne.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Fe!==void 0&&(Ce=Ce[Fe],Array.isArray(Ce)&&(Ce=Ce[0])),Ce){fe.bindFramebuffer(k.FRAMEBUFFER,Ce);try{const Ve=A.textures[Ee],Je=Ve.format,ot=Ve.type;A.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+Ee);const Be=hr(Ve);if(Be.__formatReadable===!1){mt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Be.__typeReadable===!1){mt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}z>=0&&z<=A.width-W&&K>=0&&K<=A.height-$&&k.readPixels(z,K,W,$,de.convert(Je),de.convert(ot),be)}finally{const Ve=G!==null?Ne.get(G).__webglFramebuffer:null;fe.bindFramebuffer(k.FRAMEBUFFER,Ve)}}},this.readRenderTargetPixelsAsync=async function(A,z,K,W,$,be,Fe,Ee=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ce=Ne.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Fe!==void 0&&(Ce=Ce[Fe],Array.isArray(Ce)&&(Ce=Ce[0])),Ce)if(z>=0&&z<=A.width-W&&K>=0&&K<=A.height-$){fe.bindFramebuffer(k.FRAMEBUFFER,Ce);const Ve=A.textures[Ee],Je=Ve.format,ot=Ve.type;A.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+Ee);const Be=hr(Ve);if(Be.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Be.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const lt=k.createBuffer();k.bindBuffer(k.PIXEL_PACK_BUFFER,lt),k.bufferData(k.PIXEL_PACK_BUFFER,be.byteLength,k.STREAM_READ),k.readPixels(z,K,W,$,de.convert(Je),de.convert(ot),0),k.bindBuffer(k.PIXEL_PACK_BUFFER,null);const $t=G!==null?Ne.get(G).__webglFramebuffer:null;fe.bindFramebuffer(k.FRAMEBUFFER,$t);const Pt=k.fenceSync(k.SYNC_GPU_COMMANDS_COMPLETE,0);return k.flush(),await Wg(k,Pt,4),k.bindBuffer(k.PIXEL_PACK_BUFFER,lt),k.getBufferSubData(k.PIXEL_PACK_BUFFER,0,be),k.bindBuffer(k.PIXEL_PACK_BUFFER,null),k.deleteBuffer(lt),k.deleteSync(Pt),be}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,z=null,K=0){const W=Math.pow(2,-K),$=Math.floor(A.image.width*W),be=Math.floor(A.image.height*W),Fe=z!==null?z.x:0,Ee=z!==null?z.y:0;Xe.setTexture2D(A,0),k.copyTexSubImage2D(k.TEXTURE_2D,K,0,0,Fe,Ee,$,be),fe.unbindTexture()},this.copyTextureToTexture=function(A,z,K=null,W=null,$=0,be=0){let Fe,Ee,Ce,Ve,Je,ot,Be,lt,$t;const Pt=A.isCompressedTexture?A.mipmaps[be]:A.image;if(K!==null)Fe=K.max.x-K.min.x,Ee=K.max.y-K.min.y,Ce=K.isBox3?K.max.z-K.min.z:1,Ve=K.min.x,Je=K.min.y,ot=K.isBox3?K.min.z:0;else{const dt=Math.pow(2,-$);Fe=Math.floor(Pt.width*dt),Ee=Math.floor(Pt.height*dt),A.isDataArrayTexture?Ce=Pt.depth:A.isData3DTexture?Ce=Math.floor(Pt.depth*dt):Ce=1,Ve=0,Je=0,ot=0}W!==null?(Be=W.x,lt=W.y,$t=W.z):(Be=0,lt=0,$t=0);const Rt=de.convert(z.format),gn=de.convert(z.type);let ke;z.isData3DTexture?(Xe.setTexture3D(z,0),ke=k.TEXTURE_3D):z.isDataArrayTexture||z.isCompressedArrayTexture?(Xe.setTexture2DArray(z,0),ke=k.TEXTURE_2D_ARRAY):(Xe.setTexture2D(z,0),ke=k.TEXTURE_2D),fe.activeTexture(k.TEXTURE0),fe.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,z.flipY),fe.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),fe.pixelStorei(k.UNPACK_ALIGNMENT,z.unpackAlignment);const Cn=fe.getParameter(k.UNPACK_ROW_LENGTH),_t=fe.getParameter(k.UNPACK_IMAGE_HEIGHT),Hr=fe.getParameter(k.UNPACK_SKIP_PIXELS),vn=fe.getParameter(k.UNPACK_SKIP_ROWS),So=fe.getParameter(k.UNPACK_SKIP_IMAGES);fe.pixelStorei(k.UNPACK_ROW_LENGTH,Pt.width),fe.pixelStorei(k.UNPACK_IMAGE_HEIGHT,Pt.height),fe.pixelStorei(k.UNPACK_SKIP_PIXELS,Ve),fe.pixelStorei(k.UNPACK_SKIP_ROWS,Je),fe.pixelStorei(k.UNPACK_SKIP_IMAGES,ot);const dr=A.isDataArrayTexture||A.isData3DTexture,Gr=z.isDataArrayTexture||z.isData3DTexture;if(A.isDepthTexture){const dt=Ne.get(A),hn=Ne.get(z),Si=Ne.get(dt.__renderTarget),Nt=Ne.get(hn.__renderTarget);fe.bindFramebuffer(k.READ_FRAMEBUFFER,Si.__webglFramebuffer),fe.bindFramebuffer(k.DRAW_FRAMEBUFFER,Nt.__webglFramebuffer);for(let an=0;an<Ce;an++)dr&&(k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Ne.get(A).__webglTexture,$,ot+an),k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Ne.get(z).__webglTexture,be,$t+an)),k.blitFramebuffer(Ve,Je,Ve+Fe,Je+Ee,Be,lt,Be+Fe,lt+Ee,k.DEPTH_BUFFER_BIT,k.NEAREST);fe.bindFramebuffer(k.READ_FRAMEBUFFER,null),fe.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else if($!==0||A.isRenderTargetTexture||Ne.has(A)){const dt=Ne.get(A),hn=Ne.get(z);fe.bindFramebuffer(k.READ_FRAMEBUFFER,R),fe.bindFramebuffer(k.DRAW_FRAMEBUFFER,N);for(let Si=0;Si<Ce;Si++)dr?k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,dt.__webglTexture,$,ot+Si):k.framebufferTexture2D(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,dt.__webglTexture,$),Gr?k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,hn.__webglTexture,be,$t+Si):k.framebufferTexture2D(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,hn.__webglTexture,be),$!==0?k.blitFramebuffer(Ve,Je,Ve+Fe,Je+Ee,Be,lt,Be+Fe,lt+Ee,k.COLOR_BUFFER_BIT,k.NEAREST):Gr?k.copyTexSubImage3D(ke,be,Be,lt,$t+Si,Ve,Je,Fe,Ee):k.copyTexSubImage2D(ke,be,Be,lt,Ve,Je,Fe,Ee);fe.bindFramebuffer(k.READ_FRAMEBUFFER,null),fe.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else Gr?A.isDataTexture||A.isData3DTexture?k.texSubImage3D(ke,be,Be,lt,$t,Fe,Ee,Ce,Rt,gn,Pt.data):z.isCompressedArrayTexture?k.compressedTexSubImage3D(ke,be,Be,lt,$t,Fe,Ee,Ce,Rt,Pt.data):k.texSubImage3D(ke,be,Be,lt,$t,Fe,Ee,Ce,Rt,gn,Pt):A.isDataTexture?k.texSubImage2D(k.TEXTURE_2D,be,Be,lt,Fe,Ee,Rt,gn,Pt.data):A.isCompressedTexture?k.compressedTexSubImage2D(k.TEXTURE_2D,be,Be,lt,Pt.width,Pt.height,Rt,Pt.data):k.texSubImage2D(k.TEXTURE_2D,be,Be,lt,Fe,Ee,Rt,gn,Pt);fe.pixelStorei(k.UNPACK_ROW_LENGTH,Cn),fe.pixelStorei(k.UNPACK_IMAGE_HEIGHT,_t),fe.pixelStorei(k.UNPACK_SKIP_PIXELS,Hr),fe.pixelStorei(k.UNPACK_SKIP_ROWS,vn),fe.pixelStorei(k.UNPACK_SKIP_IMAGES,So),be===0&&z.generateMipmaps===!0&&z.mipmapsAutoUpdate===!0&&k.generateMipmap(ke),fe.unbindTexture()},this.initRenderTarget=function(A){Ne.get(A).__webglFramebuffer===void 0&&Xe.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?Xe.setTextureCube(A,0):A.isData3DTexture?Xe.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?Xe.setTexture2DArray(A,0):Xe.setTexture2D(A,0),fe.unbindTexture()},this.resetState=function(){H=0,O=0,G=null,fe.reset(),ve.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ai}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=ut._getDrawingBufferColorSpace(e),t.unpackColorSpace=ut._getUnpackColorSpace()}}const Le={cy:"#2bace2",cyb:"#5cc3ee",cyl:"#a9def5",cym:"#1d8fc4",cyd:"#146a96",ink:"#0a0f1c",panel:"#101728",bg:"#060913",tx:"#f4f6fa",dim:"#9aa3b5"},Fa=(r,e,t,n,i,s)=>{r.beginPath(),r.roundRect?r.roundRect(e,t,n,i,s):r.rect(e,t,n,i)},gt=(r,e,t,n,i,s,a)=>{Fa(r,e,t,n,i,s),r.fillStyle=a,r.fill()},Zr=r=>r<0?0:r>1?1:r*r*(3-2*r);function bi(r,e,t,n){const i=r.createLinearGradient(0,0,e,t);i.addColorStop(0,"#0d162b"),i.addColorStop(1,Le.bg),r.fillStyle=i,r.fillRect(0,0,e,t);const s=e/640;return[.9,.55,.3].forEach((a,o)=>{r.beginPath(),r.arc((18+o*16)*s,18*s,4.5*s,0,7),r.fillStyle=`rgba(244,246,250,${a})`,r.fill()}),n&&(r.font=`700 ${15*s}px "Space Mono",monospace`,r.fillStyle=Le.cy,r.textAlign="right",r.fillText(n,e-20*s,23*s),r.textAlign="left"),s}const af={full(r,e,t,n,i){const s=bi(r,e,t,i),a=['import express from "express";',"const app = express();",'app.get("/api/services", async (req, res) => {',"  const data = await db.find();","  res.json(data);","});","app.listen(3000);"],o=a.reduce((f,g)=>f+g.length,0);let l=Math.floor(n*22%(o+36));gt(r,20*s,44*s,36*s,t-64*s,6*s,"rgba(255,255,255,.05)"),r.font=`${14*s}px "Space Mono",monospace`,a.forEach((f,g)=>{const _=f.slice(0,Math.max(0,l));l-=f.length,r.fillStyle=g%3===0?Le.cy:g%3===1?Le.cyl:Le.tx,r.fillText(_,70*s,(70+g*26)*s)});const c=360*s,u=215*s,d=250*s,h=120*s;gt(r,c,u,d,h,10*s,Le.panel),gt(r,c+14*s,u+14*s,d*.5,9*s,4*s,Le.cy);for(let f=0;f<3;f++)gt(r,c+14*s,u+(38+f*18)*s,(d-28*s)*(.9-f*.2),7*s,3*s,"rgba(255,255,255,.18)");(n*2|0)%2===0&&(r.fillStyle=Le.cy,r.fillRect(70*s+8*s*(n*22%30),292*s,2*s,16*s))},digital(r,e,t,n,i){const s=bi(r,e,t,i),a=9,o=38*s,l=20*s,c=40*s,u=t-50*s;for(let d=0;d<a;d++){const h=.25+.55*Zr((n*.5+d*.07)%1)*(.5+d/(a*1.2)),f=(t-150*s)*h,g=r.createLinearGradient(0,u-f,0,u);g.addColorStop(0,Le.cyb),g.addColorStop(1,Le.cyd),gt(r,c+d*(o+l),u-f,o,f,6*s,g)}r.beginPath();for(let d=0;d<=40;d++){const h=c+d/40*(a*(o+l)),f=110*s+Math.sin(d*.5-n*2)*12*s-d*1.6*s;d?r.lineTo(h,f):r.moveTo(h,f)}r.strokeStyle=Le.tx,r.lineWidth=3*s,r.stroke();for(let d=0;d<5;d++){const h=(n*.4+d/5)%1;r.beginPath(),r.arc((80+d*110)*s,t-80*s-h*200*s,5*s,0,7),r.fillStyle=`rgba(169,222,245,${1-h})`,r.fill()}},perf(r,e,t,n,i){const s=bi(r,e,t,i),a=180*s,o=220*s,l=100*s;r.lineWidth=16*s,r.lineCap="round",r.beginPath(),r.arc(a,o,l,Math.PI,2*Math.PI),r.strokeStyle="rgba(255,255,255,.1)",r.stroke();const c=.55+.4*Math.sin(n*1.3)*.5+.2*Zr(n%4/4);r.beginPath(),r.arc(a,o,l,Math.PI,Math.PI+Math.PI*Math.min(1,c)),r.strokeStyle=Le.cy,r.stroke();const u=Math.PI+Math.PI*Math.min(1,c);r.beginPath(),r.moveTo(a,o),r.lineTo(a+Math.cos(u)*(l-24*s),o+Math.sin(u)*(l-24*s)),r.lineWidth=4*s,r.strokeStyle=Le.tx,r.stroke();for(let d=0;d<4;d++){const h=(250-d*50)*s*(.85+.15*Math.sin(n*2+d));gt(r,400*s-h/2+60*s,(80+d*46)*s,h,36*s,8*s,`rgba(43,172,226,${.95-d*.18})`)}r.beginPath();for(let d=0;d<=30;d++){const h=(40+d*10)*s,f=(330-d*2.2+Math.sin(d*.6+n*2)*8)*s;d?r.lineTo(h,f):r.moveTo(h,f)}r.lineWidth=3*s,r.strokeStyle=Le.cyl,r.stroke()},agent(r,e,t,n,i){const s=bi(r,e,t,i),a=400*s,o=200*s;Array.from({length:6},(d,h)=>{const f=h/6*Math.PI*2+n*.25;return[a+Math.cos(f)*130*s,o+Math.sin(f)*100*s]}).forEach(([d,h],f)=>{r.beginPath(),r.moveTo(a,o),r.lineTo(d,h),r.strokeStyle="rgba(43,172,226,.35)",r.lineWidth=1.5*s,r.stroke();const g=(n*.7+f/6)%1;r.beginPath(),r.arc(a+(d-a)*g,o+(h-o)*g,4*s,0,7),r.fillStyle=Le.cyl,r.fill(),r.beginPath(),r.arc(d,h,12*s,0,7),r.fillStyle=Le.panel,r.fill(),r.strokeStyle=Le.cy,r.stroke()});const c=1+.12*Math.sin(n*4);r.beginPath(),r.arc(a,o,30*s*c,0,7),r.fillStyle=Le.cy,r.fill(),r.fillStyle=Le.ink,r.font=`700 ${16*s}px "Space Mono",monospace`,r.textAlign="center",r.fillText("AI",a,o+6*s),r.textAlign="left",gt(r,24*s,60*s,170*s,44*s,14*s,Le.panel),gt(r,24*s,120*s,190*s,56*s,14*s,Le.cym);const u=n*3%4|0;for(let d=0;d<3;d++)r.beginPath(),r.arc((50+d*18)*s,148*s,4*s,0,7),r.fillStyle=d<u?Le.tx:"rgba(255,255,255,.35)",r.fill();gt(r,24*s,196*s,150*s,44*s,14*s,Le.panel)},video(r,e,t,n,i){const s=bi(r,e,t,i);gt(r,150*s,44*s,340*s,150*s,10*s,Le.panel),r.beginPath(),r.moveTo(300*s,90*s),r.lineTo(300*s,150*s),r.lineTo(350*s,120*s),r.closePath(),r.fillStyle=Le.cy,r.fill(),[[0,150,Le.cy],[120,200,Le.cym],[60,120,Le.cyd],[250,120,Le.cyb],[20,260,Le.cym]].forEach(([l,c,u],d)=>gt(r,(40+l)*s,(220+d%3*32)*s,c*s,24*s,5*s,u));const o=(40+n*60%540)*s;r.fillStyle=Le.tx,r.fillRect(o,210*s,2*s,110*s)},uiux(r,e,t,n,i){const s=bi(r,e,t,i);gt(r,40*s,52*s,560*s,34*s,8*s,Le.panel),[[40,110,160,110],[220,110,160,110],[400,110,200,110]].forEach(([h,f,g,_],p)=>{gt(r,h*s,f*s,g*s,_*s,10*s,Le.panel),gt(r,(h+12)*s,(f+12)*s,g*.5*s,8*s,4*s,p===1?Le.cy:"rgba(255,255,255,.2)")}),gt(r,40*s,240*s,560*s,90*s,10*s,Le.panel);const a=n*.5%3,o=Math.floor(a),l=Zr(a-o),c=[[120,170],[300,170],[480,170],[120,170]],u=c[o][0]+(c[o+1][0]-c[o][0])*l,d=c[o][1]+(c[o+1][1]-c[o][1])*l;r.strokeStyle=Le.cy,r.lineWidth=2*s,r.setLineDash([6*s,4*s]),r.strokeRect((o===1?220:o===2?400:40)*s-4*s,106*s,(o===2?208:168)*s,118*s),r.setLineDash([]),r.beginPath(),r.moveTo(u*s,d*s),r.lineTo(u*s+14*s,d*s+22*s),r.lineTo(u*s+5*s,d*s+19*s),r.closePath(),r.fillStyle=Le.tx,r.fill()},poster(r,e,t,n,i){const s=bi(r,e,t,i),a=210*s,o=290*s,l=e/2-a/2,c=40*s;r.save(),r.translate(e/2,c+o/2),r.rotate(Math.sin(n*.8)*.06),r.translate(-e/2,-(c+o/2)),gt(r,l,c,a,o,10*s,Le.tx),r.beginPath(),r.arc(l+a*.62,c+o*.34,62*s*(1+.05*Math.sin(n*2)),0,7),r.fillStyle=Le.cy,r.fill(),r.beginPath(),r.moveTo(l,c+o*.7),r.lineTo(l+a,c+o*.45),r.lineTo(l+a,c+o),r.lineTo(l,c+o),r.closePath(),r.fillStyle=Le.ink,r.fill(),gt(r,l+18*s,c+o*.8,a*.5,10*s,4*s,Le.cy),gt(r,l+18*s,c+o*.88,a*.32,7*s,3*s,"rgba(255,255,255,.4)"),r.restore(),[Le.cy,Le.cyb,Le.cyl,Le.cyd,Le.tx].forEach((u,d)=>{r.beginPath(),r.arc((70+d*22)*s,(330+Math.sin(n*2+d)*4)*s,8*s,0,7),r.fillStyle=u,r.fill()})},cube(r,e,t,n,i){const s=bi(r,e,t,i),a=[[-1,-1,-1],[1,-1,-1],[1,1,-1],[-1,1,-1],[-1,-1,1],[1,-1,1],[1,1,1],[-1,1,1]],o=n*.8,l=.6+Math.sin(n*.5)*.2,c=a.map(([u,d,h])=>{let f=u*Math.cos(o)+h*Math.sin(o),g=-u*Math.sin(o)+h*Math.cos(o),_=d*Math.cos(l)-g*Math.sin(l);g=d*Math.sin(l)+g*Math.cos(l);const p=4/(4+g);return[e/2+f*100*s*p,t/2+10*s+_*100*s*p]});r.strokeStyle=Le.cy,r.lineWidth=2.5*s,[[0,1],[1,2],[2,3],[3,0],[4,5],[5,6],[6,7],[7,4],[0,4],[1,5],[2,6],[3,7]].forEach(([u,d])=>{r.beginPath(),r.moveTo(...c[u]),r.lineTo(...c[d]),r.stroke()}),c.forEach(([u,d])=>{r.beginPath(),r.arc(u,d,4*s,0,7),r.fillStyle=Le.tx,r.fill()}),r.strokeStyle="rgba(255,255,255,.12)",r.lineWidth=1;for(let u=0;u<7;u++)r.beginPath(),r.moveTo(40*s,(300+u*8)*s),r.lineTo(e-40*s,(300+u*8)*s),r.stroke()},android(r,e,t,n,i){const s=bi(r,e,t,i),a=150*s,o=300*s,l=e/2-a/2,c=44*s;gt(r,l,c,a,o,22*s,Le.panel),r.strokeStyle=Le.cy,r.lineWidth=2*s,Fa(r,l,c,a,o,22*s),r.stroke(),r.save(),Fa(r,l+8*s,c+8*s,a-16*s,o-16*s,16*s),r.clip();const u=n*40%(60*s);for(let d=-1;d<7;d++){const h=c+20*s+d*60*s+u;gt(r,l+16*s,h,a-32*s,46*s,10*s,d%2?"rgba(255,255,255,.08)":"rgba(43,172,226,.35)"),gt(r,l+26*s,h+12*s,(a-60*s)*.6,7*s,3*s,Le.tx),gt(r,l+26*s,h+27*s,(a-60*s)*.4,6*s,3*s,"rgba(255,255,255,.3)")}r.restore()},billing(r,e,t,n,i){const s=bi(r,e,t,i),a=40*s,o=46*s,l=300*s,c=292*s;gt(r,a,o,l,c,12*s,Le.tx),gt(r,a+18*s,o+18*s,100*s,12*s,4*s,Le.ink),gt(r,a+l-78*s,o+18*s,60*s,12*s,4*s,Le.cy);const u=n*.7%6;for(let f=0;f<4;f++){const g=Zr(u-f*.7);r.globalAlpha=g,gt(r,a+18*s,o+(56+f*36)*s,(130-f*12)*s,9*s,4*s,"#c5ccd8"),gt(r,a+l-78*s,o+(56+f*36)*s,60*s,9*s,4*s,Le.ink),gt(r,a+18*s,o+(72+f*36)*s,80*s,6*s,3*s,"#e3e7ee"),r.globalAlpha=1}r.fillStyle="#c5ccd8",r.fillRect(a+18*s,o+208*s,l-36*s,1*s);const d=Math.round(48e3*Zr(u/3.2));if(r.font=`700 ${22*s}px "Space Mono",monospace`,r.fillStyle=Le.ink,r.textAlign="right",r.fillText("₹"+d.toLocaleString("en-IN"),a+l-18*s,o+244*s),r.textAlign="left",u>4){r.save(),r.translate(a+70*s,o+244*s),r.rotate(-.16);const f=1+.06*Math.sin(n*6);r.scale(f,f),r.strokeStyle=Le.cy,r.lineWidth=3*s,Fa(r,-42*s,-20*s,84*s,36*s,6*s),r.stroke(),r.font=`700 ${18*s}px "Space Mono",monospace`,r.fillStyle=Le.cy,r.textAlign="center",r.fillText("PAID",0,6*s),r.restore(),r.textAlign="left"}const h=372*s;gt(r,h,46*s,230*s,96*s,12*s,Le.panel),r.font=`${11*s}px "Space Mono",monospace`,r.fillStyle=Le.dim,r.fillText("TODAY",h+16*s,70*s),r.font=`700 ${26*s}px "Space Mono",monospace`,r.fillStyle=Le.tx,r.fillText("₹"+(12e3+Math.round(Zr(u/5)*6400)).toLocaleString("en-IN"),h+16*s,108*s),gt(r,h,156*s,230*s,182*s,12*s,Le.panel),r.beginPath();for(let f=0;f<=24;f++){const g=h+16*s+f*8.4*s,_=(306-f*4.6-Math.sin(f*.7+n*2)*9)*s;f?r.lineTo(g,_):r.moveTo(g,_)}r.strokeStyle=Le.cy,r.lineWidth=3*s,r.lineJoin="round",r.stroke()},logo(r,e,t,n,i){const s=bi(r,e,t,i),a=Zr(n*.35%1.4/1);r.lineWidth=10*s,r.lineJoin="round",r.lineCap="round",r.strokeStyle=Le.tx;const o=[[230,90],[320,290],[410,90]],l=[Math.hypot(90,200),Math.hypot(90,200)],c=l[0]+l[1];let u=a*c;r.beginPath(),r.moveTo(o[0][0]*s,o[0][1]*s);const d=Math.min(u,l[0])/l[0];if(r.lineTo((o[0][0]+(o[1][0]-o[0][0])*d)*s,(o[0][1]+(o[1][1]-o[0][1])*d)*s),u>l[0]){const h=(u-l[0])/l[1];r.lineTo((o[1][0]+(o[2][0]-o[1][0])*h)*s,(o[1][1]+(o[2][1]-o[1][1])*h)*s)}r.stroke(),r.strokeStyle=Le.cy,r.lineWidth=4*s,r.beginPath(),r.moveTo(440*s,120*s),r.lineTo((440+130*Math.min(1,a))*s,120*s),r.stroke(),[Le.cy,Le.cyb,Le.cyl,Le.cym,Le.ink].forEach((h,f)=>{gt(r,(200+f*50)*s,320*s,38*s,22*s,6*s,h),r.strokeStyle="rgba(255,255,255,.3)",r.lineWidth=1,Fa(r,(200+f*50)*s,320*s,38*s,22*s,6*s),r.stroke()})}};af.web=af.full;function nc(r,e,t,n){const i=document.createElement("canvas");i.width=e,i.height=t;const s=i.getContext("2d"),a=o=>{s.setTransform(1,0,0,1,0,0),af[r](s,e,t,o,n)};return a(0),{canvas:i,draw:a}}function E1(r){const{gsap:e,ScrollTrigger:t,$:n,H:i,RM:s}=r,a=innerWidth<800,o=n("#hero"),l=n("#ring");if(r.onReady=()=>{s||(e.set(".hero-left .hi",{opacity:0,y:14}),e.set(".hero-left .pill",{opacity:0,y:24}),e.set(".hero-quote",{opacity:0,y:24}),e.set(".ln",{yPercent:115}),e.timeline({defaults:{ease:"power4.out"}}).from("body",{opacity:0,duration:.8,ease:"power1.out"},0).to(".hero-left .hi",{opacity:1,y:0,duration:.8},.2).to(".ln",{yPercent:0,duration:1.3,stagger:.14},.3).to(".hero-left .pill",{opacity:1,y:0,duration:1},1).to(".hero-quote",{opacity:1,y:0,duration:1.1},1.2))},s)return;const c=[["full","FULL STACK"],["digital","DIGITAL MARKETING"],["perf","PERFORMANCE MARKETING"],["agent","AI AGENT DEVELOPMENT"]],u=a?480:640,d=a?270:360,h=c.map(([b,L])=>nc(b,u,d,L)),f=h.map(b=>{const L=new Vm(b.canvas);return L.colorSpace=zn,L.wrapS=co,L.repeat.x=-1,L.offset.x=1,L.generateMipmaps=!1,L.minFilter=Fn,L}),g=new s0({canvas:l,alpha:!0,antialias:!a});g.setPixelRatio(Math.min(devicePixelRatio,a?1.25:1.6));const _=new Bm,p=new pi(62,1,.1,80);p.position.set(0,.2,3.7);const m=new Xs;_.add(m);const x=a?4:8,y=6.6,S=.7,E=3.7;for(let b=0;b<x;b++){const L=b/x*Math.PI*2,D=new $f(y,y,E,28,1,!0,L-S/2,S),U=new qf({map:f[b%f.length],side:An,color:13686498,toneMapped:!1});m.add(new fr(D,U))}const T=()=>{const b=o.clientWidth,L=o.clientHeight;g.setSize(b,L,!1),p.aspect=b/L,p.fov=b/L<1?74:62,p.updateProjectionMatrix()};T(),addEventListener("resize",T);let v=!1,M=0,C=0;e.ticker.add((b,L)=>{v&&(C+=L/1e3,m.rotation.y-=L/1e3*.11,M+=L,M>33&&(M=0,h.forEach((D,U)=>{D.draw(C+U*1.3),f[U].needsUpdate=!0})),g.render(_,p))}),t.create({start:0,end:()=>i()*1.02,onToggle:b=>v=b.isActive}),v=!0}function b1(r){const{gsap:e,$:t,$$:n,H:i,RM:s}=r,a=t("#why"),o=t(".stage",a),l=t("#leafL"),c=t("#leafR"),u=t("#inside"),d=t("#aboutC"),h=t(".in-shade",u),f=t("#panelT");l.append(f.content.cloneNode(!0)),c.append(f.content.cloneNode(!0));const g=n(".cnt",o),_=n("#lines path"),p=t(".hint",o),m=(b,L)=>{+b.dataset.to,b.textContent=(b.dataset.pre||"")+Math.round(L).toLocaleString("en-US")+(b.dataset.suf||"")};if(s){g.forEach(b=>m(t(".num",b),+t(".num",b).dataset.to)),n(".arch-c").forEach(b=>b.style.opacity=1);return}const x=()=>innerWidth<800,y=()=>{const b=innerWidth,L=i(),D=x(),U=D?Math.min(b*.74,L*.5):Math.min(b*.4,L*.52),R=D?Math.min(L*.56,U*1.7):L-L*.18,N=D?L*.52-R/2:L*.09,H=D?L-(L*.52+R/2):L*.09;return{aw:U,t:N,b:H,l:(b-U)/2,r:(b-U)/2,rad:U/2}},S={t:0,b:0,l:0,r:0,rad:0,open:0,la:1,fade:1},E={k:0},T=()=>{const b=innerWidth,L=y(),D=E.k,U=L.l*(1-D),R=L.r*(1-D),N=L.t*(1-D),H=L.b*(1-D),O=L.rad*(1-D);u.style.clipPath=`inset(${N}px ${R}px ${H}px ${U}px round ${O}px ${O}px 0 0)`,u.style.opacity=S.fade,d.style.transform=`scale(${.5+.5*D})`,h.style.opacity=.55*(1-D);const G=`inset(${S.t}px ${b/2-.5}px ${S.b}px ${S.l}px round ${S.rad}px 0 0 0)`,F=`inset(${S.t}px ${S.r}px ${S.b}px ${b/2-.5}px round 0 ${S.rad}px 0 0)`,P=S.open<.002,X=`inset(${S.t}px ${S.r}px ${S.b}px ${S.l}px round ${S.rad}px ${S.rad}px 0 0)`;l.style.clipPath=P?X:G,c.style.clipPath=F,c.style.visibility=P?"hidden":"visible",l.style.transformOrigin=`${S.l}px 50%`,c.style.transformOrigin=`${b-S.r}px 50%`;const ae=S.open*108,ye=1-.7*S.open;l.style.transform=`rotateY(${ae}deg)`,c.style.transform=`rotateY(${-ae}deg)`,l.style.filter=c.style.filter=`brightness(${ye})`,l.style.opacity=c.style.opacity=S.la*S.fade};T();const v=()=>{const b=y(),L=x();o.style.setProperty("--aw",b.aw+"px");const D=innerWidth/2,U=N=>{const H=N-D;return b.t+b.rad-Math.sqrt(Math.max(0,b.rad*b.rad-H*H))},R=i()-b.t-b.b;g.forEach((N,H)=>{const O=N.offsetLeft,G=N.offsetTop,F=N.offsetWidth,P=N.offsetHeight,X=H===0||H===2,ae=H<2;let ye,Y,oe,he;L?(ye=O+F/2,Y=ae?G+P+8:G-8,oe=D+(X?-1:1)*b.aw*.28,he=ae?U(oe):i()-b.b):(ye=X?O+F+16:O-16,Y=G+P/2,oe=X?b.l:b.l+b.aw,he=b.t+R*(ae?.34:.7)),_[H].setAttribute("d",`M${ye} ${Y} L${oe} ${he}`)})};v(),M(v);function M(b){r.ScrollTrigger.addEventListener("refreshInit",b)}const C=e.timeline({defaults:{ease:"none"},scrollTrigger:{trigger:a,start:"top top",end:()=>"+="+r.N("why"),scrub:.7,invalidateOnRefresh:!0,onUpdate:b=>r.setWhyProgress(b.progress)},onUpdate:T});C.fromTo(".why-word",{yPercent:0,scale:1},{yPercent:-4,scale:1.04,duration:20},0),C.to(S,{t:()=>y().t,b:()=>y().b,l:()=>y().l,r:()=>y().r,rad:()=>y().rad,duration:17,ease:"power2.inOut"},3),C.to(".why-word",{opacity:0,duration:10},12),C.fromTo(".arch-c",{opacity:0,y:24},{opacity:1,y:0,duration:7,ease:"power2.out"},15),g.forEach((b,L)=>{const D=t(".num",b),U=+D.dataset.to,R=20+L*4.5,N={v:0};C.to(b,{opacity:1,duration:2.5},R),C.to(N,{v:U,duration:6,ease:"power2.out",onUpdate:()=>m(D,N.v)},R),C.to(_[L],{strokeDashoffset:0,duration:5,ease:"power2.out"},R)}),C.to(p,{opacity:1,duration:3},37),C.to(p,{opacity:0,duration:2.5},42),C.to(g,{opacity:0,duration:4},43),C.to(_,{opacity:0,duration:4},43),C.to(S,{open:1,duration:16,ease:"power2.inOut"},42),C.from(".ab-r",{opacity:0,y:26,stagger:1.1,duration:6,ease:"power2.out"},52),C.to(S,{la:0,duration:8},56),C.to(E,{k:1,duration:16,ease:"power2.inOut"},54),C.to(d,{yPercent:-1.5,duration:8},76),C.to(E,{k:0,duration:8,ease:"power2.inOut"},84),C.to(S,{la:1,duration:3},83),C.to(S,{open:0,duration:9,ease:"power2.inOut"},88),C.to(S,{fade:0,duration:3},97),C.to({},{duration:.001},99.999)}const En={email:"visualvibe.space@gmail.com",phone:"+91 95860 33313",address:"123, Aagam Viviana, Vesu, Surat",instagram:"https://www.instagram.com/visualvibe.space/",instagramHandle:"@visualvibe.space"},T1="Aagam Viviana, Vesu, Surat",rl={name:"Divyansh Nanavati",title:"Founder",role:"Full Stack Developer",photo:"img/founder.webp"},sr=[{kind:"web",title:"Full Stack Web Development",line:"Custom, responsive websites built for performance, SEO, and exceptional user experiences.",intro:"From the first screen to the database behind it, we build websites that are fast, easy to use and found on search.",offers:["Custom, responsive websites","Built for speed and performance","SEO-ready from day one","Smooth, user-friendly experiences"],tools:["Node.js","Database","API Design","Git","Performance","Responsive"]},{kind:"android",title:"Android & iOS App Development",line:"Android and iOS applications designed for scalability, security, and seamless functionality.",intro:"Mobile apps that feel natural on every phone and stay dependable as your users grow.",offers:["Android and iOS applications","Scalable, secure foundations","Seamless day-to-day functionality","Interfaces designed for small screens"],tools:["Mobile","UI/UX","API Design"]},{kind:"digital",title:"Digital Marketing",line:"Strategic campaigns and compelling content designed to increase visibility, engagement, and conversions.",intro:"Campaigns and content that put your brand in front of the right people and keep them engaged.",offers:["Strategic campaigns","Compelling content","More visibility for your brand","Higher engagement and conversions"],tools:[]},{kind:"perf",title:"Performance Marketing",line:"Data-driven paid campaigns focused on measurable growth: more leads and better returns on every rupee spent.",intro:"Paid campaigns planned around numbers, so you can see what every rupee brings back.",offers:["Data-driven paid campaigns","Measurable growth","More leads and customers","Better returns on your spend"],tools:[]},{kind:"agent",title:"AI Agents Development",line:"Intelligent AI agents that automate repetitive work and answer your customers around the clock.",intro:"AI agents that take repetitive work off your team and answer your customers when you cannot.",offers:["Automation of repetitive work","Customer answers around the clock","Built around your business"],tools:["API Design","Database"]},{kind:"logo",title:"Branding",line:"Strategic branding solutions that capture your essence and communicate your values visually.",intro:"A brand that captures your essence and says what you stand for, the moment someone sees it.",offers:["Strategic branding solutions","Logo and identity design","Your values, communicated visually"],tools:["Adobe Illustrator","Adobe Photoshop","CorelDRAW","Affinity Designer"]},{kind:"billing",title:"Billing Software Development",line:"Custom billing and invoicing software that keeps your sales, stock and accounts organised.",intro:"Billing and invoicing software shaped around the way your business sells and keeps its accounts.",offers:["Custom billing and invoicing","Sales, stock and accounts kept organised","Built around how you work"],tools:["Database","API Design","Performance"]}],wa=[{v:0,period:"Stage 01 · 0",title:"The idea",place:"Enquiry",line:"Every project starts with a conversation about your idea."},{v:25,period:"Stage 02 · 25",title:"Strategy & branding",place:"Branding",line:"We shape the identity and the plan behind your idea."},{v:50,period:"Stage 03 · 50",title:"Build",place:"Web, apps, AI agents & billing software",line:"Everything is built to perform, from the first screen to the last."},{v:75,period:"Stage 04 · 75",title:"Grow",place:"Digital & performance marketing",line:"Campaigns that bring attention, leads and customers."},{v:100,period:"Stage 05 · 100",title:"Sales",place:"From 0 to 100",line:"Your idea, turned into real sales."}],sl=[{kind:"Engineering",name:"Web & App Engineering",hook:"Technology that performs.",desc:"Custom, responsive websites and apps built for performance, SEO, and exceptional user experiences.",groups:[["Backend",["Node.js","Database","API Design"]],["Workflow",["Git","Performance","Responsive"]],["Experience",["UI/UX","Mobile"]]],url:"visualvibe.space/web"},{kind:"Marketing",name:"Digital & Performance Marketing",hook:"Growth you can measure.",desc:"Strategic campaigns and data-driven paid media, built to increase visibility, engagement and conversions.",groups:[["Digital Marketing",["Strategic campaigns","Compelling content","Engagement"]],["Performance Marketing",["Paid campaigns","Measurable growth","Better returns"]]],url:"visualvibe.space/growth"}],Hd=[["Node.js","k"],["Database","k"],["API Design","k"],["Git","k"],["Performance","k"],["Responsive","k"],["Android Studio","k"],["UI/UX","b"],["Mobile","b"],["Adobe Photoshop","b"],["Adobe Illustrator","b"],["CorelDRAW","b"],["Affinity Designer","b"],["Logo & Brand Design","b"],["Nexa","b"],["Cinema 4D","w"],["3ds Max","w"],["Substance Painter","w"],["ZBrush","w"],["Blender","w"],["Adobe After Effects","w"],["Videography","w"],["Meta Ads","w"],["Digital Marketing","w"],["Performance Marketing","w"]];function w1(r){const{gsap:e,ScrollTrigger:t,$:n,$$:i,H:s,RM:a}=r,o=n("#work"),l=n("#reel"),c=innerWidth<800,u=sr.map(F=>{const P=document.createElement("div");P.className="film",P.innerHTML='<div class="fv"></div><div class="rf"><canvas width="320" height="180"></canvas></div>',l.append(P);const X=nc(F.kind,c?480:640,c?270:360,"");X.canvas.setAttribute("role","img"),X.canvas.setAttribute("aria-label",F.title+" preview"),n(".fv",P).append(X.canvas);const ae=n(".rf canvas",P);return{el:P,sc:X,c:ae,g:ae.getContext("2d"),near:!1}}),d=n("#wKind"),h=n("#wTitle"),f=n("#wLine"),g=n("#wNum"),_=n(".w-info"),p=n("#wWatch");let m=-1;const x=F=>{F!==m&&(m=F,g.textContent=String(F+1).padStart(2,"0"),e.killTweensOf(_),e.to(_,{opacity:0,y:8,duration:.18,onComplete:()=>{d.textContent="Service "+String(F+1).padStart(2,"0"),h.textContent=sr[F].title,f.textContent=sr[F].line,e.to(_,{opacity:1,y:0,duration:.45,ease:"power2.out"})}}))};x(0),p.addEventListener("click",()=>r.openEnquiry(sr[Math.max(0,m)].title));const y=()=>r.openService(Math.max(0,m));if(h.addEventListener("click",y),h.addEventListener("keydown",F=>{(F.key==="Enter"||F.key===" ")&&(F.preventDefault(),y())}),a){u.forEach((F,P)=>{F.sc.draw(2),F.el.addEventListener("click",()=>r.openService(P))});return}const S={p:0},E=()=>{const F=u[0].el.offsetWidth,P=S.p;u.forEach((ae,ye)=>{const Y=ye-P,oe=Math.max(-1,Math.min(1,Y)),he=Math.abs(Y);ae.el.style.transform=`translate3d(${Y*F*1.14}px,0,${-Math.pow(Math.abs(oe),1.2)*260}px) rotateY(${oe*56}deg) scale(${1-Math.abs(oe)*.1})`,ae.el.style.opacity=he>2.2?0:1-Math.min(1,he)*.5,ae.el.style.visibility=he>2.2?"hidden":"visible",ae.near=he<1.4});const X=Math.max(0,Math.min(u.length-1,Math.round(P)));x(X)};E();const T=u.length;let v=0,M=!1,C=performance.now();const b=(F,P=1.2)=>{v=(F%T+T)%T,C=performance.now(),e.to(S,{p:v,duration:P,ease:"power2.inOut",overwrite:!0,onUpdate:E})};n("#wNext").addEventListener("click",()=>b(v+1,.9)),n("#wPrev").addEventListener("click",()=>b(v-1,.9)),i(".reel, .w-info, .w-side",o).forEach(F=>{F.addEventListener("pointerenter",()=>{matchMedia("(hover:hover)").matches&&(M=!0)}),F.addEventListener("pointerleave",()=>{M=!1,C=performance.now()})});let D=null,U=!1;l.addEventListener("pointerdown",F=>{D=F.clientX,F.clientY,U=!1,l.classList.add("drag")}),l.addEventListener("pointermove",F=>{D!==null&&Math.abs(F.clientX-D)>6&&(U=!0)});const R=F=>{if(l.classList.remove("drag"),D===null)return;const P=F.clientX-D;if(D=null,Math.abs(P)>45){b(v+(P<0?1:-1),.9);return}if(U||F.type==="pointercancel")return;const X=F.target.closest&&F.target.closest(".film"),ae=X?u.findIndex(ye=>ye.el===X):-1;ae===v?r.openService(v):ae>=0&&b(ae,.9)};l.addEventListener("pointerup",R),l.addEventListener("pointercancel",R);let N=0;l.addEventListener("wheel",F=>{if(Math.abs(F.deltaX)<=Math.abs(F.deltaY)||Math.abs(F.deltaX)<8)return;F.preventDefault();const P=performance.now();P-N<650||(N=P,b(v+(F.deltaX>0?1:-1),.8))},{passive:!1}),l.tabIndex=0,l.setAttribute("aria-label","Services. Use the arrow keys, drag sideways, or click a service to explore it."),l.addEventListener("keydown",F=>{F.key==="ArrowRight"?(F.preventDefault(),b(v+1,.8)):F.key==="ArrowLeft"?(F.preventDefault(),b(v-1,.8)):(F.key==="Enter"||F.key===" ")&&(F.preventDefault(),r.openService(v))});const H=()=>{const F=scrollY,P=r.secTop("work");return F>P-s()*.6&&F<P+s()*1.1};e.ticker.add(()=>{!M&&!document.hidden&&H()&&performance.now()-C>4200&&b(v+1)}),e.fromTo(l,{y:()=>s()*.35,opacity:.2},{y:0,opacity:1,ease:"power2.out",scrollTrigger:{trigger:o,start:()=>"top "+s()*1.2+"px",end:"top top",scrub:!0}}),e.fromTo(".w-head,.w-info",{opacity:0},{opacity:1,ease:"none",scrollTrigger:{trigger:o,start:()=>"top "+s()*.8+"px",end:"top top",scrub:!0}});let O=0,G=0;e.ticker.add((F,P)=>{const X=scrollY,ae=r.secTop("work");X<ae-s()*1.1||X>ae+s()*1.2||(G+=P/1e3,O++,!(O&1)&&u.forEach((ye,Y)=>{ye.near&&(ye.sc.draw(G+Y),ye.g.drawImage(ye.sc.canvas,0,0,320,180))}))})}function A1(r){const{gsap:e,ScrollTrigger:t,$:n,$$:i,H:s,RM:a}=r,o=n("#clients"),l=n("#clLogos"),c=n("#clQuotes"),u=innerWidth<800?2:6;let d=null;const h=(_,p)=>{if(l.innerHTML="",l.hidden=!_.length,_.forEach(m=>{const x=document.createElement("div");if(x.className="cl-logo",m.logo){x.classList.add("has-img");const y=new Image;y.src=m.logo,y.alt=m.name,y.loading="lazy",y.draggable=!1,x.append(y)}else x.textContent=m.name;l.append(x)}),c.innerHTML="",!p.length){const m=document.createElement("article");m.className="q-card empty",m.innerHTML='<blockquote></blockquote><p class="mono">Visual Vibe</p>',n("blockquote",m).textContent="Worked with us? Your feedback will appear here.",c.append(m)}p.slice(0,u).forEach(m=>{const x=document.createElement("article");x.className="q-card";const y=Math.max(1,Math.min(5,+m.rating||5));x.innerHTML='<div class="q-stars"></div><blockquote></blockquote><p class="mono"></p>';const S=n(".q-stars",x);S.setAttribute("role","img"),S.setAttribute("aria-label",y+" out of 5"),S.append("★".repeat(y));const E=document.createElement("span");E.className="off",E.textContent="★".repeat(5-y),S.append(E),n("blockquote",x).textContent="“"+m.message+"”",n(".mono",x).textContent=m.name||"Anonymous",c.append(x)})},f=()=>{var p;if(a)return;d&&((p=d.scrollTrigger)==null||p.kill(),d.kill()),d=e.timeline({defaults:{ease:"none"},scrollTrigger:{trigger:o,start:"top top",end:()=>"+="+r.N("clients"),scrub:.7,invalidateOnRefresh:!0}}),d.fromTo(".cl-head",{opacity:0,y:30},{opacity:1,y:0,duration:.2,ease:"power2.out"},0);const _=i(".cl-logo",o);_.length&&d.fromTo(_,{opacity:0,y:24},{opacity:1,y:0,duration:.15,stagger:.03,ease:"power2.out"},.12),d.fromTo(i(".q-card",o),{opacity:0,y:50,scale:.96},{opacity:1,y:0,scale:1,duration:.2,stagger:.07,ease:"power2.out"},.25),d.fromTo(".cl-cta",{opacity:0},{opacity:1,duration:.15},.6),d.to({},{duration:.2},.8)},g=_=>fetch(_,{headers:{Accept:"application/json"}}).then(p=>p.ok?p.json():[]).catch(()=>[]);h([],[]),f(),Promise.all([g("/api/clients"),g("/api/feedback")]).then(([_,p])=>{!Array.isArray(_)||!Array.isArray(p)||!_.length&&!p.length||(h(_,p),f(),a||requestAnimationFrame(()=>t.refresh()))})}function R1(r){const{gsap:e,ScrollTrigger:t,$:n,H:i,RM:s}=r,a=n("#skills"),o=n("#balls"),l=o.getContext("2d"),c={k:{fill:["#26324d","#0a0f1c"],text:"#f4f6fa",edge:null},b:{fill:["#a9def5","#2bace2"],text:"#0a0f1c",edge:null},w:{fill:["#ffffff","#eef2f7"],text:"#0a0f1c",edge:"#9aa3b5"}};let u=0,d=0,h=1,f=[],g=!1,_=0,p=0;const m=1500,x=1/60,y={x:-999,y:-999,px:-999,py:-999,vx:0,vy:0,down:!1,held:null,touch:!1},S=U=>{o.getBoundingClientRect(),u=o.clientWidth,d=o.clientHeight,h=Math.min(devicePixelRatio||1,2),o.width=u*h,o.height=d*h;const R=Hd.map(G=>.9+Math.min(G[0].length,14)*.02),N=R.reduce((G,F)=>G+F*F,0);let H=Math.sqrt(.5*u*d*.6/(Math.PI*N));H=Math.min(H,u/7.5);const O=f;f=Hd.map((G,F)=>{const P=H*R[F],X=O[F];return{name:G[0],tone:G[1],r:P,m:P*P,x:X&&!U?Math.min(u-P,X.x):P+Math.random()*(u-2*P),y:X&&!U?Math.min(d-P,X.y):-P-Math.random()*d*1.2-F*40,vx:0,vy:0}})},E=()=>{const U=x;for(const R of f)R!==y.held&&(R.vy+=m*U,R.vx*=.9995,R.x+=R.vx*U,R.y+=R.vy*U);if(!y.touch&&y.x>-500&&!y.held){const R=Math.hypot(y.vx,y.vy);for(const N of f){const H=N.x-y.x,O=N.y-y.y,G=Math.hypot(H,O),F=N.r+14;if(G<F&&G>.001){const P=H/G,X=O/G,ae=F-G;N.x+=P*ae*.6,N.y+=X*ae*.6,N.vx+=P*(120+R*.5)*.5+y.vx*.25,N.vy+=X*(120+R*.5)*.5+y.vy*.25}}}if(y.held){const R=y.held,N=y.x,H=y.y;R.vx=(N-R.x)*22,R.vy=(H-R.y)*22,R.x+=R.vx*U,R.y+=R.vy*U}for(let R=0;R<6;R++){for(const N of f)N.x<N.r&&(N.x=N.r,N.vx<0&&(N.vx*=-.5)),N.x>u-N.r&&(N.x=u-N.r,N.vx>0&&(N.vx*=-.5)),N.y>d-N.r&&(N.y=d-N.r,N.vy>0&&(N.vy*=-.38),N.vx*=.985);for(let N=0;N<f.length;N++)for(let H=N+1;H<f.length;H++){const O=f[N],G=f[H],F=G.x-O.x,P=G.y-O.y,X=O.r+G.r,ae=F*F+P*P;if(ae>=X*X||ae===0)continue;const ye=Math.sqrt(ae),Y=F/ye,oe=P/ye,he=X-ye,Se=O===y.held?0:1/O.m,ue=G===y.held?0:1/G.m,Pe=Se+ue;if(!Pe)continue;O.x-=Y*he*Se/Pe,O.y-=oe*he*Se/Pe,G.x+=Y*he*ue/Pe,G.y+=oe*he*ue/Pe;const ct=(G.vx-O.vx)*Y+(G.vy-O.vy)*oe;if(ct<0){const Ae=-1.35*ct/Pe;O.vx-=Ae*Se*Y,O.vy-=Ae*Se*oe,G.vx+=Ae*ue*Y,G.vy+=Ae*ue*oe}}}y.vx*=.8,y.vy*=.8},T=()=>{l.setTransform(h,0,0,h,0,0),l.clearRect(0,0,u,d);for(const U of f){const R=c[U.tone],N=l.createRadialGradient(U.x-U.r*.38,U.y-U.r*.42,U.r*.08,U.x,U.y,U.r);N.addColorStop(0,R.fill[0]),N.addColorStop(1,R.fill[1]),l.beginPath(),l.arc(U.x,U.y,U.r,0,7),l.fillStyle=N,l.fill(),R.edge&&(l.lineWidth=1,l.strokeStyle=R.edge,l.stroke());const H=l.createRadialGradient(U.x-U.r*.35,U.y-U.r*.5,0,U.x-U.r*.35,U.y-U.r*.5,U.r*.55);H.addColorStop(0,U.tone==="k"?"rgba(255,255,255,.28)":"rgba(255,255,255,.75)"),H.addColorStop(1,"rgba(255,255,255,0)"),l.beginPath(),l.arc(U.x,U.y,U.r,0,7),l.fillStyle=H,l.fill();const O=U.name.split(" ");let G=Math.max(11,U.r*.3);l.font=`500 ${G}px "Inter Tight Variable","Inter Tight",system-ui,sans-serif`;const F=Math.max(...O.map(P=>l.measureText(P).width));F>U.r*1.62&&(G*=U.r*1.62/F,l.font=`500 ${G}px "Inter Tight Variable","Inter Tight",system-ui,sans-serif`),l.fillStyle=R.text,l.textAlign="center",l.textBaseline="middle",O.forEach((P,X)=>l.fillText(P,U.x,U.y+(X-(O.length-1)/2)*G*1.1))}};if(s){S(!1);let U=0,R=0;f.forEach(N=>{U+N.r*2>u&&(U=0,R+=N.r*2.1),N.x=U+N.r,N.y=R+N.r+10,U+=N.r*2.1}),document.fonts.ready.then(T);return}const v=()=>{if(!g)return;const U=performance.now()/1e3;for(_+=Math.min(.1,U-p),p=U;_>=x;)E(),_-=x;T()};e.ticker.add(v);const M=U=>{U!==g&&(g=U,p=performance.now()/1e3,_=0)};t.create({trigger:a,start:()=>"top "+i()*1.05+"px",end:()=>"+="+i()*(1.05+r.N("skills")/i()+1),onToggle:U=>M(U.isActive),onEnter:()=>{S(!0)},onEnterBack:()=>{S(!0)}}),S(!0),document.fonts.ready.then(()=>S(!0)),addEventListener("resize",()=>{innerWidth!==u&&S(!1)});const C=U=>{const R=o.getBoundingClientRect(),N=U.touches?U.touches[0]||U.changedTouches[0]:U;return{x:N.clientX-R.left,y:N.clientY-R.top}},b=U=>{for(let R=f.length-1;R>=0;R--){const N=f[R];if(Math.hypot(U.x-N.x,U.y-N.y)<=N.r)return N}return null},L=U=>{y.vx=(U.x-y.x)*60,y.vy=(U.y-y.y)*60,y.px=y.x,y.py=y.y,y.x=U.x,y.y=U.y},D=()=>{y.held&&(y.held.vx=Math.max(-2200,Math.min(2200,y.vx*.6)),y.held.vy=Math.max(-2200,Math.min(2200,y.vy*.6)),y.held=null),y.down=!1};o.addEventListener("mousemove",U=>{y.touch=!1,L(C(U))}),o.addEventListener("mouseleave",()=>{y.x=y.y=-999,D()}),o.addEventListener("mousedown",U=>{const R=C(U);L(R);const N=b(R);N&&(y.held=N,y.down=!0,o.style.cursor="grabbing")}),addEventListener("mouseup",()=>{D(),o.style.cursor=""}),o.addEventListener("touchstart",U=>{y.touch=!0;const R=C(U);L(R),y.vx=y.vy=0;const N=b(R);N&&(y.held=N,U.preventDefault())},{passive:!1}),o.addEventListener("touchmove",U=>{y.held&&(U.preventDefault(),L(C(U)))},{passive:!1}),o.addEventListener("touchend",D),o.addEventListener("touchcancel",D)}function C1(r){const{gsap:e,$:t,H:n,RM:i}=r,s=t("#ctLinks");s.innerHTML=['<button type="button" data-enquire>Enquire now ↗</button>','<button type="button" data-feedback>Give feedback ↗</button>',`<a href="tel:${En.phone.replace(/\s/g,"")}">${En.phone}</a>`,`<a href="mailto:${En.email}">Email ↗</a>`,`<a href="${En.instagram}" target="_blank" rel="noopener noreferrer" aria-label="Visual Vibe on Instagram">Instagram ↗</a>`,`<span>${En.address}</span>`].join(""),t("#mailTxt").textContent=En.email,t("#yr").textContent=new Date().getFullYear();const a=t("#toast"),o=t("#mail");let l;o.addEventListener("click",async()=>{try{await navigator.clipboard.writeText(En.email)}catch{const f=document.createElement("textarea");f.value=En.email,document.body.append(f),f.select();try{document.execCommand("copy")}catch{}f.remove()}a.textContent="Email copied to clipboard",a.classList.add("on"),clearTimeout(l),l=setTimeout(()=>a.classList.remove("on"),2200)});const c=t("#clock"),u=new Intl.DateTimeFormat("en-GB",{timeZone:"Asia/Kolkata",hour:"2-digit",minute:"2-digit",second:"2-digit",hour12:!1}),d=()=>c.textContent=u.format(new Date);d(),setInterval(d,1e3),!i&&(e.fromTo(".ct-main > *",{opacity:0,y:40},{opacity:1,y:0,stagger:.08,ease:"power2.out",scrollTrigger:{trigger:"#contact",start:()=>"top "+n()*.95+"px",end:()=>"top "+n()*.15+"px",scrub:!0}}),e.fromTo(".foot",{opacity:0},{opacity:1,ease:"none",scrollTrigger:{trigger:"#contact",start:()=>"top "+n()*.4+"px",end:"top top",scrub:!0}}))}function P1(r){const{gsap:e,$:t,$$:n,RM:i}=r,s=t("#core"),a=t("#cStage"),o=t("#cTabs");sl.forEach((_,p)=>{const m=document.createElement("article");m.className="proj";const x=_.groups.flatMap(S=>S[1]);m.innerHTML=`
      <div class="p-left">
        <p class="mono kind">${_.kind}</p>
        <h3 class="name${_.name.length>20?" long":""}">${_.name}</h3>
        <p class="hook">${_.hook}</p>
        <div class="beats">${_.groups.map(S=>`<div class="beat"><p class="mono">${S[0]}</p><p>${S[1].join(" · ")}</p></div>`).join("")}</div>
        <div class="dots">${_.groups.map(()=>"<i></i>").join("")}</div>
        <p class="stack">${x.join(" · ")}</p>
        <button class="pill blue" type="button" data-enquire><span>Enquire now</span><b class="arr"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M7 17 17 7M8 7h9v9"/></svg></b></button>
      </div>
      <div class="p-right"><div class="win-glow"></div><div class="win"><div class="win-bar"><b></b><b></b><b></b><span class="url">${_.url}</span></div><div class="win-body">
        ${_.groups.map((S,E)=>`<div class="g g${E+1}"><p class="m-t">${S[0]}</p><div class="tools">${S[1].map(T=>`<span class="tool">${T}</span>`).join("")}</div><div class="meter"><i></i></div></div>`).join("")}
        <p class="win-note">${_.desc}</p>
      </div></div></div>`,a.append(m);const y=document.createElement("button");y.type="button",y.innerHTML=`<em>0${p+1}</em>${_.name}`,y.addEventListener("click",()=>{if(i)return n(".proj")[p].scrollIntoView();r.scrollTo(r.secTop("core")+r.N("core")*(p/sl.length+.02))}),o.append(y)});const l=n(".proj",a),c=n("button",o),u=t("#cNum");if(i){c.forEach(_=>_.style.display="none"),t("#cArrows").style.display="none";return}let d=0;const h=_=>{d=_,c.forEach((p,m)=>p.classList.toggle("on",_===m)),u.textContent="0"+(_+1)};h(0);const f=_=>{const p=sl.length;_=(_%p+p)%p,r.scrollTo(r.secTop("core")+r.N("core")*(_/p+.02))};t("#cPrev").addEventListener("click",()=>f(d-1)),t("#cNext").addEventListener("click",()=>f(d+1));const g=e.timeline({defaults:{ease:"none"},scrollTrigger:{trigger:s,start:"top top",end:()=>"+="+r.N("core"),scrub:.7,invalidateOnRefresh:!0},onUpdate:()=>h(Math.min(sl.length-1,Math.max(0,Math.floor(g.time()+.06))))});l.forEach((_,p)=>{const m=p,x=n(".beat",_),y=n(".dots i",_),S=n(".g",_),E=t(".win-glow",_);e.set(_,{transformPerspective:1400}),p===0?e.set(_,{opacity:1}):g.fromTo(_,{opacity:0,y:90,rotateX:-12,rotateY:8},{opacity:1,y:0,rotateX:0,rotateY:0,duration:.14,ease:"power3.out"},m-.02),p<l.length-1&&g.to(_,{opacity:0,y:-110,rotateX:6,duration:.11,ease:"power2.in"},m+.9);const T=S.length===2?[m+.06,m+.52]:[m+.06,m+.38,m+.68];x.forEach((v,M)=>{g.fromTo(v,{opacity:0,y:14},{opacity:1,y:0,duration:.07},T[M]),M<S.length-1&&g.to(v,{opacity:0,y:-10,duration:.06},T[M+1]-.07),g.to(y[M],{width:26,backgroundColor:"#2bace2",duration:.05},T[M]),g.fromTo(S[M],{opacity:0},{opacity:1,duration:.07},T[M]),M<S.length-1&&g.to(S[M],{opacity:0,duration:.06},T[M+1]-.04),g.from(n(".tool",S[M]),{opacity:0,y:26,scale:.8,stagger:.04,duration:.07},T[M]+.02),g.fromTo(t(".meter i",S[M]),{scaleX:0},{scaleX:1,duration:.2},T[M]+.03)}),g.fromTo(E,{opacity:.55},{opacity:1,duration:.5},m+.1)}),g.to({},{duration:.001},l.length)}const L1={cols:7,rows:4,per:14},D1={cols:2,rows:5,per:6},Gd=[.5,.42,.58,.46,.54];function I1(r,e,t){const n=[{c:1,r:1,w:r,h:e}];let i=0;for(;n.length<t;){n.sort((o,l)=>l.w*l.h-o.w*o.h);const s=n.find(o=>o.w>1||o.h>1);if(!s)break;n.splice(n.indexOf(s),1);const a=Gd[i++%Gd.length];if(s.w>=s.h||s.h===1){const o=Math.min(s.w-1,Math.max(1,Math.round(s.w*a)));n.push({c:s.c,r:s.r,w:o,h:s.h},{c:s.c+o,r:s.r,w:s.w-o,h:s.h})}else{const o=Math.min(s.h-1,Math.max(1,Math.round(s.h*a)));n.push({c:s.c,r:s.r,w:s.w,h:o},{c:s.c,r:s.r+o,w:s.w,h:s.h-o})}}return n.sort((s,a)=>s.r-a.r||s.c-a.c)}function N1(r){const{gsap:e,ScrollTrigger:t,$:n,H:i,RM:s}=r,a=n("#gallery"),o=n("#gTrack"),l=n("#gNum"),c=n("#gPager"),u=n("#gPage"),h=innerWidth<800?D1:L1,f=M=>String(M).padStart(2,"0");let g=[],_=0,p=s,m=!1;const x=()=>Math.max(1,Math.ceil(g.length/h.per)),y=(M,C,b,L)=>{if(C.url){const D=new Image;D.src=C.url,D.alt=C.title||"Visual Vibe gallery photo",D.loading="lazy",D.decoding="async",D.draggable=!1,M.append(D)}else{const D=nc(C.kind,640,400,"");M.classList.add("ph"),M.parentElement&&M.parentElement.classList.add("ph"),D.draw(2.4),D.canvas.setAttribute("role","img"),D.canvas.setAttribute("aria-label",C.title+" preview"),M.append(D.canvas)}},S=()=>{o.innerHTML="";const M=g.slice(_*h.per,_*h.per+h.per),C=I1(h.cols,h.rows,M.length);if(o.style.setProperty("--gc",h.cols),o.style.setProperty("--gr",h.rows),M.forEach((b,L)=>{const D=document.createElement("figure");D.className="g-card",D.style.gridColumn=C[L].c+" / span "+C[L].w,D.style.gridRow=C[L].r+" / span "+C[L].h,D.innerHTML='<div class="g-img"></div><figcaption><span class="mono"></span><b></b><small></small></figcaption>',n(".mono",D).textContent=f(_*h.per+L+1),n("b",D).textContent=b.title||"",n("small",D).textContent=b.caption||"",y(n(".g-img",D),b,L,C[L]),b.url||D.classList.add("ph"),o.append(D)}),c.hidden=x()<2,u.textContent=_+1+" / "+x(),l.textContent=f(g.filter(b=>b.url).length),!s){const b=[...o.children];p?e.fromTo(b,{opacity:0,y:30,scale:.95},{opacity:1,y:0,scale:1,duration:.6,stagger:.06,ease:"power2.out",clearProps:"transform,opacity"}):e.set(b,{opacity:0})}},E=M=>{if(m||x()<2)return;m=!0;const C=[...o.children];e.to(C,{opacity:0,y:-20,duration:.25,stagger:.02,onComplete:()=>{_=(_+M+x())%x(),S(),setTimeout(()=>m=!1,450)}})};n("#gNext").addEventListener("click",()=>E(1)),n("#gPrev").addEventListener("click",()=>E(-1));const T=M=>{g=M.length?M:sr.map(C=>({kind:C.kind,title:C.title,caption:C.line})),_=0,S()};T([]),s||(t.create({trigger:a,start:"top 75%",once:!0,onEnter:()=>{p=!0,e.fromTo([...o.children],{opacity:0,y:40,scale:.95},{opacity:1,y:0,scale:1,duration:.7,stagger:.07,ease:"power2.out",clearProps:"transform,opacity"})}}),e.fromTo(".g-head",{opacity:0},{opacity:1,ease:"none",scrollTrigger:{trigger:a,start:()=>"top "+i()*.8+"px",end:"top top",scrub:!0}}));let v;addEventListener("resize",()=>{clearTimeout(v),v=setTimeout(()=>{g.some(M=>M.url)||S()},300)}),fetch("/api/gallery",{headers:{Accept:"application/json"}}).then(M=>M.ok?M.json():[]).then(M=>{Array.isArray(M)&&M.length&&T(M)}).catch(()=>{})}function U1(r){const{gsap:e,ScrollTrigger:t,$:n,$$:i,H:s,RM:a}=r,o=n("#team"),l=n("#tree"),c="./";let u=null;const d=x=>x.split(/\s+/).filter(Boolean).slice(0,2).map(y=>y[0].toUpperCase()).join(""),h=(x,y,S,E,T)=>{const v=document.createElement("div");v.className="tn "+y+(x.ph?" ph":""),S&&v.classList.add("kid",...E===0?["first"]:[],...E===T-1?["last"]:[]);const M=document.createElement("div");if(M.className="av",x.photo){const D=new Image;D.src=x.photo,D.alt=x.name,D.loading="lazy",D.draggable=!1,M.append(D)}else M.textContent=x.ph?"+":d(x.name);const C=document.createElement("div");C.className="tx";const b=document.createElement("b");b.textContent=x.name;const L=document.createElement("span");return L.className="mono",L.textContent=x.role,C.append(b,L),v.append(M,C),v},f=(x,y,S)=>{const E=document.createElement("div");return E.className="tcol "+y,x.forEach((T,v)=>E.append(h(T,S,!0,v,x.length))),E},g=x=>{const y=document.createElement("div");return y.className="tbr "+x,y.setAttribute("aria-hidden","true"),y},_=(x,y,S)=>{x.classList.add("has"),x.setAttribute("role","button"),x.setAttribute("tabindex","0"),x.setAttribute("aria-expanded",String(!l.classList.contains(y))),x.setAttribute("aria-label",S);const E=document.createElement("span");E.className="tog",E.textContent=l.classList.contains(y)?"+":"−",E.setAttribute("aria-hidden","true"),n(".av",x).append(E);const T=()=>{const v=l.classList.toggle(y);if(x.setAttribute("aria-expanded",String(!v)),E.textContent=v?"+":"−",!v){const M=i(y==="off1"?".c1 .tn, .c2 .tn":".c2 .tn",l);e.fromTo(M,{opacity:0,x:-18},{opacity:1,x:0,duration:.45,stagger:.05,ease:"power2.out",clearProps:"transform"})}};x.addEventListener("click",T),x.addEventListener("keydown",v=>{(v.key==="Enter"||v.key===" ")&&(v.preventDefault(),T())})},p=x=>{var b;u&&((b=u.scrollTrigger)==null||b.kill(),u.kill(),u=null),l.innerHTML="",l.classList.remove("off1","off2"),l.classList.add("off1");const y=x.filter(L=>L.level==="manager"),S=x.filter(L=>L.level==="member"),E=!x.length,T=E?[{name:"Manager",role:"Name to be added",ph:!0}]:y,v=E?[1,2,3].map(()=>({name:"Team member",role:"Name to be added",ph:!0})):S,M=document.createElement("div");M.className="tcol c0";const C=h({name:rl.name,role:rl.title+" · "+rl.role,photo:c+rl.photo},"founder",!1);M.append(C),l.append(M),T.length?(l.append(g("b1"),f(T,"c1","mgr")),_(C,"off1","Show or hide the team under the founder"),v.length&&(l.append(g("b2"),f(v,"c2","mem")),i(".c1 .tn",l).forEach(L=>_(L,"off2","Show or hide team members")))):v.length&&(l.append(g("b1"),f(v,"c1","mem")),_(C,"off1","Show or hide the team under the founder")),m()},m=()=>{if(a)return;const x=i(".tcol",l);u=e.timeline({defaults:{ease:"none"},scrollTrigger:{trigger:o,start:"top top",end:()=>"+="+r.N("team"),scrub:.7,invalidateOnRefresh:!0}}),x.forEach((y,S)=>{u.fromTo(i(".tn",y),{opacity:0,x:-30,scale:.96},{opacity:1,x:0,scale:1,stagger:.06,duration:.5,ease:"power2.out"},S*.7+.1)}),u.to({},{duration:.3}),e.set(l,{clearProps:"opacity"})};p([]),fetch("/api/team",{headers:{Accept:"application/json"}}).then(x=>x.ok?x.json():[]).then(x=>{!Array.isArray(x)||!x.length||(p(x),a||requestAnimationFrame(()=>t.refresh()))}).catch(()=>{}),a||e.fromTo(".t-head",{opacity:0},{opacity:1,ease:"none",scrollTrigger:{trigger:o,start:()=>"top "+s()*.8+"px",end:"top top",scrub:!0}})}function O1(r){const{ScrollTrigger:e,$:t,gsap:n,H:i,RM:s}=r;t("#vAddr").textContent=En.address;const a=encodeURIComponent(T1);t("#vLink").href="https://www.google.com/maps/search/?api=1&query="+a;const o=t("#vFrame"),l=()=>{(!o.src||o.src===location.href)&&(o.src=`https://maps.google.com/maps?q=${a}&z=15&output=embed`)};if(s){l();return}e.create({trigger:"#visit",start:()=>"top "+i()*3+"px",once:!0,onEnter:l}),n.fromTo(".v-wrap",{opacity:0,y:40},{opacity:1,y:0,ease:"none",scrollTrigger:{trigger:"#visit",start:()=>"top "+i()*.95+"px",end:()=>"top "+i()*.2+"px",scrub:!0}})}const F1=[["Discuss","We listen to your idea and goals."],["Plan","We map out what to build and how."],["Create","Our team designs and builds it."],["Launch","We go live and stay on hand after."]],B1='<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M7 17 17 7M8 7h9v9"/></svg>';function k1(r){const e=document.createElement("div");e.className="modal",e.hidden=!0,e.setAttribute("role","dialog"),e.setAttribute("aria-modal","true"),e.setAttribute("aria-labelledby","dtT"),e.innerHTML=`<div class="m-back" data-close></div>
    <div class="m-card wide" data-lenis-prevent>
      <button class="m-x" type="button" data-close aria-label="Close">×</button>
      <p class="lab" id="dtKind"></p>
      <h2 id="dtT"></h2>
      <p class="m-sub" id="dtIntro"></p>
      <div class="dt-grid">
        <div><h3 class="mono">What you get</h3><ul class="dt-list" id="dtOffers"></ul></div>
        <div id="dtToolsBox"><h3 class="mono">Tools we use</h3><div class="dt-tools" id="dtTools"></div></div>
      </div>
      <h3 class="mono">How we work</h3>
      <ol class="dt-steps">${F1.map((i,s)=>`<li><em>0${s+1}</em><b>${i[0]}</b><span>${i[1]}</span></li>`).join("")}</ol>
      <button class="pill" type="button" id="dtGo"><span>Enquire about this</span><b class="arr">${B1}</b></button>
    </div>`,document.body.append(e);const t=i=>e.querySelector(i);let n=0;e.addEventListener("click",i=>{i.target.closest("[data-close]")&&r.modal.close()}),t("#dtGo").addEventListener("click",()=>{const i=sr[n].title;r.modal.close(),setTimeout(()=>r.openEnquiry(i),320)}),r.openService=i=>{n=i;const s=sr[i];t("#dtKind").textContent="Service "+String(i+1).padStart(2,"0"),t("#dtT").textContent=s.title,t("#dtIntro").textContent=s.intro||s.line,t("#dtOffers").replaceChildren(...(s.offers||[s.line]).map(o=>Object.assign(document.createElement("li"),{textContent:o})));const a=s.tools||[];t("#dtToolsBox").hidden=!a.length,t("#dtTools").replaceChildren(...a.map(o=>Object.assign(document.createElement("span"),{textContent:o}))),r.modal.open(e),e.querySelector(".m-card").scrollTop=0}}function z1(r){const{gsap:e,$:t,H:n,RM:i}=r,s=t("#sales"),a=t("#dial"),o=t("#sVal"),l=t("#sMs"),c=0,u=100,d=-150,h=300,f=200,g=R=>d+(R-c)/(u-c)*h,_=(R,N)=>{const H=R*Math.PI/180;return[N*Math.sin(H),-N*Math.cos(H)]},p=(R,N,H)=>{const[O,G]=_(R,H),[F,P]=_(N,H);return`M${O.toFixed(2)} ${G.toFixed(2)} A${H} ${H} 0 1 1 ${F.toFixed(2)} ${P.toFixed(2)}`};let m=`<path d="${p(d,d+h,f)}" fill="none" stroke="#0a0f1c" stroke-opacity=".22" stroke-width="2"/>`;m+=`<path id="sArc" d="${p(d,d+h,f)}" pathLength="1" fill="none" stroke="#ffffff" stroke-width="10" stroke-linecap="round" stroke-dasharray="1" stroke-dashoffset="1"/>`;for(let R=c;R<=u;R+=10){const N=g(R);let[H,O]=_(N,f-18),[G,F]=_(N,f+4);m+=`<line x1="${H}" y1="${O}" x2="${G}" y2="${F}" stroke="#0a0f1c" stroke-width="2"/>`;const[P,X]=_(N,f+30);if(m+=`<text x="${P}" y="${X}" font-family="Space Mono,monospace" font-size="11" letter-spacing="1" fill="#0a0f1c" text-anchor="middle" dominant-baseline="middle">${R}</text>`,R<u)for(let ae=1;ae<4;ae++){const ye=g(R+ae*2.5);[H,O]=_(ye,f-8),[G,F]=_(ye,f+2),m+=`<line x1="${H}" y1="${O}" x2="${G}" y2="${F}" stroke="#0a0f1c" stroke-opacity=".55" stroke-width="1"/>`}}m+='<g id="sHand"><line x1="0" y1="-96" x2="0" y2="-178" stroke="#0a0f1c" stroke-width="3" stroke-linecap="round"/><circle cx="0" cy="-178" r="6" fill="#0a0f1c"/><circle cy="-96" r="5" fill="#0a0f1c"/></g>',a.innerHTML=m;const x=t("#sHand"),y=t("#sArc"),S=wa.map(R=>{const N=document.createElement("div");return N.className="ms",N.innerHTML=`<p class="mono">${R.period}</p><h3>${R.title}</h3><p class="place">${R.place}</p><p>${R.line}</p>`,l.append(N),N}),E={v:c},T=()=>{const R=g(E.v);x.setAttribute("transform",`rotate(${R})`),y.setAttribute("stroke-dashoffset",1-(R-d)/h),o.textContent=String(Math.round(E.v))};if(T(),i){S.forEach(R=>R.style.opacity=1),E.v=u,T();return}const v=document.createElement("div");v.className="w-arrows",v.innerHTML='<button type="button" aria-label="Previous stage">←</button><button type="button" aria-label="Next stage">→</button>',l.parentElement.append(v),v.children[0].addEventListener("click",()=>L(M-1)),v.children[1].addEventListener("click",()=>L(M+1));let M=-1,C=!1,b=performance.now();const L=R=>{const N=M<0;M=(R%wa.length+wa.length)%wa.length,b=performance.now(),S.forEach((H,O)=>{e.killTweensOf(H),O===M?e.fromTo(H,{opacity:N?1:0,y:N?0:20},{opacity:1,y:0,duration:.6,delay:N?0:.25,ease:"power2.out"}):e.to(H,{opacity:0,y:-16,duration:.3})}),e.to(E,{v:wa[M].v,duration:N?.01:1.5,ease:"power2.inOut",overwrite:!0,onUpdate:T})};L(0),s.addEventListener("pointerenter",()=>{matchMedia("(hover:hover)").matches&&(C=!0)}),s.addEventListener("pointerleave",()=>{C=!1,b=performance.now()});const D=()=>{const R=scrollY,N=r.secTop("sales");return R>N-n()*.5&&R<N+n()*1.1+r.N("sales")};let U=!1;e.ticker.add(()=>{const R=D();R&&!U&&L(0),U=R,R&&!C&&!document.hidden&&performance.now()-b>3800&&L(M+1)})}const Vd=r=>String(r).replace(/[&<>"']/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[e]),Yc='<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M7 17 17 7M8 7h9v9"/></svg>';function H1(r){const{$:e}=r;let t=null,n=null;const i=(p,m,x,y,S)=>{const E=T=>{m.hidden=!1,m.innerHTML=T};p.addEventListener("submit",async T=>{if(T.preventDefault(),m.hidden=!0,!p.reportValidity())return;const v=Object.fromEntries(new FormData(p).entries());x.disabled=!0,x.classList.add("busy");try{const M=await fetch(y.endpoint,{method:"POST",headers:{"Content-Type":"application/json",Accept:"application/json"},body:JSON.stringify(v)});let C=null;try{C=await M.json()}catch{}if(!M.ok||!C||!C.ok)throw new Error(C&&C.error?C.error:"unavailable");p.reset(),S(C)}catch(M){const C=encodeURIComponent(y.mailSubject),b=encodeURIComponent(Object.entries(v).filter(([L,D])=>L!=="website"&&D).map(([L,D])=>L+": "+D).join(`
`));E(M.message&&M.message!=="unavailable"&&!/fetch|network|json/i.test(M.message)?Vd(M.message):`We couldn't send this right now. Please try again, or <a href="mailto:${En.email}?subject=${C}&body=${b}">email us directly</a>.`)}finally{x.disabled=!1,x.classList.remove("busy")}})},s=p=>{const m=document.createElement("div");return m.className="modal",m.hidden=!0,m.setAttribute("role","dialog"),m.setAttribute("aria-modal","true"),m.setAttribute("aria-labelledby",p.id+"T"),m.innerHTML=`
      <div class="m-back" data-close></div>
      <div class="m-card" data-lenis-prevent>
        <button class="m-x" type="button" data-close aria-label="Close">×</button>
        <div class="m-body">
          <p class="lab">${p.label}</p>
          <h2 id="${p.id}T">${p.title}</h2>
          <p class="m-sub">${p.sub}</p>
          <form class="m-form">${p.fields}
            <input class="hp" name="website" tabindex="-1" autocomplete="off" aria-hidden="true">
            <p class="m-err" role="alert" hidden></p>
            <button class="pill m-send" type="submit"><span>${p.send}</span><b class="arr">${Yc}</b></button>
          </form>
        </div>
        <div class="m-ok" hidden>
          <p class="lab">${p.label}</p>
          <h2>${p.okTitle}</h2>
          <p class="m-sub">${p.okText}</p>
          <button class="pill" type="button" data-close><span>Close</span><b class="arr">${Yc}</b></button>
        </div>
      </div>`,document.body.append(m),i(e("form",m),e(".m-err",m),e(".m-send",m),p,x=>{e(".m-body",m).hidden=!0,e(".m-ok",m).hidden=!1,e(".m-ok .m-sub",m).textContent=x.published===!1&&p.okPending?p.okPending:p.okText,e(".m-ok .pill",m).focus(),m.querySelectorAll(".stars label").forEach(y=>y.classList.remove("on"))}),m.addEventListener("click",x=>{x.target.closest("[data-close]")&&_()}),m},o={id:"enq",label:"Enquiry",title:"Tell us about <i>your idea</i>",sub:"Share a few details and our team will get back to you.",endpoint:"/api/enquiries",send:"Send enquiry",mailSubject:"Enquiry",okTitle:"Thank you, <i>we got it</i>",okText:"Your enquiry has reached the Visual Vibe team. We will get back to you soon.",fields:`
      <label><span class="mono">Name</span><input name="name" required maxlength="100" autocomplete="name"></label>
      <label><span class="mono">Email</span><input name="email" type="email" required maxlength="150" autocomplete="email"></label>
      <label><span class="mono">Phone (optional)</span><input name="phone" type="tel" maxlength="30" autocomplete="tel"></label>
      <label><span class="mono">Service</span><select name="service">${sr.map(p=>`<option>${Vd(p.title)}</option>`).join("")+"<option>Not sure yet</option>"}</select></label>
      <label class="wide"><span class="mono">Message</span><textarea name="message" required maxlength="2000" rows="4"></textarea></label>`},l=s(o),c=e("#eqForm");if(c){c.innerHTML=`${o.fields}
      <input class="hp" name="website" tabindex="-1" autocomplete="off" aria-hidden="true">
      <p class="m-err" role="alert" hidden></p>
      <button class="pill m-send" type="submit"><span>${o.send}</span><b class="arr">${Yc}</b></button>`,i(c,e(".m-err",c),e(".m-send",c),o,()=>{c.hidden=!0,e("#eqOk").hidden=!1,setTimeout(()=>{e("#eqOk").hidden=!0,c.hidden=!1},9e3)});const p=e("#eqInfo");p&&[["Email",En.email,"mailto:"+En.email],["Call",En.phone,"tel:"+En.phone.replace(/[^\d+]/g,"")],["Visit",En.address,"https://www.google.com/maps/search/?api=1&query="+encodeURIComponent(En.address)]].forEach(([m,x,y])=>{const S=document.createElement("li"),E=document.createElement("b");E.className="mono",E.textContent=m;const T=document.createElement("a");T.href=y,T.textContent=x,y.startsWith("http")&&(T.target="_blank",T.rel="noopener"),S.append(E,T),p.append(S)})}const u=[1,2,3,4,5].map(p=>`<input type="radio" name="rating" id="st${p}" value="${p}" ${p===5?"required":""}><label for="st${p}" title="${p} out of 5" aria-label="${p} out of 5">★</label>`).join(""),d=s({id:"fb",label:"Feedback",title:"How did we <i>do?</i>",sub:"Tell us about your experience with Visual Vibe.",endpoint:"/api/feedback",send:"Send feedback",mailSubject:"Feedback",okTitle:"Thank you, <i>truly</i>",okText:"Your feedback has reached the Visual Vibe team and is now live on the website.",okPending:"Your feedback has reached the Visual Vibe team. It will appear on the website once it has been approved.",fields:`
      <label><span class="mono">Name (optional)</span><input name="name" maxlength="100" autocomplete="name"></label>
      <fieldset class="stars"><legend class="mono">Rating</legend><div>${u}</div></fieldset>
      <label class="wide"><span class="mono">Your feedback</span><textarea name="message" required maxlength="2000" rows="4"></textarea></label>`}),h=p=>{var x;const m=+(((x=p.querySelector(".stars input:checked"))==null?void 0:x.value)||0);p.querySelectorAll(".stars label").forEach((y,S)=>y.classList.toggle("on",S<m))};d.addEventListener("change",()=>h(d));const f=p=>[...p.querySelectorAll("button,input:not(.hp):not([type=radio]),select,textarea,a[href],.stars input:checked,.stars input")].filter(m=>!m.disabled&&m.offsetParent!==null);function g(p){var S;if(n)return;n=p,t=document.activeElement,p.hidden=!1;const m=e(".m-body",p),x=e(".m-ok",p),y=e(".m-err",p);m&&(m.hidden=!1),x&&(x.hidden=!0),y&&(y.hidden=!0),(S=r.lenis)==null||S.stop(),document.documentElement.classList.add("m-open"),requestAnimationFrame(()=>{p.classList.add("on"),(p.querySelector("input:not(.hp):not([type=radio]),textarea")||p).focus({preventScroll:!0})})}function _(){var m,x;const p=n;p&&(p.classList.remove("on"),n=null,setTimeout(()=>{p.hidden=!0},260),(m=r.lenis)==null||m.start(),document.documentElement.classList.remove("m-open"),(x=t==null?void 0:t.focus)==null||x.call(t,{preventScroll:!0}))}r.openEnquiry=p=>{const m=e("select[name=service]",l);m.value=[...m.options].some(x=>x.text===p)?p:"Not sure yet",p||(m.selectedIndex=0),g(l)},r.openFeedback=()=>g(d),r.modal={open:g,close:_},document.addEventListener("click",p=>{const m=p.target.closest("[data-enquire]");if(m){p.preventDefault(),r.openEnquiry(m.dataset.service||"");return}p.target.closest("[data-feedback]")&&(p.preventDefault(),r.openFeedback())}),document.addEventListener("keydown",p=>{if(n){if(p.key==="Escape"){p.preventDefault(),_();return}if(p.key==="Tab"){const m=f(n);if(!m.length)return;const x=m[0],y=m[m.length-1];p.shiftKey&&document.activeElement===x?(p.preventDefault(),y.focus()):!p.shiftKey&&document.activeElement===y&&(p.preventDefault(),x.focus())}}})}const Di=Math.PI/180,al=10,Kr=512,Jr=320,Aa=12,$c=8;function G1(r){const{gsap:e,ScrollTrigger:t,$:n,H:i,RM:s}=r,a=n("#ourwork"),o=n("#owCanvas"),l=n("#owTip"),c=n("#owTr"),u=n("#owNum"),d=n("#owL"),h=n("#owR"),f=innerWidth<800;let g;try{g=new s0({canvas:o,antialias:!0})}catch{a.classList.add("no-gl");return}g.setPixelRatio(Math.min(devicePixelRatio||1,f?1.5:2)),g.setClearColor(460812,1);const _=new Bm,p=new pi(90,1,.1,60),m=new Xs;_.add(m);const x=(re,Te,Ge=al)=>new Z(-Ge*Math.cos(re)*Math.sin(Te),Ge*Math.cos(Te),Ge*Math.sin(re)*Math.sin(Te)),y=1.5*Math.PI;{const re=[],Te=(Oe,We)=>re.push(Oe.x,Oe.y,Oe.z,We.x,We.y,We.z),Ge=Math.round(360/Aa);for(let Oe=0;Oe<Ge;Oe++){const We=y+(Oe-Ge/2)*Aa*Di;let He=null;for(let fe=0;fe<=40;fe++){const et=x(We,(4+172*fe/40)*Di,al-.02);He&&Te(He,et),He=et}}for(let Oe=-80;Oe<=80;Oe+=$c){let We=null;for(let He=0;He<=160;He++){const fe=x(He/160*Math.PI*2,(90-Oe)*Di,al-.02);We&&Te(We,fe),We=fe}}const k=new Ci;k.setAttribute("position",new un(re,3)),m.add(new xv(k,new Hm({color:16777215,transparent:!0,opacity:.16})))}let S=[],E=[],T=[];const v=()=>{S.forEach(re=>{m.remove(re),re.geometry.dispose(),re.material.dispose()}),T.forEach(re=>re.dispose()),S=[],T=[]},M=(re,Te)=>{re.fillStyle="#0a0f1c",re.fillRect(0,0,Kr,Jr);const Ge=Math.max(Kr/Te.naturalWidth,Jr/Te.naturalHeight),k=Te.naturalWidth*Ge,Oe=Te.naturalHeight*Ge;re.drawImage(Te,(Kr-k)/2,(Jr-Oe)/2,k,Oe)},C=re=>{const Te=document.createElement("canvas");Te.width=Kr,Te.height=Jr;const Ge=Te.getContext("2d"),k=new Vm(Te);if(k.colorSpace=zn,k.wrapS=co,k.repeat.x=-1,k.offset.x=1,k.anisotropy=Math.min(4,g.capabilities.getMaxAnisotropy()),re.image){Ge.fillStyle="#101728",Ge.fillRect(0,0,Kr,Jr);const Oe=new Image;Oe.decoding="async",Oe.onload=()=>{M(Ge,Oe),k.needsUpdate=!0,Ie()},Oe.src=re.image}else{const Oe=nc(re.kind,Kr,Jr,"");Oe.draw(2.4),Ge.drawImage(Oe.canvas,0,0,Kr,Jr)}return T.push(k),k},b=[{e0:-32,off:0},{e0:8,off:30},{e0:48,off:0}],L=60,D=re=>{v(),E=re;const Te=E.map(C);let Ge=0;b.forEach(We=>{for(let He=0;He<360/L;He++){const fe=We.off+He*L-1.5*Aa;for(let et=0;et<2;et++)for(let Ne=0;Ne<3;Ne++){const Xe=(Ge++*5+1)%E.length,I=(fe+Ne*Aa+.4)*Di,w=(Aa-.8)*Di,V=We.e0+(1-et)*$c+.4,le=$c-.8,ie=new Zf(al-.05,6,4,y+I,w,(90-V-le)*Di,le*Di),pe=new qf({map:Te[Xe],side:An,color:13818344}),_e=new fr(ie,pe);_e.userData.item=E[Xe],m.add(_e),S.push(_e)}}});const k=E.some(We=>We.image);u.textContent=String(k?E.length:0).padStart(2,"0"),u.closest(".w-count").hidden=!k;const Oe=E.map(We=>We.title.toUpperCase()).join("   •   ")+"   •   ";c.innerHTML="";for(let We=0;We<2;We++){const He=document.createElement("span");He.textContent=Oe+Oe,c.append(He)}Ie()};let U=0,R=.1,N=0,H=0,O=0,G=0,F=0,P=0,X=!1,ae=0,ye=0,Y=0,oe=0,he=!1,Se=!1,ue="mouse",Pe=null;const ct=new Cv,Ae=new pt,qe=()=>{const re=o.clientWidth||innerWidth,Te=o.clientHeight||innerHeight;g.setSize(re,Te,!1),p.aspect=re/Te,p.fov=re/Te<.8?104:f?96:90,p.updateProjectionMatrix()};qe(),new ResizeObserver(()=>{qe(),Ie()}).observe(o);const Ie=()=>{m.rotation.y=U+H+F*.06,m.rotation.x=R+P*.05,g.render(_,p)},ze=re=>{const Te=o.getBoundingClientRect();Ae.set((re.clientX-Te.left)/Te.width*2-1,-((re.clientY-Te.top)/Te.height)*2+1),ct.setFromCamera(Ae,p);const Ge=ct.intersectObjects(S,!1)[0];return Ge?Ge.object:null},st=(re,Te)=>{if(re!==Pe)if(Pe&&Pe.material.color.set(13818344),Pe=re,re&&re.material.color.set(16777215),o.classList.toggle("hit",!!re),re){const Ge=re.userData.item;l.hidden=!1,l.textContent="";const k=document.createElement("b");k.textContent=Ge.category||"Project",l.append(k,Ge.title)}else l.hidden=!0;if(re&&Te){const Ge=a.getBoundingClientRect();l.style.transform=`translate(${Math.min(Te.clientX-Ge.left+14,Ge.width-270)}px,${Te.clientY-Ge.top+14}px)`}};o.addEventListener("pointerdown",re=>{X=!0,he=!1,ue=re.pointerType,ae=Y=re.clientX,ye=oe=re.clientY,N=0,o.classList.add("drag");try{o.setPointerCapture(re.pointerId)}catch{}}),o.addEventListener("pointermove",re=>{const Te=o.getBoundingClientRect();if(O=(re.clientX-Te.left)/Te.width*2-1,G=(re.clientY-Te.top)/Te.height*2-1,X){const Ge=re.clientX-ae,k=re.clientY-ye;ae=re.clientX,ye=re.clientY,Math.abs(re.clientX-Y)+Math.abs(re.clientY-oe)>6&&(he=!0);const Oe=p.fov*Di/o.clientHeight;U-=Ge*Oe,N=-Ge*Oe,re.pointerType==="mouse"&&(R=Math.max(-.45,Math.min(.75,R-k*Oe))),st(null)}else re.pointerType==="mouse"&&st(ze(re),re)});const at=re=>{if(X&&(X=!1,o.classList.remove("drag"),!he&&re.type==="pointerup")){const Te=ze(re);Te&&yt(Te.userData.item)}};o.addEventListener("pointerup",at),o.addEventListener("pointercancel",at),o.addEventListener("pointerenter",()=>{Se=!0}),o.addEventListener("pointerleave",()=>{Se=!1,O=G=0,X||st(null)});const J=sr.map((re,Te)=>({kind:re.kind,title:re.title,category:"Sample preview",description:re.line,service:Te}));D(J);const Ye=document.createElement("div");Ye.className="modal ow-modal",Ye.hidden=!0,Ye.setAttribute("role","dialog"),Ye.setAttribute("aria-modal","true"),Ye.setAttribute("aria-labelledby","owT"),Ye.innerHTML=`<div class="m-back" data-close></div>
    <div class="m-card wide" data-lenis-prevent>
      <button class="m-x" type="button" data-close aria-label="Close">×</button>
      <img class="ow-img" alt="" hidden>
      <p class="lab" id="owK"></p>
      <h2 id="owT"></h2>
      <p class="ow-desc m-sub" id="owD"></p>
      <div class="w-acts"><a class="watch" id="owLink" target="_blank" rel="noopener noreferrer" hidden>View project ↗</a><button class="watch" id="owEnq" type="button">Start a similar project ↗</button></div>
    </div>`,document.body.append(Ye);const Mt=re=>Ye.querySelector(re);Ye.addEventListener("click",re=>{re.target.closest("[data-close]")&&r.modal.close()}),Mt("#owEnq").addEventListener("click",()=>{r.modal.close(),setTimeout(()=>r.openEnquiry(""),320)});function yt(re){if(re.service!==void 0){r.openService(re.service);return}const Te=Mt(".ow-img");Te.hidden=!re.image,Te.src=re.image||"",Te.alt=re.title,Mt("#owK").textContent=re.category||"Project",Mt("#owT").textContent=re.title,Mt("#owD").textContent=re.description||"",Mt("#owD").hidden=!re.description;const Ge=Mt("#owLink");Ge.hidden=!/^https?:\/\//i.test(re.link||""),Ge.hidden||(Ge.href=re.link),r.modal.open(Ye),Mt(".m-card").scrollTop=0}if(s)n(".ow-ticker").style.display="none";else{e.fromTo(o,{opacity:.25,scale:1.1},{opacity:1,scale:1,ease:"none",scrollTrigger:{trigger:a,start:()=>"top "+i()*1.2+"px",end:"top top",scrub:!0}}),e.fromTo(".ow-head,.ow-coord,.ow-ticker",{opacity:0},{opacity:1,ease:"none",scrollTrigger:{trigger:a,start:()=>"top "+i()*.8+"px",end:"top top",scrub:!0}}),t.create({trigger:a,start:"top top",end:()=>"+="+r.N("ourwork"),scrub:.6,onUpdate:Te=>{H=-Te.progress*Math.PI*.9}});const re=()=>{const Te=scrollY,Ge=r.secTop("ourwork");return Te>Ge-i()*1.1&&Te<Ge+r.N("ourwork")+i()*1.3};e.ticker.add((Te,Ge)=>{if(!re()||document.hidden)return;const k=Math.min(Ge,50)/16.67;X||(U+=N*k,N*=Math.pow(.94,k),Math.abs(N)<5e-5&&(U+=(Se?0:6e-4)*k),R+=(.1-R)*.02*k),F+=((Se&&ue==="mouse"?O:0)-F)*.06*k,P+=((Se&&ue==="mouse"?-G:0)-P)*.06*k;const Oe=(-(U+H)/Di%360+540)%360-180,We=-(R/Di);d.textContent=Oe.toFixed(6),h.textContent=(We*3+Oe*.5).toFixed(6),Ie()})}fetch("/api/work",{headers:{Accept:"application/json"}}).then(re=>re.ok?re.json():[]).then(re=>{Array.isArray(re)&&re.length&&D(re)}).catch(()=>{})}const V1='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 86.001 29.991"><g id="Layer_2" data-name="Layer 2"><g id="Layer_1-2" data-name="Layer 1"><g id="Layer_2-2" data-name="Layer 2"><g id="Layer_1-2-2" data-name="Layer 1-2"><g id="Layer_2-2-2" data-name="Layer 2-2"><g id="full_logo" data-name="full logo"><path d="M20.52,29.981l-8.25-3.5L23.2,1.681h9.17Z" fill="#fff"/><path d="M20.19,25.991l-8.87,4L0,1.681H9.53Z" fill="#fff"/><path d="M17.11,26.611l-3.23,1.45L2.19,1.681H5.4Z" fill="#231f20"/><path d="M18.76,27.931l-3.19-1.42L27.21,1.681H30.4Q24.58,14.831,18.76,27.931Z" fill="#231f20"/><path d="M15.29,27.4l-1.42.63L2.16,1.681h1.3Z" fill="#2bace2"/><path d="M18.74,28.061l-1.42-.64L29.27,1.681H30.4Z" fill="#2bace2"/><rect x="13.88" y="27.131" width="4.85" height="0.92" fill="#2bace2"/><rect x="15.17" y="26.821" width="2.27" height="0.32" fill="#231f20"/><g style="isolation:isolate"><path d="M35.286,15.091v-.008l-.008.008v-.008L32.37,9.616h1.5l1.416,2.729,1.408-2.729h1.5l-2.908,5.467Z" fill="#fff"/><path d="M39.872,9.616v5.475h-1.3V9.616Z" fill="#fff"/><path d="M41.488,14.94a2.425,2.425,0,0,1-.683-.447,1.823,1.823,0,0,1-.55-1.449l1.141.018v-.009a1.09,1.09,0,0,0,.134.514,1.026,1.026,0,0,0,.925.378c.75,0,1.083-.193,1.083-.513,0-.337-.425-.548-1.117-.623a4.168,4.168,0,0,1-1.1-.27,1.922,1.922,0,0,1-.692-.471,1.423,1.423,0,0,1-.375-.978,1.586,1.586,0,0,1,.375-1.061,2.343,2.343,0,0,1,1.85-.666,2.13,2.13,0,0,1,1.933.911,2.121,2.121,0,0,1,.3,1.044H43.571v.008a.756.756,0,0,0-.125-.429,1.13,1.13,0,0,0-.966-.379c-.483,0-1.042.126-1.042.5,0,.353.367.564,1.108.648a2.68,2.68,0,0,1,1.8.783,1.51,1.51,0,0,1,.366.986,1.473,1.473,0,0,1-.358,1.027,1.729,1.729,0,0,1-.741.481,3.58,3.58,0,0,1-1.158.16A2.691,2.691,0,0,1,41.488,14.94Z" fill="#fff"/></g><g style="isolation:isolate"><path d="M49.853,9.616v3.159a2.317,2.317,0,1,1-4.633-.017V9.616h1.208v3.142a1,1,0,0,0,.359.809,1.226,1.226,0,0,0,.741.3,1.239,1.239,0,0,0,.375-.076,1.3,1.3,0,0,0,.391-.236,1.1,1.1,0,0,0,.259-.337.979.979,0,0,0,.092-.446V9.616Z" fill="#fff"/></g><g style="isolation:isolate"><path d="M53.246,14.324H51.205l-.392.767h-1.5l2.916-5.475,2.908,5.475h-1.5ZM52.721,13.3l-.492-.96-.5.96Z" fill="#fff"/></g><g style="isolation:isolate"><path d="M59.257,13.912v1.179H55.35V9.616h1.3v4.3Z" fill="#fff"/><path d="M64.693,15.091v-.008l-.008.008v-.008L61.777,9.616h1.5l1.417,2.729L66.1,9.616h1.5l-2.908,5.467Z" fill="#fff"/><path d="M69.278,9.616v5.475h-1.3V9.616Z" fill="#fff"/></g><g style="isolation:isolate"><path d="M74.409,13.516c0,1.449-1.558,1.575-1.558,1.575H69.91V9.616h2.508a1.634,1.634,0,0,1,1.541,1.07,1.588,1.588,0,0,1-.217,1.34S74.409,12.328,74.409,13.516Zm-3.2-1.659h1.158a.611.611,0,0,0,0-1.221H71.21Zm1.582,1H71.21v1.22h1.582a.6.6,0,0,0,.6-.606A.608.608,0,0,0,72.792,12.86Z" fill="#fff"/></g><g style="isolation:isolate"><path d="M75.98,13.912h2.482v1.179H74.68V9.616h3.782V10.8H75.98v.969h2.107v1.18H75.98Z" fill="#fff"/></g><g style="isolation:isolate"><path d="M39.11,19.083v1.128h-.523V19.083l-.877-1.054H38.4l.453.547.45-.547h.688Z" fill="#fff"/></g><g style="isolation:isolate"><path d="M41.909,19.164a1.125,1.125,0,1,1-1.124-1.125A1.124,1.124,0,0,1,41.909,19.164Zm-.47,0a.655.655,0,1,0-1.117.463.654.654,0,0,0,.926,0A.65.65,0,0,0,41.439,19.164Z" fill="#fff"/><path d="M43.922,18.029v1.259a.933.933,0,0,1-1.866-.007V18.029h.486v1.252a.4.4,0,0,0,.145.323.5.5,0,0,0,.3.121.532.532,0,0,0,.151-.03.519.519,0,0,0,.157-.095.426.426,0,0,0,.1-.134.384.384,0,0,0,.038-.178V18.029Z" fill="#fff"/><path d="M45.465,19.466l.471.745h-.588l-.457-.7h-.248v.7h-.524V18.029h1.044a.742.742,0,0,1,.779.746A.724.724,0,0,1,45.465,19.466Zm-.822-.42h.517a.423.423,0,0,0,.171-.03.266.266,0,0,0,.077-.057.3.3,0,0,0,.064-.184.282.282,0,0,0-.07-.189.292.292,0,0,0-.239-.087h-.52Z" fill="#fff"/><path d="M47.484,18.029v2.182H46.96V18.029Z" fill="#fff"/><path d="M49.554,19.134a1.094,1.094,0,0,1-1.092,1.091h-.829V18.042h.829A1.092,1.092,0,0,1,49.554,19.134Zm-.5,0a.584.584,0,0,0-.591-.591h-.3v1.178h.305a.584.584,0,0,0,.588-.587Z" fill="#fff"/><path d="M50.274,19.741h1v.47H49.75V18.029h1.525v.47h-1v.386h.85v.47h-.85Z" fill="#fff"/><path d="M52.99,19.905h-.823l-.158.306h-.6l1.175-2.182,1.171,2.182h-.6Zm-.212-.409-.2-.383-.2.383Z" fill="#fff"/><path d="M54.351,19.741v.47l-.128.285h-.241l.131-.285h-.232v-.47Z" fill="#fff"/><path d="M57.621,19.164A1.125,1.125,0,1,1,56.5,18.039,1.125,1.125,0,0,1,57.621,19.164Zm-.47,0a.655.655,0,1,0-1.118.463.654.654,0,0,0,.926,0A.651.651,0,0,0,57.151,19.164Z" fill="#fff"/><path d="M59.633,18.029v1.259a.933.933,0,0,1-1.866-.007V18.029h.486v1.252a.4.4,0,0,0,.145.323.5.5,0,0,0,.3.121.532.532,0,0,0,.151-.03.519.519,0,0,0,.157-.095.426.426,0,0,0,.1-.134.384.384,0,0,0,.037-.178V18.029Z" fill="#fff"/><path d="M61.176,19.466l.47.745h-.587l-.457-.7h-.248v.7H59.83V18.029h1.044a.742.742,0,0,1,.779.746A.724.724,0,0,1,61.176,19.466Zm-.822-.42h.517a.423.423,0,0,0,.171-.03.266.266,0,0,0,.077-.057.308.308,0,0,0,.064-.184.288.288,0,0,0-.07-.189.292.292,0,0,0-.239-.087h-.52Z" fill="#fff"/><path d="M63.9,20.211v0l0,0v0l-1.172-2.179h.605l.57,1.087.567-1.087h.605L63.9,20.208Z" fill="#fff"/><path d="M65.737,18.029v2.182h-.524V18.029Z" fill="#fff"/><path d="M66.387,20.151a.987.987,0,0,1-.275-.178.719.719,0,0,1-.222-.577l.46.007v0a.431.431,0,0,0,.054.2.416.416,0,0,0,.372.15c.3,0,.437-.077.437-.2s-.172-.219-.45-.249a1.693,1.693,0,0,1-.443-.107.779.779,0,0,1-.279-.188.562.562,0,0,1-.151-.39.63.63,0,0,1,.151-.422.949.949,0,0,1,.746-.266.858.858,0,0,1,.778.363.843.843,0,0,1,.121.416h-.46v0a.308.308,0,0,0-.05-.171.458.458,0,0,0-.389-.151c-.2,0-.42.051-.42.2s.148.226.446.259a1.088,1.088,0,0,1,.726.312.6.6,0,0,1,.147.393.584.584,0,0,1-.144.409.7.7,0,0,1-.3.192,1.441,1.441,0,0,1-.467.063A1.08,1.08,0,0,1,66.387,20.151Z" fill="#fff"/><path d="M68.357,18.029v2.182h-.524V18.029Z" fill="#fff"/><path d="M70.705,19.164a1.125,1.125,0,1,1-1.124-1.125A1.124,1.124,0,0,1,70.705,19.164Zm-.47,0a.655.655,0,1,0-1.117.463.654.654,0,0,0,.926,0A.65.65,0,0,0,70.235,19.164Z" fill="#fff"/><path d="M72.8,18.029v2.182l-1.447-1.064v1.064h-.523V18.029l1.446,1.115V18.029Z" fill="#fff"/></g><rect x="38.4" y="16.221" width="33.73" height="1.03" rx="0.14" fill="#2bace2"/><polyline points="11.32 29.991 15.61 28.061 16 28.061 20.52 29.981" fill="#fff"/></g></g></g></g><ellipse cx="83.071" cy="2.641" rx="2.804" ry="2.516" fill="none" stroke="#fff" stroke-miterlimit="10" stroke-width="0.25"/><path d="M81.836,3.764h-.308V1.841h-.705V1.6h1.721v.237h-.708Z" fill="#fff"/><path d="M85.265,3.764h-.3V1.877l-.8,1.887h-.209l-.809-1.887V3.764h-.261V1.6h.456l.744,1.727L84.814,1.6h.451Z" fill="#fff"/></g></g></svg>';oa.registerPlugin(Qe);Qe.config({ignoreMobileResize:!0});const Ms=matchMedia("(prefers-reduced-motion: reduce)").matches,xi=(r,e=document)=>e.querySelector(r),kr=(r,e=document)=>[...e.querySelectorAll(r)];Ms&&document.documentElement.classList.add("rm");let Wd=0;const a0=()=>{(innerWidth!==Wd||!document.documentElement.style.getPropertyValue("--vh"))&&(Wd=innerWidth,document.documentElement.style.setProperty("--vh",innerHeight/100+"px"))};a0();const vs=()=>parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--vh"))*100||innerHeight;kr(".rise").forEach(r=>{r.innerHTML='<svg viewBox="0 0 1440 260" preserveAspectRatio="none" aria-hidden="true"><path d="M0 261 Q720 -262 1440 261 Z"/></svg>'});const o0=V1.replace(/fill="#fff"/g,'fill="var(--lf)"').replace(/fill="#231f20"/g,'fill="var(--ld)"').replace(/stroke="#fff"/g,'stroke="var(--lf)"');kr(".logo").forEach(r=>r.innerHTML=o0);xi("#frameLogo").innerHTML=o0;const Hi=kr(".sec"),Ht={gsap:oa,ScrollTrigger:Qe,$:xi,$$:kr,H:vs,RM:Ms,lenis:null,secs:Hi,pins:{},setTheme:null};Hi.forEach(r=>{const e=+r.dataset.n;if(!Ms&&e>0){const t=document.createElement("div");t.className="gap",t.style.height=`calc(var(--vh) * ${e})`,r.after(t),r._gap=t}});let ta=null;Ms||(ta=new lg({lerp:.09,smoothWheel:!0}),ta.on("scroll",Qe.update),oa.ticker.add(r=>ta.raf(r*1e3)),oa.ticker.lagSmoothing(0));Ht.lenis=ta;const l0=(r,e={})=>ta?ta.scrollTo(r,{duration:1.8,easing:t=>1-Math.pow(1-t,4),...e}):c0(r),c0=r=>window.scrollTo({top:r,behavior:"auto"});Ht.scrollTo=l0;Ms||Hi.forEach((r,e)=>{const t=+r.dataset.n;if(e===Hi.length-1||Qe.create({trigger:r,start:"top top",end:()=>"+="+vs()*(t/100+1),pin:!0,pinSpacing:!1,anticipatePin:1,id:"pin-"+r.id}),e>0){const i=Hi[e-1];oa.timeline({defaults:{ease:"none"},scrollTrigger:{trigger:r,start:()=>"top "+vs()*1.26+"px",end:"top top",scrub:!0}}).to(xi(".stage",i),{scale:.92,transformOrigin:"50% 50%"},0).to(xi(".dim",i),{opacity:.65},0)}});const Bn=r=>{const e=xi("#"+r);return(()=>{let n=0;for(const i of Hi){if(i===e)return n;n+=vs()+ +i.dataset.n/100*vs()}return n})()};Ht.secTop=Bn;Ht.N=r=>+xi("#"+r).dataset.n/100*vs();const Ri=xi("#bar"),ol=xi(".m-ind",Ri),fo=r=>{if(r=r||xi(".menu a.on",Ri),!r){ol.style.opacity=0;return}ol.style.opacity=1,ol.style.width=r.offsetWidth+"px",ol.style.transform=`translateX(${r.offsetLeft}px)`};kr(".menu a",Ri).forEach(r=>{r.addEventListener("mouseenter",()=>fo(r)),r.addEventListener("focus",()=>fo(r))});xi(".menu",Ri).addEventListener("mouseleave",()=>fo());const u0=xi("#mnav");u0.innerHTML=kr(".menu a",Ri).map(r=>`<a href="${r.getAttribute("href")}" data-go="${r.dataset.go}">${r.textContent}</a>`).join("");const of=xi("#burger"),ic=r=>{Ri.classList.toggle("open",r),of.setAttribute("aria-expanded",r),of.setAttribute("aria-label",r?"Close menu":"Open menu")};of.addEventListener("click",()=>ic(!Ri.classList.contains("open")));u0.addEventListener("click",r=>{r.target.closest("a")&&ic(!1)});document.addEventListener("keydown",r=>{r.key==="Escape"&&ic(!1)});document.addEventListener("click",r=>{r.target.closest("#bar")||ic(!1)});addEventListener("resize",()=>fo());let lf=0;Ht.setWhyProgress=r=>{lf=r,f0()};const f0=()=>{const r=scrollY,e=vs();Hi[0],Hi.forEach(i=>{r>=Bn(i.id)-e*.92+0});let t=Hi[0].id;Hi.forEach(i=>{r+60>=Bn(i.id)&&(t=i.id)}),kr(".menu a, .mnav a").forEach(i=>i.classList.remove("on"));const n={clients:"clients",why:lf>.62&&lf<.86?"about":"",work:"services",enquiry:"enquiry",core:"expertise",ourwork:"ourwork",gallery:"gallery",team:"team",skills:"toolbox",sales:"sales",visit:"contact",contact:"contact"};n[t]&&kr(`.menu a[data-go="${n[t]}"], .mnav a[data-go="${n[t]}"]`).forEach(i=>i.classList.add("on")),fo(),Ri.classList.toggle("compact",r>40)};Ms?(Ri.dataset.theme="light",scrollY>40&&Ri.classList.add("compact"),addEventListener("scroll",()=>Ri.classList.toggle("compact",scrollY>40),{passive:!0})):Qe.create({start:0,end:"max",onUpdate:f0});H1(Ht);k1(Ht);const W1=[E1,b1,A1,w1,P1,G1,N1,U1,R1,z1,O1,C1];W1.forEach(r=>r(Ht));const h0=()=>({top:0,about:Bn("why")+Ht.N("why")*.74,clients:Bn("clients")+Ht.N("clients")*.5,services:Bn("work")+Ht.N("work")*.01,enquiry:Bn("enquiry")+Ht.N("enquiry")*.02,expertise:Bn("core")+Ht.N("core")*.02,ourwork:Bn("ourwork")+Ht.N("ourwork")*.02,gallery:Bn("gallery")+Ht.N("gallery")*.02,team:Bn("team")+Ht.N("team")*.5,toolbox:Bn("skills")+Ht.N("skills")*.5,sales:Bn("sales")+Ht.N("sales")*.02,contact:Bn("contact")});Ht.targets=h0;document.addEventListener("click",r=>{var t;const e=r.target.closest("[data-go]");if(e){if(r.preventDefault(),Ms){const n={about:"why",clients:"clients",services:"work",enquiry:"enquiry",expertise:"core",ourwork:"ourwork",gallery:"gallery",team:"team",toolbox:"skills",sales:"sales",contact:"contact",top:"hero"}[e.dataset.go];(t=document.getElementById(n))==null||t.scrollIntoView();return}l0(h0()[e.dataset.go])}});addEventListener("resize",()=>{a0()});document.fonts.ready.then(()=>{var r;Qe.refresh(),document.body.classList.remove("loading"),(r=Ht.onReady)==null||r.call(Ht)});"scrollRestoration"in history&&(history.scrollRestoration="manual");c0(0);
