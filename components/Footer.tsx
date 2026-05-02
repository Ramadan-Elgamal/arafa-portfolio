import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="bg-zinc-50 dark:bg-zinc-900 full-width border-t border-zinc-200 dark:border-zinc-800 flat no shadows tactile transition-colors duration-200">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-12 w-full px-8 py-16 max-w-[1440px] mx-auto">
        <div className="flex flex-col gap-4">
          <span className="text-lg font-bold text-zinc-900 dark:text-zinc-50">Abdallah Arafa</span>
          <p className="font-meta-small text-meta-small text-zinc-500 dark:text-zinc-400">
            © 2024 Abdallah Arafa. All rights reserved.
          </p>
        </div>
        <div className="flex flex-col gap-4">
          <h4 className="font-['Space_Grotesk'] text-sm uppercase tracking-wider text-zinc-900 dark:text-zinc-50 font-bold mb-2">Connect</h4>
          <Link className="text-zinc-500 dark:text-zinc-400 hover:text-orange-700 underline decoration-1 underline-offset-4 font-body-default text-body-default transition-colors" href="#">Instagram</Link>
          <Link className="text-zinc-500 dark:text-zinc-400 hover:text-orange-700 underline decoration-1 underline-offset-4 font-body-default text-body-default transition-colors" href="#">LinkedIn</Link>
          <Link className="text-zinc-500 dark:text-zinc-400 hover:text-orange-700 underline decoration-1 underline-offset-4 font-body-default text-body-default transition-colors" href="#">Behance</Link>
        </div>
        <div className="flex flex-col gap-4">
          <h4 className="font-['Space_Grotesk'] text-sm uppercase tracking-wider text-zinc-900 dark:text-zinc-50 font-bold mb-2">Legal</h4>
          <Link className="text-zinc-500 dark:text-zinc-400 hover:text-orange-700 underline decoration-1 underline-offset-4 font-body-default text-body-default transition-colors" href="#">Privacy Policy</Link>
        </div>
        <div className="flex flex-col gap-4 md:items-end justify-end h-full">
          <Link className="group flex items-center justify-center w-12 h-12 border border-border-divider rounded-full hover:border-corten hover:bg-corten hover:text-white transition-all duration-300" href="#">
            <span className="material-symbols-outlined transition-transform group-hover:-translate-y-1 group-hover:translate-x-1">arrow_upward</span>
          </Link>
        </div>
      </div>
    </footer>
  );
}
