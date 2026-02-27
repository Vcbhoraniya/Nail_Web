
import { Instagram, Facebook, Twitter, Sparkles } from 'lucide-react';
export function Footer() {
  return (
    <footer className="bg-[#2D2D2D] text-white pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <div className="bg-[#B76E79] p-1.5 rounded-full text-white">
                <Sparkles size={18} />
              </div>
              <span className="font-serif text-2xl font-bold tracking-tight">
                Nail_By_Vishvaa<span className="text-[#B76E79]">.</span>
              </span>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed">
              Elevating nail care to an art form. We provide a luxurious,
              hygienic, and creative experience for every client.
            </p>
          </div>

          {/* Quick Links */}
          

          {/* Services */}
          <div>
            <h4 className="font-serif text-lg font-bold mb-6 text-[#F9E4E4]">
              Services
            </h4>
            <ul className="space-y-3">
              {[
              'Nail Extension',
              'Nail Design on your own nails',
              'Gel Extensions',
              'Nail Art',
              'Bridal Nils'].
              map((item) =>
              <li key={item} className="text-gray-400 text-sm">
                  {item}
                </li>
              )}
            </ul>
          </div>

          {/* Social */}
          <div>
            <h4 className="font-serif text-lg font-bold mb-6 text-[#F9E4E4]">
              Follow Us
            </h4>
            <div className="flex items-center space-x-3">
  <a
    href="https://www.instagram.com/nail_by_vishvaapatel/"
    target="_blank"
    rel="noopener noreferrer"
    className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-[#B76E79] transition-colors"
  >
    <Instagram size={20} />
  </a>

  <span className="text-white text-sm">
    @nail_by_vishvaapatel
  </span>
</div>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-500 text-sm">
            © {new Date().getFullYear()} Nail_By_Vishvaa Nail Art. All rights reserved.
          </p>
          <div className="flex space-x-6 text-sm text-gray-500">
            <a href="#" className="hover:text-white">
              Privacy Policy
            </a>
            <a href="#" className="hover:text-white">
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>);

}