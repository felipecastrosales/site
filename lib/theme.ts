export type Theme = "light" | "dark";

export const themeStorageKey = "theme";

// The theme follows the device (CSS prefers-color-scheme, light by default).
// Only a choice that differs from the device is saved; it is applied in
// <head> before first paint.
export const themeScript = `(function(){try{var d=document.documentElement,v=localStorage.getItem("${themeStorageKey}");if(v==="light"||v==="dark")d.setAttribute("data-theme",v);}catch(e){}})()`;
