import Link from "next/link";

export default function NotFound() {
  return <main id="main-content" className="container-pb section-space">
    <h1 className="page-heading">Page not found</h1>
    <p className="page-lead text-slate-600">Find PaperBloom products on the homepage or go straight to the Windows installers.</p>
    <div className="actions"><Link className="btn-primary" href="/">Back to homepage</Link><Link className="btn-secondary" href="/downloads/">Download Centre</Link></div>
  </main>;
}
