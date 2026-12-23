/**
 * Runs in the page's first bytes, before anything is drawn. The opening plays once a visit, only when
 * the visit starts on the home page, and never for people who ask for less motion.
 */
export const INTRO_SCRIPT = `try{if(location.pathname==='/'&&!location.hash&&!sessionStorage.getItem('intro')&&!matchMedia('(prefers-reduced-motion: reduce)').matches)document.documentElement.dataset.intro='on';sessionStorage.setItem('intro','1')}catch(e){}`;
