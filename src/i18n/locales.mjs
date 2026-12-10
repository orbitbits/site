// The languages of the site: the single list used by the pages, the sitemap and
// the validation. English is the default and lives at the root.

export const LOCALES = [
  { id: 'en', tag: 'en', prefix: '', og: 'en_US', name: 'English', english: 'English' },
  { id: 'ja-jp', tag: 'ja-JP', prefix: '/ja-jp', og: 'ja_JP', name: '日本語', english: 'Japanese' },
  { id: 'es-es', tag: 'es-ES', prefix: '/es-es', og: 'es_ES', name: 'Español', english: 'Spanish (Spain)' },
  { id: 'zh-cn', tag: 'zh-CN', prefix: '/zh-cn', og: 'zh_CN', name: '简体中文', english: 'Chinese (Simplified)' },
  { id: 'fr-fr', tag: 'fr-FR', prefix: '/fr-fr', og: 'fr_FR', name: 'Français', english: 'French (France)' },
  { id: 'ko-kr', tag: 'ko-KR', prefix: '/ko-kr', og: 'ko_KR', name: '한국어', english: 'Korean' },
  { id: 'ru-ru', tag: 'ru-RU', prefix: '/ru-ru', og: 'ru_RU', name: 'Русский', english: 'Russian' },
  { id: 'de-de', tag: 'de-DE', prefix: '/de-de', og: 'de_DE', name: 'Deutsch', english: 'German' },
  { id: 'pt-br', tag: 'pt-BR', prefix: '/pt-br', og: 'pt_BR', name: 'Português (Brasil)', english: 'Portuguese (Brazil)' },
];

export const DEFAULT_LOCALE = LOCALES[0];
export const TRANSLATED = LOCALES.slice(1);

/** Locale of a public path, taken from its first segment. */
export const localeOfPath = (path) =>
  TRANSLATED.find((locale) => path === locale.prefix || path.startsWith(`${locale.prefix}/`)) ?? DEFAULT_LOCALE;

/** The same path without its locale prefix. */
export const basePath = (path) => path.slice(localeOfPath(path).prefix.length) || '/';

/** Pages that exist in every language. Documentation, licenses and files stay in English. */
export const isLocalizedPage = (path) =>
  /^\/(?:(?:about|products|contact|tildr|smog|seedctl)\/?|blog\/(?:[a-z0-9-]+\/?)?|legal\/(?:[a-z0-9-]+\/?)?)?$/.test(path);

/** `getStaticPaths` entries of the `[...lang]` routes. */
export const localePaths = () => LOCALES.map((locale) => ({ params: { lang: locale.id === 'en' ? undefined : locale.id } }));
