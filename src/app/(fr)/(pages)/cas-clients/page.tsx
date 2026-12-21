import { getDictionary } from "@/content";
import { buildMetadata } from "@/lib/seo";
import { routePath } from "@/lib/routes";
import { breadcrumbJsonLd, jsonLdScript } from "@/lib/jsonld";
import CasesPage from "@/components/templates/CasesPage";

const dict = getDictionary("fr");
const content = dict.cases;

export const metadata = buildMetadata({
  locale: "fr",
  routeKey: "cases",
  title: content.meta.title,
  description: content.meta.description,
});

export default function Page() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: jsonLdScript(
            breadcrumbJsonLd([
              { name: "Accueil", path: routePath("home", "fr") },
              { name: "Cas clients", path: routePath("cases", "fr") },
            ])
          ),
        }}
      />
      <CasesPage content={content} common={dict.common} />
    </>
  );
}
