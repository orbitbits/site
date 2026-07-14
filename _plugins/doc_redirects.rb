# frozen_string_literal: true

require 'jekyll/page_without_a_file'

module DocRedirects
  class Generator < Jekyll::Generator
    safe true
    priority :low

    def generate(site)
      docs_dir = File.join(site.source, '_docs')
      return unless File.directory?(docs_dir)

      # 1. Discover all products and their versions by scanning _docs/
      product_versions = {}

      Dir.glob(File.join(docs_dir, '*', '*')).each do |path|
        next unless File.directory?(path)

        product = File.basename(File.dirname(path))
        version = File.basename(path)

        # Skip directory if it doesn't look like a version number
        next unless version =~ /\A\d+(\.\d+)*(-[a-zA-Z0-9.]+)?\z/

        product_versions[product] ||= []
        product_versions[product] << version
      end

      # Populate site.data['products']['doc_versions']
      site.data['products'] ||= {}
      site.data['products']['doc_versions'] ||= {}

      # Read existing doc_versions configuration for manual current version overrides
      manual_versions = site.data.dig('products', 'doc_versions') || {}

      product_versions.each do |product, versions|
        # Sort versions using Gem::Version if possible
        sorted_versions = versions.sort_by do |v|
          Gem::Version.new(v) rescue Gem::Version.new("0.0.0")
        end.reverse

        # Current version is either manual override or the highest version
        current_version = manual_versions.dig(product, 'current')
        unless versions.include?(current_version)
          current_version = sorted_versions.first
        end

        site.data['products']['doc_versions'][product] = {
          'current' => current_version,
          'base_path' => "/#{product}/documentation",
          'all' => sorted_versions
        }
      end

      # 2. Enrich docs collection and set permalinks to /documentation/<version>/<slug>/
      site.collections['docs']&.docs&.each do |doc|
        # E.g. doc.relative_path = "_docs/tildr/0.1.0/commands.md"
        if doc.relative_path =~ %r{\A_docs/([^/]+)/([^/]+)/(.+)\z}
          doc_product = Regexp.last_match(1)
          version = Regexp.last_match(2)
          rest = Regexp.last_match(3)

          # Auto-populate properties if they aren't explicitly defined
          doc.data['doc_product'] ||= doc_product
          doc.data['version'] ||= version
          doc.data['menu'] ||= doc_product

          # Force permalink to use /documentation/ instead of /docs/
          slug_path = rest.sub(/\.[^.]+\z/, '')
          if slug_path == 'index'
            doc.data['permalink'] = "/#{doc_product}/documentation/#{version}/"
          else
            doc.data['permalink'] = "/#{doc_product}/documentation/#{version}/#{slug_path}/"
          end
        end
      end

      # 3. Generate dynamic redirect pages for versioned routing
      site.data['products']['doc_versions'].each do |product, data|
        current = data['current']
        base_path = data['base_path']

        # Find all documents belonging to the current version of this product
        current_docs = site.collections['docs']&.docs&.select do |doc|
          doc.data['doc_product'] == product && doc.data['version'] == current
        end || []

        # Create index redirect: /<product>/documentation/ -> /<product>/documentation/<current>/
        target_index_url = "#{base_path}/#{current}/"
        redirect_dir = "#{product}/documentation"
        site.pages << RedirectPage.new(site, site.source, redirect_dir, 'index.html', target_index_url)

        # Create page redirects: /<product>/documentation/<slug>/ -> /<product>/documentation/<current>/<slug>/
        current_docs.each do |doc|
          url_parts = doc.url.split('/').reject(&:empty?)
          # The slug is the last part of the URL (after the version)
          slug = (url_parts.length > 3) ? url_parts.last : ''
          next if slug.empty? || slug == 'index'

          target_page_url = doc.url
          page_redirect_dir = "#{product}/documentation/#{slug}"
          site.pages << RedirectPage.new(site, site.source, page_redirect_dir, 'index.html', target_page_url)
        end
      end

      # 4. Generate legacy redirects from /docs/ to /documentation/ to prevent directory listing issues
      site.collections['docs']&.docs&.each do |doc|
        doc_product = doc.data['doc_product']
        version = doc.data['version']
        next unless doc_product && version

        url_parts = doc.url.split('/').reject(&:empty?)
        slug = (url_parts.length > 3) ? url_parts.last : ''

        old_dir = if slug.empty? || slug == 'index'
          "#{doc_product}/docs/#{version}"
        else
          "#{doc_product}/docs/#{version}/#{slug}"
        end

        site.pages << RedirectPage.new(site, site.source, old_dir, 'index.html', doc.url)
      end

      # Legacy base redirect: /<product>/docs/ -> /<product>/documentation/
      site.data['products']['doc_versions'].each do |product, data|
        old_base_dir = "#{product}/docs"
        new_base_url = "/#{product}/documentation/"
        site.pages << RedirectPage.new(site, site.source, old_base_dir, 'index.html', new_base_url)
      end
    end
  end

  class RedirectPage < Jekyll::PageWithoutAFile
    def initialize(site, base, dir, name, target_url)
      @site = site
      @base = base
      @dir  = dir
      @name = name
      self.process(@name)

      self.data = {
        'layout' => nil,
        'permalink' => "/#{dir}/"
      }

      self.content = <<~HTML
        <!DOCTYPE html>
        <html lang="en">
        <head>
          <meta charset="UTF-8">
          <title>Redirecting…</title>
          <link rel="canonical" href="#{target_url}" />
          <meta http-equiv="refresh" content="0; url=#{target_url}" />
          <script>window.location.replace('#{target_url}');</script>
        </head>
        <body>
          <p>Redirecting to <a href="#{target_url}">#{target_url}</a>…</p>
        </body>
        </html>
      HTML
    end
  end
end
