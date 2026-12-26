import assert from "node:assert/strict";
import { existsSync, readdirSync, readFileSync } from "node:fs";
import test from "node:test";

// `npm test` exports the static site to out/ before these run.
const out = new URL("../out/", import.meta.url);
const read = (file) => readFileSync(new URL(file, out), "utf8");

const pages = {
  about: read("index.html"),
  publications: read("publications.html"),
  projects: read("projects.html"),
  blog: read("blog.html"),
  videos: read("videos.html"),
  notFound: read("404.html"),
};
const scholarConfig = JSON.parse(
  readFileSync(new URL("../app/scholar.json", import.meta.url), "utf8"),
);
const scholarSnapshot = read("scholar/profile.html");
const allPosts = readdirSync(new URL("../content/blog/", import.meta.url))
  .filter((name) => name.endsWith(".md") && !name.startsWith("_"))
  .map((name) => ({
    slug: name.replace(/\.md$/, ""),
    source: readFileSync(
      new URL(`../content/blog/${name}`, import.meta.url),
      "utf8",
    ),
  }));
const isDraft = ({ source }) =>
  /^draft:\s*true\s*$/m.test(
    source.match(/^---\r?\n([\s\S]*?)\r?\n---/)?.[1] ?? "",
  );
const postFiles = allPosts.filter((post) => !isDraft(post));
const draftFiles = allPosts.filter(isDraft);

function imageSources(html) {
  return [...html.matchAll(/<img\b[^>]*\ssrc="\/([^"]+)"/g)].map(
    ([, source]) => source,
  );
}

test("every exported page is script-free and its files exist", () => {
  for (const [name, html] of Object.entries(pages)) {
    assert.doesNotMatch(html, /<script\b/i, name);
    assert.doesNotMatch(html, /<button\b/i, name);
    const stylesheet = html.match(
      /<link rel="stylesheet" href="\/([^"]+)"/,
    )?.[1];
    assert.ok(stylesheet, `${name} links a stylesheet`);
    assert.ok(existsSync(new URL(stylesheet, out)), `${stylesheet} exists`);
    for (const source of imageSources(html)) {
      assert.ok(existsSync(new URL(source, out)), `${source} exists`);
    }
  }
  assert.ok(existsSync(new URL(".nojekyll", out)));
  assert.ok(existsSync(new URL("favicon.svg", out)));
});

test("pages share navigation and mark the current page", () => {
  for (const [name, html] of Object.entries(pages)) {
    const nav = html.match(/<nav aria-label="Pages">[\s\S]*?<\/nav>/)?.[0];
    assert.ok(nav, name);
    for (const href of [
      "/",
      "/publications",
      "/projects",
      "/blog",
      "/videos",
    ]) {
      assert.ok(nav.includes(`href="${href}"`), `${name} links ${href}`);
    }
  }
  assert.match(pages.about, /href="\/" aria-current="page"/);
  assert.match(pages.publications, /href="\/publications" aria-current="page"/);
  assert.match(pages.projects, /href="\/projects" aria-current="page"/);
  assert.match(pages.blog, /href="\/blog" aria-current="page"/);
  assert.match(pages.videos, /href="\/videos" aria-current="page"/);
  assert.doesNotMatch(pages.notFound, /aria-current="page"/);
  assert.match(pages.notFound, /Page not found/);
});

test("about page shows the photo, bio, and labelled contact links", () => {
  const html = pages.about;
  assert.match(html, /<title>Sunghoo Jung<\/title>/);
  assert.match(html, /<h1>Sunghoo Jung<\/h1>/);
  assert.match(html, /<img[^>]+class="profile-photo"[^>]+alt="Sunghoo Jung"/);
  assert.match(html, /Now I bring that way of thinking to the problems I face/);
  assert.match(html, /getting down to first principles/);
  assert.match(html, /href="https:\/\/www\.sixtyfour\.ai\/"[^>]*>Sixtyfour</);
  // The site owner asked to leave school and the labs out of the bio.
  assert.doesNotMatch(html, /Rutgers|TRAIL|research assistant/);
  assert.match(html, /I started programming at 14/);
  // Icon-only links need a name for screen readers.
  for (const label of ["Email", "GitHub", "LinkedIn", "X", "Google Scholar"]) {
    assert.match(html, new RegExp(`<a[^>]+aria-label="${label}"`));
  }
  assert.match(html, /href="mailto:[^"]+"/);
  assert.match(html, /href="https:\/\/github\.com\/sunghoojung"/);
  assert.match(html, /href="https:\/\/www\.linkedin\.com\/in\/sunghoo-jung"/);
  assert.match(html, /href="https:\/\/x\.com\/sunghoo_jung"/);
  assert.match(
    html,
    /rel="canonical" href="https:\/\/sunghoojung\.github\.io\/?"/,
  );
});

test("publications link to their DOIs", () => {
  const html = pages.publications;
  assert.match(html, /<h1>Publications<\/h1>/);
  assert.match(html, /Lipid droplets promote aberrant liquid-liquid phase/);
  assert.match(html, /Protocol for automated analysis of biological images/);
  assert.match(html, /href="https:\/\/doi\.org\/10\.1038\/s44319-026-00856-8"/);
  assert.match(
    html,
    /href="https:\/\/doi\.org\/10\.1016\/j\.xpro\.2026\.104368"/,
  );
});

test("Google Scholar is framed from a saved, inert copy", () => {
  const html = pages.publications;
  const frame = html.match(/<iframe\b[^>]*>/)?.[0];
  assert.ok(frame, "the page has a Scholar iframe");
  // Scholar forbids cross-site framing, so the frame must stay same-origin.
  assert.match(frame, /src="\/scholar\/profile\.html"/);
  assert.match(frame, /title="Google Scholar profile of Sunghoo Jung"/);
  assert.match(frame, /sandbox="allow-popups allow-popups-to-escape-sandbox"/);
  assert.ok(
    html.includes(
      `href="${scholarConfig.profileUrl.replaceAll("&", "&amp;")}"`,
    ),
    "the page links to the live Scholar profile",
  );

  assert.match(scholarConfig.savedAt, /^\d{4}-\d{2}-\d{2}$/);
  assert.match(scholarSnapshot, /id="gsc_prf"/);
  assert.match(scholarSnapshot, /id="gsc_a_t"/);
  assert.doesNotMatch(scholarSnapshot, /<script\b/i);
  assert.match(
    scholarSnapshot,
    /Content-Security-Policy[^>]+script-src 'none'/,
  );
  assert.match(
    scholarSnapshot,
    /<base href="https:\/\/scholar\.google\.com\/" target="_blank">/,
  );
});

test("each project is one line: its links, its name, and a short phrase", () => {
  const html = pages.projects;
  assert.match(html, /<h1>Projects<\/h1>/);
  const items = [...html.matchAll(/<li id="([^"]+)">([\s\S]*?)<\/li>/g)].map(
    ([, id, item]) => ({ id, item }),
  );
  assert.equal(items.length, 7);
  for (const { id, item } of items) {
    const [tags, rest] = item.split('<strong class="project-title">');
    assert.ok(rest, `${id} has a title`);
    for (const [, href, label] of tags.matchAll(
      /\[<a href="([^"]+)"[^>]*>([^<]+)<\/a>\]/g,
    )) {
      if (label === "poster") {
        // A poster is an image published with the site.
        assert.match(href, /^\/images\/projects\/[^/]+\.webp$/, id);
        assert.ok(existsSync(new URL(href.slice(1), out)), `${href} exists`);
      } else if (label === "blog") {
        // A post on this site.
        assert.match(href, /^\/blog\/[a-z0-9-]+$/, id);
        assert.ok(
          existsSync(new URL(`${href.slice(1)}.html`, out)),
          `${href} exists`,
        );
      } else if (label === "site" && href.startsWith("/")) {
        // A standalone page published under public/.
        assert.match(href, /^\/[a-z0-9-]+\/$/, id);
        assert.ok(
          existsSync(new URL(`${href.slice(1)}index.html`, out)),
          `${href} exists`,
        );
      } else if (label === "site") {
        // The project's own live address, opened in a new tab.
        assert.equal(new URL(href).protocol, "https:", id);
        assert.match(
          tags,
          /target="_blank" rel="noreferrer noopener">site</,
          id,
        );
      } else {
        assert.equal(new URL(href).hostname, `${label}.com`, `${id}: ${label}`);
      }
    }
    const [title, summary] = rest.split("</strong>\u00a0- ");
    assert.ok(summary, `${id}: a no-break space joins the dash to the title`);
    // Lines of 100 to 102 characters fill about 93% of the 832px column,
    // leaving room for system fonts wider than the one measured.
    const text = `${tags.replace(/<[^>]+>/g, "")}${title} - ${summary}`;
    assert.ok(text.length <= 102, `stays one line: ${text}`);
    assert.doesNotMatch(summary, /[.<]/, `${id}: one plain phrase`);
  }
  // The About page links to /projects#reverse-engineering-browser.
  assert.ok(items.some(({ id }) => id === "reverse-engineering-browser"));
  assert.match(
    html,
    /<li id="playscroll"><span class="project-tag">\[<a href="https:\/\/playscroll-two\.vercel\.app\/"/,
  );
  assert.deepEqual(
    items.slice(0, 3).map(({ id }) => id),
    ["reverse-engineering-browser", "opensea-monitor", "astra"],
    "the projects behind the bio come first",
  );
  assert.match(html, /Astra NFT Bot/);
  assert.match(html, /\$100 million of NFTs/);
  assert.doesNotMatch(html, /New Brunswick Crime Tracker|NG-AutoLNS/);
  assert.match(html, /OpenSea Monitor/);
  assert.match(html, /hCaptcha Solver/);
  assert.match(html, /\$100,000/);
});

test("blog lists each post and exports a page for it", () => {
  assert.match(pages.blog, /<h1>Blog<\/h1>/);
  assert.equal(read("blog/index.html"), pages.blog);
  if (postFiles.length === 0) {
    assert.match(pages.blog, /No posts yet\./);
  }
  for (const { slug } of postFiles) {
    assert.ok(pages.blog.includes(`href="/blog/${slug}"`), slug);
    const post = read(`blog/${slug}.html`);
    assert.doesNotMatch(post, /<script\b/i, slug);
    assert.match(post, /<article class="post">/);
    // A link to the post shares its own 1200×630 card.
    assert.match(
      post,
      /<meta name="twitter:card" content="summary_large_image"/,
    );
    const card = post.match(
      /<meta property="og:image" content="https:\/\/sunghoojung\.github\.io\/([^"]+)"/,
    )?.[1];
    assert.equal(card, `og/${slug}.png`, slug);
    const png = readFileSync(new URL(card, out));
    assert.deepEqual(
      [png.readUInt32BE(16), png.readUInt32BE(20)],
      [1200, 630],
      `${card} is 1200×630`,
    );
  }
  // Drafts are for `npm run dev` only: no page, no link, no pictures.
  for (const { slug } of draftFiles) {
    assert.ok(!pages.blog.includes(slug), `${slug} is not listed`);
    assert.ok(!existsSync(new URL(`blog/${slug}.html`, out)), slug);
    assert.ok(!existsSync(new URL(`images/blog/${slug}`, out)), slug);
    assert.ok(!existsSync(new URL(`og/${slug}.png`, out)), slug);
  }
  // The template explains the format and must never be published.
  assert.ok(!existsSync(new URL("blog/_template.html", out)));
  assert.doesNotMatch(pages.blog, /Title of the post/);
});

test("videos link to their posts on X with a local poster frame", () => {
  const html = pages.videos;
  assert.match(html, /<h1>Videos<\/h1>/);
  assert.match(html, /<title>Videos \| Sunghoo Jung<\/title>/);
  const items = [...html.matchAll(/<li id="([^"]+)">([\s\S]*?)<\/li>/g)];
  assert.equal(items.length, 4);
  const dates = [];
  for (const [, id, item] of items) {
    assert.match(
      item,
      /<a href="https:\/\/x\.com\/sunghoo_jung\/status\/\d+" target="_blank" rel="noreferrer noopener">/,
      id,
    );
    const thumb = item.match(/<img src="\/(images\/videos\/[^"]+\.webp)"/)?.[1];
    assert.ok(thumb, `${id} has a thumbnail`);
    assert.ok(existsSync(new URL(thumb, out)), `${thumb} exists`);
    assert.match(item, /class="video-duration">\d+:\d{2}</, id);
    assert.match(item, /class="video-title">[^<]+</, id);
    dates.push(item.match(/<time [^>]*dateTime="(\d{4}-\d{2}-\d{2})"/)?.[1]);
  }
  assert.ok(dates.every(Boolean), "every video has a date");
  assert.deepEqual(dates, [...dates].sort().reverse(), "newest first");
  assert.match(html, /Claude guardrails explained/);
  assert.match(html, /How sneaker bots work/);
});

test("no page carries the room or details of NDA-covered rail work", () => {
  for (const [name, html] of Object.entries(pages)) {
    assert.doesNotMatch(
      html,
      /bedroom|\.glb|Loading room|lo-fi radio|eevee/i,
      name,
    );
    assert.doesNotMatch(
      html,
      /railway perception|railway monitoring|gate.state accuracy|8\.75|46\.7/i,
      name,
    );
  }
  for (const [name, html] of Object.entries(pages)) {
    assert.doesNotMatch(html, /Rail Lab|LiDAR/i, name);
  }
});
