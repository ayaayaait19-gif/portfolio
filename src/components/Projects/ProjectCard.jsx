function ProjectCard({ Project }) {
  return (
    <article className="project-card">
      <div className="project-image">
        <img src={Project.image} alt={Project.title} />
      </div>
      <div className="project-info">
        <span className="project-number">{Project.number}</span>
        <h3>{Project.title}</h3>
        <p>{Project.description}</p>
        <div className="project-tech">{Project.technologies.join(" .")}</div>
        <a href={Project.link}> Voir le projet </a>
      </div>
    </article>
  );
}
export default ProjectCard;
