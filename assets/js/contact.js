---
---

{%- include assign.liquid -%}

document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("contactForm");
  if (!form) return;

  const endpoint = "{{ google.apps_script.app_web }}";
  const MIN_CHARS = {{ contact_data.form.message.characters.min | default: 50 }};
  const formStart = Date.now();

  const inputName = document.getElementById("inputName");
  const inputEmail = document.getElementById("inputEmail");
  const textarea = document.getElementById("textMessage");
  const counter = document.getElementById("messageCounter");
  const progressBar = document.getElementById("messageProgressBar");
  const submitButton = document.getElementById("submitButton");

  function showToast(message, type = "success") {
    const toastEl = document.getElementById("formToast");
    const toastMessage = document.getElementById("formToastMessage");
    toastMessage.textContent = message;
    toastEl.classList.remove("text-bg-success", "text-bg-danger");
    toastEl.classList.add(type === "success" ? "text-bg-success" : "text-bg-danger");
    new bootstrap.Toast(toastEl, { delay: 4000 }).show();
  }

  function setFormDisabled(state) {
    inputName.disabled = state;
    inputEmail.disabled = state;
    textarea.disabled = state;
    submitButton.disabled = state;
  }

  function updateUI() {
    const length = textarea.value.trim().length;
    const remaining = Math.max(MIN_CHARS - length, 0);
    const progress = Math.min((length / MIN_CHARS) * 100, 100);
    counter.textContent = `Minimum ${MIN_CHARS} characters (${remaining} remaining)`;
    progressBar.style.width = progress + "%";
    submitButton.disabled = length < MIN_CHARS;
  }

  async function getUserLocation() {
    try {
      const response = await fetch("https://ipapi.co/json/");
      const data = await response.json();
      if (data && !data.error) {
        return `${data.city}, ${data.region}, ${data.country_name}`;
      }
    } catch (e) {
      console.error("Location error:", e);
    }
    return "Location Unavailable";
  }

  textarea.addEventListener("input", updateUI);
  updateUI();

  form.addEventListener("submit", async (e) => {
    e.preventDefault();

    // Capture the Captcha Token
    const turnstileToken = document.querySelector('[name="cf-turnstile-response"]');
    const recaptchaToken = document.querySelector('[name="g-recaptcha-response"]');
    const token = (turnstileToken ? turnstileToken.value : null) || (recaptchaToken ? recaptchaToken.value : null);

    if (!token) {
      showToast("Verify captcha", "error");
      return;
    }

    // --- CORRECTION HERE: Converting FormData to Object ---
    const fd = new FormData(form);
    const data = Object.fromEntries(fd.entries());

    data["turnstileToken"] = token;
    data["g-recaptcha-response"] = token;
    data["page_url"] = window.location.href;
    data["location_info"] = await getUserLocation();
    data["form_duration"] = Date.now() - formStart;

    setFormDisabled(true);
    submitButton.textContent = "{{ contact_data.form.message.status }}";

    try {
      const response = await fetch(endpoint, {
        method: "POST",
        mode: "no-cors", // Crucial for avoiding Google redirect errors.
        headers: {
          "Content-Type": "text/plain;charset=utf-8"
        },
        body: JSON.stringify(data) // Sending as a JSON String
      });

      // Because we're using 'no-cors', we can't read the response JSON (it's a Google limitation)
      // But if the fetch didn't fall into the catch block, it was sent.
      showToast("{{ contact_data.form.message.success.content }}", "success");
      form.reset();
      updateUI();

      if (window.turnstile) turnstile.reset();
      if (window.grecaptcha) grecaptcha.reset();

    } catch (err) {
      console.error(err);
      showToast("{{ contact_data.form.message.network.error }}", "error");
    } finally {
      setFormDisabled(false);
      submitButton.textContent = "{{ contact_data.form.button.text }}";
      updateUI();
    }
  });

  // --- form textarea preview

  const writeTab = document.getElementById("write-tab");
  const previewTab = document.getElementById("preview-tab");
  const preview = document.getElementById("preview");
  const editor = document.getElementById("textMessage");
  const codeBtn = document.getElementById("codeBtn");

  if (!writeTab) return; // avoids errors on other pages.

  writeTab.onclick = () => {
    writeTab.classList.add("tab-selected");
    previewTab.classList.remove("tab-selected");
    editor.classList.remove("d-none");
    preview.classList.add("d-none");
  };

  if (typeof marked !== "undefined") {
    const renderer = new marked.Renderer();
    renderer.paragraph = ({ text }) => text + ' ';
    renderer.heading   = ({ text }) => text + ' ';
    renderer.strong    = ({ text }) => text;
    renderer.em        = ({ text }) => text;
    renderer.link      = ({ text }) => text;
    renderer.list      = ({ body }) => body;
    renderer.listitem  = ({ text }) => text + ' ';
    renderer.blockquote = ({ text }) => text;
    renderer.code = ({ text, lang }) => {
      return `<pre><code class="language-${lang || ''}">${text}</code></pre>`;
    };
    renderer.codespan = ({ text }) => `<code>${text}</code>`;
    marked.use({ renderer });
  }

  previewTab.onclick = () => {
    previewTab.classList.add("tab-selected");
    writeTab.classList.remove("tab-selected");
    editor.classList.add("d-none");
    preview.classList.remove("d-none");

    if (typeof marked !== "undefined") {
      preview.innerHTML = marked.parse(editor.value);
      if (typeof hljs !== "undefined") {
        preview.querySelectorAll("pre code").forEach(block => {
          hljs.highlightElement(block);
        });
      }
    } else {
      preview.innerHTML = "<em>Markdown preview is unavailable.</em><br><br>" + editor.value.replace(/\n/g, '<br>');
    }
  };

  codeBtn.onclick = () => {
    const start = editor.selectionStart;
    const end = editor.selectionEnd;
    const text = editor.value;

    const selected = text.substring(start, end);
    const newText = "```\n" + selected + "\n```";

    editor.value = text.substring(0, start) + newText + text.substring(end);

    editor.focus();
    editor.selectionStart = start + 4;
    editor.selectionEnd = end + 4;
  };
});
