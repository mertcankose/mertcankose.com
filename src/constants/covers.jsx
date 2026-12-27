// Files are named <work name>.<tall|wide>.webp, so the card knows the shape before the image loads.
// When a cover changes, add or raise a suffix (.v2) so browsers do not show the old one from their cache
const files = import.meta.glob("../assets/images/covers/*.webp", { eager: true, import: "default" });

export const covers = Object.fromEntries(
  Object.entries(files).map(([path, src]) => {
    const [name, shape] = path.split("/").pop().split(".");
    return [name, { src, shape }];
  })
);
