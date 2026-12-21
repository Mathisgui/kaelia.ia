import { getDictionary } from "@/content";
import { buildMetadata } from "@/lib/seo";
import { routePath } from "@/lib/routes";
import { breadcrumbJsonLd, jsonLdScript } from "@/lib/jsonld";
import AboutContent from "@/components/about/AboutContent";

const dict = getDictionary("fr");

export const metadata = buildMetadata({
  locale: "fr",
  routeKey: "about",
  title: dict.about.meta.title,
  description: dict.about.meta.description,
});

export default function AboutPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: jsonLdScript(
            breadcrumbJsonLd([
              { name: "Accueil", path: routePath("home", "fr") },
              { name: "À propos", path: routePath("about", "fr") },
            ])
          ),
        }}
      />
      <AboutContent content={dict.about} calendarUrl={dict.common.contact.calendarUrl} />
    </>
  );
}
