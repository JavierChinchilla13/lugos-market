export const THEME_KEY = "lugos-theme";

/** Se ejecuta en el <head> antes de pintar: fija data-theme y evita el parpadeo. */
export const themeScript = `(function(){try{var s=localStorage.getItem("${THEME_KEY}");var t=(s==="light"||s==="dark")?s:(matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light");var d=document.documentElement;d.dataset.theme=t;d.style.colorScheme=t}catch(e){}})();`;
