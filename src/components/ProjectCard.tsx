import type {IProject} from "../types/IProject";

interface IProjectCardProps{
    project: IProject;
}

//A project card, the details show on hover
function ProjectCard({project}: IProjectCardProps){
    return (
        <div className="portfolio-item">
            <div className="image">
                <img className={project.fit ? "fit" : undefined} src={project.image} alt={project.alt} />
            </div>
            <div className="hover-items">
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                <div className="icons">
                    {project.links.map((link) => (
                        <a key={link.href} href={link.href} target="_blank" className="icon" title={link.label}>
                            <i className={link.kind === "github" ? "fa-brands fa-github" : "fas fa-globe"} aria-hidden="true" />
                        </a>
                    ))}
                </div>
            </div>
        </div>
    );
}

export default ProjectCard;
