# frozen_string_literal: true

require 'net/http'
require 'uri'

module Jekyll
  class RawFile < Liquid::Tag
    @@cache = {}

    # def initialize(tag_name, input, tokens)
    #   super
    #   @url = input.strip
    # end

    # def sanitize_content(body)
    #   # Garante UTF-8 válido
    #   body = body.force_encoding('UTF-8')
    #   body = body.encode('UTF-8', invalid: :replace, undef: :replace, replace: '�')

    #   # Remove BOM se existir
    #   body = body.sub(/\A\uFEFF/, '')

    #   # Normaliza quebras de linha
    #   body = body.gsub("\r\n", "\n")

    #   # Remove linhas SPDX
    #   body.lines.reject { |line| line.strip.start_with?('SPDX-License-Identifier:') }.join
    # end

    # def fetch_content(url)
    #   return @@cache[url] if @@cache.key?(url)

    #   uri = URI.parse(url)

    #   # TODO: Se não tiver conexão com internet aborta o plugin
    #   response = Net::HTTP.start(uri.host, uri.port, use_ssl: uri.scheme == 'https') do |http|
    #     request = Net::HTTP::Get.new(uri)
    #     http.request(request)
    #   end

    #   if response.is_a?(Net::HTTPSuccess)
    #     body = sanitize_content(response.body)
    #     @@cache[url] = body
    #   else
    #     @@cache[url] = "Error searching for license (HTTP #{response.code})"
    #   end

    #   @@cache[url]
    # rescue StandardError => e
    #   "Error searching for license: #{e.message}"
    # end

    # def render(context)
    #   content = fetch_content(@url)
    #   "\n#{content}\n"
    # end
  end
end

Liquid::Template.register_tag('rawfile', Jekyll::RawFile)
