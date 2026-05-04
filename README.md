<!-- markdownlint-disable MD033 -->
<!-- markdownlint-disable MD041 -->

<div align="center">
  <img src="https://raw.githubusercontent.com/evolvbits/evolvbits-logo/refs/heads/main/SVG/evolvbits-logo-dark.svg" alt="Evolvbits Logo" width="120"/>
</div>

## Introduction

Source code of the site [evolvbits.github.io](https://evolvbits.github.io).

## Requirements

- Ruby >= 3.2.2
- Bundler >= 2.4.22
- Node.js >= 18.x
- npm >= 9.x
- Jekyll >= 4.4.1

## Usage

**1. Clone and enter folder:**

```shell
git clone https://github.com/evolvbits/site.git
cd site
```

**2. Install dependencies:**

```shell
npm install
```

**3. Start server:**

```shell
npm run serve
```

**4. Build for deploy:**

```sh
npm run build
```

**5. Commit automatic:**

```sh
npm run commit
```

**6. Deploy automatic:**

```sh
npm run push
```

> For more commands, access the `help` command:
>
> ```sh
> npm run help
> ```

---

## Configuration

The configuration for your project will be in the `_data` directory, where you have to edit the values.

The `_config.yml` file also has some settings you may want to adjust.

## Developer configuration

1 - DO NOT use `Solargraph`, use `Ruby-Lsp` with `RuboCop`

2 - Manager gems in workflow:

**Gems:**

```sh
gem uninstall solargraph solargraph-rails
# gem install rubocop-performance (optional user)
```

3 - Configure environment variables for the graphical environment (systemd) to recognize, so you don't need to start the project using `code /project/path`.

```sh
cat > ~/.config/environment.d/ruby.conf << EOF
GEM_HOME=$(ruby -e 'puts Gem.user_dir')
GEM_PATH=$(ruby -e 'puts Gem.user_dir')
PATH=$(ruby -e 'puts Gem.user_dir')/bin:/usr/local/bin:/usr/bin:/usr/local/sbin
EOF
```

4 - Import and verify

```sh
systemctl --user import-environment GEM_HOME GEM_PATH PATH
systemctl --user show-environment | grep GEM
```

5 - Log out from the graphical environment

### Generate documentation gems

```sh
yard gems
```

---

## License

[Creative Commons Attribution 4.0 International](https://github.com/evolvbits/evolvbits.github.io/blob/main/LICENSE) (CC BY 4.0)

© 2026 Evolvbits. All rights reserved.
