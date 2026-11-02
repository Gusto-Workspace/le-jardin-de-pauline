/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  pageExtensions: ["page.js", "api.js"],
  async redirects() {
    // Keep former public photo URLs working after replacing their originals.
    const photos = {
      "home/hero.webp": 1600, "home/hero-detail.webp": 1600,
      "home/story.webp": 1600, "home/story-interior.webp": 1600, "home/story-tea.webp": 1600,
      "home/lunch.webp": 1600, "home/brunch.webp": 1600, "home/tea.webp": 1600,
      "home/craft-main.webp": 1600, "home/craft-detail.webp": 1600, "home/craft-drink.webp": 1600,
      "home/services-cake.webp": 1600, "home/drink-milk.jpg": 1280, "home/drink-pink.webp": 1600,
      "home/drink-latte.webp": 1600, "home/drink-coffee.webp": 1600, "home/door.webp": 1600,
      "carte-menus/hero-plate.webp": 1024, "carte-menus/hero-bao.webp": 1600,
      "carte-menus/hero-pastries.webp": 1600, "carte-menus/hero-tart.webp": 1600,
      "boissons/hero-verre.webp": 1086, "boissons/hero-gourmand.webp": 1600,
      "boissons/hero-5182.webp": 1600, "boissons/hero-3897.webp": 1600,
    };
    const aliases = {
      "home/door.webp": "home/story.webp",
      "home/tea.webp": "home/story-tea.webp",
      "home/brunch.webp": "home/hero-detail.webp",
      "home/drink-pink.webp": "home/craft-drink.webp",
    };
    return [
      ...Object.entries(photos).map(([path, width]) => ({
        source: `/img/${path}`,
        destination: `/img/${(aliases[path] || path).replace(/\.(webp|jpg)$/, `-${width}.webp`)}`,
        permanent: true,
      })),
      { source: "/carte-menus", destination: "/menus", permanent: true },
      { source: "/boissons", destination: "/drinks", permanent: true },
    ];
  },
};

module.exports = nextConfig;
