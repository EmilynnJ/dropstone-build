export default function Footer() {
  return (
    <footer className="bg-black py-12 border-t border-white/10 font-body text-gray-400">
      <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-8">
        <div>
          <h3 className="font-heading text-3xl text-primary mb-4">SoulSeer</h3>
          <p className="mb-4">A community of gifted psychics united by our life’s calling to guide, heal, and empower.</p>
        </div>
        
        <div>
          <h4 className="text-white font-semibold mb-4">Discover</h4>
          <ul className="space-y-2">
            <li><a href="/readers" className="hover:text-primary">Find a Reader</a></li>
            <li><a href="/live" className="hover:text-primary">Live Streams</a></li>
            <li><a href="/shop" className="hover:text-primary">Marketplace</a></li>
          </ul>
        </div>

        <div>
          <h4 className="text-white font-semibold mb-4">Support</h4>
          <ul className="space-y-2">
            <li><a href="/help" className="hover:text-primary">Help Center</a></li>
            <li><a href="/safety" className="hover:text-primary">Safety & Privacy</a></li>
            <li><a href="/terms" className="hover:text-primary">Terms of Service</a></li>
          </ul>
        </div>

        <div>
          <h4 className="text-white font-semibold mb-4">Connect</h4>
          {/* Social icons placeholder */}
          <div className="flex gap-4">
            {/* Icons would go here */}
          </div>
        </div>
      </div>
      <div className="container mx-auto px-4 mt-12 pt-8 border-t border-white/5 text-center text-sm">
        &copy; {new Date().getFullYear()} SoulSeer. All rights reserved.
      </div>
    </footer>
  );
}
