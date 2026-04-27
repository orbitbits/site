# frozen_string_literal: true

source 'https://rubygems.org'

# Project dependencies
gem 'colorize', '~> 1.1.0'
gem 'jekyll', '~> 4.4.1'

group :jekyll_plugins do
  gem 'jekyll-feed', '~> 0.17.0'
  gem 'jekyll-sitemap', '~> 1.4.0'
  gem 'jemoji', '~> 0.13.0'
end

# Windows and JRuby does not include zoneinfo files, so bundle the tzinfo-data gem
# and associated library.
platforms :windows, :jruby do
  gem 'tzinfo', '~> 1.2'
  gem 'tzinfo-data'
end

# Performance-booster for watching directories on Windows
gem 'wdm', '~> 0.1.1', platforms: [:windows]

# Development dependencies / Linters / autocomplete
group :development do
  gem 'rubocop', '~> 1.86', require: false
  gem 'rubocop-performance', '~> 1.26', require: false
  gem 'ruby-lsp', '~> 0.26.9', require: false
end

group :development, :test do
  gem 'debug', platforms: %i[mri windows], require: 'debug/prelude'
end
