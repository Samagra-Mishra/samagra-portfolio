import { useEffect, useState } from 'react';
import { ArrowUp, Linkedin } from 'lucide-react';
import { PROFILE } from '@/data/portfolio';

export function FloatingWidgets() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 600);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      <a
        href={PROFILE.linkedin}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Connect on LinkedIn"
        className="fixed bottom-6 left-6 z-40 flex h-12 w-12 items-center justify-center rounded-full bg-[#0a66c2] text-white shadow-xl shadow-black/40 transition-transform hover:scale-110"
      >
        <Linkedin className="h-5 w-5" />
      </a>

      <button
        type="button"
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        aria-label="Back to top"
        className={`fixed bottom-6 right-6 z-40 flex h-12 w-12 items-center justify-center rounded-full border border-sky-400/30 bg-navy-900/90 text-sky-300 shadow-xl shadow-black/40 backdrop-blur transition-all hover:scale-110 hover:text-sky-200 ${
          show ? 'opacity-100 translate-y-0' : 'pointer-events-none opacity-0 translate-y-4'
        }`}
      >
        <ArrowUp className="h-5 w-5" />
      </button>
    </>
  );
}
