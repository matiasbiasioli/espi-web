import team from "../data/team.json";
import staff from "../data/staff.json";
import PageHero from "../components/sections/PageHero";
import TeamMember from "../components/ui/TeamMember";
import "./Team.css";

function Team() {
  return (
    <>
      <PageHero eyebrow="Quiénes somos" title="Nuestro equipo" />

      {/* Equipo fundador */}
      <section className="team-page">
        <div className="container">
          <h2 className="team-page__heading">Nuestro equipo fundador</h2>
          <p className="team-page__intro">
            ESPI nace del encuentro entre profesionales con recorridos y saberes
            diversos, unidos por el interés en ampliar las formas de comprender y
            acompañar la salud. Desde distintas experiencias y perspectivas,
            construimos un espacio de trabajo interdisciplinario que integra
            ciencia, prácticas terapéuticas y una mirada humana de cada proceso.
          </p>

          {team.map((member, index) => (
            <TeamMember key={member.id} {...member} reverse={index % 2 === 1} />
          ))}
        </div>
      </section>

      {/* Resto del equipo */}
      <section className="team-page team-page--staff">
        <div className="container">
          <h2 className="team-page__heading">
            Equipo que sostiene y da forma a ESPI
          </h2>

          {staff.map((member, index) => (
            <TeamMember key={member.id} {...member} reverse={index % 2 === 1} />
          ))}
        </div>
      </section>
    </>
  );
}

export default Team;