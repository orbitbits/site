# frozen_string_literal: true

# Author : William C. Canin <http://williamcanin.github.io>

require 'colorize'
require_relative './tools/ruby/main'

# Namespace New
namespace :new do
  desc 'create new draft'
  task :draft do
    Paginae::Draft.create
  end
  desc 'Create new page'
  task :page do
    Paginae::Page.create
  end
  desc 'Create a new product in products/<name>/index.html'
  task :product do
    Paginae::Product.create

    print "\n> Do you want to create documentation for this product? (y/n): "
    resp = $stdin.gets.chomp.downcase

    if %w[y yes].include?(resp)
      puts 'Creating documentation...'
      Rake::Task['new:doc'].invoke
    else
      puts 'Finalized without creating documentation.'
    end
  end
  desc 'Create a new doc in _docs/<name>.md'
  task :doc do
    Paginae::Doc.create
  end
end

# Namespace Post
namespace :post do
  desc 'Move posts'
  task :draft do
    Paginae::Post.post
  end
end

# Namespace Blog
namespace :blog do
  desc 'Enable the blog'
  task :enable do
    Paginae::Blog.enable
  end

  desc 'Disable the blog'
  task :disable do
    Paginae::Blog.disable
  end
end

# Namespace Lists
namespace :list do
  desc 'List all products and their publication status'
  task :products do
    Paginae::ProductList.display
  end
  desc 'List all blog posts (Optional: tag=name date=YYYY-MM-DD)'
  task :posts do
    Paginae::PostList.display
  end
end
