"use client";

import { Mail, ArrowRight } from "lucide-react";
import FooterColumn from "./FooterColumn";
import { footerSections } from "./footerLinks";

export default function Footer() {
  return (
    <footer className="bg-[#111111] text-white mt-24">

      {/* Top Section */}

      <div className="max-w-7xl mx-auto px-6 py-10">

        <div className="grid lg:grid-cols-2 gap-20">

          {/* Newsletter */}

          <div>

            <p className="uppercase tracking-[0.35em] text-sm text-neutral-500">
              Newsletter
            </p>

            <h2 className="mt-2 text-4xl font-serif">
              Stay Inspired.
            </h2>

            <p className="mt-3 text-neutral-400 max-w-md leading-7">
              Weekly fashion edits, curated outfit inspiration,
              and early access to new collections.
            </p>

            {/* Email */}

            <div className="mt-5 flex flex-col sm:flex-row gap-4">

              <div
                className="
                  flex
                  items-center
                  flex-1
                  h-14
                  rounded-2xl
                  bg-neutral-900
                  border
                  border-neutral-800
                  px-5
                "
              >
                <Mail
                  size={18}
                  className="text-neutral-500"
                />

                <input
                  type="email"
                  placeholder="Enter your email"
                  className="
                    ml-4
                    flex-1
                    bg-transparent
                    outline-none
                    placeholder:text-neutral-500
                  "
                />
              </div>

              <button
                className="
                  h-14
                  px-7
                  rounded-2xl
                  bg-white
                  text-black

                  flex
                  items-center
                  gap-2

                  hover:bg-neutral-200
                  transition
                "
              >
                Subscribe

                <ArrowRight size={18} />
              </button>

            </div>

          </div>

          {/* Brand */}

          <div className="lg:text-right">

            <h2 className="text-6xl font-serif">
              ADAA
            </h2>

            <p
              className="
                mt-6
                text-neutral-400
                leading-8
                lg:ml-auto
                max-w-md
              "
            >
              Curated fashion.
              AI-powered styling.

              <br />

              Discover, save, and shop complete looks
              tailored to your personal style.
            </p>

          </div>

        </div>

        {/* Divider */}

        <div className="my-8 border-t border-neutral-800" />

        {/* Links */}

        <div
          className="
            grid
            grid-cols-2
            md:grid-cols-4
            gap-12
          "
        >
          {footerSections.map((section) => (
            <FooterColumn
              key={section.title}
              section={section}
            />
          ))}
        </div>

        {/* Bottom */}

        <div
          className="
            mt-10
            pt-8
            border-t
            border-neutral-800

            flex
            flex-col
            md:flex-row

            items-center
            justify-between

            gap-4

            text-sm
            text-neutral-500
          "
        >
          <p>© 2026 Adaa. All rights reserved.</p>

          <p>Crafted with care in India.</p>
        </div>

      </div>

    </footer>
  );
}