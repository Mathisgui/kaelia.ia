import { getDictionary } from "@/content";
import { getAllPosts } from "@/lib/blog";
import { buildMetadata } from "@/lib/seo";
import { routePath } from "@/lib/routes";
import { breadcrumbJsonLd, jsonLdScript } from "@/lib/jsonld";
import BlogList from "@/components/blog/BlogList";

const dict = getDictionary("fr");

export const metadata = buildMetadata({
  locale: "fr",
  routeKey: "blog",
  title: dict.blog.meta.title,
  description: dict.blog.meta.description,
});

export default function BlogPage() {
  const posts = getAllPosts("fr");
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: jsonLdScript(
            breadcrumbJsonLd([
              { name: dict.blog.article.home, path: routePath("home", "fr") },
              { name: dict.blog.title, path: routePath("blog", "fr") },
            ])
          ),
        }}
      />
      <BlogList posts={posts} content={dict.blog} locale="fr" />
    </>
  );
}
