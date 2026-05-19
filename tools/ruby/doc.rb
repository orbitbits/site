# frozen_string_literal: true

require_relative 'utils'

module Paginae
  # Create doc in _doc folder
  class Doc
    def self.template(title, datetime, slug)
      <<~YAML
        ---
        layout: doc # Do not change
        part: 1
        section: Introduction
        menu: # _data/nav.yml -> [name key]
        title: "#{title}"
        logo: # "https://raw.githubusercontent.com/orbitbits/#{slug}/refs/heads/main/.github/logo/#{slug}-git.svg"
        description: "Description of your post"
        date: #{datetime} -0300
        tags: [tag1, tag2, tag3]
        update_date:
        permalink: /#{slug}/documentation/ # Do not change
        ---

        <!-- Write from here your post !!! -->
      YAML
    end

    def self.create
      title, _, datetime, filename, slug =
        Paginae::Utils.engineer(
          Paginae::CONFIG['DOCS_DIR'],
          'Enter new documentation title:',
          'doc'
        )

      puts "Creating new doc: #{filename}".cyan

      File.write(filename, template(title, datetime, slug))

      puts 'Documentation successfully created!'.green
    end
  end
end
