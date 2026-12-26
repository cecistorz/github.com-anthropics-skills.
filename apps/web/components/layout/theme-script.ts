/** Applies the reader's stored theme before first paint. The portal opens in light by default. */
export const THEME_SCRIPT = `(function(){try{var t=localStorage.getItem("hlj-theme");if(t!=="light"&&t!=="dark"){t="light"}document.documentElement.dataset.theme=t}catch(e){}})()`;
