/** How long the opening runs once its photos are here, in milliseconds. The timing of each part is in site.css. */
const RUN = 4300;
/** How long to wait for the photos before starting without them. */
const WAIT = 2000;

/**
 * Runs in the page's first bytes, before anything is drawn. The opening plays once a visit, only when
 * the visit starts on the home page, and never for people who ask for less motion. The screen is
 * black (`wait`) until the wall of photos has loaded, and then it plays (`on`).
 */
export const INTRO_SCRIPT = `try{(function(){var d=document.documentElement.dataset;if(location.pathname==='/'&&!location.hash&&!sessionStorage.getItem('intro')&&!matchMedia('(prefers-reduced-motion: reduce)').matches){d.intro='wait';var go=function(){if(d.intro==='wait'){d.intro='on';setTimeout(function(){delete d.intro},${RUN})}};var i=new Image();i.src=matchMedia('(max-aspect-ratio: 4/5)').matches?'/intro/wall-phone.webp':'/intro/wall.webp';i.decode().then(go,go);setTimeout(go,${WAIT})}sessionStorage.setItem('intro','1')})()}catch(e){}`;
