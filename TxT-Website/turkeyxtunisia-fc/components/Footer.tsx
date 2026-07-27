export default function Footer() {
  return (
    <footer className="border-t border-line/80 px-6 py-10 font-sans text-sm text-muted">
      <div className="mx-auto flex max-w-6xl flex-col gap-4">
        <p>
          TurkeyxTunisia FC is an independent EA Sports FC Pro Clubs team, founded 2022. This
          website is fan-operated and is not affiliated with, endorsed by, or sponsored by EA
          Sports, Electronic Arts Inc., or any of its brands. Club statistics are retrieved from
          the public EA Pro Clubs API.
        </p>
        <p className="text-xs text-muted/70">
          © {new Date().getFullYear()} TurkeyxTunisia FC · Crossplay · Xbox / PS5 / PC
        </p>
      </div>
    </footer>
  );
}
