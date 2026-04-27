# frozen_string_literal: true

# --------------------------------------------------------------------
#
# Plugin:       Imager
# Description:  Adds an Image using bootstrap class to responsive.
# Author:       William Canin
#
# Install:      Put into your _plugins dir in your Jekyll site
# Usage:        Add in post: {% imager your_image.(png|jpg|bmp)|<left|right|center> %}
#
# --------------------------------------------------------------------

module Jekyll
  module Imager
    # Register in Jekyll tag
    class Main < Liquid::Tag
      def initialize(tag_name, input, tokens)
        super
        @input = input.strip
        raise 'Imager: No images were passed to the plugin!' if @input.empty?
      end

      def render(context)
        img, align = parse_input
        baseurl, env = extract_context(context)

        src, base_path = build_paths(baseurl, img)
        sources = modern_sources(env, base_path)

        build_html(src, img, align, sources)
      end

      def parse_input
        parts = @input.split('|')
        img   = parts[0].to_s.strip
        align = parts[1].to_s.strip.downcase

        raise 'Imager: The image name cannot be empty!' if img.empty?

        [img, align.empty? ? 'center' : align]
      end

      def extract_context(context)
        baseurl = context['site.baseurl'].to_s.gsub(%r{/$}, '')
        env     = context['jekyll.environment'].to_s
        [baseurl, env]
      end

      def build_paths(baseurl, img)
        base = "#{baseurl}/assets/images/blog/#{img}"
        base_path = base.gsub(/\.(png|jpe?g|bmp)$/i, '')
        [base, base_path]
      end

      def modern_sources(env, base_path)
        return '' unless env == 'production'

        <<~HTML
          <source srcset="#{base_path}.avif" type="image/avif">
          <source srcset="#{base_path}.webp" type="image/webp">
        HTML
      end

      def build_html(src, img, align, sources)
        style = align == 'center' ? 'max-width: 300px;' : "max-width: 300px; float: #{align};"

        <<~HTML
          <div class="imager__plugin">
            <picture>
              #{sources.strip}
              <img style="#{style}" class="imager__plugin-img" src="#{src}" title="#{img}" alt="#{img}">
            </picture>
          </div>
        HTML
      end
    end
  end
end

Liquid::Template.register_tag('imager', Jekyll::Imager::Main)
