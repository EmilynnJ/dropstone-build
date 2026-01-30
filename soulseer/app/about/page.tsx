import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Image from "next/image";

export default function AboutPage() {
  return (
    <div className="min-h-screen flex flex-col font-body bg-background text-foreground">
      <Header />
      <main className="flex-grow pt-24 pb-12 container mx-auto px-4">
        <h1 className="text-5xl font-heading text-primary text-center mb-12">About SoulSeer</h1>
        
        <div className="grid md:grid-cols-2 gap-12 items-center mb-20">
          <div>
            <h2 className="text-3xl font-heading text-accent mb-6">Our Mission</h2>
            <p className="mb-6 text-lg leading-relaxed">
              At SoulSeer, we are dedicated to providing ethical, compassionate, and judgment-free spiritual guidance. Our mission is twofold: to offer clients genuine, heart-centered readings and to uphold fair, ethical standards for our readers.
            </p>
            <p className="mb-6 text-lg leading-relaxed">
              SoulSeer is more than just an app—it’s a soul tribe. A community of gifted psychics united by our life’s calling: to guide, heal, and empower those who seek clarity on their journey.
            </p>
          </div>
          <div className="relative h-[400px] w-full rounded-lg overflow-hidden shadow-2xl border border-primary/20">
             {/* Using standard img for external URL without config setup, or configure next.config.ts later */}
             <img 
               src="https://i.postimg.cc/s2ds9RtC/FOUNDER.jpg" 
               alt="Emilynn, Founder of SoulSeer" 
               className="object-cover w-full h-full"
             />
          </div>
        </div>

        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl font-heading text-primary mb-6">Our Story</h2>
          <p className="text-lg leading-relaxed">
            Founded by psychic medium Emilynn, SoulSeer was created as a response to the corporate greed that dominates many psychic platforms. Unlike other apps, our readers keep the majority of what they earn and play an active role in shaping the platform.
          </p>
        </div>
      </main>
      <Footer />
    </div>
  );
}
