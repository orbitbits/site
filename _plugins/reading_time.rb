# frozen_string_literal: true

# ReadingTimeFilter
#
# Liquid filter that estimates the reading time of a post based on
# word count, using configuration from _data/default.yml.
#
# It supports disabling via YAML and customizable labels.
module ReadingTimeFilter
  WORDS_PER_MINUTE = 180
  HTML_REGEX = %r{</?[^>]*>}.freeze

  def reading_time(input)
    config = read_time_config
    return '' unless config['enable']

    minutes = estimate_minutes(input)
    format_label(minutes, config)
  end

  private

  def read_time_config
    site = @context.registers[:site]
    site.data.dig('blog', 'post', 'read_time') || {}
  end

  def estimate_minutes(input)
    words = input.to_s.gsub(HTML_REGEX, '').split.size
    (words.to_f / WORDS_PER_MINUTE).ceil
  end

  def format_label(minutes, config)
    one_min   = config['equal_1_min']       || '1 min read'
    singular  = config['equal_more']        || '{n} min read'
    plural    = config['equal_more_plural'] || '{n} min read'

    return one_min if minutes <= 1

    template = minutes == 1 ? singular : plural
    template.gsub('{n}', minutes.to_s)
  end
end

Liquid::Template.register_filter(ReadingTimeFilter)
