# frozen_string_literal: true

require 'colorize'
require_relative 'utils'

module Paginae
  # Enable or disable the blog entrypoints used by Jekyll and the navbar.
  class Blog
    BLOG_INDEX = File.join('.', 'blog', 'index.html')
    NAV_DATA = File.join(Paginae::CONFIG['DATA_DIR'], 'nav.yml')
    BLOG_HREF = '/blog/'

    def self.enable
      toggle(true)
    end

    def self.disable
      toggle(false)
    end

    def self.toggle(value)
      update_blog_index(value)
      update_nav_item(value)

      state = value ? 'enabled' : 'disabled'
      puts "[*] Blog #{state}.".green
    end

    def self.update_blog_index(value)
      abort_missing(BLOG_INDEX)

      content = File.read(BLOG_INDEX)
      updated = replace_or_insert_front_matter_value(content, 'published', value)
      File.write(BLOG_INDEX, updated)
    end

    def self.update_nav_item(value)
      abort_missing(NAV_DATA)

      lines = File.readlines(NAV_DATA)
      href_index = lines.find_index { |line| line.match?(/href:\s*["']?#{Regexp.escape(BLOG_HREF)}["']?\s*$/) }
      abort "[x] Blog nav item not found in #{NAV_DATA}".red unless href_index

      enable_index = find_enable_line(lines, href_index)
      replacement = "#{lines[href_index][/^\s*/]}enable: #{value}\n"

      if enable_index
        lines[enable_index] = "#{lines[enable_index][/^\s*/]}enable: #{value}\n"
      else
        lines.insert(href_index + 1, replacement)
      end

      File.write(NAV_DATA, lines.join)
    end

    def self.replace_or_insert_front_matter_value(content, key, value)
      unless content.start_with?("---\n")
        abort "[x] #{BLOG_INDEX} must start with YAML front matter.".red
      end

      end_match = content.match(/\A---\n.*?\n---\n/m)
      abort "[x] Front matter end not found in #{BLOG_INDEX}".red unless end_match

      front_matter = end_match[0]
      rest = content[end_match[0].length..]

      if front_matter.match?(/^#{Regexp.escape(key)}:\s*\S+\s*$/)
        front_matter = front_matter.gsub(/^#{Regexp.escape(key)}:\s*\S+\s*$/, "#{key}: #{value}")
      else
        front_matter = front_matter.sub(/\n---\n\z/, "\n#{key}: #{value}\n---\n")
      end

      "#{front_matter}#{rest}"
    end

    def self.find_enable_line(lines, href_index)
      href_indent = lines[href_index][/^\s*/].size
      index = href_index + 1

      while index < lines.length
        line = lines[index]
        indent = line[/^\s*/].size
        break if line.match?(/^\s*-\s+\w/) && indent <= href_indent
        break if line.match?(/^\S/) && indent.zero?

        return index if line.match?(/^\s*enable:\s*/)

        index += 1
      end

      nil
    end

    def self.abort_missing(path)
      abort "[x] File #{path} not found.".red unless File.exist?(path)
    end
  end
end
