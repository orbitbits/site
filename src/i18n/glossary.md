# Translation glossary

Rules for every language of orbitbits.com. Read before translating or reviewing.

## Never translated

- Names: OrbitBits, Tildr, Smog, SeedCTL, ARGVUS, ARGVUS Desktop, William C. Canin.
- Third-party names: GitHub, GitLab, Linux, macOS, Windows, Arch Linux, AUR, Debian,
  Ubuntu, Fedora, Zenity, Giscus, Disqus, YouTube, Facebook, LinkedIn, Bluesky, X,
  Bitcoin, Ethereum and the other network names.
- Technical identifiers: CLI, APT, RPM, DEB, GPG, JSON, PSBT, BIP39 and other BIPs,
  EVM, RNG, license identifiers (GPL, AGPL, GPLv3), commands, flags, paths, file
  names, environment variables, URLs and e-mail addresses.

## Terms

| English | Meaning on this site |
|---|---|
| home directory / HOME | the user's home directory on Unix; use the usual term of the language, keep `HOME` in capitals when it is capitalized |
| dotfiles | configuration files starting with a dot; keep "dotfiles" where that is usual |
| symlink | symbolic link |
| overwrite pass | one complete write over the data |
| data sanitization / destruction | making data unrecoverable; do not soften it to "deletion" |
| trash | the desktop trash folder |
| seed, mnemonic, passphrase | wallet terms; use the established ones, do not confuse passphrase with password |
| entropy, derivation path, cold signing, air-gapped | cryptography terms; use the established ones, keep English where practitioners do |
| open source | the usual term of the language; Smog is **proprietary** and must never read as open source |
| package repository | a Linux software repository, not a source code repository |
| release | a published version |

## Tone and form

- Natural, professional technical writing, as a native software company writes.
  Translate meaning, not word order. Keep headlines short: they sit in fixed layouts.
- Buttons and menu items are short, in the form the platform conventions use.
- Never add, remove or strengthen a claim. Product limits and warnings stay as strong
  as in English.
- Legal texts keep their exact legal meaning, defined terms used consistently, and
  the same sections, lists and numbering.

## By language

| Language | Notes |
|---|---|
| ja-jp | です/ます style in prose, noun phrases in headings and buttons; no spaces between Japanese and Latin words |
| es-es | Spanish of Spain; address the reader as "tú" |
| zh-cn | Simplified Chinese as used in mainland China; full-width punctuation; a space between Chinese and Latin words or numbers |
| fr-fr | French of France; "vous"; non-breaking space before `: ; ? !` |
| ko-kr | 합니다 style in prose; short noun phrases in headings and buttons |
| ru-ru | address the reader as "вы"; avoid long genitive chains in headings |
| de-de | German of Germany; address the reader as "du"; "Sie" in legal texts |
| pt-br | Brazilian Portuguese; "você" |

## Format

- Messages: the key is the English text. Keep every placeholder exactly: `{0}` is an
  element left as it is (code, icon, name), `<1>…</1>` wraps text of a link or
  emphasis, `{#0}` is a number, `{name}` is a value filled by a script. They may move
  inside the sentence. A key that starts with `#` is a comment in a terminal example.
- Markdown: `src/content/<posts|legal>/<locale>/<slug>.md`. Front matter has only
  `title`, `description`, `intro` and `author_description` (those the original has)
  and `source_hash`. Code blocks and inline code stay byte for byte; links, images,
  HTML tags, `{{ … }}` and `{% … %}` variables stay as they are; headings keep their
  levels.
