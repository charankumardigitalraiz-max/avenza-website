import React from "react";
import Layout from "@/components/Layout";
import BlogCard from "@/layouts/components/BlogCard";
import CallToAction from "@/layouts/components/CallToAction";
import FeaturedPostCard from "@/layouts/components/FeaturedPostCard";
import ImageMod from "@/layouts/components/ImageMod";
import { blogPageData, blogPosts } from "@/data/blog";
import { ctaData } from "@/data/sections";
import dateFormat from "@/lib/utils/dateFormat";

const BlogPage: React.FC = () => {
  const featuredId = blogPageData.page_header?.featured_post;
  const featuredPost =
    blogPosts.find((p) => p.id === featuredId) ?? blogPosts[0];
  const latestPosts = blogPosts.filter((p) => p.id !== featuredPost.id);

  return (
    <Layout
      title={
        blogPageData.meta_title ||
        "Engineering & IT Insights - Avenza Innovation Solutions"
      }
    >
      {/* Page Header */}
      <section className="section-ph pb-16 relative overflow-hidden">
        <div className="container relative">
          <div className="absolute top-0 left-0 w-full">
            <div className="h-100 w-full overflow-hidden -translate-y-10">
              <canvas className="heroSporeCanvas w-full opacity-70"></canvas>
            </div>
          </div>
          <div className="lg:max-w-4xl mx-auto text-center relative z-10">
            <h1
              className="hasHighlight mb-0"
              dangerouslySetInnerHTML={{
                __html: blogPageData.page_header.title,
              }}
            />
          </div>
        </div>
        <div
          className="absolute left-1/2 top-0 -translate-y-1/2 -translate-x-1/2 size-160 xl:size-300 -z-20 blur-2xl"
          style={{
            background:
              "radial-gradient(circle, var(--color-primary) 0%, color-mix(in srgb, var(--color-primary) 78%, transparent) 20%, transparent 70%)",
          }}
        ></div>
      </section>

      {/* Featured Post */}
      {blogPageData.featured_post?.enable && featuredPost && (
        <section className="section pt-0">
          <div className="container">
            <div className="grid lg:grid-cols-2 gap-8 items-center">
              <a href={`/blog/${featuredPost.id}`}>
                <ImageMod
                  src={featuredPost.data.image}
                  alt={featuredPost.data.title}
                  className="w-full rounded-2xl object-cover aspect-video"
                />
              </a>
              <FeaturedPostCard
                tag={featuredPost.data.tag}
                title={featuredPost.data.title}
                description={featuredPost.data.description}
                authorImage={featuredPost.data.author_image}
                authorName={featuredPost.data.author}
                date={dateFormat(featuredPost.data.date)}
                readTime={featuredPost.data.read_time}
                href={`/blog/${featuredPost.id}`}
              />
            </div>
          </div>
        </section>
      )}

      {/* Latest Posts */}
      {blogPageData.latest_posts?.enable && (
        <section className="section pt-0">
          <div className="container">
            <h2 className="mb-10">{blogPageData.latest_posts.title}</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-7">
              {latestPosts.map((post) => (
                <BlogCard
                  key={post.id}
                  image={post.data.image}
                  imageAlt={post.data.title}
                  title={post.data.title}
                  description={post.data.description}
                  authorImage={post.data.author_image}
                  authorName={post.data.author}
                  date={dateFormat(post.data.date)}
                  href={`/blog/${post.id}`}
                />
              ))}
            </div>
          </div>
        </section>
      )}

      <CallToAction ctaData={ctaData} />
    </Layout>
  );
};

export default BlogPage;
