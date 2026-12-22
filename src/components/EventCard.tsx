import type { CampusEvent } from "../types";
 
type Props = { event: CampusEvent };
 
export function EventCard({ event }: Props) {
  const date = new Date().toLocaleDateString("fr-FR", {
    day: "numeric",
    month: "long",
  });
 
  return (
    <article className="card">
      <span className={`badge badge-${event.category.toLowerCase()}`}>{event.category}</span>
      <h3>{event.title}</h3>
      <p>{date} · {event.location}</p>
      <p className="muted">{event.capacity} places</p>
    </article>
  );
}
