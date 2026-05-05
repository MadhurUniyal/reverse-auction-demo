"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FileText } from "lucide-react";

interface SectionDocument {
  url: string;
  name: string;
}

interface Section {
  title: string;
  html: string;
  documents: SectionDocument[];
}

interface Props {
  sections: Section[];
}

function SectionTitle({ title }: { title: string }) {
  return <>{title}</>;
}

function renderContent(sec: Section) {
  const hasHtml = sec.html && sec.html.trim().length > 0 && sec.html.trim() !== "<p></p>";
  const hasDocs = sec.documents && sec.documents.length > 0;

  if (!hasHtml && !hasDocs) {
    return (
      <p className="text-gray-400 dark:text-[#A0AEC0] italic text-sm">No content available for this section.</p>
    );
  }

  return (
    <div className="tiptap-flow flow-wrapper">
      {hasHtml && (
        <div
          dangerouslySetInnerHTML={{ __html: sec.html }}
          className="text-gray-700 dark:text-[#FFFFFF] text-[15px] leading-relaxed"
        />
      )}

      {hasDocs && (
        <div className="break-inside-avoid-column mt-6">
          <h3 className="text-sm font-semibold text-gray-500 dark:text-[#FFFFFF] uppercase tracking-wider mb-3">
            Attached Documents
          </h3>
          <div className="flex flex-col gap-2">
            {sec.documents.map((doc, i) => (
              <a
                key={i}
                href={doc.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 px-4 py-3 bg-gray-50 dark:bg-[#1C252E] hover:bg-orange-50 dark:hover:bg-[#2D3748] border border-gray-200 dark:border-[#2D3748] hover:border-[#F37021] dark:hover:border-[#F37021] rounded-lg transition-all group"
              >
                <FileText className="w-5 h-5 text-indigo-600 dark:text-indigo-400 flex-shrink-0    group-hover:scale-110 transition-transform" />
                <span className="text-sm font-medium text-gray-700 dark:text-[#A0AEC0] group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors truncate">
                  {doc.name || `Document ${i + 1}`}
                </span>
              </a>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export function DetailedSections({ sections }: Props) {
  const [activeIndex, setActiveIndex] = useState(0);

  if (!sections || sections.length === 0) return null;

  const activeSection = sections[activeIndex];

  return (
    <section className="mt-16 overflow-hidden pb-10">
      {/* DESKTOP VIEW — Tabbed */}
      <div className="hidden lg:flex flex-row">
        {/* LEFT SIDEBAR */}
        <aside className=" lg:w-[22%] 2xl:w-[20%]">
          <ul className="divide-y divide-gray-200 dark:divide-[#2D3748]">
            {sections.map((sec, idx) => (
              <li key={idx}>
                <button
                  onClick={() => setActiveIndex(idx)}
                  className={`block w-full text-left font-bold text-[clamp(14px,2vw,17px)] leading-snug px-6 py-6 transition-all duration-300 relative ${
                    idx === activeIndex
                      ? "bg-white dark:bg-[#2D3748] text-gray-900 dark:text-[#FFFFFF] z-20 -mr-[1px]"
                      : "text-gray-700 dark:text-[#A0AEC0] hover:text-gray-900 dark:hover:text-[#FFFFFF]"
                  }`}
                >
                  {/* Orange Active Indicator */}
                  {idx === activeIndex && (
                    <motion.span
                      layoutId="active-bar"
                      className="absolute left-0 top-0 h-full w-[4px] bg-indigo-600"
                      transition={{ duration: 0.25 }}
                    />
                  )}
                  <span className="relative z-10">
                    <SectionTitle title={sec.title || `Section ${idx + 1}`} />
                  </span>
                </button>
              </li>
            ))}
          </ul>
        </aside>

        {/* RIGHT CONTENT AREA */}
        <main className="flex-1 bg-white dark:bg-[#1C252E] dark:border dark:border-l-0 dark:border-[#2D3748] p-10 min-h-[300px]">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeIndex}
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -30 }}
              transition={{ duration: 0.3, ease: "easeInOut" }}
            >
              <h2 className="text-xl font-bold text-gray-900 dark:text-[#FFFFFF] mb-6 pb-3 ">
                {activeSection.title || `Section ${activeIndex + 1}`}
              </h2>
              {renderContent(activeSection)}
            </motion.div>
          </AnimatePresence>
        </main>
      </div>

      {/* MOBILE VIEW — Vertical Stack */}
      <div className="lg:hidden flex flex-col gap-4 p-4">
        {sections.map((sec, idx) => (
          <div key={idx} className="bg-white dark:bg-[#1C252E] dark:border dark:border-[#2D3748] rounded-lg p-6 shadow-sm">
            <div className="flex items-center gap-2 mb-5 pb-3 border-b border-gray-100 dark:border-[#2D3748]">
              <div className="w-4 h-4 bg-indigo-600 rounded-sm flex-shrink-0" />
              <h2 className="text-lg font-bold text-gray-900 dark:text-[#FFFFFF]">
                <SectionTitle title={sec.title || `Section ${idx + 1}`} />
              </h2>
            </div>
            {renderContent(sec)}
          </div>
        ))}
      </div>

      {/* Global Styles for Tiptap HTML rendering */}
      <style jsx global>{`
        .tiptap-flow {
          columns: 1;
          column-gap: 3rem;
          column-fill: balance;
        }
        @media (min-width: 1024px) {
          .tiptap-flow {
            columns: 2;
            column-gap: 4rem;
          }
        }
        .tiptap-flow ul,
        .tiptap-flow ol,
        .tiptap-flow h1,
        .tiptap-flow h2,
        .tiptap-flow h3,
        .tiptap-flow p {
          break-inside: avoid-column;
        }
        .flow-wrapper > *:first-child {
          margin-top: 0;
        }
        .break-inside-avoid-column {
          break-inside: avoid-column;
        }
        /* Bullet styling */
        .tiptap-flow ul {
          list-style-type: none;
          margin-left: 0;
          padding-left: 0;
        }
        .tiptap-flow li {
          position: relative;
          padding-left: 1.5rem;
          margin-bottom: 0.5rem;
        }
        .tiptap-flow li::before {
          content: "✓";
          position: absolute;
          left: 0;
          top: 0;
          color: #4f46e5;
          font-weight: bold;
        }
        /* Ordered list override */
        .tiptap-flow ol {
          list-style-type: decimal;
          padding-left: 1.5rem;
        }
        .tiptap-flow ol li {
          padding-left: 0.25rem;
        }
        .tiptap-flow ol li::before {
          display: none;
        }
        /* Headings & Text */
        .tiptap-flow h1,
        .tiptap-flow h2,
        .tiptap-flow h3 {
          font-weight: 600;
          color: #1f2937;
          margin-top: 1.5rem;
          margin-bottom: 0.5rem;
        }
        .tiptap-flow p {
          margin-bottom: 1rem;
          line-height: 1.7;
          color: #374151;
        }
        .tiptap-flow strong {
          font-weight: 700;
        }
        .tiptap-flow em {
          font-style: italic;
        }

        /* Dark mode support for Tiptap content */
        :global(.dark) .tiptap-flow h1,
        :global(.dark) .tiptap-flow h2,
        :global(.dark) .tiptap-flow h3 {
          color: #FFFFFF;
        }
        :global(.dark) .tiptap-flow p {
          color: #A0AEC0;
        }
        :global(.dark) .tiptap-flow li {
          color: #A0AEC0;
        }
        :global(.dark) .tiptap-flow li::before {
          color: #818cf8; /* indigo-400 */
        }
      `}</style>
    </section>
  );
}
