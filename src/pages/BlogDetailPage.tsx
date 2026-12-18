import React from "react";
import { useParams } from "react-router-dom";
import Layout from "@/components/Layout";
import BlogCard from "@/layouts/components/BlogCard";
import ImageMod from "@/layouts/components/ImageMod";
import Share from "@/layouts/components/Share";
import { blogPosts } from "@/data/blog";
import dateFormat from "@/lib/utils/dateFormat";
import NotFoundPage from "./NotFoundPage";

const BlogDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const post = blogPosts.find((p) => p.id === slug);

  if (!post) return <NotFoundPage />;

  const relatedPosts = blogPosts.filter((p) => p.id !== post.id).slice(0, 3);

  return (
    <Layout title={post.data.meta_title || post.data.title}>
      <section className="section-ph pb-10 relative overflow-hidden">
        <div className="container relative">
          <div className="max-w-3xl mx-auto text-center">
            <div className="inline-block px-3 py-1 bg-white text-dark rounded-lg text-sm font-medium mb-6">
              {post.data.tag}
            </div>
            <h1 className="mb-6">{post.data.title}</h1>
            <div className="flex items-center justify-center gap-6 text-sm text-text">
              <span className="inline-flex items-center gap-2">
                <ImageMod
                  src={post.data.author_image}
                  alt={post.data.author}
                  className="size-6 rounded-full"
                />
                {post.data.author}
              </span>
              <span>{dateFormat(post.data.date)}</span>
              <span>{post.data.read_time}</span>
            </div>
          </div>
        </div>
      </section>

      <section className="section pt-4">
        <div className="container">
          <div className="max-w-4xl mx-auto">
            <ImageMod
              src={post.data.image}
              alt={post.data.title}
              className="w-full rounded-3xl aspect-video object-cover mb-10"
            />
            <div className="content space-y-6">
              {post.sections.map((sec, idx) => (
                <div key={idx}>
                  <h2>{sec.heading}</h2>
                  {sec.paragraphs.map((p, pIdx) => (
                    <p key={pIdx}>{p}</p>
                  ))}
                  {sec.bullets && (
                    <ul>
                      {sec.bullets.map((b, bIdx) => (
                        <li key={bIdx}>{b}</li>
                      ))}
                    </ul>
                  )}
                </div>
              ))}
            </div>
            <div className="mt-10 pt-6 border-t border-border flex items-center justify-between">
              <span className="text-white font-semibold">Share:</span>
              <Share className="social-icons" />
            </div>
          </div>
        </div>
      </section>

      <section className="section pt-0">
        <div className="container">
          <h2 className="mb-10">Related Articles</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-7">
            {relatedPosts.map((rp) => (
              <BlogCard
                key={rp.id}
                image={rp.data.image}
                imageAlt={rp.data.title}
                title={rp.data.title}
                description={rp.data.description}
                authorImage={rp.data.author_image}
                authorName={rp.data.author}
                date={dateFormat(rp.data.date)}
                href={`/blog/${rp.id}`}
              />
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default BlogDetailPage;
