import Header from "@/components/Header";
import Footer from "@/components/Footer";

export default function ReadersPage() {
  return (
    <div className="min-h-screen flex flex-col font-body bg-background text-foreground">
      <Header />
      <main className="flex-grow pt-24 container mx-auto px-4">
        <h1 className="text-5xl font-heading text-primary text-center mb-12">Our Gifted Readers</h1>
        <p className="text-center text-muted mb-12">Find the perfect guide for your spiritual journey.</p>
        
        {/* Placeholder Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <div key={i} className="bg-secondary p-6 rounded-lg border border-white/5 hover:border-primary/50 transition-colors">
              <div className="h-48 bg-black/50 mb-4 rounded flex items-center justify-center text-muted">
                Reader Photo
              </div>
              <h3 className="text-2xl font-heading text-accent mb-2">Psychic Reader {i}</h3>
              <p className="text-sm text-gray-300 mb-4">Tarot • Astrology • Mediumship</p>
              <div className="flex justify-between items-center">
                <span className="text-primary font-bold">$3.99/min</span>
                <button className="px-4 py-1.5 bg-white/10 hover:bg-white/20 rounded-full text-sm transition-colors">
                  View Profile
                </button>
              </div>
            </div>
          ))}
        </div>
      </main>
      <Footer />
    </div>
  );
}
