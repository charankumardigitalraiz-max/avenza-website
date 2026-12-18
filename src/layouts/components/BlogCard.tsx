import React from "react";
import ImageMod from "@/layouts/components/ImageMod";

interface BlogCardProps {
  image: string;
  imageAlt: string;
  title: string;
  description: string;
  authorImage: string;
  authorName: string;
  date: string;
  href: string;
  cardClass?: string;
}

const BlogCard: React.FC<BlogCardProps> = ({
  image,
  imageAlt,
  title,
  description,
  authorImage,
  authorName,
  date,
  href,
  cardClass = "",
}) => {
  return (
    <article className="flex flex-col justify-between">
      <ImageMod
        src={image}
        alt={imageAlt}
        width={600}
        height={310}
        className="w-full min-h-77.5 object-cover rounded-2xl mb-2.5"
      />
      <div
        className={`rounded-2xl overflow-hidden bg-text-light/5 p-6 h-full flex flex-col justify-between ${cardClass}`}
      >
        <div>
          <a href={href} className="hover:text-primary! hover:underline">
            <h3 className="mb-3 text-h5-sm text-white">{title}</h3>
          </a>
          <p className="mb-5 text-sm leading-6 text-text">{description}</p>
        </div>
        <div>
          <hr className="mb-4 h-px border-0 bg-linear-to-r from-transparent via-white/10 to-transparent" />
          <div className="flex items-center justify-between gap-2 text-sm text-text">
            <span className="inline-flex items-center gap-2">
              <ImageMod
                src={authorImage}
                width={20}
                height={20}
                className="size-5 rounded-full"
                alt={authorName}
              />
              {authorName}
            </span>
            <span className="inline-flex items-center gap-2">
              <i
                className="fa-regular fa-calendar-days text-xs"
                aria-hidden="true"
              ></i>
              {date}
            </span>
          </div>
        </div>
      </div>
    </article>
  );
};

export default BlogCard;
