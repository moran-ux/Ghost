import fs from 'node:fs';
const out = (n, o) => fs.writeFileSync('__spring_canvas__/' + n + '.json', JSON.stringify(o));
const day = (n) => new Date(Date.now() - n * 864e5);
const ymd = (d) => d.toISOString().slice(0, 10);
const iso = (d) => d.toISOString();

// member counts: 90 days growth
const ms = []; let free = 820, paid = 96;
for (let i = 90; i >= 0; i--) {
  const nf = Math.round(2 + 4 * Math.abs(Math.sin(i / 3))); const np = i % 4 === 0 ? 1 : 0;
  free += nf; paid += np;
  ms.push({ date: ymd(day(i)), paid, free, comped: 4, gift: 0, paid_subscribed: np, paid_canceled: i % 11 === 0 ? 1 : 0 });
}
out('member_count', { stats: ms, meta: { totals: { paid, free, comped: 4, gift: 0 } } });

const mrr = []; let m = 61200;
for (let i = 90; i >= 0; i--) { m += i % 4 === 0 ? 500 : 0; mrr.push({ date: ymd(day(i)), mrr: m, currency: 'usd' }); }
out('mrr', { stats: mrr, meta: { totals: [{ currency: 'usd', mrr: m }] } });

const subs = [];
for (let i = 90; i >= 0; i--) {
  subs.push({ date: ymd(day(i)), tier: 'Premium', cadence: 'month', positive_delta: i % 4 === 0 ? 1 : 0, negative_delta: i % 11 === 0 ? 1 : 0, signups: i % 4 === 0 ? 1 : 0, cancellations: i % 11 === 0 ? 1 : 0, count: 96 });
}
out('subscriptions', { stats: subs, meta: { tiers: ['Premium'], cadences: ['month'], totals: [{ tier: 'Premium', cadence: 'month', count: paid }] } });

const author = { id: '1', name: 'Owner User', slug: 'owner', email: 'owner@test.com', profile_image: null, url: 'http://localhost:2368/author/owner/' };
const titles = ['Designing for the long term', 'What we learned shipping weekly', 'A field guide to quiet interfaces', 'Why newsletters still win', 'Notes from the studio'];
const posts = titles.map((t, i) => {
  const d = day(2 + i * 5);
  const slug = t.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/-$/, '');
  return {
    id: 'post' + (i + 1) + 'a1b2c3d4e5f60718293a4b', uuid: '00000000-0000-4000-8000-00000000000' + (i + 1), title: t, slug, status: 'published', visibility: 'public',
    created_at: iso(d), updated_at: iso(d), published_at: iso(d), url: 'http://localhost:2368/' + slug + '/', feature_image: null, featured: false,
    excerpt: 'A short look at ' + t.toLowerCase() + '.', custom_excerpt: null, email_only: false, email: null, newsletter: null,
    authors: [author], primary_author: author, tags: [], primary_tag: null, tiers: [], reading_time: 4 + i, count: { clicks: 0 },
  };
});
out('posts', { posts: posts.slice(0, 1), meta: { pagination: { page: 1, limit: 1, pages: 5, total: 5, next: 2, prev: null } } });
out('top_posts_views', { stats: posts.map((p, i) => ({ post_id: p.id, title: p.title, published_at: p.published_at, feature_image: null, status: 'published', authors: 'Owner User', views: 3400 - i * 520, sent_count: 900, opened_count: 540 - i * 40, open_rate: (540 - i * 40) / 9, clicked_count: 120 - i * 10, click_rate: (120 - i * 10) / 9, members: 42 - i * 6, free_members: 34 - i * 5, paid_members: 8 - i })) });
out('post_stats', { stats: [{ id: posts[0].id, recipient_count: 900, opened_count: 540, open_rate: 60, member_delta: 42, free_members: 34, paid_members: 8, visitors: 3400 }] });
out('theme_active', { themes: [{ name: 'casper', package: { name: 'casper', description: 'A clean, minimal default theme', version: '5.0.0', author: { name: 'Ghost Foundation' } }, active: true, templates: [] }] });
out('themes', { themes: [{ name: 'casper', package: { name: 'casper', description: 'A clean, minimal default theme', version: '5.0.0' }, active: true, templates: [] }] });
out('members_probe', { members: [], meta: { pagination: { page: 1, limit: 1, pages: 1, total: paid + free + 4, next: null, prev: null } } });
console.log('ok');
