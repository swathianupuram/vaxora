export default function Footer() {
  return (
    <footer className="flex flex-col items-center justify-between gap-3 border-t border-ink/10 px-6 py-8 text-sm text-slate-600 md:flex-row md:px-12">
      <span>© 2026 Vaxora</span>
      <div className="flex items-center gap-6">
        <a href="mailto:support@getvaxora.com" className="text-slate-700 hover:text-ink">
          support@getvaxora.com
        </a>
        <a href="#" className="hover:text-ink">
          Privacy
        </a>
      </div>
    </footer>
  );
}
