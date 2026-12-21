import { getDictionary } from "@/content";
import { buildMetadata } from "@/lib/seo";
import { routePath } from "@/lib/routes";
import { faqPageJsonLd, breadcrumbJsonLd, jsonLdScript } from "@/lib/jsonld";
import FormationPage from "@/components/templates/FormationPage";

const dict = getDictionary("fr");
const content = dict.formation;

export const metadata = buildMetadata({
  locale: "fr",
  routeKey: "formation",
  title: content.meta.title,
  description: content.meta.description,
});

export default function Page() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLdScript(faqPageJsonLd(content.faq)) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: jsonLdScript(
            breadcrumbJsonLd([
              { name: "Accueil", path: routePath("home", "fr") },
              { name: "Formation IA", path: routePath("formation", "fr") },
            ])
          ),
        }}
      />
      <FormationPage content={content} common={dict.common} />
    </>
  );
}
