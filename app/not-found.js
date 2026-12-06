import Link from "next/link";

export default function NotFound() {
  return (
    <main className="stage">
      <div className="center">
        <div className="tree">❄️</div>
        <h1 className="title small">Me wish eka hoyaganna beri unaa</h1>
        <Link className="btn" href="/">Aluth ekak hadanna</Link>
      </div>
    </main>
  );
}
