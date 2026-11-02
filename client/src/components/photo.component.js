import Head from "next/head";
import NextImage from "next/image";

// Photographs prepared in public/img; other images keep Next's existing behaviour.
const prepared = {
  "/img/home/hero.webp": 1600,
  "/img/home/hero-detail.webp": 1600,
  "/img/home/story.webp": 1600,
  "/img/home/story-interior.webp": 1600,
  "/img/home/story-tea.webp": 1600,
  "/img/home/lunch.webp": 1600,
  "/img/home/brunch.webp": 1600,
  "/img/home/tea.webp": 1600,
  "/img/home/craft-main.webp": 1600,
  "/img/home/craft-detail.webp": 1600,
  "/img/home/craft-drink.webp": 1600,
  "/img/home/services-cake.webp": 1600,
  "/img/home/drink-milk.jpg": 1280,
  "/img/home/drink-pink.webp": 1600,
  "/img/home/drink-latte.webp": 1600,
  "/img/home/drink-coffee.webp": 1600,
  "/img/home/door.webp": 1600,
  "/img/carte-menus/hero-plate.webp": 1024,
  "/img/carte-menus/hero-bao.webp": 1600,
  "/img/carte-menus/hero-pastries.webp": 1600,
  "/img/carte-menus/hero-tart.webp": 1600,
  "/img/boissons/hero-verre.webp": 1086,
  "/img/boissons/hero-gourmand.webp": 1600,
  "/img/boissons/hero-5182.webp": 1600,
  "/img/boissons/hero-3897.webp": 1600,
};

// These originals were byte-identical; share their prepared files as well.
const aliases = {
  "/img/home/door.webp": "/img/home/story.webp",
  "/img/home/tea.webp": "/img/home/story-tea.webp",
  "/img/home/brunch.webp": "/img/home/hero-detail.webp",
  "/img/home/drink-pink.webp": "/img/home/craft-drink.webp",
};

export default function Photo({ src, alt, fill, priority, sizes, style, loading, unoptimized, ...props }) {
  if (!prepared[src]) return <NextImage src={src} alt={alt} fill={fill} priority={priority} sizes={sizes} style={style} loading={loading} unoptimized={unoptimized} {...props} />;

  const widths = [480, 960, prepared[src]];
  const path = (width) => (aliases[src] || src).replace(/\.(webp|jpg)$/, `-${width}.webp`);
  const srcSet = widths.map((width) => `${path(width)} ${width}w`).join(", ");
  const imageSizes = sizes || "100vw";
  return <>
    {priority && <Head><link rel="preload" as="image" imageSrcSet={srcSet} imageSizes={imageSizes} fetchPriority="high" /></Head>}
    <img {...props} src={path(widths[widths.length - 1])} srcSet={srcSet} sizes={imageSizes} alt={alt}
      loading={priority ? "eager" : loading || "lazy"} fetchPriority={priority ? "high" : undefined} decoding="async"
      style={fill ? { position: "absolute", height: "100%", width: "100%", inset: 0, color: "transparent", ...style } : style} />
  </>;
}
