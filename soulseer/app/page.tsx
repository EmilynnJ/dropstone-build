import Header from "@/components/Header";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col font-body">
      <Header />
      
      <main className="flex-grow">
        {/* Hero Section */}
        <section className="relative h-[80vh] flex items-center justify-center text-center overflow-hidden">
          {/* Background Image */}
          <div 
            className="absolute inset-0 z-0 bg-cover bg-center"
            style={{ 
              backgroundImage: 'url("https://i.postimg.cc/tRLSgCPb/HERO-IMAGE-1.jpg")',
              filter: 'brightness(0.6)'
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-transparent to-black z-10" />

          {/* Content */}
          <div className="relative z-20 container mx-auto px-4">
            <h1 className="font-heading text-7xl md:text-9xl text-primary mb-6 animate-fade-in drop-shadow-[0_0_15px_rgba(255,105,180,0.5)]">
              SoulSeer
            </h1>
            <p className="font-heading text-4xl md:text-5xl text-white mb-12 drop-shadow-lg">
              A Community of Gifted Psychics
            </p>
            <div className="flex flex-col md:flex-row items-center justify-center gap-6">
              <button className="px-8 py-3 bg-primary text-black text-lg font-semibold rounded-full hover:bg-accent transition-transform hover:scale-105 shadow-[0_0_20px_rgba(255,105,180,0.4)]">
                Get a Reading
              </button>
              <button className="px-8 py-3 border border-white/30 bg-white/10 text-white text-lg rounded-full hover:bg-white/20 backdrop-blur-sm transition-all">
                Join Live Streams
              </button>
            </div>
          </div>
        </section>

        {/* Featured Readers Preview (Placeholder) */}
        <section className="py-20 bg-background">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-4xl font-heading text-primary mb-12">Featured Advisors</h2>
            <p className="text-muted">Loading gifted psychics...</p>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
