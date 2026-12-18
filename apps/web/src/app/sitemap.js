const base = 'https://yash.plyxs.in';

export default function sitemap() {
  return [
    { url: `${base}/`, changeFrequency: 'monthly', priority: 1 },
    { url: `${base}/about`, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${base}/work`, changeFrequency: 'monthly', priority: 0.8 },
  ];
}
