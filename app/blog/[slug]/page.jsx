import Link from 'next/link';
import { notFound } from 'next/navigation';
import { POSTS, getPost } from '../../../lib/posts';
import { SITE_URL, OG_IMAGE, metaDescription } from '../../../lib/site';

/** Characters added by the ' | IHC 2027' title template. */
const TEMPLATE_LEN = 11;
const MAX_TITLE = 60;
import '../blog.css';
import './article.css';
import { webpSources, PHOTO_WIDTHS } from '../../../lib/images';

export function generateStaticParams() {
  return POSTS.map(p => ({ slug: p.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return {};
  return {
    title: (() => {
      const t = post.seoTitle || post.title;
      return t.length + TEMPLATE_LEN > MAX_TITLE ? { absolute: t } : t;
    })(),
    description: metaDescription(post.excerpt),
    alternates: { canonical: `/blog/${post.slug}` },
    openGraph: { title: post.title, description: metaDescription(post.excerpt), url: `/blog/${post.slug}`, type: 'article', images: [post.image.noOg ? OG_IMAGE : post.image.src], publishedTime: post.date, modifiedTime: post.updated || post.date },
  };
}

export default async function ArticlePage({ params }) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();

  const idx = POSTS.findIndex(p => p.slug === post.slug);
  const prev = POSTS[idx - 1];
  const next = POSTS[idx + 1];

  const url = `${SITE_URL}/blog/${post.slug}`;
  const words = post.sections.reduce(
    (n, sec) => n + [sec.heading, sec.quote, ...(sec.paras || []), ...(sec.list || []).map(i => `${i.label} ${i.text}`)]
      .filter(Boolean).join(' ').split(/\s+/).length, 0);
  const org = { '@type': 'Organization', name: 'Irish Hypnotherapy Conference', url: SITE_URL };
  const articleLd = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: post.title,
    description: post.excerpt,
    image: `${SITE_URL}${post.image.src}`,
    datePublished: post.date,
    dateModified: post.updated || post.date,
    inLanguage: 'en-IE',
    articleSection: post.category,
    wordCount: words,
    author: org,
    publisher: { ...org, logo: { '@type': 'ImageObject', url: `${SITE_URL}/logo.png` } },
    mainEntityOfPage: { '@type': 'WebPage', '@id': url },
    isPartOf: { '@type': 'Blog', name: 'Discover Dublin & Ireland', url: `${SITE_URL}/blog` },
    speakable: { '@type': 'SpeakableSpecification', cssSelector: ['.article-title', '.article-answer'] },
  };
  const faqLd = post.faq && {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: post.faq.map(f => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
  };
  const crumbLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
      { '@type': 'ListItem', position: 2, name: 'Blog', item: `${SITE_URL}/blog` },
      { '@type': 'ListItem', position: 3, name: post.title, item: url },
    ],
  };
  const related = POSTS.filter(p => p.slug !== post.slug)
    .sort((x, y) => (y.category === post.category) - (x.category === post.category))
    .slice(0, 3);
  const img = post.image;

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(crumbLd) }} />
      {faqLd && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }} />}

      <header className="page-header article-header">
        <div className="page-header-ghost" aria-hidden="true">Éire</div>
        <p className="page-eyebrow">{post.category} &ensp;·&ensp; {post.dateLabel} &ensp;·&ensp; {post.readMins} min read</p>
        <h1 className="page-title article-title">{post.title}</h1>
        <p className="article-byline">
          By the Irish Hypnotherapy Conference team &ensp;·&ensp; Published <time dateTime={post.date}>{post.dateLabel}</time>
          {post.updated && <> &ensp;·&ensp; Updated <time dateTime={post.updated}>{post.updatedLabel}</time></>}
        </p>
      </header>

      <figure className={`article-hero${img.natural ? ' article-hero--natural' : ''}`}>
        <img
          {...webpSources(img.src, img.widths || PHOTO_WIDTHS)}
          sizes="(max-width:900px) 100vw, 860px"
          alt={img.alt}
          width={img.w || 1400}
          height={img.h || 933}
          fetchPriority="high"
          style={img.pos && !img.natural ? { objectPosition: img.pos } : undefined}
        />
        {img.caption && <figcaption className="article-caption">{img.caption}</figcaption>}
      </figure>

      <main id="main" className="article-wrap">
        {post.notice && (
          <p className="article-notice" role="note">
            {post.notice.text}{' '}
            {post.notice.links.map((l, i) => (
              <span key={l.href}>{i > 0 && ' and '}<Link href={l.href}>{l.label}</Link></span>
            ))}.
          </p>
        )}
        <p className="article-standfirst">{post.excerpt}</p>
        {post.answer && (
          <div className="article-answer">
            <span className="article-answer-label">In short</span>
            <p>{post.answer}</p>
          </div>
        )}

        {post.sections.map((s, i) =>
          s.quote ? (
            <blockquote className="article-quote" key={i}>{s.quote}</blockquote>
          ) : (
            <section key={i}>
              {s.heading && <h2 className="article-h2">{s.heading}</h2>}
              {(s.paras || []).map((p, j) => (
                <p className="article-p" key={j}>{p}</p>
              ))}
              {s.list && (
                <ul className="article-list">
                  {s.list.map(item => (
                    <li key={item.label}>
                      <strong>
                        {item.href
                          ? <a href={item.href} target="_blank" rel="noopener noreferrer">{item.label}<span className="sr-only"> (opens in a new tab)</span></a>
                          : item.label}
                      </strong>
                      {' '}{item.text}
                    </li>
                  ))}
                </ul>
              )}
            </section>
          )
        )}

        {post.faq && (
          <section className="article-faq" aria-labelledby="article-faq-h">
            <h2 className="article-h2" id="article-faq-h">Frequently asked questions</h2>
            {post.faq.map(f => (
              <div className="article-faq-item" key={f.q}>
                <h3 className="article-faq-q">{f.q}</h3>
                <p className="article-p">{f.a}</p>
              </div>
            ))}
          </section>
        )}

        <aside className="article-cta">
          <span className="article-cta-eyebrow">See it for yourself</span>
          <p>
            IHC 2027 runs 16–18 April at the Clayton Hotel Liffey Valley, Dublin, three days of
            world-class hypnotherapy training with the city on your doorstep.
          </p>
          <Link href="/#tickets" className="btn-gold">View Tickets &amp; Pricing</Link>
        </aside>

        <section className="article-related" aria-labelledby="article-related-h">
          <h2 className="article-h2" id="article-related-h">Keep reading</h2>
          <ul>
            {related.map(r => (
              <li key={r.slug}>
                <Link href={`/blog/${r.slug}`}>{r.title}</Link>
                <span>{r.category} · {r.readMins} min read</span>
              </li>
            ))}
          </ul>
        </section>

        <nav className="article-pager" aria-label="More articles">
          {prev ? (
            <Link href={`/blog/${prev.slug}`} className="pager-link">
              <span aria-hidden="true">&larr;</span> {prev.title}
            </Link>
          ) : <span />}
          {next ? (
            <Link href={`/blog/${next.slug}`} className="pager-link pager-next">
              {next.title} <span aria-hidden="true">&rarr;</span>
            </Link>
          ) : <span />}
        </nav>
      </main>
    </>
  );
}
