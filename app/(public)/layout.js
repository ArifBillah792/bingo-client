import { AssistantChat } from "@/components/assistant/assistant-chat";
import { Footer } from "@/components/public/footer";
import { Navbar } from "@/components/public/navbar";

// Frame of every public page. The (public) folder is not in the URL.
export default function PublicLayout({ children }) {
  return (
    <>
      <Navbar />
      <main className="flex-1">{children}</main>
      <Footer />
      <AssistantChat />
    </>
  );
}
