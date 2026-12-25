import Link from "next/link";
import Markdown from "react-markdown";

// The only tags an answer can use. No images, because the browser would load them
// from an address that the AI wrote.
const allowedTags = ["p", "strong", "em", "ul", "ol", "li", "a", "br"];

// The AI can write a wrong address, so only these pages of our own site become links
const linkedPages = [
  "/dashboard",
  "/dashboard/request-pickup",
  "/dashboard/requests",
  "/dashboard/payments",
  "/dashboard/profile",
  "/waste-categories",
  "/services",
  "/register",
  "/login",
];

// Shows the Markdown of the AI as React elements. react-markdown never uses
// dangerouslySetInnerHTML, so HTML inside an answer is not run.
export function AssistantAnswer({ text, onLinkClick }) {
  return (
    <div className="space-y-2 wrap-anywhere [&_ol]:list-decimal [&_ol]:space-y-1 [&_ol]:pl-5 [&_ul]:list-disc [&_ul]:space-y-1 [&_ul]:pl-5">
      <Markdown
        allowedElements={allowedTags}
        unwrapDisallowed // a heading, for example, becomes normal text
        components={{
          a: ({ href, children }) =>
            linkedPages.includes(href) ? (
              <Link
                href={href}
                prefetch={false}
                onClick={onLinkClick}
                className="font-medium text-primary underline underline-offset-2"
              >
                {children}
              </Link>
            ) : (
              children
            ),
        }}
      >
        {text}
      </Markdown>
    </div>
  );
}
