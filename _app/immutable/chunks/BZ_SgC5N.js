import{Dt as e,Et as t,F as n,L as r,O as i,Ot as a,P as o,Tt as s,Y as c,Z as l,a as u,g as d,ht as f,it as p,q as m,ut as h,vt as g,wt as _}from"./CiN9cb6l.js";import{a as v,r as y}from"./ykCqspjk.js";var b=((e,t={})=>(t.locale??u())===`fr`?`Pochette de ${e?.name}`:`${e?.name} cover`),x=((e={},t={})=>(t.locale??u(),`Label`)),S=((e={},t={})=>(t.locale??u())===`fr`?`Sortie`:`Released`),C=l(`<img class="art svelte-b3se8o" sizes="(max-width: 900px) 80vw, 520px" width="640" height="640"/>`),w=l(`<img class="art svelte-b3se8o" loading="lazy" width="640" height="640"/>`),T=l(`<div><span class="disc svelte-b3se8o" aria-hidden="true"><span class="label svelte-b3se8o"></span></span> <!> <span class="sheen svelte-b3se8o" aria-hidden="true"></span></div>`),E={hash:`svelte-b3se8o`,code:`.sleeve.svelte-b3se8o {position:relative;aspect-ratio:1;isolation:isolate;}.art.svelte-b3se8o {position:relative;display:block;width:100%;height:100%;object-fit:cover;border-radius:2px;box-shadow:0 1px 1px rgb(0 0 0 / 0.35),
			0 6px 12px -6px rgb(0 0 0 / 0.5),
			0 28px 48px -24px rgb(0 0 0 / 0.7);}.sheen.svelte-b3se8o {position:absolute;inset:0;border-radius:2px;pointer-events:none;background:linear-gradient(118deg, rgb(255 255 255 / 0.13), transparent 32%);box-shadow:inset 0 0 0 1px rgb(255 255 255 / 0.07),
			inset 0 1px 0 rgb(255 255 255 / 0.18);}.disc.svelte-b3se8o {position:absolute;top:3%;left:3%;width:94%;height:94%;border-radius:50%;z-index:-1;background:radial-gradient(circle, transparent 0 4.6%, rgb(0 0 0 / 0.55) 4.7% 5.4%, transparent 5.5%),
			radial-gradient(
				circle,
				transparent 0 33%,
				rgb(255 255 255 / 0.35) 33.3% 33.8%,
				transparent 34%
			),
			repeating-radial-gradient(circle, rgb(255 255 255 / 0.04) 0 1px, transparent 1px 3px),
			conic-gradient(
				from 20deg,
				#c9ccd6,
				#f6ece6 12%,
				#9fd9f0 22%,
				#c9ccd6 32%,
				#f3c4d2 45%,
				#e9b8a2 55%,
				#c9ccd6 64%,
				#a9e3f3 76%,
				#f6ece6 88%,
				#c9ccd6
			);box-shadow:0 10px 30px -10px rgb(0 0 0 / 0.8);transition:transform 0.6s cubic-bezier(0.2, 0.7, 0.2, 1);}.label.svelte-b3se8o {position:absolute;inset:30%;border-radius:50%;background:var(--art) center / cover;mask:radial-gradient(circle, transparent 0 15%, #000 16%);filter:saturate(1.15);}.lead.svelte-b3se8o {--out: 34%;}.lead.svelte-b3se8o .disc:where(.svelte-b3se8o) {transform:translateX(var(--out));
		animation: svelte-b3se8o-slide-out 1.4s 0.3s cubic-bezier(0.2, 0.7, 0.2, 1) backwards;}.lead.spinning.svelte-b3se8o .disc:where(.svelte-b3se8o) {
		animation: svelte-b3se8o-spin 2.4s linear infinite;will-change:transform;}a:hover > .card.svelte-b3se8o .disc:where(.svelte-b3se8o),
	a:focus-visible > .card.svelte-b3se8o .disc:where(.svelte-b3se8o) {transform:translateX(26%) rotate(40deg);}
	@keyframes svelte-b3se8o-slide-out {
		from {
			transform: translateX(0) rotate(-90deg);
		}
	}
	@keyframes svelte-b3se8o-spin {
		from {
			transform: translateX(var(--out)) rotate(0);
		}
		to {
			transform: translateX(var(--out)) rotate(360deg);
		}
	}
	@media (max-width: 700px) {.disc.svelte-b3se8o {display:none;}
	}`};function D(l,u){t(u,!0),r(l,E);let b=d(u,`size`,3,`card`),x=d(u,`spinning`,3,!1),S=d(u,`priority`,3,!1),D=_(()=>v(u.photo));var O=T();let k;var A=g(f(O),2),j=e=>{var t=C();h(e=>{i(t,`src`,p(D)),i(t,`srcset`,`${p(D)??``} 640w, ${e??``} 1200w`),i(t,`alt`,u.alt),i(t,`fetchpriority`,S()?`high`:void 0)},[()=>y(u.photo)]),c(e,t)},M=e=>{var t=w();h(()=>{i(t,`src`,p(D)),i(t,`alt`,u.alt)}),c(e,t)};m(A,e=>{b()===`lead`?e(j):e(M,-1)}),e(2),a(O),h(()=>{k=n(O,1,`sleeve ${b()??``}`,`svelte-b3se8o`,k,{spinning:x()}),o(O,`--art: url(${p(D)??``})`)}),c(l,O),s()}export{b as i,S as n,x as r,D as t};