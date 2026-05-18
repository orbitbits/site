# frozen_string_literal: true

Jekyll::Hooks.register :site, :post_read do |site|
  product_published = {}

  Dir.glob(File.join(site.source, '_pages', '*', 'index.*')).each do |path|
    content = File.read(path)
    next unless content.start_with?('---')

    front_matter = content.split('---')[1]
    next unless front_matter

    key = front_matter.match(/^key:\s*(\S+)/)&.[](1)
    published = front_matter.match(/^published:\s*(\S+)/)&.[](1)
    next unless key

    product_published[key] = published != 'false'
  end

  puts "\n=== PRODUCT MAP ==="
  product_published.each { |k, v| puts "  #{k} => #{v}" }

  site.collections['docs']&.docs&.reject! do |doc|
    menu = doc.data['menu']
    next false unless menu
    next false unless product_published.key?(menu)

    !product_published[menu]
  end
end
