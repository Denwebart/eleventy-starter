import prettier from 'prettier';

let prettierConfig;

async function getPrettierConfig() {
  if (!prettierConfig) {
    prettierConfig = (await prettier.resolveConfig(import.meta.filename)) ?? {};
  }
  return prettierConfig;
}

export default function (eleventyConfig) {
  eleventyConfig.setServerOptions({
    port: 8080,
    // Show local network URLs so other devices on the same network can connect.
    showAllHosts: true,
    // Trigger live reload when Tailwind rebuilds the stylesheet.
    watch: ['dist/css/**/*.css'],
  });

  eleventyConfig.addPassthroughCopy('src/images');
  eleventyConfig.addPassthroughCopy('src/fonts');

  eleventyConfig.addFilter('rootPath', function (page) {
    const depth = (page.url.match(/\//g) || []).length - 1;
    return depth > 0 ? '../'.repeat(depth) : '';
  });

  eleventyConfig.addTransform('prettier', async (content, outputPath) => {
    if (outputPath && outputPath.endsWith('.html')) {
      return await prettier.format(content, {
        ...(await getPrettierConfig()),
        parser: 'html',
      });
    }
    return content;
  });

  return {
    htmlTemplateEngine: 'njk',
    dir: {
      input: 'src',
      output: 'dist',
      includes: '_includes',
      layouts: '_includes/layouts',
    },
  };
}
