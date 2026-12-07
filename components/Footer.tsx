export default function Footer() {
  return (
    <footer className="border-t border-border-grey/60 mt-16 sm:mt-20">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8 sm:py-10">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <span className="text-white font-semibold">
              One<span className="text-gold">2</span>click
            </span>
            <span className="text-muted-grey text-sm">
              · Authorized video downloads
            </span>
          </div>

          <p className="text-muted-grey text-sm text-center sm:text-right">
            Only download content you own or have permission to save.
            <br className="hidden sm:block" />
            <span className="text-xs">
              © {new Date().getFullYear()} One2click. All rights reserved.
            </span>
          </p>
        </div>
      </div>
    </footer>
  );
}
