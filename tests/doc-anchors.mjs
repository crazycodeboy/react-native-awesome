export function anchors(markdown) {
  const body = markdown.replace(/<!--[\s\S]*?-->|```[\s\S]*?```/g, '');
  const headings = Array.from(body.matchAll(/^#{1,6} (.+)$/gm), m =>
    m[1].toLowerCase().replace(/[^\p{L}\p{N}\s_-]/gu, '').replace(/ /g, '-'));
  const aliases = Array.from(body.matchAll(/<a name="([^"]+)"><\/a>/g), m => m[1]);
  return [...headings, ...aliases];
}
