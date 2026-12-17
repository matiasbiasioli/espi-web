import { COURSE_ICONS } from "../../data/courseIcons";
import Button from "./Button";
import "./CourseCard.css";

function CourseCard({ title, tag, description, icon }) {
  const Icon = COURSE_ICONS[icon];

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