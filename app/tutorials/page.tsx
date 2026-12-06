import { VideoCard } from "@/components/gallery";
import { products } from "@/config/products";

export const metadata = { title: "Video tutorials" };

export default function Tutorials() {
  return <main id="main-content">
    <section className="hero text-white"><div className="container-pb section-space">
      <h1 className="page-heading">Video tutorials</h1>
      <p className="page-lead text-slate-200">Explore PaperBloom and watch both parts of the BloomConnect print workflow.</p>
    </div></section>
    <div className="container-pb section-space">
      {products.filter((product) => product.tutorials.length > 0).map((product) => <section key={product.id} className="mb-10">
        <h2 className="mb-4 text-3xl font-bold">{product.desktopName}</h2>
        <div className="video-grid">{product.tutorials.map((tutorial) => <VideoCard key={tutorial.id} tutorial={tutorial} shot={product.screenshots[0]} />)}</div>
      </section>)}
    </div>
  </main>;
}
