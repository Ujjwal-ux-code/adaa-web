"use client";

import EditorialCard from "./EditorialCard";
import { ExploreLook } from "./types";

interface Props {
  looks: ExploreLook[];
}

export default function EditorialGrid({ looks }: Props) {
  return (
   <div
  className="
    columns-2
    md:columns-3
    lg:columns-4
    xl:columns-4
    2xl:columns-5
    gap-5
    space-y-5
  "
>
  {looks.map((look) => (
    <div key={look.id} className="break-inside-avoid mb-5">
      <EditorialCard look={look} />
    </div>
  ))}
</div>
  );
}
  