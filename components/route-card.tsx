import Link from "next/link";
import type { RouteInfo } from "@/lib/routes";
import { Trophy } from "./icons";

export function RouteCard({ route }: { route: RouteInfo }) {
  return (
    <article className={`route-card accent-${route.accent}`}>
      <div className="route-card-top">
        <span className="route-code" aria-hidden="true">
          {route.code}
        </span>
        <span className="route-city">{route.city}</span>
      </div>
      <div className="route-card-body">
        <h3>{route.name}</h3>
        <p className="route-label">{route.routeLabel}</p>
        {route.hasPrize && (
          <span className="route-prize-flag">
            <Trophy width={12} height={12} /> Rp200.000 untuk #1
          </span>
        )}
        <p className="route-excerpt">{route.excerpt}</p>
        <div className="route-card-footer">
          <Link href={`/rute/${route.slug}/`}>Panduan {route.name} →</Link>
          <a
            href={route.officialHref}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Main resmi ${route.name} di INSYNTIVE`}
          >
            Main resmi ↗
          </a>
        </div>
      </div>
    </article>
  );
}
