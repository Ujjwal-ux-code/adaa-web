"use client";

import Link from "next/link";
import { FooterSection } from "./types";

interface Props {
  section: FooterSection;
}

export default function FooterColumn({ section }: Props) {
  return (
    <div>
      <h4
        className="
          text-sm
          font-semibold
          uppercase
          tracking-[0.25em]
          text-neutral-400
          mb-4
        "
      >
        {section.title}
      </h4>

      <ul className="space-y-3">
        {section.links.map((link) => (
          <li key={link.label}>
            <Link
              href={link.href}
              className="
                text-neutral-300
                transition-colors
                duration-300
                hover:text-white
              "
            >
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}