import Section from "./Section";
import MainTitle from "./MainTitle";
import ProjectCard from "./ProjectCard";
import type {IProject} from "../types/IProject";

interface IPortfolioProps{
    active: boolean;
    intro: string;
    projects: IProject[];
}

//Portfolio page, one card per project
function Portfolio({active, intro, projects}: IPortfolioProps){
    return (
        <Section id="portfolio" className="sec3" active={active}>
            <MainTitle lead="My" highlight="Portfolio" background="My Work" />
            <p className="port-text">{intro}</p>
            <div className="portfolios">
                {projects.map((project) => (
                    <ProjectCard key={project.id} project={project} />
                ))}
            </div>
        </Section>
    );
}

export default Portfolio;
