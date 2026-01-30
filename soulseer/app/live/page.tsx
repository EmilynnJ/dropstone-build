import Header from "@/components/Header";
import Footer from "@/components/Footer";

export default function LivePage() {
  return (
    <div className="min-h-screen flex flex-col font-body bg-background text-foreground">
      <Header />
      <main className="flex-grow pt-24 container mx-auto px-4">
        <h1 className="text-5xl font-heading text-primary text-center mb-12">Live Streams</h1>
        <div className="bg-secondary rounded-xl p-12 text-center border border-white/10">
          <p className="text-2xl text-accent mb-4">No streams are currently live.</p>
          <p className="text-muted">Check back later for scheduled events!</p>
        </div>
      </main>
      <Footer />
    </div>
  );
}
