/** Told to the page when the splash screen starts to lift, so entrances play in view and not behind it. */
export const LIFTED = 'splash-lifted'

/**
 * Runs in the document head, before the first paint. `js` lets animated elements start hidden; `intro-on` shows the splash
 * screen on the first visit of a session, which `visit` remembers. If the page's scripts have not started after 6 seconds,
 * both are removed so everything is readable.
 */
export const beforePaint = (visit: string) =>
  `(function(r){r.classList.add('js');try{if(!sessionStorage[${JSON.stringify(visit)}]&&!matchMedia('(prefers-reduced-motion: reduce)').matches)r.classList.add('intro-on')}catch(e){}setTimeout(function(){if(!('ready' in r.dataset))r.classList.remove('js','intro-on')},6000)})(document.documentElement)`
