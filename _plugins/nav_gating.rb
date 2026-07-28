# frozen_string_literal: true

# _plugins/nav_gating.rb
# ------------------------------------------------------------------------------
# Prevents pages from being generated at all when:
#   - A nav.menu item (or submenu item) has `enable: false` in _data
#   - `page.legal.enable: false` is set (suppresses all /legal/* pages)
#
# Also hides /blog/ automatically when there are no published posts.

require 'set'

module NavGating
  # Register in Jekyll
  class Generator < Jekyll::Generator
    safe true
    priority :high

    def generate(site)
      disabled = disabled_hrefs(site)
      return if disabled.empty?

      log_disabled(disabled)

      filter_pages(site, disabled)
      filter_posts(site, disabled)
      filter_docs(site, disabled)
    end

    def disabled_hrefs(site)
      disabled = Set.new
      nav_menu = site.data.dig('nav', 'default') || []

      add_nav_rules(disabled, nav_menu, site)
      add_legal_rule(disabled, site)

      disabled
    end

    def add_nav_rules(disabled, nav_menu, site)
      posts_published = site.posts.docs.count { |p| p.data.fetch('published', true) }

      nav_menu.each do |item|
        add_item_rule(disabled, item)
        add_submenu_rules(disabled, item['submenu'], posts_published)
        add_submenu_group_rules(disabled, item['submenu_groups'], posts_published)
      end
    end

    def add_item_rule(disabled, item)
      href = item['href']
      disabled << normalize(href) if item['enable'] == false && href
    end

    def add_submenu_rules(disabled, submenu, posts_published)
      Array(submenu).each do |sub|
        href = sub['href']
        next unless href

        disabled << normalize(href) if sub['enable'] == false
        disabled << normalize(href) if href == '/blog/' && posts_published.zero?
      end
    end

    def add_submenu_group_rules(disabled, submenu_groups, posts_published)
      Array(submenu_groups).each do |group|
        add_submenu_rules(disabled, group['items'], posts_published)
      end
    end

    def add_legal_rule(disabled, site)
      legal_enabled = site.data.dig('page', 'legal', 'enable')
      disabled << '/legal' if legal_enabled == false
    end

    def log_disabled(disabled)
      Jekyll.logger.info 'NavGating:', "Suppressing pages for: #{disabled.to_a.join(', ')}"
    end

    def filter_pages(site, disabled)
      site.pages.reject! { |page| match_disabled?(page.url, disabled) }
    end

    def filter_posts(site, disabled)
      site.posts.docs.reject! { |post| match_disabled?(post.url, disabled) }
    end

    def filter_docs(site, disabled)
      return unless site.collections['docs']

      site.collections['docs'].docs.reject! { |doc| match_disabled?(doc.url, disabled) }
    end

    def match_disabled?(url, disabled)
      normalized = normalize(url)
      disabled.any? { |href| normalized == href || normalized.start_with?("#{href}/") }
    end

    private

    # Normalize a URL: strip trailing slash, never return empty string
    def normalize(url)
      url.to_s.chomp('/').then { |u| u.empty? ? '/' : u }
    end
  end
end
