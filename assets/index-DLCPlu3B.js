(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var e=`
  <svg class="logo" viewBox="0 0 100 100" aria-hidden="true" focusable="false">
    <defs>
      <linearGradient id="logo-gradient" gradientUnits="userSpaceOnUse" x1="0" y1="15" x2="0" y2="86">
        <stop offset="0" stop-color="#ECCD00"/>
        <stop offset="1" stop-color="#E28C00"/>
      </linearGradient>
    </defs>
    <path d="M20 15 L50 86 L80 15" fill="none" stroke="url(#logo-gradient)" stroke-width="13" stroke-linejoin="miter" stroke-miterlimit="10"/>
    <path d="M29 41 H71" stroke="url(#logo-gradient)" stroke-width="11"/>
  </svg>
`,t={email:`picselvaot@gmail.com`,linkedin:`https://www.linkedin.com/in/axelle-viandier/`,github:`https://github.com/PicselVaot`,instagram:`https://www.instagram.com/picsel._/`,soundcloud:`https://soundcloud.com/picsel_vaot`};function n(){return`
    <a href="mailto:${t.email}">Email</a>
    <a href="${t.linkedin}" target="_blank" rel="noopener noreferrer">LinkedIn ↗</a>
    <a href="${t.github}" target="_blank" rel="noopener noreferrer">GitHub ↗</a>
    <a href="${t.instagram}" target="_blank" rel="noopener noreferrer">Instagram ↗</a>
    <a href="${t.soundcloud}" target="_blank" rel="noopener noreferrer">SoundCloud ↗</a>
  `}var r=``,i=`/version.json`,a=new Intl.DateTimeFormat(`fr-FR`,{timeZone:`Europe/Paris`,day:`numeric`,month:`short`,year:`numeric`,hour:`2-digit`,minute:`2-digit`});async function o(){let e=document.querySelector(`.footer-version`);if(e)try{let t=await fetch(i,{cache:`no-store`});if(!t.ok)return;let{hash:n,date:r,url:o}=await t.json();if(!/^[0-9a-f]{7,40}$/.test(n))return;let s=document.createElement(`a`);s.href=o,s.textContent=`@${n}`,s.rel=`noopener`;let c=a.format(new Date(r)).replace(` à `,`, `);e.replaceChildren(s,` · ${c}`)}catch{}}function s({navLinks:t,footerExtra:i=``,footerEnd:a=``}){let s=t.map(e=>`<a href="${e.href}" data-link>${e.label}</a>`).join(``);document.querySelector(`#app`).innerHTML=`
    <a class="skip-link" href="#main">Aller au contenu</a>

    <header class="site-header">
      <nav class="navbar" aria-label="Navigation principale">
        <a class="brand" href="/" data-link>${e}<span>Axelle Viandier</span></a>

        <div class="nav-links">${s}</div>

        <div class="nav-actions">
          <button id="theme-toggle" type="button"></button>
          <button
            id="menu-toggle"
            class="burger"
            type="button"
            aria-label="Menu"
            aria-expanded="false"
            aria-controls="mobile-menu"
          >☰</button>
        </div>
      </nav>

      <div id="mobile-menu" class="mobile-menu">${s}</div>
    </header>

    <main id="main" tabindex="-1"></main>

    <footer class="site-footer">
      <div class="footer-info">
        <p>© ${new Date().getFullYear()} Axelle Viandier${i} · <a href="/mentions-legales" data-link>Mentions légales</a>${a}</p>
        ${`<p class="footer-version" title="Version en ligne (dernier commit)">${r}</p>`}
      </div>
      <div class="footer-links">${n()}</div>
    </footer>
  `,o()}function c(e){document.querySelectorAll(`.nav-links a, .mobile-menu a`).forEach(t=>{let n=t.getAttribute(`href`);n===e||n!==`/`&&e.startsWith(`${n}/`)?t.setAttribute(`aria-current`,`page`):t.removeAttribute(`aria-current`)})}function l(e=`Cette page n'existe pas.`){return{title:`Page introuvable`,notFound:!0,html:`
      <section class="page-section not-found">
        <h1>Page introuvable</h1>
        <p>${e}</p>
        <a class="btn" href="/" data-link>← Retour à l'accueil</a>
      </section>
    `}}function u({routes:e,detailRoutes:t={},siteName:n,homeTitle:r,siteUrl:i}){let a=null,o=null,s=document.querySelector(`meta[name="description"]`)?.content||``;function u(e,t,n){let r=document.head.querySelector(e);if(n==null)r?.remove();else{if(!r){let[,t,n,i]=e.match(/^(\w+)\[(\w+)="([^"]+)"\]$/);r=document.createElement(t),r.setAttribute(n,i),document.head.appendChild(r)}r.setAttribute(t,n)}}function d(e,t,n){let r=t.description||s;if(u(`meta[name="description"]`,`content`,r),u(`meta[property="og:description"]`,`content`,r),u(`meta[property="og:title"]`,`content`,n),u(`meta[name="robots"]`,`content`,t.notFound?`noindex`:null),i){let n=t.notFound?null:i+(e===`/`?`/`:e);u(`link[rel="canonical"]`,`href`,n),u(`meta[property="og:url"]`,`content`,n)}m(e,t)}let f=new Set([`url`,`image`,`contentUrl`,`thumbnailUrl`]);function p(e,t){return Array.isArray(e)?e.map(e=>p(e,t)):e&&typeof e==`object`?Object.fromEntries(Object.entries(e).map(([e,t])=>[e,p(t,e)])):f.has(t)&&typeof e==`string`&&e.startsWith(`/`)?i+e:e}function m(e,t){let n=document.head.querySelector(`#page-jsonld`);if(!t.jsonLd||t.notFound){n?.remove();return}let r={"@context":`https://schema.org`,...t.jsonLd};i&&(r.url??=i+(e===`/`?`/`:e),r=p(r)),n||(n=document.createElement(`script`),n.id=`page-jsonld`,n.type=`application/ld+json`,document.head.appendChild(n)),n.textContent=JSON.stringify(r).replace(/</g,`\\u003c`)}function h(e){return e.length>1?e.replace(/\/+$/,``)||`/`:e}function g(n){for(let[e,r]of Object.entries(t))if(n.startsWith(e))try{return r(decodeURIComponent(n.slice(e.length)))}catch{return l()}return(e[n]||l)()}function _({initial:e=!1}={}){let t=window.location.pathname,i=h(t);if(i!==t&&window.history.replaceState({},``,i+window.location.hash),!e&&i===a)return;a=i,o?.(),o=null;let s=g(i),l=document.querySelector(`#main`);l.innerHTML=`<div class="page">${s.html}</div>`,document.title=s.title?`${s.title} · ${n}`:r,d(i,s,document.title),c(i),e||(window.scrollTo(0,0),l.focus({preventScroll:!0})),o=s.afterRender?.()||null}function v(e){e!==window.location.pathname&&window.history.pushState({},``,e),_()}return{render:_,navigate:v}}var d=`14 novembre 2026`;function f(){return{title:`Mentions légales`,description:`Mentions légales et informations sur les données personnelles des sites picselvaot.fr.`,html:`
      <article class="page-section legal">
        <h1>Mentions légales</h1>
        <p class="legal-updated">Mise à jour : ${d}</p>

        <h2>Éditrice</h2>
        <p>
          Les sites <strong>picselvaot.fr</strong> et leurs sous-domaines
          (art., img., mails., redirect.) sont des sites personnels et non
          commerciaux, édités par <strong>Axelle Viandier</strong>, particulier,
          également directrice de la publication.
        </p>
        <p>
          Contact :
          <a class="inline-link" href="mailto:${t.email}">${t.email}</a>
        </p>

        <h2>Hébergement</h2>
        <p>
          OVH SAS — 2 rue Kellermann, 59100 Roubaix, France<br />
          Téléphone : +33 9 72 10 10 07 —
          <a class="inline-link" href="https://www.ovhcloud.com" target="_blank" rel="noopener noreferrer">ovhcloud.com ↗</a>
        </p>

        <h2>Données personnelles et cookies</h2>
        <ul>
          <li>
            <strong>Aucune mesure d'audience, aucune publicité, aucun traceur.</strong>
            Rien n'est revendu ni partagé.
          </li>
          <li>
            <strong>Un seul cookie, « theme »</strong> : il retient le thème clair ou
            sombre choisi avec le bouton ☀️/🌙. Il n'est déposé que si vous cliquez
            sur ce bouton, il est partagé entre les sous-domaines de picselvaot.fr
            pour que votre choix vous suive, et il expire au bout d'un an. Cookie de
            préférence d'interface, il est exempté de consentement (CNIL). Vous
            pouvez le supprimer à tout moment depuis votre navigateur.
          </li>
          <li>
            <strong>Journaux techniques</strong> : comme tout hébergeur, OVH
            enregistre les connexions (adresse IP, date, page demandée) pour la
            sécurité du service et ses obligations légales.
          </li>
          <li>
            <strong>Pages projets</strong> : la documentation des projets est
            chargée depuis GitHub (raw.githubusercontent.com) ; votre navigateur
            contacte alors les serveurs de GitHub.
          </li>
          <li>
            <strong>redirect.picselvaot.fr</strong> affiche les paramètres reçus lors
            d'une connexion à une API ; ils ne sont pas enregistrés par le site.
          </li>
        </ul>
        <p>
          Pour toute question ou pour exercer vos droits (accès, rectification,
          effacement), écrivez à l'adresse ci-dessus. Vous pouvez aussi saisir la
          <a class="inline-link" href="https://www.cnil.fr" target="_blank" rel="noopener noreferrer">CNIL ↗</a>.
        </p>

        <h2>Propriété intellectuelle</h2>
        <p>
          Sauf mention contraire, les textes, photographies, musiques, écrits et le
          logo ∀ sont la propriété d'Axelle Viandier. Toute reproduction ou
          réutilisation nécessite son accord préalable. Les marques et logos de
          tiers (GitHub, PyPI, réseaux sociaux, université…) appartiennent à leurs
          propriétaires respectifs.
        </p>
      </article>
    `}}function p({navLinks:e,footerExtra:t,footerEnd:n,...r}){let i=u({...r,routes:{...r.routes,"/mentions-legales":f}});function a(){return document.documentElement.getAttribute(`data-theme`)===`dark`?`dark`:`light`}function o(){let e=document.querySelector(`#theme-toggle`);if(!e)return;let t=a()===`dark`;e.textContent=t?`🌙`:`☀️`,e.setAttribute(`aria-label`,t?`Passer au thème clair`:`Passer au thème sombre`)}function c(e){document.documentElement.setAttribute(`data-theme`,e),l(e),o()}function l(e){let t=window.location.hostname,n=t===`picselvaot.fr`||t.endsWith(`.picselvaot.fr`)?`; Domain=picselvaot.fr`:``,r=window.location.protocol===`https:`?`; Secure`:``;document.cookie=`theme=${e}; Max-Age=31536000; Path=/; SameSite=Lax${n}${r}`;try{localStorage.removeItem(`theme`)}catch{}}function d(e){let t=document.querySelector(`#mobile-menu`),n=document.querySelector(`#menu-toggle`);t&&n&&(t.classList.toggle(`active`,e),n.setAttribute(`aria-expanded`,String(e)))}function p(){return document.querySelector(`#mobile-menu`)?.classList.contains(`active`)}return document.addEventListener(`click`,e=>{let t=e.target.closest(`a[data-link]`);if(t){if(e.button!==0||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;e.preventDefault(),d(!1),i.navigate(t.getAttribute(`href`))}else e.target.closest(`#theme-toggle`)?c(a()===`dark`?`light`:`dark`):e.target.closest(`#menu-toggle`)?d(!p()):p()&&!e.target.closest(`#mobile-menu`)&&d(!1)}),document.addEventListener(`keydown`,e=>{e.key===`Escape`&&p()&&(d(!1),document.querySelector(`#menu-toggle`)?.focus())}),window.addEventListener(`popstate`,()=>i.render()),s({navLinks:e,footerExtra:t,footerEnd:n}),o(),i.render({initial:!0}),i}var m={"@type":`Person`,"@id":`https://picselvaot.fr/#person`,name:`Axelle Viandier`,alternateName:[`Picsel`,`PicselVaot`],url:`https://picselvaot.fr/`,sameAs:[`https://art.picselvaot.fr/`,t.github,t.linkedin,t.soundcloud,t.instagram]},h={"@type":`Person`,"@id":m[`@id`],name:m.name};m[`@id`];var g={"@type":`WebSite`,"@id":`https://art.picselvaot.fr/#website`,name:`Axelle Viandier · Créations`,url:`https://art.picselvaot.fr/`,inLanguage:`fr`,author:{"@id":m[`@id`]}};function _(){return{title:null,jsonLd:{...g,author:m},html:`
      <section class="hero">
        <h1>Axelle <span class="highlight">Viandier</span></h1>
        <p class="hero-tagline">Photographie • Musique • Écriture</p>

        <div class="hero-buttons">
          <a class="btn" href="/photo" data-link>Photos</a>
          <a class="btn" href="/musique" data-link>Musiques</a>
          <a class="btn" href="/ecrits" data-link>Écrits</a>
          <a class="btn" href="https://picselvaot.fr">Portfolio informatique ↗</a>
        </div>

        <div class="hero-card">
          <h2>À propos</h2>
          <p>
            En parallèle de l'informatique, je photographie, je compose et
            j'écris. Ce site rassemble ces projets créatifs : des moments
            saisis au quotidien, quelques morceaux et des textes, anciens
            comme récents.
          </p>
        </div>

        <div class="hero-card">
          <h2>Contact</h2>
          <p>
            Une question, une envie de collaborer ? Écrivez-moi à
            <a class="inline-link" href="mailto:${t.email}">${t.email}</a>.
          </p>
          <div class="contact-links">
            ${n()}
          </div>
        </div>
      </section>
    `}}var v={id:``,title:`Photos`,description:``,albums:[{id:`moment`,title:`Moment`,description:``,albums:[],items:[{src:`/media/photo/moment/img-20210225-020948.webp`,width:2048,height:1536,thumb:`/media/photo/moment/_thumbs/img-20210225-020948.webp`,alt:``,caption:``},{src:`/media/photo/moment/metro.webp`,width:2048,height:2048,thumb:`/media/photo/moment/_thumbs/metro.webp`,alt:``,caption:``},{src:`/media/photo/moment/petit-dej.webp`,width:2048,height:1536,thumb:`/media/photo/moment/_thumbs/petit-dej.webp`,alt:``,caption:``},{src:`/media/photo/moment/train-station.webp`,width:1170,height:878,thumb:`/media/photo/moment/_thumbs/train-station.webp`,alt:``,caption:``}]},{id:`nature`,title:`Nature`,description:``,albums:[],items:[{src:`/media/photo/nature/bourdon.webp`,width:1170,height:1170,thumb:`/media/photo/nature/_thumbs/bourdon.webp`,alt:``,caption:``},{src:`/media/photo/nature/flower.webp`,width:1170,height:1170,thumb:`/media/photo/nature/_thumbs/flower.webp`,alt:``,caption:``},{src:`/media/photo/nature/img-20201026-134112.webp`,width:2048,height:1536,thumb:`/media/photo/nature/_thumbs/img-20201026-134112.webp`,alt:``,caption:``},{src:`/media/photo/nature/img-20210304-125145-224.webp`,width:1440,height:1440,thumb:`/media/photo/nature/_thumbs/img-20210304-125145-224.webp`,alt:``,caption:``},{src:`/media/photo/nature/img-20210403-200231.webp`,width:2048,height:1536,thumb:`/media/photo/nature/_thumbs/img-20210403-200231.webp`,alt:``,caption:``}]},{id:`nuage`,title:`Nuage`,description:``,albums:[],items:[{src:`/media/photo/nuage/img-20201119-162307.webp`,width:2048,height:1152,thumb:`/media/photo/nuage/_thumbs/img-20201119-162307.webp`,alt:``,caption:``},{src:`/media/photo/nuage/img-20210906-203313.webp`,width:1536,height:2048,thumb:`/media/photo/nuage/_thumbs/img-20210906-203313.webp`,alt:``,caption:``},{src:`/media/photo/nuage/nuage.webp`,width:2048,height:943,thumb:`/media/photo/nuage/_thumbs/nuage.webp`,alt:``,caption:``}]},{id:`oeil`,title:`Oeil`,description:``,albums:[],items:[{src:`/media/photo/oeil/img-20210829-202621.webp`,width:1536,height:2048,thumb:`/media/photo/oeil/_thumbs/img-20210829-202621.webp`,alt:``,caption:``},{src:`/media/photo/oeil/img-20221124-052522.webp`,width:2048,height:2048,thumb:`/media/photo/oeil/_thumbs/img-20221124-052522.webp`,alt:``,caption:``}]},{id:`pride`,title:`Pride`,description:``,albums:[],items:[{src:`/media/photo/pride/aroace-trans-guitar.webp`,width:1124,height:1124,thumb:`/media/photo/pride/_thumbs/aroace-trans-guitar.webp`,alt:``,caption:``},{src:`/media/photo/pride/trans.webp`,width:500,height:500,thumb:`/media/photo/pride/_thumbs/trans.webp`,alt:``,caption:``}]},{id:`urbex`,title:`Urbex`,description:``,albums:[],items:[{src:`/media/photo/urbex/img-20200910-175523.webp`,width:2048,height:943,thumb:`/media/photo/urbex/_thumbs/img-20200910-175523.webp`,alt:``,caption:``},{src:`/media/photo/urbex/img-20200910-175709.webp`,width:2048,height:947,thumb:`/media/photo/urbex/_thumbs/img-20200910-175709.webp`,alt:``,caption:``},{src:`/media/photo/urbex/img-20200910-175918.webp`,width:2048,height:947,thumb:`/media/photo/urbex/_thumbs/img-20200910-175918.webp`,alt:``,caption:``},{src:`/media/photo/urbex/img-20210225-021457.webp`,width:2048,height:1536,thumb:`/media/photo/urbex/_thumbs/img-20210225-021457.webp`,alt:``,caption:``}]}],items:[]};function y(e=``){return String(e).replace(/&/g,`&amp;`).replace(/</g,`&lt;`).replace(/>/g,`&gt;`).replace(/"/g,`&quot;`).replace(/'/g,`&#039;`)}function b(e,t){if(!t)return e;let n=e;for(let e of t.split(`/`))if(n=n.albums.find(t=>t.id.split(`/`).pop()===e),!n)return null;return n}function ee(e,t){let n=[e];if(!t.id)return n;let r=t.id.split(`/`);for(let t=1;t<=r.length;t++)n.push(b(e,r.slice(0,t).join(`/`)));return n}function*te(e){yield e;for(let t of e.albums)yield*te(t)}function ne(e){let t=new Set,n=[];for(let r of te(e))for(let e of r.items){let r=e.src||e.id;t.has(r)||(t.add(r),n.push(e))}return n}function x(e,t){return t.id?`/${e}/${t.id}`:`/${e}`}function re(e,t,n){return`${e} ${e>1?n:t}`}function S(e,t,n){let r=[];return e.items.length&&r.push(re(e.items.length,t,n)),e.albums.length&&r.push(re(e.albums.length,`album`,`albums`)),r.join(` · `)}function C(e,t,n,r){let i=ee(t,n),a=i[i.length-2]||t,o=a.id?a.title:r;return`<a class="btn back-btn" href="${x(e,a)}" data-link>← ${y(o)}</a>`}function ie(e,t,n){let r=ee(t,n);return r.length<3?``:`<nav class="breadcrumb" aria-label="Fil d'Ariane">${r.slice(0,-1).map(t=>`<a href="${x(e,t)}" data-link>${y(t.title)}</a>`).join(` › `)} › <span>${y(n.title)}</span></nav>`}var w=`photo`;function ae(e){let t=ne(e).map(e=>e.thumb);return`
    <a class="album-card" href="${x(w,e)}" data-link>
      <div class="album-cover">
        <img
          src="${y(t[0])}"
          alt=""
          width="320"
          height="320"
          loading="lazy"
          data-thumbs="${y(JSON.stringify(t))}"
        />
      </div>
      <div class="album-info">
        <h2>${y(e.title)}</h2>
        <span>${S(e,`photo`,`photos`)}</span>
      </div>
    </a>
  `}function oe(){if(window.matchMedia(`(prefers-reduced-motion: reduce)`).matches)return null;let e=[...document.querySelectorAll(`.album-cover img[data-thumbs]`)].map(e=>({img:e,thumbs:JSON.parse(e.dataset.thumbs),index:0})).filter(e=>e.thumbs.length>1);if(e.length===0)return null;let t=0,n=setInterval(()=>{if(document.hidden)return;let n=e[t++%e.length];n.index=(n.index+1)%n.thumbs.length;let r=n.thumbs[n.index],i=new Image;i.onload=()=>{n.img.classList.add(`is-fading`),setTimeout(()=>{n.img.src=r,n.img.classList.remove(`is-fading`)},300)},i.src=r},e.length===1?6e3:3e3);return()=>clearInterval(n)}function se(e){let t=document.querySelector(`.photo-grid`),n=document.querySelector(`#lightbox`),r=n.querySelector(`.lightbox-image`),i=n.querySelector(`.lightbox-counter`),a=n.querySelector(`.lightbox-caption`),o=e.items.length,s=0;function c(t){s=(t+o)%o;let n=e.items[s];r.width=n.width,r.height=n.height,r.src=n.src,r.alt=n.alt||`${e.title}, photo ${s+1} sur ${o}`,a.textContent=n.caption,a.hidden=!n.caption,i.textContent=`${s+1} / ${o}`,o>1&&(new Image().src=e.items[(s+1)%o].src,new Image().src=e.items[(s-1+o)%o].src)}t.addEventListener(`click`,e=>{let t=e.target.closest(`[data-index]`);t&&(c(Number(t.dataset.index)),n.showModal())}),n.addEventListener(`click`,e=>{e.target===n||e.target.closest(`.lightbox-close`)?n.close():e.target.closest(`.lightbox-prev`)?c(s-1):e.target.closest(`.lightbox-next`)&&c(s+1)}),n.addEventListener(`keydown`,e=>{e.key===`ArrowLeft`&&c(s-1),e.key===`ArrowRight`&&c(s+1)});let l=null;return n.addEventListener(`touchstart`,e=>{l=e.touches[0].clientX},{passive:!0}),n.addEventListener(`touchend`,e=>{if(l===null)return;let t=e.changedTouches[0].clientX-l;Math.abs(t)>50&&c(s+(t<0?1:-1)),l=null}),()=>{n.open&&n.close()}}function ce(){return le(``)}function le(e){let t=b(v,e);if(!t)return l(`Cet album n'existe pas (ou plus).`);let n=t.id===``,r=t.items.length,i=t.items.map((e,t)=>`
        <li>
          <button
            type="button"
            class="photo-thumb"
            data-index="${t}"
            aria-label="Agrandir : ${y(e.alt||`photo ${t+1} sur ${r}`)}"
            ${e.caption?`title="${y(e.caption)}"`:``}
          >
            <img src="${y(e.thumb)}" alt="" width="320" height="320" loading="lazy" />
          </button>
        </li>
      `).join(``),a=r>1?`
        <button type="button" class="lightbox-btn lightbox-prev" aria-label="Photo précédente">‹</button>
        <button type="button" class="lightbox-btn lightbox-next" aria-label="Photo suivante">›</button>
      `:``,o=n?`Photographies d'Axelle Viandier (Picsel), classées par séries : moments, nature, nuages, regards, Pride, urbex.`:`Série photo « ${t.title} » d'Axelle Viandier (Picsel).`,s=t.albums.length?`<div class="albums-grid sub-albums">${t.albums.map(ae).join(``)}</div>`:``;return{title:n?`Photos`:t.title,description:o,jsonLd:{"@type":n?`CollectionPage`:`ImageGallery`,name:n?`Photos`:t.title,description:t.description||o,author:m,inLanguage:`fr`,isPartOf:g,...t.albums.length&&{hasPart:t.albums.map(e=>({"@type":`ImageGallery`,name:e.title,url:x(w,e)}))},...r&&{numberOfItems:r,image:t.items.map(e=>({"@type":`ImageObject`,contentUrl:e.src,thumbnailUrl:e.thumb,width:e.width,height:e.height,...e.caption&&{caption:e.caption},creator:h,creditText:`Axelle Viandier (Picsel)`,copyrightNotice:`© Axelle Viandier`}))}},afterRender:()=>{let e=oe(),n=r?se(t):null;return()=>{e?.(),n?.()}},html:`
      <section class="page-section">
        ${n?``:ie(w,v,t)+C(w,v,t,`Photos`)}

        <h1 class="${n?``:`album-title`}">${y(n?`Photos`:t.title)}</h1>
        ${n?``:`<p class="album-count">${S(t,`photo`,`photos`)}</p>`}
        ${t.description?`<p class="album-description">${y(t.description)}</p>`:``}

        ${s}
        ${r?`<ul class="photo-grid">${i}</ul>`:``}

        ${n?``:C(w,v,t,`Photos`)}
      </section>

      ${r?`<dialog id="lightbox" class="lightbox" aria-label="Visionneuse : ${y(t.title)}">
        <img class="lightbox-image" alt="" />
        ${a}
        <button type="button" class="lightbox-btn lightbox-close" aria-label="Fermer">✕</button>
        <div class="lightbox-footer">
          <p class="lightbox-caption" hidden></p>
          <p class="lightbox-counter" aria-live="polite"></p>
        </div>
      </dialog>`:``}
    `}}var T={id:``,title:`Musiques`,description:``,cover:null,albums:[{id:`horloge`,title:`Horloge`,description:``,cover:`/media/musique/horloge/folder.webp`,albums:[],items:[{title:`Space Dreamer`,src:`/media/musique/horloge/space-dreamer.mp3`,cover:`/media/musique/horloge/folder.webp`},{title:`Wake up Time`,src:`/media/musique/horloge/wake-up-time.mp3`,cover:`/media/musique/horloge/folder.webp`}]}],items:[]},E=`musique`;function ue(e,t){return e?`<img class="${t}" src="${y(e)}" alt="" width="400" height="400" loading="lazy" />`:`<div class="${t} cover-placeholder" aria-hidden="true">♪</div>`}function de(e){let t=e.cover||ne(e).find(e=>e.cover)?.cover;return`
    <a class="album-card" href="${x(E,e)}" data-link>
      <div class="album-cover">${ue(t,``)}</div>
      <div class="album-info">
        <h2>${y(e.title)}</h2>
        <span>${S(e,`morceau`,`morceaux`)}</span>
      </div>
    </a>
  `}function fe(){return pe(``)}function pe(e){let t=b(T,e);if(!t)return l(`Cet album n'existe pas (ou plus).`);let n=t.id===``,r=n?`Musiques`:t.title,i=t.items.map(e=>`
        <li class="track">
          ${e.cover&&e.cover!==t.cover?ue(e.cover,`track-cover`):``}
          <div class="track-content">
            <h2>${y(e.title)}</h2>
            <audio controls preload="metadata" src="${y(e.src)}">
              <a href="${y(e.src)}">Télécharger ${y(e.title)}</a>
            </audio>
          </div>
        </li>
      `).join(``),a=n?`Musique composée par Picsel (Axelle Viandier) : albums et morceaux à écouter en ligne.`:`« ${t.title} », album de Picsel (Axelle Viandier) à écouter en ligne.`,o=n?`<h1>Musiques</h1>`:`<header class="music-header">
          ${ue(t.cover,`music-cover`)}
          <div>
            <h1 class="album-title">${y(t.title)}</h1>
            <p class="album-count">${S(t,`morceau`,`morceaux`)}</p>
          </div>
        </header>`;return{title:r,description:a,jsonLd:{"@type":n?`CollectionPage`:`MusicAlbum`,name:r,description:t.description||a,...n?{author:m}:{byArtist:m},inLanguage:`fr`,isPartOf:g,...t.cover&&{image:t.cover},...t.albums.length&&{hasPart:t.albums.map(e=>({"@type":`MusicAlbum`,name:e.title,url:x(E,e)}))},...t.items.length&&{numTracks:t.items.length,track:t.items.map(e=>({"@type":`MusicRecording`,name:e.title,byArtist:h,audio:{"@type":`AudioObject`,contentUrl:e.src,encodingFormat:`audio/mpeg`}}))}},html:`
      <section class="page-section${t.albums.length?``:` narrow`}">
        ${n?``:ie(E,T,t)+C(E,T,t,`Musiques`)}
        ${o}
        ${t.description?`<p class="album-description">${y(t.description)}</p>`:``}

        ${t.albums.length?`<div class="albums-grid sub-albums">${t.albums.map(de).join(``)}</div>`:``}
        ${i?`<ol class="track-list">${i}</ol>`:``}

        ${n?``:C(E,T,t,`Musiques`)}
      </section>
    `}}var D={id:``,title:`Écrits`,description:``,albums:[],items:[{id:`le-proces-de-dame-nature-2022`,title:`Le procès de Dame Nature - 2022`,type:`markdown`,content:`Silence, nous allons commencer le procès de Dame Nature.

_**Article premier des droits de l'Homme**_
 
Tous les êtres humains naissent libres et égaux en dignité et en droits. Ils sont doués de raison et de conscience et doivent agir les uns envers les autres dans un esprit de fraternité.

C'est ainsi que commence le procès de Dame Nature.  
Ironique quand on sait qu'aujourd'hui encore beaucoup de personnes, trop de personnes scandent qu'aimer quelqu'un du même genre ou que ne pas se sentir en phase avec ce qu'un humain a pu dire à tes parents quand tu es né·e, est pour eux, contre-nature.  

Mais la nature est coupable, c'est elle qui a créé tout cela !   
Chaque humain est différent! Par sa personnalité, son vécu, son être.

Mais n'est-il pas là l'une des choses les plus merveilleuse du monde? La diversité ?

Je l'ai haï si longtemps. Pourquoi ne suis-je pas comme tout le monde ? Pourquoi mes amis tombent amoureux alors que je n'ai jamais trouvé ce sentiment ?  
Pourquoi est-ce que je ne suis pas d'accord avec ce médecin qui a fait mettre ce M sur mon identité?  
Pourquoi faut-il que je me batte pour être moi-même ?  
C'est injuste !

C'est ainsi que j'ai commencé le procès de Dame Nature. Mais au fil des témoignages je me suis rendu compte que ce n'était pas réellement la nature la coupable.   Elle y a peut-être joué un rôle mais le véritable coupable, c'est nous, l'espèce Humaine incapable de ne pas imposer de dictât absurde quitte à faire souffrir bon nombre des nôtres.

C'est pour cela que je déclare l'accusé, Dame Nature, non coupable des dictats de l'humain.  
Je déclare cependant l'accusant, l'humain, coupable des horreurs produites contre lui-même.  
De la haine envers les siens.  
De la destruction de sa fraternité.  

Ils ont dit que tous les êtres humains naissent libres et égaux en dignité et en droits.  
Ils leur manquent alors la raison et la conscience et d'agir les uns envers les autres dans un esprit de fraternité.  

Laissons-nous vivre!  
**OBJECTION !** Me hurle des humains

Ils me crachent l'existence d'un lobby LGBT, que l'antifascisme est mal!  
Ils m'aboient que je suis un pervers qui ne souhaite que tuer et violer leur femme.  
Ils me traitent de monstre, d'étrangeté incapable de sentiments, de psychopathe.  
Ils me menacent de m'obliger à me soumettre à des actes que je refuserai.  
Ils font de moi un objet et y apposent leurs doigts et leur violence.  

Alors aujourd'hui, au procès de Dame Nature, c'est l'une de ses créations que je m'apprête à juger.  
Tel Thémis, mon jugement sera alors divin, à la hauteur du rang dont se croit notre accusé à présent.   

Je ne rappellerai pas contre quoi se bat un antifasciste, c'est dans son nom.   
Mais à l'horreur des menaces, je vais vous rappeler ce que vous commettez.   
Passant par les viols, les agressions, les meurtres.  
Ce sont 1590 crimes et délits causé qui ont été recensé en 2020 selon les services de police et de gendarmerie. Sûrement plus réalisé !  
À cause de vous, près de 5 à 10% des personnes LGBT auraient tenté de mourir selon le Centre de Ressources de Prévention du Suicide.  
C'est à dire 1 à 2 personnes par groupe de 20 aurait essayé.

À vous, personnes qui disent que ces humains sont horribles. Tournons un peu le miroir et osez me dire que tous ce sang que vous pouvez voir sur vous n'est pas la réelle seule chose horrible ici présente.

Osez me le dire.

J’adresse une pensée à toutes celles et ceux qui sont partis, bien trop tôt, à ces vies perdues, à ces vies volées.

J’adresse aussi une pensée à toutes celles et ceux qui y pensent chaque instant, chaque jour, chaque heure, chaque minute, chaque seconde.  
Je vous comprends, mais vous n’êtes pas seul·e·s.

Je m’adresse à vous tous.  
Ensemble un avenir sain est possible. Ensemble un futur est possible.  
Ne commettons pas des erreurs dignes du passé.  
Prenons soins les uns des autres.

Osez dire que nous somme des monstres.  
Osez me le dire.

_Le procès est clos._
`,preview:`Silence, nous allons commencer le procès de Dame Nature. Article premier des droits de l'Homme Tous les êtres humains naissent libres et égaux en dignité et en droits. Ils sont dou…`,minutes:3,words:685,cover:null},{id:`le-proces-de-dame-nature-2025`,title:`Le procès de Dame Nature - 2025`,type:`markdown`,content:`Silence. 

Nous allons commencer le procès de Dame Nature. 

_**Article premier des droits de l'Homme**_  
Tous les êtres humains naissent libres et égaux en dignité et en droits. Ils sont doués de raison et de conscience et doivent agir les uns envers les autres dans un esprit de fraternité. 

C'est ainsi que commence le procès de Dame Nature.  
Ironique quand on sait qu'aujourd'hui encore beaucoup de personnes, trop de personnes, scandent qu'aimer quelqu'un du même genre ou ne pas se sentir en phase avec ce qu'un autre a pu dire à tes parents quand tu es né·e est, pour eux, contre-nature.  
Mais la nature est coupable, c'est elle qui a créé tout cela !  
Chaque humain est différent ! Par sa personnalité, son vécu, son être.  
Mais n'est-ce pas là l'une des choses les plus merveilleuses du monde ? La diversité ? 

Je l'ai haïe si longtemps. 

Pourquoi ne suis-je pas comme tout le monde ? Pourquoi mes amis tombent amoureux alors que je n'ai jamais, même, ressenti ce sentiment ?  
Pourquoi est-ce que je ne suis pas d'accord avec ce médecin qui a fait mettre ce M sur mon identité ?  
Pourquoi faut-il que je me batte pour être moi-même ?  

C'est injuste ! 

C'est ainsi que j'ai commencé le procès de Dame Nature. Mais au fil des témoignages, je me suis rendu compte que ce n'était pas réellement la nature la coupable.  
Elle y a joué le rôle de sublimer les êtres que nous sommes avant que ces mêmes êtres, les véritables coupables, l'espèce humaine, incapable de ne pas imposer de diktats absurdes quitte à faire souffrir bon nombre des leurs, décident que devait être détruit cette beauté.  
C'est pour cela que je déclare l'accusée, Dame Nature, non coupable du malheur de tous ces gens. Je déclare cependant l'humain coupable des horreurs produites contre lui-même. De la haine envers les siens. De la destruction de sa fraternité.  

Reprenons le procès. 

Ils ont dit que tous les êtres humains naissent libres et égaux en dignité et en droits.  
Il leur manque alors la raison et la conscience d'agir les uns envers les autres dans un esprit de fraternité. 

**OBJECTION !** me hurle-t-ils.  
Me crachant l'existence d'un lobby LGBT, que l'antifascisme est mal !  
Ils m'aboient que je ne suis qu'un pervers qui ne souhaite que tuer et violer femmes et enfants.  
Ils me traitent de monstre, d'étrangeté incapable de sentiments, de psychopathe.  
Ils me menacent de m'obliger à me soumettre à des actes que je refuserai.  
Ils font de moi un objet et y apposent leurs doigts et leur violence.  

Alors aujourd'hui, au procès de Dame Nature, c'est l'une de ses créations que je m'apprête à juger.  
Tel Thémis, déesse et symbole de la justice, mon jugement sera alors divin, à la hauteur du rang dont se croit notre accusé à présent.  
À l'horreur des menaces, je vais vous rappeler ce que vous commettez.  
Ce sont régulièrement des lois et propositions de lois qui n'ont pour but que de retirer des droits à ces personnes qui sont votées de plus en plus régulièrement.  
Ce sont les insultes dans la rue.  
Ce sont les harcèlements à l'école.  
Passant par les viols, les agressions, les meurtres, ce sont 2 870 crimes et délits qui ont été recensés en 2023 selon les services du ministère de l'Intérieur. Certainement plus en réalité ! Et ça ne fait que monter. En 2020, on était à 1 590.  
C'est à cause de vous que, chez les personnes LGB, on recense près de 10 % à 20 % de prévalence au suicide. Ça monte à 41 % chez les personnes transgenres.  
 C'est-à-dire 1 à 2 personnes par groupe de 10 auraient essayé. Environ 2 pour 5 pour les personnes trans.  
À vous, personnes qui estimez que ces humains sont horribles. Tournons un peu le miroir et osez me dire que tout ce sang que vous pouvez voir sur vous n'est pas la réelle seule chose horrible ici présente.   


Osez me le dire.


J’adresse une pensée à toutes celles et ceux qui sont partis, bien trop tôt, à ces vies perdues, à ces vies volées.  

J’adresse aussi une pensée à toutes celles et ceux qui y pensent chaque jour, chaque heure, chaque minute, chaque seconde, chaque instant.  
Je vous comprends, mais vous n’êtes pas seul·e·s.  

Je m’adresse à vous tous.  
Il y a quelques années, je croyais encore qu'un avenir sain était possible. Qu'un futur ensemble était possible.  
Qu'on ne commettrait pas les mêmes erreurs que dans le passé.  
Mes espoirs du passé ne sont plus que des rêves. Qu'une utopie dont l'humanité s'éloigne de plus en plus.  
Aujourd'hui, dans l'atmosphère de plus en plus obscène dans laquelle s'installe le monde. Après les insultes dans la rue, après le harcèlement à l'école, après les agressions physiques et sexuelles que j'ai pu subir. Je perds de plus en plus espoir.  
J'ai trop pris pour continuer de croire que, de mon vivant, je puisse espérer voir ce rêve.  
Des gens bien trop puissants ont eu le rêve de nous voir morts.  
Des gens bien trop puissants rêvent de danser sur nos tombes.  

Osez me dire que nous sommes des monstres.  
Osez me dire que ce sont nous les monstres.  
Osez me le dire.  


_Le procès est clos._
`,preview:`Silence. Nous allons commencer le procès de Dame Nature. Article premier des droits de l'Homme Tous les êtres humains naissent libres et égaux en dignité et en droits. Ils sont dou…`,minutes:4,words:878,cover:null},{id:`le-silence`,title:`Le Silence`,type:`text`,content:`"Silence"\r
Ce mot...\r
Je pense que c'est quelque chose d'important pour moi maintenant. \r
Je l'ai toujours fuit. C'est un fait.\r
En général, je le déteste.\r
Je l'ai subit durant 2 ans.\r
Et je l'ai cherché après ça.\r
Il a commencé le procès de Dame Nature.\r
Il a commencé le texte éponyme.\r
Il commence encore celui-ci.\r
Il est omniprésent et s'impose.\r
Il est autant l'ennemi des relations que le témoin des plus fortes.\r
Il est un principe, je pense, des plus important dans ma vie.\r
Il m'obnubile, je le hais, je l'adore, je le fuis, je le cherche.\r
Le silence est d'une force inimaginable.\r
Éphémère mais éternel en même temps. \r
Dans le bruit constant, il peut être le plus bruyant par une apparition soudaine et inattendu.\r
Le silence est ce concept, loin d'être flou, mais rempli de contradiction.\r
Le silence est un concept, dans certain se perde à jamais.\r
Car des fois, il se retrouve absolu.`,preview:`"Silence" Ce mot... Je pense que c'est quelque chose d'important pour moi maintenant. Je l'ai toujours fuit. C'est un fait. En général, je le déteste. Je l'ai subit durant 2 ans. E…`,minutes:1,words:155,cover:null},{id:`minuit`,title:`Minuit`,type:`text`,content:`Minuit sonne, la nuit tourbillonne,\r
Les pensées, sur les volets, claquent\r
Jouant son duo avec l'horloge, son tic tac.\r
Cette nuit encore, mon esprit je le bâillonne.\r
J'espère encore qu'un jour je m'endorme\r
Sans qu'aucun un jour devine que sous cet orme.\r
Se cache pour toujours l'onde\r
D'un esprit que nul ne sonde.`,preview:`Minuit sonne, la nuit tourbillonne, Les pensées, sur les volets, claquent Jouant son duo avec l'horloge, son tic tac. Cette nuit encore, mon esprit je le bâillonne. J'espère encore…`,minutes:1,words:53,cover:null},{id:`silence`,title:`Silence`,type:`text`,content:`Silence\xA0!
Taisez vous\xA0!
Je n’en peux plus\xA0!
Lundi, mardi, Mars, Avril, Mai, samedi, dimanche.
Jamais mes pensées se taisent, jamais elles ne s’apaisent.
Janvier, Février, mercredi, jeudi, vendredi, Juin, Juillet.
Je ne souhaite qu’une heure de repos.
Dévoré, broyé, démembré.
Je suis perdue dans mon esprit, je cherche la terre et on m’annonce que ma tête est toujours dans la lune. Perdue elle aussi.
Je cherche le bonheur.
Je cherche le calme.
Je cherche le temps.
Je cherche le sommeil.
Je cherche je cherche je cherche.
Mais je ne me suis même pas encore trouvé.
Perdu dans ma dysthymie installé depuis bien trop longtemps. Mon corp se fait la malle. Plus rien ne roule et j’ai peur de ne pouvoir plus que rouler dans le futur.
Mes pensées tourbillonne, ma tête tourne, je vacille, je tombe.
Le silence enfin.
J’ai encore perdu. Mes yeux s’ouvrent mais tout recommence.
Encore.
Encore.
Encore.
`,preview:`Silence ! Taisez vous ! Je n’en peux plus ! Lundi, mardi, Mars, Avril, Mai, samedi, dimanche. Jamais mes pensées se taisent, jamais elles ne s’apaisent. Janvier, Février, mercredi,…`,minutes:1,words:154,cover:null},{id:`tic-tac`,title:`Tic Tac`,type:`text`,content:`Tic tac clique avec tact\r
Tes tocs qui s'éclatent\r
Tiques dans leurs actes\r
T'étiquetent avec hâte`,preview:`Tic tac clique avec tact Tes tocs qui s'éclatent Tiques dans leurs actes T'étiquetent avec hâte`,minutes:1,words:16,cover:null}]};function me(){return{async:!1,breaks:!1,extensions:null,gfm:!0,hooks:null,pedantic:!1,renderer:null,silent:!1,tokenizer:null,walkTokens:null}}var O=me();function he(e){O=e}var k={exec:()=>null};function A(e){let t=[];return n=>{let r=Math.max(0,Math.min(3,n-1)),i=t[r];return i||(i=e(r),t[r]=i),i}}function j(e,t=``){let n=typeof e==`string`?e:e.source,r={replace:(e,t)=>{let i=typeof t==`string`?t:t.source;return i=i.replace(M.caret,`$1`),n=n.replace(e,i),r},getRegex:()=>new RegExp(n,t)};return r}var ge=((e=``)=>{try{return!!RegExp(`(?<=1)(?<!1)`+e)}catch{return!1}})(),M={codeRemoveIndent:/^(?: {0,3}\t| {1,4})/gm,listInterruptsParagraph:/^ {0,3}(?:[*+-]|1[.)])[ \t]+[^ \t\n]/,outputLinkReplace:/\\([\[\]])/g,indentCodeCompensation:/^(\s+)(?:```)/,beginningSpace:/^\s+/,endingHash:/#$/,startingSpaceChar:/^ /,endingSpaceChar:/ $/,endingSpaceTabChar:/[ \t]$/,nonSpaceChar:/[^ ]/,newLineCharGlobal:/\n/g,tabCharGlobal:/\t/g,leadingSpaceTab:/^[ \t]+/,multipleSpaceGlobal:/\s+/g,blankLine:/^[ \t]*$/,doubleBlankLine:/\n[ \t]*\n[ \t]*$/,blockquoteStart:/^ {0,3}>/,blockquoteSetextReplace:/\n {0,3}((?:=+|-+)[ \t]*)(?=\n|$)/g,blockquoteSetextReplace2:/^ {0,3}>[ \t]?/gm,blockquoteMarkerWhitespace:/^( {0,3}>)([ \t]+)/gm,listReplaceNesting:/^ {1,4}(?=( {4})*[^ ])/g,listIsTask:/^\[[ xX]\][ \t]+\S/,listReplaceTask:/^\[[ xX]\][ \t]+/,listTaskCheckbox:/\[[ xX]\]/,anyLine:/\n.*\n/,hrefBrackets:/^<(.*)>$/,tableDelimiter:/[:|]/,tableAlignChars:/^\||\| *$/g,tableRowBlankLine:/\n[ \t]*$/,tableAlignRight:/^ *-+: *$/,tableAlignCenter:/^ *:-+: *$/,tableAlignLeft:/^ *:-+ *$/,startATag:/^<a /i,endATag:/^<\/a>/i,startPreScriptTag:/^<(pre|code|kbd|script)(\s|>)/i,endPreScriptTag:/^<\/(pre|code|kbd|script)(\s|>)/i,startAngleBracket:/^</,endAngleBracket:/>$/,pedanticHrefTitle:/^([^'"]*[^\s])\s+(['"])(.*)\2/,unicodeAlphaNumeric:/[\p{L}\p{N}]/u,numericCharacterReference:/&#(?:(\d{1,7})|[Xx]([A-Fa-f0-9]{1,6}));/,numericCharacterReferenceOrAmpersand:/&#(?:(\d{1,7})|[Xx]([A-Fa-f0-9]{1,6}));|&(?!(#\d{1,7}|#[Xx][a-fA-F0-9]{1,6}|\w+);)/g,escapeTest:/[&<>"']/,escapeReplace:/[&<>"']/g,escapeTestNoEncode:/[<>"']|&(?!(#\d{1,7}|#[Xx][a-fA-F0-9]{1,6}|\w+);)/,escapeReplaceNoEncode:/[<>"']|&(?!(#\d{1,7}|#[Xx][a-fA-F0-9]{1,6}|\w+);)/g,caret:/(^|[^\[])\^/g,percentDecode:/%25/g,findPipe:/\|/g,splitPipe:/ \|/,slashPipe:/\\\|/g,carriageReturn:/\r\n|\r/g,spaceLine:/^ +$/gm,notSpaceStart:/^\S*/,endingNewline:/\n$/,listItemRegex:e=>RegExp(`^( {0,3}${e})((?:[	 ][^\\n]*)?(?:\\n|$))`),nextBulletRegex:A(e=>RegExp(`^ {0,${e}}(?:[*+-]|\\d{1,9}[.)])((?:[ 	][^\\n]*)?(?:\\n|$))`)),hrRegex:A(e=>RegExp(`^ {0,${e}}((?:-[ 	]*){3,}|(?:_[ 	]*){3,}|(?:\\*[ 	]*){3,})(?:\\n+|$)`)),fencesBeginRegex:A(e=>RegExp(`^ {0,${e}}(?:\`\`\`|~~~)`)),headingBeginRegex:A(e=>RegExp(`^ {0,${e}}#{1,6}(?:\\s|$)`)),pedanticHeadingBeginRegex:A(e=>RegExp(`^ {0,${e}}#`)),htmlBeginRegex:A(e=>RegExp(`^ {0,${e}}(?:</?(?:${P})(?: +|$|/?>)|<(?:(?:script|pre|style|textarea)(?:[\\s>]|$)|!--)|<\\?|<![A-Za-z]|<!\\[CDATA\\[)`,`i`)),blockquoteBeginRegex:A(e=>RegExp(`^ {0,${e}}>`)),nestedContainerMarkers:/^(?: {0,3}(?:(?:[*+-]|\d{1,9}[.)])[ \t]+|>[ \t]?))+/},_e=/^(?:[ \t]*(?:\n|$))+/,ve=/^((?: {4}| {0,3}\t)[^\n]+(?:\n(?:[ \t]*(?:\n|$))*)?)+/,ye=/^ {0,3}(`{3,}(?=[^`\n]*(?:\n|$))|~{3,})([^\n]*)(?:\n|$)(?:|([\s\S]*?)(?:\n|$))(?: {0,3}(?:(?=`)\1`*|(?=~)\1~*) *(?=\n|$)|$)/,N=/^ {0,3}((?:-[\t ]*){3,}|(?:_[ \t]*){3,}|(?:\*[ \t]*){3,})(?:\n+|$)/,be=/^ {0,3}(#{1,6})(?=\s|$)(.*)(?:\n+|$)/,xe=/ {0,3}(?:[*+-]|\d{1,9}[.)])/,Se=/^(?!bull |blockCode|fences|blockquote|heading|html|table)((?:.|\n(?!\s*?\n|bull |fences|blockquote|heading|hr|html|table))+?)\n {0,3}(=+|-+)[ \t]*(?:\n+|$)/,Ce=j(Se).replace(/bull/g,xe).replace(/blockCode/g,/(?: {4}| {0,3}\t)/).replace(/fences/g,/ {0,3}(?:`{3,}|~{3,})/).replace(/blockquote/g,/ {0,3}>/).replace(/heading/g,/ {0,3}#{1,6}(?:\s|$)/).replace(/hr/g,/ {0,3}(?:(?:-[\t ]*){3,}|(?:_[ \t]*){3,}|(?:\*[ \t]*){3,})(?:\n+|$)/).replace(/html/g,/ {0,3}<[^\n>]+>\n/).replace(/\|table/g,``).getRegex(),we=j(Se).replace(/bull/g,xe).replace(/blockCode/g,/(?: {4}| {0,3}\t)/).replace(/fences/g,/ {0,3}(?:`{3,}|~{3,})/).replace(/blockquote/g,/ {0,3}>/).replace(/heading/g,/ {0,3}#{1,6}(?:\s|$)/).replace(/hr/g,/ {0,3}(?:(?:-[\t ]*){3,}|(?:_[ \t]*){3,}|(?:\*[ \t]*){3,})(?:\n+|$)/).replace(/html/g,/ {0,3}<[^\n>]+>\n/).replace(/table/g,/ {0,3}\|?(?:[:\- ]*\|)+[\:\- ]*\n/).getRegex(),Te=/^([^\n]+(?:\n(?!hr|heading|lheading|blockquote|fences|list|html|table|[ \t]+\n)[^\n]+)*)/,Ee=/^[^\n]+/,De=/(?!\s*\])(?:\\[\s\S]|[^\[\]\\\n]|\n(?![ \t]*\n))+/,Oe=j(/^ {0,3}\[(label)\]: *(?:\n[ \t]*)?([^<\s][^\s]*|<.*?>)(?:(?: +(?:\n[ \t]*)?| *\n[ \t]*)(title))? *(?:\n+|$)/).replace(`label`,De).replace(`title`,/(?:"(?:\\[\s\S]|[^"\\])*"|'(?:\\[\s\S]|[^'\\\n]|\n(?!\n))*'|\((?:\\[\s\S]|[^()\\])*\))/).getRegex(),ke=j(/^(bull)([ \t][^\n]*?)?(?:\n|$)/).replace(/bull/g,xe).getRegex(),P=`address|article|aside|base|basefont|blockquote|body|caption|center|col|colgroup|dd|details|dialog|dir|div|dl|dt|fieldset|figcaption|figure|footer|form|frame|frameset|h[1-6]|head|header|hr|html|iframe|legend|li|link|main|menu|menuitem|meta|nav|noframes|ol|optgroup|option|p|param|search|section|summary|table|tbody|td|tfoot|th|thead|title|tr|track|ul`,Ae=/<!--(?:-?>|[\s\S]*?(?:-->|$))/,je=j(`^ {0,3}(?:<(script|pre|style|textarea)[\\s>][\\s\\S]*?(?:</\\1>[^\\n]*\\n*|$)|comment[^\\n]*(\\n+|$)|<\\?[\\s\\S]*?(?:\\?>[^\\n]*\\n*|$)|<![A-Z][\\s\\S]*?(?:>[^\\n]*\\n*|$)|<!\\[CDATA\\[[\\s\\S]*?(?:\\]\\]>[^\\n]*\\n*|$)|</?(tag)(?:[ \\t]+|\\n|/?>|$)[\\s\\S]*?(?:(?:\\n[ 	]*)+\\n|$)|<(?!(?:script|pre|style|textarea)(?![a-z0-9-]))([a-z][a-z0-9-]*)(?:attribute)*? */?>(?=[ \\t]*(?:\\n|$))[\\s\\S]*?(?:(?:\\n[ 	]*)+\\n|$)|</[a-z][a-z0-9-]*\\s*>(?=[ \\t]*(?:\\n|$))[\\s\\S]*?(?:(?:\\n[ 	]*)+\\n|$))`,`i`).replace(`comment`,Ae).replace(`tag`,P).replace(`attribute`,/ +[a-zA-Z:_][\w.:-]*(?: *= *"[^"\n]*"| *= *'[^'\n]*'| *= *[^\s"'=<>`]+)?/).getRegex(),Me=e=>j(Te).replace(`hr`,N).replace(`heading`,` {0,3}#{1,6}(?:\\s|$)`).replace(`|lheading`,``).replace(`|table`,``).replace(`blockquote`,` {0,3}>`).replace(`fences`," {0,3}(?:`{3,}(?=[^`\\n]*(?:\\n|$))|~~~)[^\\n]*(?:\\n|$)").replace(`list`,e).replace(`html`,` {0,3}(?:</?(?:tag)(?: +|\\n|/?>)|<(?:(?:script|pre|style|textarea)(?:[\\s>]|$)|!--)|<\\?|<![A-Za-z]|<!\\[CDATA\\[)`).replace(`tag`,P).getRegex(),Ne=Me(/ {0,3}(?:[*+-]|1[.)])[ \t]+[^ \t\n]/),Pe=Me(/ {0,3}(?:[*+-]|\d{1,9}[.)])(?:[ \t]|\n|$)/),Fe={blockquote:j(/^( {0,3}> ?(?:(?![ \t]*(?:\n|$))(paragraph)|[^\n]*)(?:\n|$))+/).replace(`paragraph`,Pe).getRegex(),code:ve,def:Oe,fences:ye,heading:be,hr:N,html:je,lheading:Ce,list:ke,newline:_e,paragraph:Ne,table:k,text:Ee},Ie=j(`^ *([^\\n ].*)\\n {0,3}((?:\\| *)?:?-+:? *(?:\\| *:?-+:? *)*(?:\\| *)?)(?:\\n((?:(?! *\\n|hr|heading|blockquote|code|fences|list|html).*(?:\\n|$))*)\\n*|$)`).replace(`hr`,N).replace(`heading`,` {0,3}#{1,6}(?:\\s|$)`).replace(`blockquote`,` {0,3}>`).replace(`code`,`(?: {4}| {0,3}	)[^\\n]`).replace(`fences`," {0,3}(?:`{3,}(?=[^`\\n]*(?:\\n|$))|~~~)[^\\n]*(?:\\n|$)").replace(`list`,` {0,3}(?:[*+-]|1[.)])[ \\t]`).replace(`html`,` {0,3}(?:</?(?:tag)(?: +|\\n|/?>)|<(?:(?:script|pre|style|textarea)(?:[\\s>]|$)|!--)|<\\?|<![A-Za-z]|<!\\[CDATA\\[)`).replace(`tag`,P).getRegex(),Le={...Fe,lheading:we,table:Ie,paragraph:j(Te).replace(`hr`,N).replace(`heading`,` {0,3}#{1,6}(?:\\s|$)`).replace(`|lheading`,``).replace(`table`,Ie).replace(`blockquote`,` {0,3}>`).replace(`fences`," {0,3}(?:`{3,}(?=[^`\\n]*(?:\\n|$))|~~~)[^\\n]*(?:\\n|$)").replace(`list`,` {0,3}(?:[*+-]|1[.)])[ \\t]+[^ \\t\\n]`).replace(`html`,` {0,3}(?:</?(?:tag)(?: +|\\n|/?>)|<(?:(?:script|pre|style|textarea)(?:[\\s>]|$)|!--)|<\\?|<![A-Za-z]|<!\\[CDATA\\[)`).replace(`tag`,P).getRegex()},Re={...Fe,html:j(`^ *(?:comment(?: *\\n|\\s*$)|<(tag)[\\s\\S]+?</\\1>(?: *\\n{2,}|\\s*$)|<tag(?:"[^"]*"|'[^']*'|\\s[^'"/>\\s]*)*?/?>(?: *\\n{2,}|\\s*$))`).replace(`comment`,Ae).replace(/tag/g,`(?!(?:a|em|strong|small|s|cite|q|dfn|abbr|data|time|code|var|samp|kbd|sub|sup|i|b|u|mark|ruby|rt|rp|bdi|bdo|span|br|wbr|ins|del|img)\\b)\\w+(?!:|[^\\w\\s@]*@)\\b`).getRegex(),def:/^ *\[([^\]]+)\]: *<?([^\s>]+)>?(?: +(["(][^\n]+[")]))? *(?:\n+|$)/,heading:/^(#{1,6})(.*)(?:\n+|$)/,fences:k,lheading:/^(.+?)\n {0,3}(=+|-+) *(?:\n+|$)/,paragraph:j(Te).replace(`hr`,N).replace(`heading`,` *#{1,6} *[^
]`).replace(`lheading`,Ce).replace(`|table`,``).replace(`blockquote`,` {0,3}>`).replace(`|fences`,``).replace(`|list`,``).replace(`|html`,``).replace(`|tag`,``).getRegex()},ze=/^\\([!"#$%&'()*+,\-./:;<=>?@\[\]\\^_`{|}~])/,Be=/^(`+)([^`]|[^`][\s\S]*?[^`])\1(?!`)/,Ve=/^( {2,}|\\)\n(?!\s*$)[ \t]*/,He=/^(`+|[^`])(?:(?= {2,}\n)|[\s\S]*?(?:(?=[\\<!\[`*_]|\b_|$)|[^ ](?= {2,}\n)))/,F=/[\p{P}\p{S}]/u,I=/[\s\p{P}\p{S}]/u,L=/[^\s\p{P}\p{S}]/u,Ue=j(/^((?![*_])punctSpace)/,`u`).replace(/punctSpace/g,I).getRegex(),We=/[\p{Pi}\p{Ps}"']/u,Ge=/(?!~)[\p{P}\p{S}]/u,Ke=/(?!~)[\s\p{P}\p{S}]/u,qe=/(?:[^\s\p{P}\p{S}]|~)/u,Je=j(/link|precode-code|html/,`g`).replace(`link`,/\[(?:[^\[\]`]|(?<a>`+)[^`]+\k<a>(?!`))*?\]\((?:\\[\s\S]|[^\\\(\)]|\((?:\\[\s\S]|[^\\\(\)])*\))*\)/).replace(`precode-`,ge?"(?<!`)()":"(^^|[^`])").replace(`code`,/(?<b>`+)[^`]+\k<b>(?!`)/).replace(`html`,/<(?! )[^<>]*?>/).getRegex(),Ye=/^(?:\*+(?:((?!\*)punct)|([^\s*]))?)|^_+(?:((?!_)punct)|([^\s_]))?/,Xe=j(Ye,`u`).replace(/punct/g,F).getRegex(),Ze=j(Ye,`u`).replace(/punct/g,Ge).getRegex(),Qe=j(/^(?:\*+(?:((?!\*)(?!openQuote)punct)|([^\s*]))?)|^_+(?:((?!_)(?!openQuote)punct)|([^\s_]))?/,`u`).replace(/openQuote/g,We).replace(/punct/g,F).getRegex(),$e=`^[^_*]*?__[^_*]*?\\*[^_*]*?(?=__)|[^*]+(?=[^*])|(?!\\*)punct(\\*+)(?=[\\s]|$)|notPunctSpace(\\*+)(?!\\*)(?=punctSpace|$)|(?!\\*)punctSpace(\\*+)(?=notPunctSpace)|[\\s](\\*+)(?!\\*)(?=punct)|(?!\\*)punct(\\*+)(?!\\*)(?=punct)|notPunctSpace(\\*+)(?=notPunctSpace)`,et=j($e,`gu`).replace(/notPunctSpace/g,L).replace(/punctSpace/g,I).replace(/punct/g,F).getRegex(),tt=j($e,`gu`).replace(/notPunctSpace/g,qe).replace(/punctSpace/g,Ke).replace(/punct/g,Ge).getRegex(),nt=j(`^[^_*]*?__[^_*]*?\\*[^_*]*?(?=__)|[^*]+(?=[^*])|(?!\\*)punct(\\*+)(?=[\\s]|$)|notPunctSpace(\\*+)(?!\\*)(?=punctSpace|$)|(?!\\*)[\\s](\\*+)(?=notPunctSpace)|[\\s](\\*+)(?!\\*)(?=punct)|(?!\\*)punct(\\*+)(?!\\*)(?=punct)|(?:(?!\\*)punct|notPunctSpace)(\\*+)(?!\\*)(?=notPunctSpace)`,`gu`).replace(/notPunctSpace/g,L).replace(/punctSpace/g,I).replace(/punct/g,F).getRegex(),rt=j(`^[^_*]*?\\*\\*[^_*]*?_[^_*]*?(?=\\*\\*)|[^_]+(?=[^_])|(?!_)punct(_+)(?=[\\s]|$)|notPunctSpace(_+)(?!_)(?=punctSpace|$)|(?!_)punctSpace(_+)(?=notPunctSpace)|[\\s](_+)(?!_)(?=punct)|(?!_)punct(_+)(?!_)(?=punct)`,`gu`).replace(/notPunctSpace/g,L).replace(/punctSpace/g,I).replace(/punct/g,F).getRegex(),it=j(`^[^_*]*?\\*\\*[^_*]*?_[^_*]*?(?=\\*\\*)|[^_]+(?=[^_])|(?!_)punct(_+)(?=[\\s]|$)|notPunctSpace(_+)(?!_)(?=punctSpace|$)|(?!_)[\\s](_+)(?=notPunctSpace)|[\\s](_+)(?!_)(?=punct)|(?!_)punct(_+)(?!_)(?=punct)|(?:(?!_)punct|notPunctSpace)(_+)(?!_)(?=notPunctSpace)`,`gu`).replace(/notPunctSpace/g,L).replace(/punctSpace/g,I).replace(/punct/g,F).getRegex(),at=j(/^~~?(?:((?!~)punct)|[^\s~])/,`u`).replace(/punct/g,F).getRegex(),ot=j(`^[^~]+(?=[^~])|(?!~)punct(~~?)(?=[\\s]|$)|notPunctSpace(~~?)(?!~)(?=punctSpace|$)|(?!~)punctSpace(~~?)(?=notPunctSpace)|[\\s](~~?)(?!~)(?=punct)|(?!~)punct(~~?)(?!~)(?=punct)|notPunctSpace(~~?)(?=notPunctSpace)`,`gu`).replace(/notPunctSpace/g,L).replace(/punctSpace/g,I).replace(/punct/g,F).getRegex(),st=j(/\\(punct)/,`gu`).replace(/punct/g,F).getRegex(),ct=j(/(`+)(?:[^`]|[^`][\s\S]*?[^`])\1(?!`)|`+|\\(punct)/,`gu`).replace(/punct/g,F).getRegex(),lt=j(/^<(scheme:[^\s\x00-\x1f<>]*|email)>/).replace(`scheme`,/[a-zA-Z][a-zA-Z0-9+.-]{1,31}/).replace(`email`,/[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+(@)[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)+(?![-_])/).getRegex(),ut=j(Ae).replace(`(?:-->|$)`,`-->`).getRegex(),dt=j(`^comment|^</[a-zA-Z][a-zA-Z0-9-]*\\s*>|^<[a-zA-Z][a-zA-Z0-9-]*(?:attribute)*?\\s*/?>|^<\\?[\\s\\S]*?\\?>|^<![a-zA-Z]+\\s[\\s\\S]*?>|^<!\\[CDATA\\[[\\s\\S]*?\\]\\]>`).replace(`comment`,ut).replace(`attribute`,/\s+[a-zA-Z:_][\w.:-]*(?:\s*=\s*"[^"]*"|\s*=\s*'[^']*'|\s*=\s*[^\s"'=<>`]+)?/).getRegex(),ft=/\[(?:\\[\s\S]|[^\[\]\\])*\]/,R=j(/(?:\[(?:brackets|\\[\s\S]|[^\[\]\\])*\]|\\[\s\S]|`+(?!`)[^`]*?`+(?!`)|``+(?=\])|[^\[\]\\`])*?/).replace(`brackets`,ft).getRegex(),pt=j(/^!?\[(label)\]\([ \t\n]*(href)(?:(?:[ \t]+(?:\n[ \t]*)?|\n[ \t]*)(title))?[ \t\n]*\)/).replace(`label`,R).replace(`href`,/<(?:\\.|[^\n<>\\])+>|[^ \t\n\x00-\x1f]+|(?=\))/).replace(`title`,/"(?:\\[\s\S]|[^"\\])*"|'(?:\\[\s\S]|[^'\\])*'|\((?:\\[\s\S]|[^)\\])*\)/).getRegex(),mt=j(/^!?\[(label)\]\[(ref)\]/).replace(`label`,R).replace(`ref`,De).getRegex(),ht=j(/^!?\[(ref)\](?:\[\])?/).replace(`ref`,De).getRegex(),gt=/(?!\s*\])(?:\\[\s\S]|[^\[\]\\]){1,999}/,_t=j(/(?:[^\[\]\\`]*(?:\[(?:brackets|\\[\s\S]|[^\[\]\\])*\]|\\[\s\S]|`+(?!`)[^`]*?`+(?!`)|``+(?=\]))){0,999}?[^\[\]\\`]*?/).replace(`brackets`,ft).getRegex(),vt=j(`reflink|nolink(?!\\()`,`g`).replace(`reflink`,j(/^!?\[(label)\]\[(ref)\]/).replace(`label`,_t).replace(`ref`,gt).getRegex()).replace(`nolink`,j(/^!?\[(ref)\](?:\[\])?/).replace(`ref`,gt).getRegex()).getRegex(),yt=/[hH][tT][tT][pP][sS]?|[fF][tT][pP]/,bt=j(/(?:mailto:email|xmpp:email(?:\/[A-Za-z0-9@.]+)?)/).replace(/email/g,/[A-Za-z0-9._+-]+@[a-zA-Z0-9-_]+(?:\.[a-zA-Z0-9-_]*[a-zA-Z0-9])+(?![\w-])/).getRegex(),xt={_backpedal:k,anyPunctuation:st,anyPunctuationOutsideCode:ct,autolink:lt,blockSkip:Je,br:Ve,code:Be,del:k,delLDelim:k,delRDelim:k,emStrongLDelim:Xe,emStrongRDelimAst:et,emStrongRDelimUnd:rt,escape:ze,link:pt,nolink:ht,punctuation:Ue,reflink:mt,reflinkSearch:vt,tag:dt,text:He,url:k},St={...xt,emStrongLDelim:Qe,emStrongRDelimAst:nt,emStrongRDelimUnd:it,link:j(/^!?\[(label)\]\((.*?)\)/).replace(`label`,R).getRegex(),reflink:j(/^!?\[(label)\]\s*\[([^\]]*)\]/).replace(`label`,R).getRegex()},Ct={...xt,emStrongRDelimAst:tt,emStrongLDelim:Ze,delLDelim:at,delRDelim:ot,url:j(/^emailProtocol|^((?:protocol):\/\/|www\.)(?:[a-zA-Z0-9\-]+\.?)+[^\s<]*|^email/).replace(`emailProtocol`,bt).replace(`protocol`,yt).replace(`email`,/[A-Za-z0-9._+-]+(@)[a-zA-Z0-9-_]+(?:\.[a-zA-Z0-9-_]*[a-zA-Z0-9])+(?![\w-])/).getRegex(),_backpedal:/(?:[^?!.,:;*_'"~()&]+|\([^)]*\)|&(?![a-zA-Z0-9]+;$)|[?!.,:;*_'"~)]+(?!$))+/,del:/^(~~?)(?=[^\s~])((?:\\[\s\S]|[^\\])*?(?:\\[\s\S]|[^\s~\\]))\1(?=[^~]|$)/,text:j(/^(?:[^a-zA-Z0-9](?=emailProtocol)|(`+|~+|[^`~])(?:(?=[`~])|(?= {2,}\n)|(?=[a-zA-Z0-9.!#$%&'*+\/=?_`{\|}~-]+@)|[\s\S]*?(?:(?=[\\<!\[`*~_]|\b_|protocol:\/\/|wwwStart|$)|[^ ](?= {2,}\n)|[^a-zA-Z0-9](?=emailProtocol)|[^a-zA-Z0-9.!#$%&'*+\/=?_`{\|}~-](?=[a-zA-Z0-9.!#$%&'*+\/=?_`{\|}~-]+@))))/).replace(`protocol`,yt).replace(/emailProtocol/g,/(?:mailto|xmpp):/).replace(`wwwStart`,ge?`(?<![^\\s*_~(])www\\.`:`www\\.`).getRegex()},wt={...Ct,br:j(Ve).replace(`{2,}`,`*`).getRegex(),text:j(Ct.text).replace(`\\b_`,`\\b_| {2,}\\n`).replace(/\{2,\}/g,`*`).getRegex()},z={normal:Fe,gfm:Le,pedantic:Re},B={normal:xt,gfm:Ct,breaks:wt,pedantic:St},Tt={"&":`&amp;`,"<":`&lt;`,">":`&gt;`,'"':`&quot;`,"'":`&#39;`},Et=e=>Tt[e];function V(e,t){if(t){if(M.escapeTest.test(e))return e.replace(M.escapeReplace,Et)}else if(M.escapeTestNoEncode.test(e))return e.replace(M.escapeReplaceNoEncode,Et);return e}function Dt(e){return M.numericCharacterReference.test(e)?e.replace(M.numericCharacterReferenceOrAmpersand,(e,t,n)=>{if(t===void 0&&n===void 0)return`&amp;`;let r=t===void 0?Number.parseInt(n,16):Number.parseInt(t,10);return r===0||r>1114111||r>=55296&&r<=57343?`�`:r===38?`&amp;`:String.fromCodePoint(r)}):e}function Ot(e){try{e=encodeURI(e).replace(M.percentDecode,`%`)}catch{return null}return e}function kt(e,t){let n=e.replace(M.findPipe,(e,t,n)=>{let r=!1,i=t;for(;--i>=0&&n[i]===`\\`;)r=!r;return r?`|`:` |`}).split(M.splitPipe),r=0;if(n[0].trim()||n.shift(),n.length>0&&!n.at(-1)?.trim()&&n.pop(),t){if(n.length>t)n.splice(t);else for(;n.length<t;)n.push(``)}for(;r<n.length;r++)n[r]=n[r].trim().replace(M.slashPipe,`|`);return n}function H(e,t,n){let r=e.length;if(r===0)return``;let i=0;for(;i<r;){let a=e.charAt(r-i-1);if(a===t&&!n)i++;else if(a!==t&&n)i++;else break}return e.slice(0,r-i)}function At(e){let t=e.split(`
`),n=t.length-1;for(;n>=0&&M.blankLine.test(t[n]);)n--;return t.length-n<=2?e:t.slice(0,n+1).join(`
`)}function U(e){return e.trim().replace(M.multipleSpaceGlobal,` `).toLowerCase().toUpperCase().toLowerCase()}function jt(e,t){if(e.indexOf(t[0])===-1&&e.indexOf(t[1])===-1)return-1;let n=0;for(let r=0;r<e.length;r++)if(e[r]===`\\`)r++;else if(e[r]===t[0])n++;else if(e[r]===t[1]&&(n--,n<0))return r;return n>0?-2:-1}var W=new WeakMap;function Mt(e){let t={"*":-1,_:-1},n=-1,r=e.length;for(let i=0;i<r;i++){let a=e[i];if(a!==`*`&&a!==`_`&&a!==`~`)continue;let o=i===0?`
`:e[i-1],s=i+1;for(;s<r&&e[s]===a;)s++;o!==` `&&o!==`	`&&o!==`
`&&o!==`\r`&&o!==`\f`&&(a===`~`?n=i:t[a]=i),i=s-1}return{maskedSrc:e,lastPossibleEmStrongCloserIndex:t,lastPossibleDelCloserIndex:n}}function Nt(e,t){let n=Mt(t),r=W.get(e);r?r.push(n):W.set(e,[n])}function Pt(e){let t=W.get(e);t&&(t.pop(),t.length===0&&W.delete(e))}function Ft(e,t,n){let r=W.get(e)?.at(-1);return r&&r.maskedSrc===t?r.lastPossibleEmStrongCloserIndex[n]:Mt(t).lastPossibleEmStrongCloserIndex[n]}function It(e,t){let n=W.get(e)?.at(-1);return n&&n.maskedSrc===t?n.lastPossibleDelCloserIndex:Mt(t).lastPossibleDelCloserIndex}function G(e,t=0){let n=t,r=``;for(let t of e)if(t===`	`){let e=4-n%4;r+=` `.repeat(e),n+=e}else r+=t,n++;return r}function Lt(e,t,n,r,i){let a=t.href,o=t.title||null,s=e[1].replace(i.other.outputLinkReplace,`$1`),c=e[0].charAt(0)===`!`,l=r.state.inLink,u=r.state.linkEmitted,d=r.state.inRawBlock;r.state.inLink=!0,r.state.linkEmitted=!1;let f=r.inlineTokens(s),p=r.state.linkEmitted;if(r.state.linkEmitted=u,r.state.inLink=l,!c){if(p){r.state.inRawBlock=d;return}r.state.linkEmitted=!0}return{type:c?`image`:`link`,raw:n,href:a,title:o,text:s,tokens:f}}function Rt(e,t,n){let r=e.match(n.other.indentCodeCompensation);if(r===null)return t;let i=r[1];return t.split(`
`).map(e=>{let t=e.match(n.other.beginningSpace);if(t===null)return e;let[r]=t;return e.slice(Math.min(r.length,i.length))}).join(`
`)}function zt(e,t,n,r){if(!t.includes(`<`))return!1;for(let i=0;i<t.length;i++){if(t[i]===`\\`){i++;continue}if(t[i]==="`"){let e=r.inline.code.exec(t.slice(i));if(e){i+=e[0].length-1;continue}}if(t[i]!==`<`)continue;let a=e.slice(n+i),o=r.inline.tag.exec(a)||r.inline.autolink.exec(a);if(o){if(o[0].length>t.length-i)return!0;i+=o[0].length-1}}return!1}var K=class{options;rules;lexer;constructor(e){this.options=e||O}space(e){let t=this.rules.block.newline.exec(e);if(t&&t[0].length>0)return{type:`space`,raw:t[0]}}code(e){let t=this.rules.block.code.exec(e);if(t){let e=this.options.pedantic?t[0]:At(t[0]);return{type:`code`,raw:e,codeBlockStyle:`indented`,text:e.replace(this.rules.other.codeRemoveIndent,``)}}}fences(e){let t=this.rules.block.fences.exec(e);if(t){let e=t[0],n=Rt(e,t[3]||``,this.rules);return{type:`code`,raw:e,lang:t[2]?t[2].trim().replace(this.rules.inline.anyPunctuation,`$1`):t[2],text:n}}}heading(e){let t=this.rules.block.heading.exec(e);if(t){let e=t[2].trim();if(this.rules.other.endingHash.test(e)){let t=H(e,`#`);(this.options.pedantic||!t||this.rules.other.endingSpaceTabChar.test(t))&&(e=t.trim())}return{type:`heading`,raw:H(t[0],`
`),depth:t[1].length,text:e,tokens:this.lexer.inline(e)}}}hr(e){let t=this.rules.block.hr.exec(e);if(t)return{type:`hr`,raw:H(t[0],`
`)}}blockquote(e){let t=this.rules.block.blockquote.exec(e);if(t){let e=H(t[0],`
`).split(`
`),n=``,r=``,i=[];for(;e.length>0;){let t=!1,a=[],o=0;for(;o<e.length;o++)if(this.rules.other.blockquoteStart.test(e[o]))a.push(e[o]),t=!0;else if(!t)a.push(e[o]);else break;e=e.slice(o);let s=a.join(`
`),c=s.replace(this.rules.other.blockquoteMarkerWhitespace,(e,t,n)=>t+G(n,t.length)).replace(this.rules.other.blockquoteSetextReplace,`
    $1`).replace(this.rules.other.blockquoteSetextReplace2,``);n=n?`${n}
${s}`:s,r=r?`${r}
${c}`:c;let l=this.lexer.state.top;if(this.lexer.state.top=!0,this.lexer.blockTokens(c,i,!0),this.lexer.state.top=l,e.length===0)break;let u=i.at(-1);if(u?.type===`code`||u?.type===`heading`||u?.type===`hr`||u?.type===`html`||u?.type===`table`)break;if(u?.type===`blockquote`){let t=u,a=e.join(`
`),o=t.raw+`
`+a.replace(this.rules.other.blockquoteSetextReplace2,``),s=this.blockquote(o);i[i.length-1]=s;let c=o.substring(s.raw.length).replace(/^\n/,``),l=c?c.split(`
`).length:0,d=l?e.slice(0,-l):e;if(d.length>0&&(n=`${n}
${d.join(`
`)}`),r=r.substring(0,r.length-t.text.length)+s.text,e=e.slice(d.length),e.length>0&&this.rules.other.blockquoteStart.test(e[0]))continue;break}if(u?.type===`list`){let t=u,a=t.raw+`
`+e.join(`
`),o=this.list(a);i[i.length-1]=o;let s=o.raw.length>t.raw.length?a.slice(t.raw.length+1,o.raw.length).split(`
`).length:0;if(s>0){let t=e.slice(0,s).join(`
`);n=`${n}
${t}`,r=`${r}
${t}`}e=e.slice(s)}}return{type:`blockquote`,raw:n,tokens:i,text:r}}}list(e){let t=this.rules.block.list.exec(e);if(t){if(!this.options.pedantic&&this.lexer.state.lastToken?.type===`text`&&!this.rules.other.listInterruptsParagraph.test(e))return;let n=e,r=()=>n.length-e.length,i=t[1].trim(),a=i.length>1,o={type:`list`,raw:``,ordered:a,start:a?+i.slice(0,-1):``,loose:!1,items:[]};i=a?`\\d{1,9}\\${i.slice(-1)}`:`\\${i}`,this.options.pedantic&&(i=a?i:`[*+-]`);let s=this.rules.other.listItemRegex(i),c=!1;for(;e;){let i=!1,a=``;if(!(t=s.exec(e))||this.rules.block.hr.test(e))break;let l=r();e=e.substring(t[0].length);let u=t[2].split(`
`,1)[0],d=t[1].length,f=this.options.pedantic?G(u,d):u.replace(this.rules.other.leadingSpaceTab,e=>G(e,d)),p=e.split(`
`,1)[0],m=!f.trim(),h=0;if(this.options.pedantic?(h=2,a=f.trimStart()):m?h=d+1:(h=f.search(this.rules.other.nonSpaceChar),h=h>4?1:h,a=f.slice(h),h+=d),m&&this.rules.other.blankLine.test(p)&&(e=e.substring(p.length+1),i=!0),!i){let t=this.rules.other.nextBulletRegex(h),n=this.rules.other.hrRegex(h),r=this.rules.other.fencesBeginRegex(h),i=this.options.pedantic?this.rules.other.pedanticHeadingBeginRegex(h):this.rules.other.headingBeginRegex(h),o=this.rules.other.htmlBeginRegex(h),s=this.rules.other.blockquoteBeginRegex(h),c=!1;for(;e;){let l=e.split(`
`,1)[0],u;if(p=l,this.options.pedantic?(p=p.replace(this.rules.other.listReplaceNesting,`  `),u=p):u=p.replace(this.rules.other.leadingSpaceTab,e=>G(e)),r.test(p)||i.test(p)||o.test(p)||s.test(p)||t.test(p)||n.test(p))break;if(u.search(this.rules.other.nonSpaceChar)>=h||!p.trim())a+=`
`+u.slice(h),c=!1;else{if(m||f.replace(this.rules.other.tabCharGlobal,`    `).search(this.rules.other.nonSpaceChar)>=4||r.test(f)||i.test(f)||o.test(f)||n.test(f))break;if(!this.options.pedantic&&!c){let e=f.replace(this.rules.other.nestedContainerMarkers,``);if(this.rules.block.fences.test(e)||this.rules.block.heading.test(e)||this.rules.block.hr.test(e))break}let e=!this.options.pedantic&&/^ {0,3}(?:=+|-+) *$/.test(p)&&this.rules.block.lheading.test(`${f}
${p}`)?`    ${u.replace(/^ {0,3}/,``)}`:p;a+=`
`+e,c=!0}m=!p.trim(),e=e.substring(l.length+1),f=u.slice(h)}}let g=n.slice(l,r());o.loose||(c?o.loose=!0:this.rules.other.doubleBlankLine.test(g)&&(c=!0)),o.items.push({type:`list_item`,raw:g,task:!!this.options.gfm&&this.rules.other.listIsTask.test(a),loose:!1,text:a,tokens:[]})}let l=o.items.at(-1);if(l)l.raw=l.raw.trimEnd(),l.text=l.text.trimEnd();else return;o.raw=n.slice(0,r()).trimEnd();for(let e of o.items)if(this.lexer.state.top=!1,e.tokens=this.lexer.blockTokens(e.text,[]),!o.loose){let t=e.tokens.filter(e=>e.type===`space`);o.loose=t.length>0&&t.some(e=>this.rules.other.anyLine.test(e.raw))}for(let e of o.items){let t=e.tokens[0];if(e.task&&(t?.type===`text`||t?.type===`paragraph`)){e.text=e.text.replace(this.rules.other.listReplaceTask,``),t.raw=t.raw.replace(this.rules.other.listReplaceTask,``),t.text=t.text.replace(this.rules.other.listReplaceTask,``);for(let e=this.lexer.inlineQueue.length-1;e>=0;e--)if(this.rules.other.listIsTask.test(this.lexer.inlineQueue[e].src)){this.lexer.inlineQueue[e].src=this.lexer.inlineQueue[e].src.replace(this.rules.other.listReplaceTask,``);break}let n=this.rules.other.listTaskCheckbox.exec(e.raw);if(n){let t={type:`checkbox`,raw:n[0]+` `,checked:n[0]!==`[ ]`};e.checked=t.checked,o.loose?e.tokens[0]&&[`paragraph`,`text`].includes(e.tokens[0].type)&&`tokens`in e.tokens[0]&&e.tokens[0].tokens?(e.tokens[0].raw=t.raw+e.tokens[0].raw,e.tokens[0].text=t.raw+e.tokens[0].text,e.tokens[0].tokens.unshift(t)):e.tokens.unshift({type:`paragraph`,raw:t.raw,text:t.raw,tokens:[t]}):e.tokens.unshift(t)}}else e.task&&=!1}if(o.loose)for(let e of o.items){e.loose=!0;for(let t of e.tokens)t.type===`text`&&(t.type=`paragraph`)}return o}}html(e){let t=this.rules.block.html.exec(e);if(t){let e=At(t[0]);return{type:`html`,block:!0,raw:e,pre:t[1]===`pre`||t[1]===`script`||t[1]===`style`,text:e}}}def(e){let t=this.rules.block.def.exec(e);if(t){if(!this.rules.other.startAngleBracket.test(t[2])&&jt(t[2],`()`)!==-1)return;let e=U(t[1]),n=t[2]?t[2].replace(this.rules.other.hrefBrackets,`$1`).replace(this.rules.inline.anyPunctuation,`$1`):``,r=t[3]?t[3].substring(1,t[3].length-1).replace(this.rules.inline.anyPunctuation,`$1`):t[3];return{type:`def`,tag:e,raw:H(t[0],`
`),href:n,title:r}}}table(e){let t=this.rules.block.table.exec(e);if(!t||!this.rules.other.tableDelimiter.test(t[2]))return;let n=kt(t[1]),r=t[2].replace(this.rules.other.tableAlignChars,``).split(`|`),i=t[3]?.trim()?t[3].replace(this.rules.other.tableRowBlankLine,``).split(`
`):[],a={type:`table`,raw:H(t[0],`
`),header:[],align:[],rows:[]};if(n.length===r.length){for(let e of r)this.rules.other.tableAlignRight.test(e)?a.align.push(`right`):this.rules.other.tableAlignCenter.test(e)?a.align.push(`center`):this.rules.other.tableAlignLeft.test(e)?a.align.push(`left`):a.align.push(null);for(let e=0;e<n.length;e++)a.header.push({text:n[e],tokens:this.lexer.inline(n[e]),header:!0,align:a.align[e]});for(let e of i)a.rows.push(kt(e,a.header.length).map((e,t)=>({text:e,tokens:this.lexer.inline(e),header:!1,align:a.align[t]})));return a}}lheading(e){let t=this.rules.block.lheading.exec(e);if(t){let e=t[1].trim();return{type:`heading`,raw:H(t[0],`
`),depth:t[2].charAt(0)===`=`?1:2,text:e,tokens:this.lexer.inline(e)}}}paragraph(e){let t=this.rules.block.paragraph.exec(e);if(t){let e=t[1].charAt(t[1].length-1)===`
`?t[1].slice(0,-1):t[1];return{type:`paragraph`,raw:t[0],text:e,tokens:this.lexer.inline(e)}}}text(e){let t=this.rules.block.text.exec(e);if(t)return{type:`text`,raw:t[0],text:t[0],tokens:this.lexer.inline(t[0])}}escape(e){let t=this.rules.inline.escape.exec(e);if(t)return{type:`escape`,raw:t[0],text:t[1]}}tag(e){let t=this.rules.inline.tag.exec(e);if(t)return!this.lexer.state.inLink&&this.rules.other.startATag.test(t[0])?this.lexer.state.inLink=!0:this.lexer.state.inLink&&this.rules.other.endATag.test(t[0])&&(this.lexer.state.inLink=!1),!this.lexer.state.inRawBlock&&this.rules.other.startPreScriptTag.test(t[0])?this.lexer.state.inRawBlock=!0:this.lexer.state.inRawBlock&&this.rules.other.endPreScriptTag.test(t[0])&&(this.lexer.state.inRawBlock=!1),{type:`html`,raw:t[0],inLink:this.lexer.state.inLink,inRawBlock:this.lexer.state.inRawBlock,block:!1,text:t[0]}}link(e){if(this.lexer.state.linkParenPossible===!1)return;let t=this.rules.inline.link.exec(e);if(t){let n=t[0].charAt(0)===`!`?2:1;if(!this.options.pedantic&&zt(e,t[1],n,this.rules))return;let r=t[2].trim();if(!this.options.pedantic&&this.rules.other.startAngleBracket.test(r)){if(!this.rules.other.endAngleBracket.test(r))return;let e=H(r.slice(0,-1),`\\`);if((r.length-e.length)%2==0)return}else{let e=jt(t[2],`()`);if(e===-2)return;if(e>-1){let n=(t[0].indexOf(`!`)===0?5:4)+t[1].length+e;t[2]=t[2].substring(0,e),t[0]=t[0].substring(0,n).trim(),t[3]=``}}let i=H(t[0].slice(0,-1),`\\`);if((t[0].length-i.length)%2==0)return;let a=t[2],o=``;if(this.options.pedantic){let e=this.rules.other.pedanticHrefTitle.exec(a);e&&(a=e[1],o=e[3])}else o=t[3]?t[3].slice(1,-1):``;return a=a.trim(),this.rules.other.startAngleBracket.test(a)&&(a=this.options.pedantic&&!this.rules.other.endAngleBracket.test(r)?a.slice(1):a.slice(1,-1)),Lt(t,{href:a&&a.replace(this.rules.inline.anyPunctuation,`$1`),title:o&&o.replace(this.rules.inline.anyPunctuation,`$1`)},t[0],this.lexer,this.rules)}}reflink(e,t){let n;if((n=this.rules.inline.reflink.exec(e))||(n=this.rules.inline.nolink.exec(e))){let r=n[0].charAt(0)===`!`?2:1;if(!this.options.pedantic&&zt(e,n[1],r,this.rules))return;let i=t[U(n[2]||n[1])];if(!i){let e=n[0].charAt(0);return{type:`text`,raw:e,text:e}}return Lt(n,i,n[0],this.lexer,this.rules)}}emStrong(e,t,n=``){let r=this.rules.inline.emStrongLDelim.exec(e);if(!r||!r[1]&&!r[2]&&!r[3]&&!r[4])return;let i=r[0][0],a=n===i,o=t.length-e.length,s=o;for(;!this.options.pedantic&&s>0&&t[s-1]===i;)s--;let c=[...t.slice(Math.max(0,s-2),s)].at(-1)??``,l=c===`*`||c===`_`||!!this.rules.inline.punctuation.exec(c);s<o&&(n=c);let u=s<o?l:n===`*`||n===`_`||!!this.rules.inline.punctuation.exec(n);if(r[4]&&n.match(this.rules.other.unicodeAlphaNumeric))return;let d=r[1]||r[3]||``;if(!d||!n||u){let n=[...r[0]].length-1,u,f,p=n,m=0,h=o-s+n,g=!this.options.pedantic&&!!c.trim()&&(!!d||i===`*`&&!l);if(i!==`*`&&i!==`_`)return;let _=i===`*`?this.rules.inline.emStrongRDelimAst:this.rules.inline.emStrongRDelimUnd,v=Ft(this,t,i),y=t.length-e.length+n;if(v<y)return;t=t.slice(-1*e.length+n);let b=v-y;for(_.lastIndex=0;(r=_.exec(t))!==null&&!(r.index>b);){if(u=r[1]||r[2]||r[3]||r[4]||r[5]||r[6],!u)continue;if(f=[...u].length,r[3]||r[4]){p+=f;continue}if(r[5]||r[6]||g){if(a&&(r[5]||r[6]))break;if(h%3&&!((h+f)%3)){m+=f;continue}}if(p-=f,p>0)continue;f=Math.min(f,f+p+m);let t=[...r[0]][0].length,i=e.slice(0,n+r.index+t+f);if(Math.min(n,f)%2){let e=i.slice(1,-1);return{type:`em`,raw:i,text:e,tokens:this.lexer.inlineTokens(e)}}let o=i.slice(2,-2);return{type:`strong`,raw:i,text:o,tokens:this.lexer.inlineTokens(o)}}}}codespan(e){let t=this.rules.inline.code.exec(e);if(t){let e=t[2].replace(this.rules.other.newLineCharGlobal,` `),n=this.rules.other.nonSpaceChar.test(e),r=this.rules.other.startingSpaceChar.test(e)&&this.rules.other.endingSpaceChar.test(e);return n&&r&&(e=e.substring(1,e.length-1)),{type:`codespan`,raw:t[0],text:e}}}br(e){let t=this.rules.inline.br.exec(e);if(t)return{type:`br`,raw:t[0]}}del(e,t,n=``){let r=this.rules.inline.delLDelim.exec(e);if(r&&(!r[1]||!n||this.rules.inline.punctuation.exec(n))){let n=[...r[0]].length-1,i,a,o=n,s=this.rules.inline.delRDelim,c=It(this,t),l=t.length-e.length+n;if(c<l)return;t=t.slice(-1*e.length+n);let u=c-l;for(s.lastIndex=0;(r=s.exec(t))!==null&&!(r.index>u);){if(i=r[1]||r[2]||r[3]||r[4]||r[5]||r[6],!i||(a=[...i].length,a!==n))continue;if(r[3]||r[4]){o+=a;continue}if(o-=a,o>0)continue;a=Math.min(a,a+o);let t=[...r[0]][0].length,s=e.slice(0,n+r.index+t+a),c=s.slice(n,-n);return{type:`del`,raw:s,text:c,tokens:this.lexer.inlineTokens(c)}}}}autolink(e){let t=this.rules.inline.autolink.exec(e);if(t){let e,n;return t[2]===`@`?(e=t[1],n=`mailto:`+e):(e=t[1],n=e),{type:`link`,raw:t[0],text:e,href:n,autolink:!0,tokens:[{type:`text`,raw:e,text:e}]}}}url(e){let t;if(t=this.rules.inline.url.exec(e)){let e,n;if(t[2]===`@`)e=t[0],n=`mailto:`+e;else{let r;do r=t[0],t[0]=this.rules.inline._backpedal.exec(t[0])?.[0]??``;while(r!==t[0]);e=t[0],n=t[1]===`www.`?`http://`+t[0]:t[0]}return{type:`link`,raw:t[0],text:e,href:n,autolink:!0,tokens:[{type:`text`,raw:e,text:e}]}}}inlineText(e){let t=this.rules.inline.text.exec(e);if(t){let e=this.lexer.state.inRawBlock;return{type:`text`,raw:t[0],text:e?t[0]:Dt(t[0]),escaped:e}}}},q=class e{tokens;options;state;inlineQueue;tokenizer;constructor(e){this.tokens=[],this.tokens.links=Object.create(null),this.options=e||O,this.options.tokenizer=this.options.tokenizer||new K,this.tokenizer=this.options.tokenizer,this.tokenizer.options=this.options,this.tokenizer.lexer=this,this.inlineQueue=[],this.state={inLink:!1,inRawBlock:!1,linkEmitted:!1,linkParenPossible:!0,top:!0};let t={other:M,block:z.normal,inline:B.normal};this.options.pedantic?(t.block=z.pedantic,t.inline=B.pedantic):this.options.gfm&&(t.block=z.gfm,t.inline=this.options.breaks?B.breaks:B.gfm),this.tokenizer.rules=t}static get rules(){return{block:z,inline:B}}static lex(t,n){return new e(n).lex(t)}static lexInline(t,n){return new e(n).inlineTokens(t)}lex(e){e=e.replace(M.carriageReturn,`
`),this.blockTokens(e,this.tokens);for(let e=0;e<this.inlineQueue.length;e++){let t=this.inlineQueue[e];this.state.inRawBlock=!1,this.inlineTokens(t.src,t.tokens)}return this.inlineQueue=[],this.tokens}blockTokens(e,t=[],n=!1){this.tokenizer.lexer=this;let r=this.state.lastToken;this.options.pedantic&&(e=e.replace(M.tabCharGlobal,`    `).replace(M.spaceLine,``));let i=1/0;for(;e;){if(e.length<i)i=e.length;else{this.infiniteLoopError(e.charCodeAt(0));break}this.state.lastToken=t.at(-1);let r;if(this.options.extensions?.block?.some(n=>(r=n.call({lexer:this},e,t))?(e=e.substring(r.raw.length),t.push(r),!0):!1))continue;if(r=this.tokenizer.space(e)){e=e.substring(r.raw.length);let n=t.at(-1);r.raw.length===1&&n!==void 0?n.raw+=`
`:t.push(r);continue}if(r=this.tokenizer.code(e)){e=e.substring(r.raw.length);let n=t.at(-1);n?.type===`paragraph`||n?.type===`text`?(n.raw+=(n.raw.endsWith(`
`)?``:`
`)+r.raw,n.text+=`
`+r.text,this.inlineQueue.at(-1).src=n.text):t.push(r);continue}if((r=this.tokenizer.fences(e))||(r=this.tokenizer.heading(e))||(r=this.tokenizer.hr(e))||(r=this.tokenizer.blockquote(e))||(r=this.tokenizer.list(e))||(r=this.tokenizer.html(e))){e=e.substring(r.raw.length),t.push(r);continue}if(r=this.tokenizer.def(e)){e=e.substring(r.raw.length);let n=t.at(-1);n?.type===`paragraph`||n?.type===`text`?(n.raw+=(n.raw.endsWith(`
`)?``:`
`)+r.raw,n.text+=`
`+r.raw,this.inlineQueue.at(-1).src=n.text):(this.tokens.links[r.tag]||(this.tokens.links[r.tag]={href:r.href,title:r.title}),t.push(r));continue}if((r=this.tokenizer.table(e))||(r=this.tokenizer.lheading(e))){e=e.substring(r.raw.length),t.push(r);continue}let a=e;if(this.options.extensions?.startBlock){let t=1/0,n=e.slice(1),r;this.options.extensions.startBlock.forEach(e=>{r=e.call({lexer:this},n),typeof r==`number`&&r>=0&&(t=Math.min(t,r))}),t<1/0&&t>=0&&(a=e.substring(0,t+1))}if(this.state.top&&(r=this.tokenizer.paragraph(a))){let i=t.at(-1);n&&i?.type===`paragraph`?(i.raw+=(i.raw.endsWith(`
`)?``:`
`)+r.raw,i.text+=`
`+r.text,this.inlineQueue.pop(),this.inlineQueue.at(-1).src=i.text):t.push(r),n=a.length!==e.length,e=e.substring(r.raw.length)}else if(r=this.tokenizer.text(e)){e=e.substring(r.raw.length);let n=t.at(-1);n?.type===`text`?(n.raw+=(n.raw.endsWith(`
`)?``:`
`)+r.raw,n.text+=`
`+r.text,this.inlineQueue.pop(),this.inlineQueue.at(-1).src=n.text):t.push(r)}else if(e){this.infiniteLoopError(e.charCodeAt(0));break}}return this.state.top=!0,this.state.lastToken=r,t}inline(e,t=[]){return this.inlineQueue.push({src:e,tokens:t}),t}linkInText(e){if(!e.includes(`[`))return!1;let t=this.tokenizer.rules.inline.link;for(let n of e.matchAll(this.tokenizer.rules.inline.blockSkip))if(t.test(n[0])&&e.charAt(n.index-1)!==`!`)return!0;for(let t of e.matchAll(this.tokenizer.rules.inline.reflinkSearch)){let e=t[0],n=e.lastIndexOf(`[`);if(e.charAt(0)!==`!`&&Object.hasOwn(this.tokens.links,U(e.slice(n+1,-1)))&&!(n>1&&this.linkInText(e.slice(1,n-1))))return!0}return!1}inlineTokens(e,t=[]){this.tokenizer.lexer=this;let n=this.state.linkParenPossible;this.state.linkParenPossible=n&&e.includes(`)`);try{return this.#e(e,t)}finally{this.state.linkParenPossible=n}}#e(e,t){let n=e.includes(`*`)||e.includes(`_`)||e.includes(`~`)||this.options.hooks?.emStrongMask||this.tokenizer.emStrong!==K.prototype.emStrong||this.tokenizer.del!==K.prototype.del?this.#r(e):e;Nt(this.tokenizer,n);try{return this.#t(e,n,t)}finally{Pt(this.tokenizer)}}#t(e,t,n){let r=!1,i=``,a=1/0;for(;e;){if(e.length<a)a=e.length;else{this.infiniteLoopError(e.charCodeAt(0));break}r||(i=``),r=!1;let o;if(this.options.extensions?.inline?.some(t=>(o=t.call({lexer:this},e,n))?(e=e.substring(o.raw.length),n.push(o),!0):!1))continue;if((o=this.tokenizer.escape(e))||(o=this.tokenizer.tag(e))||(o=this.tokenizer.link(e))){e=e.substring(o.raw.length),n.push(o);continue}if(o=this.tokenizer.reflink(e,this.tokens.links)){e=e.substring(o.raw.length);let t=n.at(-1);o.type===`text`&&t?.type===`text`?(t.raw+=o.raw,t.text+=o.text):n.push(o);continue}if((o=this.tokenizer.emStrong(e,t,i))||(o=this.tokenizer.codespan(e))||(o=this.tokenizer.br(e))||(o=this.tokenizer.del(e,t,i))||(o=this.tokenizer.autolink(e))||!this.state.inLink&&(o=this.tokenizer.url(e))){e=e.substring(o.raw.length),n.push(o);continue}let s=e;if(this.options.extensions?.startInline){let t=1/0,n=e.slice(1),r;this.options.extensions.startInline.forEach(e=>{r=e.call({lexer:this},n),typeof r==`number`&&r>=0&&(t=Math.min(t,r))}),t<1/0&&t>=0&&(s=e.substring(0,t+1))}if(o=this.tokenizer.inlineText(s)){e=e.substring(o.raw.length),o.raw.slice(-1)!==`_`&&(i=o.raw.slice(-1)),r=!0;let t=n.at(-1);t?.type===`text`?(t.raw+=o.raw,t.text+=o.text):n.push(o)}else if(e){this.infiniteLoopError(e.charCodeAt(0));break}}return n}#n(e){let{blockSkip:t,tag:n,autolink:r}=this.tokenizer.rules.inline,i=``,a=0,o;for(t.lastIndex=0;o=t.exec(e);){let s=o.index+(o[2]?o[2].length:0),c=o.index+o[0].length;if(e.charAt(s)===`<`){let i=e.slice(s),a=n.exec(i)||r.exec(i);if(!a){t.lastIndex=s+1;continue}c=s+a[0].length,t.lastIndex=c}i+=e.slice(a,s)+`[`+`a`.repeat(c-s-2)+`]`,a=c}return i+e.slice(a)}#r(e){let t=e;if(this.tokens.links&&e.includes(`[`)){let e=this.tokenizer.rules.inline.reflinkSearch,n=t=>{let r=t.lastIndexOf(`[`);if(!Object.hasOwn(this.tokens.links,U(t.slice(r+1,-1))))return t;if(r>1&&t.charAt(0)!==`!`){let i=t.slice(1,r-1);if(this.linkInText(i))return`[`+i.replace(e,n)+`][`+`a`.repeat(t.length-r-2)+`]`}return`[`+`a`.repeat(t.length-2)+`]`};t=t.replace(e,n)}return t=t.replace(this.tokenizer.rules.inline.anyPunctuationOutsideCode,(e,t,n)=>n?`+`.repeat(e.length):t?t+e.slice(t.length,-t.length).replace(/`/g,`+`)+t:e),t=this.#n(t),t=this.options.hooks?.emStrongMask?.call({lexer:this},t)??t,t}infiniteLoopError(e){let t=`Infinite loop on byte: `+e;if(this.options.silent)console.error(t);else throw Error(t)}},Bt=class{options;parser;constructor(e){this.options=e||O}space(e){return``}code({text:e,lang:t,escaped:n}){let r=(t||``).match(M.notSpaceStart)?.[0],i=e?e.replace(M.endingNewline,``)+`
`:``;return r?`<pre><code class="language-`+V(r)+`">`+(n?i:V(i,!0))+`</code></pre>
`:`<pre><code>`+(n?i:V(i,!0))+`</code></pre>
`}blockquote({tokens:e}){return`<blockquote>
${this.parser.parse(e)}</blockquote>
`}html({text:e}){return e}def(e){return``}heading({tokens:e,depth:t}){return`<h${t}>${this.parser.parseInline(e)}</h${t}>
`}hr(e){return`<hr>
`}list(e){let t=e.ordered,n=e.start,r=``;for(let t=0;t<e.items.length;t++){let n=e.items[t];r+=this.listitem(n)}let i=t?`ol`:`ul`,a=t&&n!==1?` start="`+n+`"`:``;return`<`+i+a+`>
`+r+`</`+i+`>
`}listitem(e){return`<li>${this.parser.parse(e.tokens)}</li>
`}checkbox({checked:e}){return`<input `+(e?`checked="" `:``)+`disabled="" type="checkbox"> `}paragraph({tokens:e}){return`<p>${this.parser.parseInline(e)}</p>
`}table(e){let t=``,n=``;for(let t=0;t<e.header.length;t++)n+=this.tablecell(e.header[t]);t+=this.tablerow({text:n});let r=``;for(let t=0;t<e.rows.length;t++){let i=e.rows[t];n=``;for(let e=0;e<i.length;e++)n+=this.tablecell(i[e]);r+=this.tablerow({text:n})}return r&&=`<tbody>${r}</tbody>`,`<table>
<thead>
`+t+`</thead>
`+r+`</table>
`}tablerow({text:e}){return`<tr>
${e}</tr>
`}tablecell(e){let t=this.parser.parseInline(e.tokens),n=e.header?`th`:`td`;return(e.align?`<${n} align="${e.align}">`:`<${n}>`)+t+`</${n}>
`}strong({tokens:e}){return`<strong>${this.parser.parseInline(e)}</strong>`}em({tokens:e}){return`<em>${this.parser.parseInline(e)}</em>`}codespan({text:e}){return`<code>${V(e,!0)}</code>`}br(e){return`<br>`}del({tokens:e}){return`<del>${this.parser.parseInline(e)}</del>`}link({href:e,title:t,text:n,tokens:r,autolink:i}){let a=i?V(n,!0):this.parser.parseInline(r),o=Ot(e);if(o===null)return a;e=V(o,i);let s=`<a href="`+e+`"`;return t&&(s+=` title="`+V(t)+`"`),s+=`>`+a+`</a>`,s}image({href:e,title:t,text:n,tokens:r}){r&&(n=this.parser.parseInline(r,this.parser.textRenderer));let i=Ot(e);if(i===null)return V(n);e=i;let a=`<img src="${V(e)}" alt="${V(n)}"`;return t&&(a+=` title="${V(t)}"`),a+=`>`,a}text(e){return`tokens`in e&&e.tokens?this.parser.parseInline(e.tokens):`escaped`in e&&e.escaped?e.text:V(e.text)}},Vt=class{parser;strong({text:e,tokens:t}){return t?this.parser.parseInline(t,this):e}em({text:e,tokens:t}){return t?this.parser.parseInline(t,this):e}codespan({text:e}){return e}del({text:e,tokens:t}){return t?this.parser.parseInline(t,this):e}html({text:e}){return e}text({text:e}){return e}link({text:e,tokens:t}){return t?this.parser.parseInline(t,this):e}image({text:e,tokens:t}){return t?this.parser.parseInline(t,this):e}br(){return`
`}checkbox({raw:e}){return e}},J=class e{options;renderer;textRenderer;constructor(e){this.options=e||O,this.options.renderer=this.options.renderer||new Bt,this.renderer=this.options.renderer,this.renderer.options=this.options,this.renderer.parser=this,this.textRenderer=new Vt,this.textRenderer.parser=this}static parse(t,n){return new e(n).parse(t)}static parseInline(t,n){return new e(n).parseInline(t)}parse(e){this.renderer.parser=this;let t=``;for(let n=0;n<e.length;n++){let r=e[n];if(this.options.extensions?.renderers?.[r.type]){let e=r,n=this.options.extensions.renderers[e.type].call({parser:this},e);if(n!==!1||![`space`,`hr`,`heading`,`code`,`table`,`blockquote`,`list`,`checkbox`,`html`,`def`,`paragraph`,`text`].includes(e.type)){t+=n===!1?``:n??``;continue}}let i=r;switch(i.type){case`space`:t+=this.renderer.space(i);break;case`hr`:t+=this.renderer.hr(i);break;case`heading`:t+=this.renderer.heading(i);break;case`code`:t+=this.renderer.code(i);break;case`table`:t+=this.renderer.table(i);break;case`blockquote`:t+=this.renderer.blockquote(i);break;case`list`:t+=this.renderer.list(i);break;case`checkbox`:t+=this.renderer.checkbox(i);break;case`html`:t+=this.renderer.html(i);break;case`def`:t+=this.renderer.def(i);break;case`paragraph`:t+=this.renderer.paragraph(i);break;case`text`:t+=this.renderer.text(i);break;default:{let e=`Token with "`+i.type+`" type was not found.`;if(this.options.silent)return console.error(e),``;throw Error(e)}}}return t}parseInline(e,t=this.renderer){this.renderer.parser=this;let n=``;for(let r=0;r<e.length;r++){let i=e[r];if(this.options.extensions?.renderers?.[i.type]){let e=this.options.extensions.renderers[i.type].call({parser:this},i);if(e!==!1||![`escape`,`html`,`link`,`image`,`checkbox`,`strong`,`em`,`codespan`,`br`,`del`,`text`].includes(i.type)){n+=e===!1?``:e??``;continue}}let a=i;switch(a.type){case`escape`:n+=t.text(a);break;case`html`:n+=t.html(a);break;case`link`:n+=t.link(a);break;case`image`:n+=t.image(a);break;case`checkbox`:n+=t.checkbox(a);break;case`strong`:n+=t.strong(a);break;case`em`:n+=t.em(a);break;case`codespan`:n+=t.codespan(a);break;case`br`:n+=t.br(a);break;case`del`:n+=t.del(a);break;case`text`:n+=t.text(a);break;default:{let e=`Token with "`+a.type+`" type was not found.`;if(this.options.silent)return console.error(e),``;throw Error(e)}}}return n}},Y=class{options;block;constructor(e){this.options=e||O}static passThroughHooks=new Set([`preprocess`,`postprocess`,`processAllTokens`,`emStrongMask`]);static passThroughHooksRespectAsync=new Set([`preprocess`,`postprocess`,`processAllTokens`]);preprocess(e){return e}postprocess(e){return e}processAllTokens(e){return e}emStrongMask(e){return e}provideLexer(e=this.block){return e?q.lex:q.lexInline}provideParser(e=this.block){return e?J.parse:J.parseInline}};function X(e,t){if(Array.isArray(t))for(let n=0;n<t.length;n++)e.push(t[n]);else e.push(t)}var Z=new class{defaults=me();options=this.setOptions;parse=this.parseMarkdown(!0);parseInline=this.parseMarkdown(!1);Parser=J;Renderer=Bt;TextRenderer=Vt;Lexer=q;Tokenizer=K;Hooks=Y;constructor(...e){this.use(...e)}walkTokens(e,t){let n=[];for(let r of e)switch(X(n,t.call(this,r)),r.type){case`table`:{let e=r;for(let r of e.header)X(n,this.walkTokens(r.tokens,t));for(let r of e.rows)for(let e of r)X(n,this.walkTokens(e.tokens,t));break}case`list`:{let e=r;X(n,this.walkTokens(e.items,t));break}default:{let e=r;this.defaults.extensions?.childTokens?.[e.type]?this.defaults.extensions.childTokens[e.type].forEach(r=>{let i=e[r].flat(1/0);X(n,this.walkTokens(i,t))}):e.tokens&&X(n,this.walkTokens(e.tokens,t))}}return n}use(...e){let t=this.defaults.extensions||{renderers:Object.create(null),childTokens:Object.create(null)};return e.forEach(e=>{let n={...e};if(n.async=this.defaults.async||n.async||!1,e.extensions&&(e.extensions.forEach(e=>{if(!e.name)throw Error(`extension name required`);if(`renderer`in e){let n=t.renderers[e.name];n?t.renderers[e.name]=function(...t){let r=e.renderer.apply(this,t);return r===!1&&(r=n.apply(this,t)),r}:t.renderers[e.name]=e.renderer}if(`tokenizer`in e){if(!e.level||e.level!==`block`&&e.level!==`inline`)throw Error(`extension level must be 'block' or 'inline'`);let n=t[e.level];n?n.unshift(e.tokenizer):t[e.level]=[e.tokenizer],e.start&&(e.level===`block`?t.startBlock?t.startBlock.push(e.start):t.startBlock=[e.start]:e.level===`inline`&&(t.startInline?t.startInline.push(e.start):t.startInline=[e.start]))}`childTokens`in e&&e.childTokens&&(t.childTokens[e.name]=e.childTokens)}),n.extensions=t),e.renderer){let t=this.defaults.renderer||new Bt(this.defaults);for(let n in e.renderer){if(!(n in t))throw Error(`renderer '${n}' does not exist`);if([`options`,`parser`].includes(n))continue;let r=n,i=e.renderer[r],a=t[r];t[r]=(...e)=>{let n=i.apply(t,e);return n===!1&&(n=a.apply(t,e)),n===!1?``:n??``}}n.renderer=t}if(e.tokenizer){let t=this.defaults.tokenizer||new K(this.defaults);for(let n in e.tokenizer){if(!(n in t))throw Error(`tokenizer '${n}' does not exist`);if([`options`,`rules`,`lexer`].includes(n))continue;let r=n,i=e.tokenizer[r],a=t[r];t[r]=(...e)=>{let n=i.apply(t,e);return n===!1&&(n=a.apply(t,e)),n}}n.tokenizer=t}if(e.hooks){let t=this.defaults.hooks||new Y;for(let n in e.hooks){if(!(n in t))throw Error(`hook '${n}' does not exist`);if([`options`,`block`].includes(n))continue;let r=n,i=e.hooks[r],a=t[r];t[r]=Y.passThroughHooks.has(n)?e=>{if(t.options.async&&Y.passThroughHooksRespectAsync.has(n))return(async()=>{let n=await i.call(t,e);return a.call(t,n)})();let r=i.call(t,e);return a.call(t,r)}:(...e)=>{if(t.options.async)return(async()=>{let n=await i.apply(t,e);return n===!1&&(n=await a.apply(t,e)),n})();let n=i.apply(t,e);return n===!1&&(n=a.apply(t,e)),n}}n.hooks=t}if(e.walkTokens){let t=this.defaults.walkTokens,r=e.walkTokens;n.walkTokens=function(e){let n=[];return X(n,r.call(this,e)),t&&X(n,t.call(this,e)),n}}this.defaults={...this.defaults,...n}}),this}setOptions(e){return this.defaults={...this.defaults,...e},this}lexer(e,t){return q.lex(e,t??this.defaults)}parser(e,t){return J.parse(e,t??this.defaults)}parseMarkdown(e){return(t,n)=>{let r={...n},i={...this.defaults,...r},a=this.onError(!!i.silent,!!i.async);if(this.defaults.async===!0&&r.async===!1)return a(Error(`marked(): The async option was set to true by an extension. Remove async: false from the parse options object to return a Promise.`));if(typeof t>`u`||t===null)return a(Error(`marked(): input parameter is undefined or null`));if(typeof t!=`string`)return a(Error(`marked(): input parameter is of type `+Object.prototype.toString.call(t)+`, string expected`));if(i.hooks&&(i.hooks.options=i,i.hooks.block=e),i.async)return(async()=>{let n=i.hooks?await i.hooks.preprocess(t):t,r=await(i.hooks?await i.hooks.provideLexer(e):e?q.lex:q.lexInline)(n,i),a=i.hooks?await i.hooks.processAllTokens(r):r;i.walkTokens&&await Promise.all(this.walkTokens(a,i.walkTokens));let o=await(i.hooks?await i.hooks.provideParser(e):e?J.parse:J.parseInline)(a,i);return i.hooks?await i.hooks.postprocess(o):o})().catch(a);try{i.hooks&&(t=i.hooks.preprocess(t));let n=(i.hooks?i.hooks.provideLexer(e):e?q.lex:q.lexInline)(t,i);i.hooks&&(n=i.hooks.processAllTokens(n)),i.walkTokens&&this.walkTokens(n,i.walkTokens);let r=(i.hooks?i.hooks.provideParser(e):e?J.parse:J.parseInline)(n,i);return i.hooks&&(r=i.hooks.postprocess(r)),r}catch(e){return a(e)}}}onError(e,t){return n=>{if(n.message+=`
Please report this to https://github.com/markedjs/marked.`,e){let e=`<p>An error occurred:</p><pre>`+V(n.message+``,!0)+`</pre>`;return t?Promise.resolve(e):e}if(t)return Promise.reject(n);throw n}}};function Q(e,t){return Z.parse(e,t)}Q.options=Q.setOptions=function(e){return Z.setOptions(e),Q.defaults=Z.defaults,he(Q.defaults),Q},Q.getDefaults=me,Q.defaults=O;function Ht(...e){return Z.use(...e),Q.defaults=Z.defaults,he(Q.defaults),Q}Q.use=Ht,Q.walkTokens=function(e,t){return Z.walkTokens(e,t)},Q.parseInline=Z.parseInline,Q.Parser=J,Q.parser=J.parse,Q.Renderer=Bt,Q.TextRenderer=Vt,Q.Lexer=q,Q.lexer=q.lex,Q.Tokenizer=K,Q.Hooks=Y,Q.parse=Q,Q.options,Q.setOptions,Q.walkTokens,Q.parseInline,J.parse,q.lex;var $=`ecrits`;function Ut(e){return`${e.minutes} min de lecture`}function Wt(e,t){let n=e.title.match(/\b(19|20)\d{2}\s*$/)?.[0].trim(),r=e.title.replace(/\s*-\s*(19|20)\d{2}\s*$/,``);return{"@type":`Article`,headline:e.title,name:r,description:t,author:m,inLanguage:`fr`,genre:`Texte`,...n&&{datePublished:n},...e.words&&{wordCount:e.words},timeRequired:`PT${e.minutes}M`,image:e.cover||`/og-image.png`,isPartOf:g}}function Gt(e){return`
    <a class="writing-card" href="/ecrits/${e.id}" data-link>
      ${e.cover?`<img class="writing-card-cover" src="${y(e.cover)}" alt="" loading="lazy" />`:``}
      <h2>${y(e.title)}</h2>
      <p class="writing-preview">${y(e.preview)}</p>
      <span class="writing-meta">${Ut(e)}</span>
    </a>
  `}function Kt(e){return`
    <a class="writing-card album-writing-card" href="${x($,e)}" data-link>
      <h2>📁 ${y(e.title)}</h2>
      ${e.description?`<p class="writing-preview">${y(e.description)}</p>`:``}
      <span class="writing-meta">${S(e,`texte`,`textes`)}</span>
    </a>
  `}function qt(){return Jt(D)}function Jt(e){let t=e.id===``,n=t?`Écrits`:e.title,r=t?`Textes d'Axelle Viandier (Picsel) : nouvelles et textes courts à lire en ligne.`:e.description||`« ${e.title} », textes d'Axelle Viandier (Picsel).`;return{title:n,description:r,jsonLd:{"@type":`CollectionPage`,name:n,description:r,author:m,inLanguage:`fr`,isPartOf:g,hasPart:[...e.albums.map(e=>({"@type":`CollectionPage`,name:e.title,url:x($,e)})),...e.items.map(e=>({"@type":`Article`,name:e.title,url:`/ecrits/${e.id}`}))]},html:`
      <section class="page-section">
        ${t?``:ie($,D,e)+C($,D,e,`Écrits`)}
        <h1>${y(n)}</h1>
        ${!t&&e.description?`<p class="album-description">${y(e.description)}</p>`:``}
        <div class="writings-grid">${e.albums.map(Kt).join(``)}${e.items.map(Gt).join(``)}</div>
        ${t?``:C($,D,e,`Écrits`)}
      </section>
    `}}function Yt(e){for(let t of te(D)){let n=t.items.find(t=>t.id===e&&!t.linked);if(n)return{writing:n,album:t}}return null}function Xt(e){let t=b(D,e);if(t)return Jt(t);let n=Yt(e);if(!n)return l(`Ce texte n'existe pas (ou plus).`);let{writing:r,album:i}=n,a=i.id?`<a class="btn back-btn" href="${x($,i)}" data-link>← ${y(i.title)}</a>`:`<a class="btn back-btn" href="/ecrits" data-link>← Retour aux écrits</a>`,o=i.id?`<nav class="breadcrumb" aria-label="Fil d'Ariane">${ee(D,i).map(e=>`<a href="${x($,e)}" data-link>${y(e.title)}</a>`).join(` › `)}</nav>`:``,s=r.type===`markdown`?Q.parse(r.content):`<div class="writing-text">${y(r.content.trim())}</div>`,c=r.preview?r.preview.replace(/\s+/g,` `).slice(0,155).trim()+`…`:void 0;return{title:r.title,description:c,jsonLd:Wt(r,c),html:`
      <article class="page-section narrow">
        ${o}${a}

        ${r.cover?`<img class="writing-cover" src="${y(r.cover)}" alt="" />`:``}

        <h1 class="writing-title">${y(r.title)}</h1>
        <p class="writing-meta">${Ut(r)}</p>

        <div class="writing-content">${s}</div>

        ${a}
      </article>
    `}}p({navLinks:[{href:`/`,label:`Accueil`},{href:`/photo`,label:`Photos`},{href:`/musique`,label:`Musiques`},{href:`/ecrits`,label:`Écrits`}],footerExtra:` · <a href="https://picselvaot.fr">Portfolio informatique ↗</a>`,routes:{"/":_,"/photo":ce,"/musique":fe,"/ecrits":qt},detailRoutes:{"/photo/":le,"/musique/":pe,"/ecrits/":Xt},siteName:`Axelle Viandier`,homeTitle:`Axelle Viandier (Picsel) · Photo, musique et écrits`,siteUrl:`https://art.picselvaot.fr`}),document.addEventListener(`play`,e=>{document.querySelectorAll(`audio`).forEach(t=>{t!==e.target&&t.pause()})},!0);