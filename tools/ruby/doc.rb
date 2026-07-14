# frozen_string_literal: true

require 'fileutils'
require 'yaml'
require_relative 'utils'

module Paginae
  # Create doc in _doc folder with interactive prompts
  class Doc
    def self.create
      docs_dir = Paginae::CONFIG['DOCS_DIR']
      Paginae::Utils.create_directory(docs_dir)

      # 1. Get existing products
      existing_products = Dir.glob(File.join(docs_dir, '*'))
                             .select { |f| File.directory?(f) }
                             .map { |f| File.basename(f) }

      if existing_products.any?
        puts "Existing products with documentation: #{existing_products.join(', ')}".yellow
      end

      # 2. Get product slug from user
      print 'Enter product name (slug): '.blue
      product = $stdin.gets.chomp.strip.downcase
      if product.empty?
        puts '[x] Product name cannot be empty!'.red
        return
      end

      product_dir = File.join(docs_dir, product)

      # 3. Get version from user
      # Find existing versions to show
      existing_versions = []
      if File.directory?(product_dir)
        existing_versions = Dir.glob(File.join(product_dir, '*'))
                               .select { |f| File.directory?(f) }
                               .map { |f| File.basename(f) }
                               .sort_by { |v| Gem::Version.new(v) rescue Gem::Version.new("0.0.0") }
                               .reverse
      end

      if existing_versions.any?
        puts "Existing versions for #{product}: #{existing_versions.join(', ')}".yellow
      end

      print 'Enter new version (e.g. 0.3.0): '.blue
      version = $stdin.gets.chomp.strip
      if version.empty?
        puts '[x] Version cannot be empty!'.red
        return
      end

      # Validate version structure
      unless version =~ /\A\d+(\.\d+)*(-[a-zA-Z0-9.]+)?\z/
        puts '[x] Invalid version format! Should be like 1.0.0 or 0.2.0-beta'.red
        return
      end

      target_version_dir = File.join(product_dir, version)

      if File.directory?(target_version_dir)
        answer = Paginae::Utils.confirm("Version #{version} directory already exists. Do you want to overwrite it?")
        if answer == 'n'
          puts 'Aborted.'.red
          return
        end
        FileUtils.rm_rf(target_version_dir)
      end

      Paginae::Utils.create_directory(target_version_dir)

      # 4. Ask to copy from existing version
      copied = false
      if existing_versions.any?
        answer = Paginae::Utils.confirm('Do you want to copy the structure of an existing version?')
        if answer == 'y'
          default_copy_version = existing_versions.first
          print "Which version do you want to copy from? [default: #{default_copy_version}]: ".blue
          copy_version = $stdin.gets.chomp.strip
          copy_version = default_copy_version if copy_version.empty?

          source_dir = File.join(product_dir, copy_version)
          if File.directory?(source_dir)
            puts "Copying documentation structure from version #{copy_version} to #{version}...".cyan

            # Copy all markdown/HTML files
            Dir.glob(File.join(source_dir, '*')).each do |file_path|
              next if File.directory?(file_path)

              filename = File.basename(file_path)
              dest_path = File.join(target_version_dir, filename)

              content = File.read(file_path)

              # Update version metadata in frontmatter if present
              content = content.gsub(/^version:\s*["']?#{Regexp.escape(copy_version)}["']?/, "version: \"#{version}\"")
              # Update permalink path to use documentation and the new version
              content = content.gsub(%r{(permalink:\s*/#{Regexp.escape(product)}/)(?:docs|documentation)(/#{Regexp.escape(copy_version)}/)}, "\\1documentation\\2")
              content = content.gsub(%r{(permalink:\s*/#{Regexp.escape(product)}/documentation/)#{Regexp.escape(copy_version)}/}, "\\1#{version}/")

              File.write(dest_path, content)
            end

            puts 'Successfully copied structure!'.green
            copied = true
          else
            puts "[x] Source version directory #{source_dir} not found. Creating a blank page instead.".red
          end
        end
      end

      unless copied
        # Create a single index.md page
        print "Enter main document title [default: What is #{product.capitalize}?]: "
        title = $stdin.gets.chomp.strip
        title = "What is #{product.capitalize}?" if title.empty?

        datetime = Time.now.strftime('%Y-%m-%d %R:%S')

        index_content = <<~YAML
          ---
          layout: doc
          part: 1
          section: Introduction
          menu: #{product}
          version: "#{version}"
          doc_product: #{product}
          title: #{title}
          description: Manage and reproduce #{product} environment.
          date: #{datetime} -0300
          permalink: /#{product}/documentation/#{version}/
          ---

          # Introduction

          Write your content here!
        YAML

        index_file = File.join(target_version_dir, 'index.md')
        File.write(index_file, index_content)
        puts "Created basic documentation index: #{index_file}".green
      end

      # 5. Update _data/products.yml current version if the user wants to set it as current
      products_yml_path = File.join(Paginae::CONFIG['DATA_DIR'], 'products.yml')
      if File.exist?(products_yml_path)
        begin
          products_data = YAML.load_file(products_yml_path) || {}
          products_data['doc_versions'] ||= {}
          products_data['doc_versions'][product] ||= {}

          # Ask if user wants to make this version current/latest
          set_current = Paginae::Utils.confirm("Do you want to set version #{version} as the current/latest version for #{product}?")
          if set_current == 'y'
            products_data['doc_versions'][product]['current'] = version
            products_data['doc_versions'][product]['base_path'] = "/#{product}/documentation"
            products_data['doc_versions'][product].delete('all') # Clean up 'all' to let plugin auto-populate it

            File.write(products_yml_path, YAML.dump(products_data))
            puts "Updated #{products_yml_path} setting current version of #{product} to #{version}.".green
          end
        rescue StandardError => e
          puts "[x] Error updating #{products_yml_path}: #{e.message}".red
        end
      end

      puts 'Documentation successfully created!'.green
    end
  end
end
