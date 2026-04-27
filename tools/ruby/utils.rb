# frozen_string_literal: true

module Paginae
  CONFIG = {
    'DRAFTS_DIR' => File.join('.', '_drafts'),
    'POSTS_DIR' => File.join('.', '_posts'),
    'DOCS_DIR' => File.join('.', '_docs'),
    'DATA_DIR' => File.join('.', '_data'),
    'PAGES_DIR' => File.join('.', '_pages'),
    'PRODUCTS_DIR' => File.join('.', 'products'),
    'CONFIG_YML' => File.join('.', '_config.yml'),
    'markdown_extension' => 'md'
  }.freeze

  # Utilities
  class Utils
    def self.create_directory(path)
      return if File.directory?(path)

      FileUtils.mkdir_p(path)
      puts ":: Folder '#{path}', created!".green
    end

    def self.slug_generator(parameter)
      parameter.downcase.strip.gsub(' ', '-').gsub(/[^\w-]/, '')
    end

    def self.datetime_generator(parameter)
      (ENV['date'] ? Time.parse(ENV['date']) : Time.now).strftime(parameter)
    rescue StandardError
      puts '[x] Error - date format must be YYYY-MM-DD, please check you typed it correctly!'.red
      exit 1
    end

    def self.confirm(message)
      print "#{message} [y/n]: ".blue
      answer = $stdin.gets.chomp.downcase
      until %w[y n].include?(answer)
        print "[!] Please type 'y' or 'n': ".yellow
        answer = $stdin.gets.chomp.downcase
      end
      answer
    end

    def self.ask_title(message)
      print "#{message}\n> ".blue
      $stdin.gets.chomp
    rescue Interrupt
      puts "\n[!] Approached by the user".yellow
      exit!
    end

    def self.build_filename(directory, type, slug, date)
      case type
      when 'page'
        File.join(directory, "#{slug}.#{CONFIG['markdown_extension']}")
      when 'doc'
        path = File.join(directory, slug)
        create_directory(path)
        File.join(path, "index.#{CONFIG['markdown_extension']}")
      else
        File.join(directory, "#{date}-#{slug}.#{CONFIG['markdown_extension']}")
      end
    end

    def self.ensure_overwrite(filename)
      return unless File.exist?(filename)

      answer = confirm("#{filename} already exists. Do you want to overwrite?")
      abort('Action aborted by user!') if answer == 'n'
    end

    def self.engineer(directory, message, type)
      create_directory(directory)

      title = ask_title(message)

      slug     = slug_generator(title)
      date     = datetime_generator('%Y-%m-%d')
      datetime = datetime_generator('%Y-%m-%d %R:%S')

      filename = build_filename(directory, type, slug, date)

      ensure_overwrite(filename)

      [title, date, datetime, filename, slug]
    end
  end
end
