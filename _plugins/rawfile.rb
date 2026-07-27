# frozen_string_literal: true

require 'net/http'
require 'uri'
require 'cgi'

module Jekyll
  # Liquid tag for fetching and embedding raw remote file content.
  class RawFile < Liquid::Tag
    NETWORK_ERRORS = [
      SocketError,
      Errno::ECONNREFUSED,
      Errno::EHOSTUNREACH,
      Net::OpenTimeout,
      Net::ReadTimeout,
      IOError
    ].freeze

    @cache = {}

    class << self
      attr_reader :cache
    end

    def initialize(tag_name, input, tokens)
      super
      parts = input.strip.split
      @url = parts.shift
      @code = parse_code(parts)
    end

    def render(_context)
      content = fetch_content(@url)
      return "\n" if content.empty?

      if @code
        "```plaintext\n#{content}\n```\n"
      else
        escaped = CGI.escapeHTML(content)
        "<pre>\n#{escaped}</pre>\n"
      end
    end

    private

    def parse_code(parts)
      parts.each do |part|
        next unless part.start_with?('code=')

        value = part.split('=', 2).last.downcase
        return %w[true 1].include?(value)
      end

      true
    end

    def fetch_content(url)
      return cached_content(url) if cached?(url)

      self.class.cache[url] = request_content(url)
    end

    def cached?(url)
      self.class.cache.key?(url)
    end

    def cached_content(url)
      self.class.cache[url]
    end

    def request_content(url)
      uri = URI.parse(url)
      response = perform_request(uri)

      return '' unless response.is_a?(Net::HTTPSuccess)

      sanitize_content(response.body)
    rescue *NETWORK_ERRORS
      ''
    rescue StandardError => e
      "Error searching for license: #{e.message}"
    end

    def perform_request(uri)
      Net::HTTP.start(
        uri.host,
        uri.port,
        use_ssl: uri.scheme == 'https',
        open_timeout: 3,
        read_timeout: 5
      ) do |http|
        request = Net::HTTP::Get.new(uri)
        http.request(request)
      end
    end

    def sanitize_content(body)
      content = body.force_encoding('UTF-8')
      content = normalize_encoding(content)
      content = remove_bom(content)
      content = normalize_line_endings(content)

      remove_spdx_lines(content)
    end

    def normalize_encoding(content)
      content.encode(
        'UTF-8',
        invalid: :replace,
        undef: :replace,
        replace: '�'
      )
    end

    def remove_bom(content)
      content.sub(/\A\uFEFF/, '')
    end

    def normalize_line_endings(content)
      content.gsub("\r\n", "\n")
    end

    def remove_spdx_lines(content)
      content.lines.reject do |line|
        line.strip.start_with?('SPDX-License-Identifier:')
      end.join
    end
  end
end

Liquid::Template.register_tag('rawfile', Jekyll::RawFile)
