import courses from "../data/courses.json";
import { COURSE_ICONS } from "../data/courseIcons";
import PageHero from "../components/sections/PageHero";
import Button from "../components/ui/Button";
import "./Workshops.css";

const INTRO = [
  "Un espacio de aprendizaje pensado para que puedas acceder a información y recursos a tu propio ritmo y según tus intereses y tiempos.",
  "A través de contenidos audiovisuales y materiales educativos, compartimos información científica y actualizada, junto con herramientas prácticas para quienes desean comprender y acompañar sus procesos de salud y bienestar desde una perspectiva integral, consciente y segura.",
];

const CLOSING =
  "Un espacio de aprendizaje para avanzar a tu propio ritmo, acceder a información respaldada y contar con herramientas que favorezcan una comprensión más consciente, informada y cuidadosa de estos procesos.";

function Workshops() {
  return (
    <>
      <PageHero eyebrow="Espacio de aprendizaje" title="Talleres y cursos" />

      <section className="workshops-page">
        <div className="container">
          <div className="workshops-page__intro">
            {INTRO.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>

          <div className="workshops-page__list">
            {courses.map(({ id, title, tag, icon, paragraphs, youtubeId }) => {
              const Icon = COURSE_ICONS[icon];

              return (
                <article
                  id={id}
                  key={id}
                  className={youtubeId ? "workshop workshop--video" : "workshop"}
                >
                  <div className="workshop__text">
                    <div className="workshop__head">
                      {Icon && (
                        <span className="workshop__icon" aria-hidden="true">
                          <Icon />
                        </span>
                      )}
                      <div>
                        <span className="workshop__tag">{tag}</span>
                        <h2 className="workshop__title">{title}</h2>
                      </div>
                    </div>

                    {paragraphs.map((paragraph) => (
                      <p key={paragraph}>{paragraph}</p>
                    ))}

                    <Button to="/contacto" variant="outline">
                      Consultar
                    </Button>
                  </div>

                  {/* Solo la Microguía tiene video */}
                  {youtubeId && (
                    <div className="workshop__video">
                      <p className="workshop__video-label">Primer capítulo gratis</p>
                      <div className="workshop__player">
                        <iframe
                          src={`https://www.youtube-nocookie.com/embed/${youtubeId}`}
                          title={`${title}: primer capítulo`}
                          loading="lazy"
                          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                          referrerPolicy="strict-origin-when-cross-origin"
                          allowFullScreen
                        />
                      </div>
                    </div>
                  )}
                </article>
              );
            })}
          </div>

          <p className="workshops-page__closing">{CLOSING}</p>
        </div>
      </section>
    </>
  );
}

export default Workshops;