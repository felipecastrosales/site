export type Theme = "light" | "dark";

export const themeStorageKey = "theme";

// Open choices Felipe reviews on the live site. The first value of each is
// the default the server renders on <html data-*>.
export const reviewOptions = {
  content: { values: ["cartoes", "destaque", "linhas", "atual"] },
  experience: { values: ["cargo", "linha"] },
} as const;

export type ReviewKey = keyof typeof reviewOptions;

const reviewChecks = Object.entries(reviewOptions)
  .map(
    ([key, { values }]) =>
      `v=localStorage.getItem("${key}");if(${values
        .map((value) => `v==="${value}"`)
        .join("||")})d.setAttribute("data-${key}",v);`,
  )
  .join("");

// The site opens dark (server renders data-theme="dark"); saved choices
// replace the defaults in <head> before first paint.
export const themeScript = `(function(){try{var d=document.documentElement,v=localStorage.getItem("${themeStorageKey}");if(v==="light"||v==="dark")d.setAttribute("data-theme",v);${reviewChecks}}catch(e){}})()`;
