import { serviceRegions } from "@/lib/content";

export function ServiceAreasDirectory() {
  return (
    <div className="space-y-10">
      {serviceRegions.map((group) => (
        <section key={group.region} aria-labelledby={`region-${group.region}`}>
          <h2
            id={`region-${group.region}`}
            className="font-display text-ink text-xl font-bold"
          >
            {group.region}
          </h2>
          <ul
            className="border-border mt-4 grid grid-cols-2 border-t sm:grid-cols-3 lg:grid-cols-4"
            role="list"
          >
            {group.towns.map((town) => (
              <li
                key={town}
                className="border-border text-ink flex min-h-12 items-center border-b px-1 py-3 text-sm sm:px-3"
              >
                {town}
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}
