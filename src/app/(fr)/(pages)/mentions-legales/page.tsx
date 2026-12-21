import { buildMetadata } from "@/lib/seo";
import { routePath } from "@/lib/routes";
import { breadcrumbJsonLd, jsonLdScript } from "@/lib/jsonld";

export const metadata = buildMetadata({
  locale: "fr",
  routeKey: "legalNotice",
  title: "Mentions légales",
  description: "Mentions légales du site Kael'IA.",
});

export default function MentionsLegalesPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: jsonLdScript(
            breadcrumbJsonLd([
              { name: "Accueil", path: routePath("home", "fr") },
              { name: "Mentions légales", path: routePath("legalNotice", "fr") },
            ])
          ),
        }}
      />
      <div className="mx-auto max-w-3xl px-6 py-20">
        <h1 className="mb-8 text-4xl font-bold text-white">Mentions légales</h1>

        <div className="space-y-8 text-white/70">
          <section>
            <h2 className="mb-3 text-xl font-semibold text-white">
              Éditeur du site
            </h2>
            <p>
              Kael&apos;IA
              <br />
              Adresse : 198 Rue des Amis de l&apos;Industrie, 42590 Neulise
              <br />
              Email : m.guillemois@kaelia-formations.com
            </p>
          </section>

          <section>
            <h2 className="mb-3 text-xl font-semibold text-white">Hébergement</h2>
            <p>
              Ce site est hébergé par Cloudflare, Inc.
              <br />
              101 Townsend Street, San Francisco, CA 94107, États-Unis.
            </p>
          </section>

          <section>
            <h2 className="mb-3 text-xl font-semibold text-white">
              Propriété intellectuelle
            </h2>
            <p>
              L&apos;ensemble du contenu de ce site (textes, images, graphismes,
              logo, icônes, etc.) est la propriété exclusive de Kael&apos;IA, sauf
              mention contraire. Toute reproduction, représentation, modification
              ou exploitation, totale ou partielle, est interdite sans
              autorisation écrite préalable.
            </p>
          </section>

          <section>
            <h2 className="mb-3 text-xl font-semibold text-white">
              Responsabilité
            </h2>
            <p>
              Kael&apos;IA s&apos;efforce de fournir des informations aussi précises
              que possible. Toutefois, il ne pourra être tenu responsable des
              omissions, inexactitudes ou carences dans la mise à jour des
              informations.
            </p>
          </section>
        </div>
      </div>
    </>
  );
}
