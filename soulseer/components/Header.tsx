import Link from "next/link";

export default function Header() {
  return (
    <header className="fixed top-0 w-full z-50 bg-black/80 backdrop-blur-md border-b border-white/10">
      <div className="container mx-auto px-4 h-20 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="text-4xl font-heading text-primary hover:text-accent transition-colors">
          SoulSeer
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-8 font-body">
          <Link href="/readers" className="text-white hover:text-primary transition-colors">Readers</Link>
          <Link href="/live" className="text-white hover:text-primary transition-colors">Live</Link>
          <Link href="/shop" className="text-white hover:text-primary transition-colors">Shop</Link>
          <Link href="/community" className="text-white hover:text-primary transition-colors">Community</Link>
          <Link href="/about" className="text-white hover:text-primary transition-colors">About</Link>
        </nav>

        {/* Auth Placeholder */}
        <div className="flex items-center gap-4">
          <button className="px-4 py-2 text-white hover:text-primary transition-colors">Login</button>
          <button className="px-6 py-2 bg-primary text-black rounded-full font-semibold hover:bg-accent transition-colors">
            Join
          </button>
        </div>
      </div>
    </header>
  );
}
