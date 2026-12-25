import { Link } from 'react-router-dom'

export default function Footer() {
  return (
    <footer className="border-t border-white/10">
      <div className="mx-auto flex max-w-7xl flex-col gap-6 px-6 py-10 md:flex-row md:items-center md:justify-between">
        <div>
          <div className="flex items-center gap-3">
            <img src="/bee.svg" alt="" width="32" height="32" className="h-8 w-8" />
            <p className="text-lg font-bold">
              BEE <span className="text-electric">AI</span> Automation Agency
            </p>
          </div>
          <p className="mt-1 text-sm text-white/60">
            Automate Smarter. Grow Faster.
          </p>
          <p className="mt-1 text-sm text-white/50">
            Remote-first from Nairobi, Kenya          </p>
        </div>
        <div className="flex gap-6 text-sm text-white/70">
          <Link to="/services" className="hover:text-electric">Services</Link>
          <Link to="/portfolio" className="hover:text-electric">Portfolio</Link>
          <Link to="/contact" className="hover:text-electric">Contact</Link>
        </div>
        <p className="text-sm text-white/50">
          &copy; {new Date().getFullYear()} BEE AI Automation Agency
        </p>
      </div>
    </footer>
  )
}