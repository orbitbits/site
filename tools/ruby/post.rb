# frozen_string_literal: true

require 'yaml'
require_relative 'utils'

module Paginae
  # Create post in blog
  class Post
    def self.post
      drafts = draft_files
      return warn_no_drafts if drafts.empty?

      choice = ask_choice(drafts)

      handle_choice(choice, drafts)
    end

    def self.draft_files
      Dir.glob(
        File.join(
          Paginae::CONFIG['DRAFTS_DIR'],
          "*.#{Paginae::CONFIG['markdown_extension']}"
        )
      )
    end

    def self.warn_no_drafts
      puts "No files found in #{Paginae::CONFIG['DRAFTS_DIR']}".yellow
    end

    def self.ask_choice(drafts)
      show_menu(drafts)
      trap_ctrl_c
      $stdin.gets.strip.to_i
    end

    def self.show_menu(drafts)
      puts "Select the file to move:\n".cyan

      drafts.each_with_index do |file, index|
        puts "#{index + 1} - #{File.basename(file)}"
      end

      puts "#{drafts.size + 1} - move all"
      puts "#{drafts.size + 2} - cancel"
      print "\nEnter option number: ".cyan
    end

    def self.trap_ctrl_c
      trap('INT') do
        puts "\n[!] Operation canceled by user (Ctrl+C).".yellow
        exit!
      end
    end

    def self.handle_choice(choice, drafts)
      return move_all(drafts)  if choice == drafts.size + 1
      return cancel_operation  if choice == drafts.size + 2
      return move_one(choice, drafts) if choice.between?(1, drafts.size)

      invalid_option
    end

    def self.move_all(drafts)
      drafts.each { |f| move_file(f) }
      puts "\n[*] All drafts moved.".green
    end

    def self.move_one(choice, drafts)
      move_file(drafts[choice - 1])
    end

    def self.cancel_operation
      puts "\n[!] Operation canceled by user.".yellow
    end

    def self.invalid_option
      puts "\n[x] Invalid option.".red
    end

    def self.move_file(file)
      filename = File.basename(file)
      destination = File.join(Paginae::CONFIG['POSTS_DIR'], filename)

      return warn_exists(filename, destination) if File.exist?(destination)

      FileUtils.mv(file, destination)
      puts "[*] #{filename} moved.".green
    end

    def self.warn_exists(filename, destination)
      puts "[!] #{filename} already exists in #{destination}".yellow
    end
  end

  # List posts files
  class PostList
    def self.display
      posts = post_files
      args  = parse_args

      header(args)

      posts.sort.reverse_each do |file|
        render_post(file, args)
      end

      puts '-' * 90
    end

    def self.post_files
      Dir.glob(File.join(Paginae::CONFIG['POSTS_DIR'], '*.{md,markdown}'))
    end

    def self.parse_args
      ARGV.each_with_object({}) do |arg, h|
        next unless arg =~ /--([^=]+)=(.*)/

        h[Regexp.last_match(1)] = Regexp.last_match(2)
      end
    end

    def self.header(args)
      puts "\nBlog Posts List".bold.blue
      puts "Filters: Tag: #{args['tag'] || 'None'} | Date: #{args['date'] || 'None'}".cyan
      puts '-' * 90
    end

    def self.render_post(file, args)
      data = front_matter(file)
      return unless data
      return unless match_filters?(data, args)

      print_row(data)
    rescue StandardError => e
      puts "[x] Error reading #{file}: #{e.message}".red
    end

    def self.front_matter(file)
      content = File.read(file)
      return unless content =~ /\A(---\s*\n.*?\n?)^((---|\.\.\.)\s*$\n?)/m

      YAML.safe_load(
        Regexp.last_match(1),
        permitted_classes: [Time, Date]
      )
    end

    def self.match_filters?(data, args)
      match_tag?(data, args['tag']) &&
        match_date?(data, args['date'])
    end

    def self.match_tag?(data, tag)
      return true unless tag

      tags = data['tags'] || []
      tags.map(&:downcase).include?(tag.downcase)
    end

    def self.match_date?(data, date)
      return true unless date

      post_date = data['date'].to_s.split.first
      post_date == date
    end

    FORMAT = "%<date>-12s | %<pub>-3s | %<title>-30s | %<tags>s\n"

    def self.print_row(data)
      printf(
        FORMAT,
        date: formatted_date(data),
        pub: published_flag(data),
        title: formatted_title(data),
        tags: formatted_tags(data)
      )
    end

    def self.formatted_date(data)
      data['date'].to_s.split.first.cyan
    end

    def self.published_flag(data)
      data['published'] != false ? 'YES'.green : 'NO'.red
    end

    def self.formatted_title(data)
      (data['title'] || 'No Title')[0..28].ljust(30)
    end

    def self.formatted_tags(data)
      tags = data['tags'] || []
      tags.empty? ? 'none' : tags.join(', ').magenta
    end
  end
end
