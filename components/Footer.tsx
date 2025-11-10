export default function Footer() {
  return (
    <footer className="border-t border-black/10 mt-24">
      <div className="container-max py-12 text-center text-xs uppercase tracking-[0.35em] text-neutral-500">
        <p>Copyright {new Date().getFullYear()} Nani Studio - Worldwide</p>
      </div>
    </footer>
  );
}
