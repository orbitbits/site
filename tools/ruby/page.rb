# frozen_string_literal: true

require_relative 'utils'

module Paginae
  # Create page site
  class Page
    def self.template(title, datetime, permalink)
      <<~YAML
        ---
        layout: page # Do not change
        menu: # _data/nav.yml -> [name key]
        width: # 960px
        title: "#{title}"
        author: # "Your Name"
        date: #{datetime} -0300
        update_date:
        published: false
        permalink: /#{permalink}/ # Do not change
        ---

        <!-- Write from here your page !!! -->
      YAML
    end

    def self.nav_hint(title, permalink)
      <<~YML
        - label: #{title}
          href: "/#{permalink}/"
          aria_label: #{title}
          title: #{title}
          icon: # bi bi-person-fill
          enable: true
      YML
    end

    def self.slugify(title)
      title.downcase.strip.gsub(' ', '-').gsub(/[^\w-]/, '')
    end

    def self.messages(title, permalink)
      puts '[*] Created successfully!'.green
      puts "\nNote:".yellow
      puts '  Remember to set "published" to "true" to publish.'.yellow
      puts '  If you wish, add this page to the "_data/nav.yml" file:'.yellow
      puts
      puts nav_hint(title, permalink).yellow
    end

    def self.create
      title, _, datetime, filename =
        Paginae::Utils.engineer(
          Paginae::CONFIG['PAGES_DIR'],
          'Enter new page title:',
          'page'
        )

      puts ":: Creating new page: #{filename}".cyan

      permalink = slugify(title)

      File.write(filename, template(title, datetime, permalink))

      messages(title, permalink)
    end
  end
end
