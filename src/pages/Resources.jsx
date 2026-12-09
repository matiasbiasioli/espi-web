import videos from "../data/videos.json";
import PageHero from "../components/sections/PageHero";
import VideoCard from "../components/ui/VideoCard";
import "./Resources.css";

function Resources() {
  return (
    <>
      <PageHero eyebrow="Contenido" title="Recursos" />

      <section className="resources-page">
        <div className="container">
          <div className="resources-page__grid">
            {videos.map((video) => (
              <VideoCard key={video.id} {...video} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

export default Resources;