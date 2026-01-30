import Header from "@/components/Header";
import Footer from "@/components/Footer";

export default function CommunityPage() {
  return (
    <div className="min-h-screen flex flex-col font-body bg-background text-foreground">
      <Header />
      <main className="flex-grow pt-24 container mx-auto px-4">
        <h1 className="text-5xl font-heading text-primary text-center mb-12">Soul Tribe Community</h1>
        <p className="text-center text-muted">Connect with like-minded souls.</p>
      </main>
      <Footer />
    </div>
  );
}
