import { BRAND } from "@/branding";
import { llmsFullTxt, llmsTxt, ROOT_URL } from "@/lib/seo-kit";
import { ABOUT, FAQ, HOW_IT_WORKS } from "@/lib/home-content";

const details = ABOUT.join("\n\n");

/** /llms.txt: what the site is and where to read more. */
export function llmsIndex(): string {
  return llmsTxt({
    name: BRAND.name,
    summary: BRAND.description,
    details,
    sections: [
      {
        title: "Pages",
        links: [
          { title: BRAND.name, url: `${BRAND.origin}/`, description: "the editor, with About, How it works and FAQ" },
          { title: "Full text", url: `${BRAND.origin}/llms-full.txt`, description: "the page's copy as plain Markdown" },
        ],
      },
      {
        title: "About the author",
        links: [
          { title: "Case study", url: BRAND.credit.href, description: `how ${BRAND.name} was built` },
          { title: "badcodes.dev", url: ROOT_URL, description: "the other apps by the same author" },
        ],
      },
    ],
  });
}

/** /llms-full.txt: the home page's copy itself. */
export function llmsFull(): string {
  return llmsFullTxt({
    name: BRAND.name,
    summary: BRAND.description,
    details,
    sections: [
      { title: "How it works", entries: HOW_IT_WORKS.map((step) => ({ title: step.title, body: step.body })) },
      { title: "FAQ", entries: FAQ.map((item) => ({ title: item.question, body: item.answer })) },
    ],
  });
}
