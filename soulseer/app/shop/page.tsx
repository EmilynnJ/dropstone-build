import Header from "@/components/Header";
import Footer from "@/components/Footer";

export default function ShopPage() {
  return (
    <div className="min-h-screen flex flex-col font-body bg-background text-foreground">
      <Header />
      <main className="flex-grow pt-24 container mx-auto px-4">
        <h1 className="text-5xl font-heading text-primary text-center mb-12">Marketplace</h1>
        <p className="text-center text-muted">Discover spiritual tools, readings, and digital guides.</p>
      </main>
      <Footer />
    </div>
  );
}
