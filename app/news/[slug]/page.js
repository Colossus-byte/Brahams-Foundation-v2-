import { notFound } from 'next/navigation';
import Link from 'next/link';
import { PortableText } from '@portabletext/react';
import Nav from '@/components/Nav';
import Footer from '@/components/Footer';
import { client } from '@/sanity/lib/client';
import { newsPostBySlugQuery } from '@/sanity/lib/queries';

export const revalidate = 60;

function formatDate(dateStr) {
  if (!dateStr) return '';
  return new Date(dateStr).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });
}

async function getPost(slug) {
  try {
    return await client.fetch(newsPostBySlugQuery, { slug }, { cache: 'no-store' });
  } catch {
    return null;
  }
}

export async function generateMetadata({ params }) {
  const post = await getPost(params.slug);
  if (!post) return { title: 'News | Brahams Foundation' };
  return {
    title: `${post.title} | Brahams Foundation`,
    description: post.excerpt || undefined,
  };
}

const portableTextComponents = {
  types: {
    image: ({ value }) => {
      const url = value?.asset?.url;
      if (!url) return null;
      return (
        <figure className="news-post-inline-image">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={url} alt={value.alt || ''} />
          {value.caption && <figcaption>{value.caption}</figcaption>}
        </figure>
      );
    },
  },
};

export default async function NewsPostPage({ params }) {
  const post = await getPost(params.slug);
  if (!post) notFound();

  const imgUrl = post.coverImage?.asset?.url;

  return (
    <>
      <Nav />
      <main>
        <article className="news-post">
          <div className="container news-post-container">
            <Link href="/news" className="news-post-back">← Back to News</Link>
            <div className="news-post-date">{formatDate(post.publishedAt)}</div>
            <h1 className="news-post-title">{post.title}</h1>

            {imgUrl && (
              <div className="news-post-cover-wrap">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={imgUrl} alt={post.title} className="news-post-cover" />
              </div>
            )}

            {Array.isArray(post.body) && post.body.length > 0 && (
              <div className="news-post-body">
                <PortableText value={post.body} components={portableTextComponents} />
              </div>
            )}
          </div>
        </article>
      </main>
      <Footer />
    </>
  );
}
