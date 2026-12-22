export default function Footer() {
  return (
    <footer className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-6 py-8 text-sm text-muted">
      <p>© {new Date().getFullYear()} Samuel Lwanga</p>
      <a className="underline underline-offset-4" href="#top">
        Back to top
      </a>
    </footer>
  );
}
