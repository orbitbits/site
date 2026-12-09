// Values injected into the scripts of src/scripts/ at build time.
import { announcement, base, blog, contact, SITE_URL } from './data';

const buildId = String(Date.now());

export function renderScript(source: string): string {
  const form = contact.form;
  const values: Record<string, unknown> = {
    ANNOUNCEMENT_ENABLED: announcement.product.enabled,
    ANNOUNCEMENT_KEY: announcement.product.key,
    ANNOUNCEMENT_VERSION: String(announcement.product.version),
    CONTACT_ENDPOINT: base.google.apps_script.app_web,
    CONTACT_MIN_CHARS: form.message.characters.min ?? 50,
    CONTACT_STATUS: form.message.status,
    CONTACT_SUCCESS: form.message.success.content,
    CONTACT_NETWORK_ERROR: form.message.network.error,
    CONTACT_BUTTON: form.button.text,
    DISQUS_SHORTNAME: blog.post.comments.disqus?.shortname ?? '',
    GISCUS_CONFIG: blog.post.comments.giscus,
    DOC_SEARCH_JSON: '/assets/json/doc_search.json',
    PRODUCTION: import.meta.env.PROD,
    BUILD_ID: buildId,
  };
  return source
    .replaceAll('__SITE_URL__', SITE_URL)
    .replace(/__([A-Z_]+)__/g, (_, name: string) => {
      if (!(name in values)) throw new Error(`Unknown script value: ${name}`);
      return JSON.stringify(values[name]);
    });
}
