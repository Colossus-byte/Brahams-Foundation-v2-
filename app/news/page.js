import Image from 'next/image';
import Link from 'next/link';
import Nav from '@/components/Nav';
import Footer from '@/components/Footer';
import { client } from '@/sanity/lib/client';
import { newsPostsQuery } from '@/sanity/lib/queries';

export const revalidate = 60;

export const metadata = {
  title: 'News & Updates | Brahams Foundation',
  description: 'Programme updates, announcements, and stories of impact from Brahams Foundation.',
};

function formatDate(dateStr) {
  if (!dateStr) return '';
  return new Date(dateStr).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });
}

export default async function NewsIndexPage() {
  let news = [];
  try {
    news = await client.fetch(newsPostsQuery, {}, { cache: 'no-store' });
  } catch {
    // Gracefully degrade — show empty state when Sanity isn't configured yet
  }

  return (
    <>
      <Nav />
      <main>
        <section className="news-page">
          <div className="container">
            <div className="news-page-header">
              <span className="section-label">News & Updates</span>
              <h1 className="news-page-title">Stories of Impact</h1>
              <p className="news-page-sub">
                Programme updates, announcements, and stories from the communities we work with.
              </p>
            </div>

            {news.length === 0 ? (
              <div className="events-empty">
                <div className="events-empty-icon">📰</div>
                <h3 className="events-empty-title">No Stories Yet</h3>
                <p className="events-empty-text">Check back soon for updates from our programmes.</p>
              </div>
            ) : (
              <div className="news-grid">
                {news.map((post) => {
                  const imgUrl = post.coverImage?.asset?.url;
                  return (
                    <Link key={post._id} href={`/news/${post.slug.current}`} className="news-card">
                      <div className="news-card-img-wrap">
                        {imgUrl ? (
                          <Image
                            src={imgUrl}
                            alt={post.title}
                            width={600}
                            height={220}
                            className="news-card-img"
                            style={{ objectFit: 'cover', width: '100%', height: '220px' }}
                          />
                        ) : (
                          <div style={{ width: '100%', height: '220px', background: 'var(--brahams-off-white)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '40px' }}>
                            📰
                          </div>
                        )}
                      </div>
                      <div className="news-card-body">
                        <div className="news-card-date">{formatDate(post.publishedAt)}</div>
                        <h3 className="news-card-title">{post.title}</h3>
                        {post.excerpt && <p className="news-card-excerpt">{post.excerpt}</p>}
                        <span className="news-read-more">Read More →</span>
                      </div>
                    </Link>
                  );
                })}
              </div>
            )}
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
