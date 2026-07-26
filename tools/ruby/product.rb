# frozen_string_literal: true

require 'yaml'
require_relative 'utils'

module Paginae
  # Create product
  class Product
    def self.create
      title = ask_title
      slug  = Paginae::Utils.slug_generator(title)

      paths = build_paths(slug)

      Paginae::Utils.create_directory(paths[:folder])
      check_overwrite(paths[:file])

      write_product_file(paths[:file], title, slug)
      write_nav_entry(paths[:nav], title, slug)
    end

    # --------------------------

    def self.ask_title
      print "Enter the product name:\n> ".blue
      $stdin.gets.chomp
    rescue Interrupt
      puts "\n[!] Action cancelled by user".yellow
      exit!
    end

    def self.build_paths(slug)
      base = Paginae::CONFIG['PAGES_DIR']

      {
        folder: File.join(base, slug),
        file: File.join(base, slug, 'index.html'),
        nav: File.join(Paginae::CONFIG['DATA_DIR'], 'nav.yml')
      }
    end

    def self.check_overwrite(file)
      return unless File.exist?(file)

      answer = Paginae::Utils.confirm("#{file} already exists. Do you want to overwrite?")
      abort('Action aborted by user!'.red) if answer == 'n'
    end

    # --------------------------

    def self.write_product_file(filename, title, slug)
      File.write(filename, product_template(title, slug))
      puts ":: Product page ('#{title}') created in #{filename}!".green
    rescue StandardError => e
      puts "[x] Error creating product: #{e.message}".red
    end

    def self.write_nav_entry(nav_file, title, slug)
      File.open(nav_file, 'a') { |f| f.puts nav_template(title, slug) }
      puts ":: Product menu created on #{nav_file}!".green
    rescue StandardError => e
      puts "[x] Error creating product menu: #{e.message}".red
    end

    # --------------------------

    def self.product_template(title, slug)
      <<~HTML
        ---
        layout: base # Do not change
        key: #{slug} # Do not change
        category: products # Do not change
        order: # number
        banner: /assets/images/products/#{slug}/banner.png
        title: #{title}
        logo: # https://raw.githubusercontent.com/orbitbits/#{slug}/refs/heads/main/.github/logo/ ...
        description:
        tags: [tag1, tag2, tag3]
        carousel: false
        published: true
        stars:
          show_min: 5
          platform: github
        forks:
          show_min: 5
          platform: github
        permalink: /#{slug}/ # Do not change
        script: [#{slug}.js, effects.js]
        ---

        {% include assign.liquid %}
        {% include preloader.html type="spinner" %}
        {% include progress-container.html %}
        {% include navbar.html menu="#{slug}" brand=base_data.brand.light %}

        <main class="product-main">
          <div class="#{slug}">
            <section class="container" data-reveal>
              <h1>Section</h1>
            </section>
            <h1>{{ page.title | escape }}</h1>
          </div>
        </main>

        {% include footer.html menu="default" class="footer-#{slug}" brand=base_data.brand.light %}
      HTML
    end

    def self.nav_template(title, slug)
      <<~YML

        #{slug}:
          - label: #{title}
            href: "/products/#{slug}/#top"
            aria_label: #{title}
            title: #{title}
            icon: si si-xx
            url: true
      YML
    end
  end

  # List products
  class ProductList
    FRONT_MATTER_REGEX = /\A(---\s*\n.*?\n?)^((---|\.\.\.)\s*$\n?)/m.freeze

    def self.display
      products = product_files

      if products.empty?
        puts '[!] No products found'.yellow
        return
      end

      header
      products.each { |file| display_product(file) }
    end

    # --------------------------

    def self.product_files
      base = Paginae::CONFIG['PRODUCTS_DIR']
      Dir.glob(File.join(base, '*', 'index.html'))
    end

    def self.header
      puts "\nCurrent Products List".bold.blue
      puts '-' * 80
    end

    def self.display_product(file)
      data = front_matter(file)
      return unless data

      print_product(data, file)
    rescue StandardError => e
      puts "[x] Error reading #{file}: #{e.message}".red
    end

    def self.front_matter(file)
      content = File.read(file)
      return unless content =~ FRONT_MATTER_REGEX

      YAML.safe_load(Regexp.last_match(1))
    end

    def self.print_product(data, file)
      puts 'Product:   '.bold + title(data).cyan
      puts "Published: #{published(data)}"
      puts "Tags:      #{tags(data)}"
      puts "Path:      #{url(data, file)}"
      puts '-' * 80
    end

    # --------------------------

    def self.title(data)
      data['title'] || 'No Title'
    end

    def self.published(data)
      data['published'] ? 'YES'.green : 'NO'.red
    end

    def self.tags(data)
      data['tags'] ? data['tags'].join(', ') : 'none'
    end

    def self.url(data, file)
      data['permalink'] || file
    end
  end
end
