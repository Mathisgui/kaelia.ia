import { getDictionary } from "@/content";
import { getAllPosts } from "@/lib/blog";
import { buildMetadata } from "@/lib/seo";
import { routePath } from "@/lib/routes";
import { breadcrumbJsonLd, jsonLdScript } from "@/lib/jsonld";
import BlogList from "@/components/blog/BlogList";

const dict = getDictionary("en");

export const metadata = buildMetadata({
  locale: "en",
  routeKey: "blog",
  title: dict.blog.meta.title,
  description: dict.blog.meta.description,
});

export default function BlogPage() {
  const posts = getAllPosts("en");
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: jsonLdScript(
            breadcrumbJsonLd([
              { name: dict.blog.article.home, path: routePath("home", "en") },
              { name: dict.blog.title, path: routePath("blog", "en") },
            ])
          ),
        }}
      />
      <BlogList posts={posts} content={dict.blog} locale="en" />
    </>
  );
}
