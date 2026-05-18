# frozen_string_literal: true

require 'fileutils'

Jekyll::Hooks.register :site, :post_write do |site|
  installers_root = File.join(site.source, 'installers')

  next unless Dir.exist?(installers_root)

  site.pages.each do |page|
    key = page.data['key']
    next unless key

    source_path = File.join(installers_root, key)
    next unless Dir.exist?(source_path)

    # Usa a URL real da página (ex: /smog/)
    page_dest_dir = File.join(site.dest, page.url)

    FileUtils.mkdir_p(page_dest_dir)

    files = Dir.glob("#{source_path}/*")
    next if files.empty?

    FileUtils.cp_r(files, page_dest_dir)

    Jekyll.logger.info 'Installers:', "Copied #{key} -> #{page.url}"
  end
end

# require 'fileutils'

# Jekyll::Hooks.register :site, :post_write do |site|
#   source = File.join(site.source, 'installers')
#   dest   = site.dest

#   next unless Dir.exist?(source)

#   Dir.each_child(source) do |product|
#     product_path = File.join(source, product)
#     next unless File.directory?(product_path)

#     target_path = File.join(dest, product)

#     FileUtils.mkdir_p(target_path)
#     FileUtils.cp_r(Dir.glob("#{product_path}/*"), target_path)

#     Jekyll.logger.info 'Installers:', "Copied #{product} -> /#{product}/"
#   end
# end
