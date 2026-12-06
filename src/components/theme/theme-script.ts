import { DEFAULT_THEME, siteConfig } from "../../../config/site";

/** Inline blocking script — prevents theme flash before React hydrates.
 *  Uses stored preference when set; otherwise defaults to light.
 *  Clears the legacy storage key so an old dark choice cannot stick. */
export const themeInitScript = `(function(){try{var k=${JSON.stringify(siteConfig.themeStorageKey)};var d=${JSON.stringify(DEFAULT_THEME)};try{localStorage.removeItem("isense-theme");}catch(e){}var t=localStorage.getItem(k);if(t!=="light"&&t!=="dark"){t=d;}document.documentElement.setAttribute("data-theme",t);}catch(e){document.documentElement.setAttribute("data-theme",${JSON.stringify(DEFAULT_THEME)});}})();`;
