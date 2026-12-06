/** Applies the stored or system theme before first paint. Hashed into the CSP by next.config.ts. */
export const THEME_SCRIPT = `(function(){try{var t=localStorage.getItem("hlj-theme");if(t!=="light"&&t!=="dark"){t=matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light"}document.documentElement.dataset.theme=t}catch(e){}})()`;
