# frozen_string_literal: true

require_relative 'utils'

module Paginae
  # Create post draft
  class Draft
    def self.template(title, datetime)
      <<~YAML
        ---
        layout: post # Do not change
        banner: # <NAME>.[png|jpg]
        title: "#{title}"
        description: "Description of your post"
        date: #{datetime} -0300
        author:
          avatar: # your_avatar.jpg
          name: # "Your Name"
          description: |
            Your description
          socials:
            - title: # Personal Page
              icon: # bi bi-globe
              url: # https://example.com
            - title: # GitHub
              icon: # bi bi-github
              url: # https://github.com/ussername
        tags: [tag1, tag2, tag3]
        update_date:
        comments: false
        published: false
        ---

        <!-- Write from here your post !!! -->
      YAML
    end

    def self.create
      title, _, datetime, filename, = Paginae::Utils.engineer(
        Paginae::CONFIG['DRAFTS_DIR'],
        'Enter new draft title:',
        'draft'
      )
      puts "Creating new draft: #{filename}".cyan
      File.write(filename, template(title, datetime))
      puts 'Draft successfully created!'.green
      puts '[!] Note: To publish drafts, use: "npm run post:draft"'.yellow
    end
  end
end
