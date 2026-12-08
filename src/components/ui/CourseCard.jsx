import { TbMushroom, TbLeaf, TbYoga } from "react-icons/tb";
import { MdSelfImprovement } from "react-icons/md";

import Button from "./Button";
import "./CourseCard.css";

// El JSON guarda el nombre del ícono ("mushroom"), y acá se traduce al componente

const ICONS = {
  mushroom: TbMushroom,
  leaves: TbLeaf,
  meditation: MdSelfImprovement,
};

function CourseCard({ title, tag, description, icon }) {
  const Icon = ICONS[icon];

  return (
    <article className="course-card">
      <div className="course-card__body">
        {Icon && (
          <div className="course-card__icon" aria-hidden="true">
            <Icon />
          </div>
        )}
        <div className="course-card__tag">{tag}</div>
        <h3 className="course-card__title">{title}</h3>
        <p className="course-card__description">{description}</p>
        <Button to="/contacto" variant="outline">
          Consultar
        </Button>
      </div>
    </article>
  );
}

export default CourseCard;