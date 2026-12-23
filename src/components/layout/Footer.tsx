import { Heart, Mail, MapPin } from 'lucide-react';
import { PROFILE } from '@/data/portfolio';

export function Footer() {
  return (
    <footer className="border-t border-white/[0.06] bg-navy-950">
      <div className="section-shell flex flex-col items-center gap-8 py-12">
        <a href="#top" className="flex items-center gap-2.5 font-display text-lg font-bold text-white">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-sky-400 to-cyan-500 text-sm font-extrabold text-navy-950">
            SM
          </span>
          Samagra Mishra
        </a>

        <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-sm text-slate-400">
          <a
            href={`mailto:${PROFILE.email}`}
            className="flex items-center gap-2 transition-colors hover:text-sky-300"
          >
            <Mail className="h-4 w-4" />
            {PROFILE.email}
          </a>
          <a
            href={PROFILE.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-sky-300"
          >
            LinkedIn Profile
          </a>
          <span className="flex items-center gap-2">
            <MapPin className="h-4 w-4" />
            {PROFILE.location}
          </span>
        </div>

        <p className="flex items-center gap-1.5 text-center text-xs text-slate-500">
          © {new Date().getFullYear()} Samagra Mishra. Crafted with
          <Heart className="h-3.5 w-3.5 text-sky-400" fill="currentColor" />
          and a love for clean data.
        </p>
      </div>
    </footer>
  );
}
