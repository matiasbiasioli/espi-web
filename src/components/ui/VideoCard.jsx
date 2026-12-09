import { useEffect, useRef, useState } from "react";
import "./VideoCard.css";

function VideoCard({ title, description, youtubeId }) {
  const [expanded, setExpanded] = useState(false);
  const [isTruncated, setIsTruncated] = useState(false);
  const descriptionRef = useRef(null);

  // Detecta si el texto es más largo que las líneas visibles,
  // para mostrar el botón solo cuando hace falta
  useEffect(() => {
    const el = descriptionRef.current;
    if (!el) return;

    const check = () => {
      if (!expanded) {
        setIsTruncated(el.scrollHeight > el.clientHeight + 1);
      }
    };

    check();

    // Vuelve a medir si cambia el ancho (por ejemplo al girar el celular)
    const observer = new ResizeObserver(check);
    observer.observe(el);
    return () => observer.disconnect();
  }, [description, expanded]);

  return (
    <article className="video-card">
      <div className="video-card__player">
        {youtubeId ? (
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${youtubeId}`}
            title={title}
            loading="lazy"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
          />
        ) : (
          <span>Video pendiente</span>
        )}
      </div>

      <div className="video-card__body">
        <h3 className="video-card__title">{title}</h3>

        {description && (
          <>
            <p
              ref={descriptionRef}
              className={
                expanded
                  ? "video-card__description"
                  : "video-card__description video-card__description--clamped"
              }
            >
              {description}
            </p>

            {(isTruncated || expanded) && (
              <button
                type="button"
                className="video-card__toggle"
                aria-expanded={expanded}
                onClick={() => setExpanded((prev) => !prev)}
              >
                {expanded ? "Ver menos" : "Ver más"}
              </button>
            )}
          </>
        )}
      </div>
    </article>
  );
}

export default VideoCard;