import Section from "./Section";
import MainTitle from "./MainTitle";
import DownloadButton from "./DownloadButton";
import type {IDownloadLink} from "../types/IDownloadLink";
import type {IStat} from "../types/IStat";
import type {ISkillGroup} from "../types/ISkillGroup";
import type {ITimelineEntry} from "../types/ITimelineEntry";

interface IAboutProps{
    active: boolean;
    aboutText: string;
    resume: IDownloadLink;
    stats: IStat[];
    skillGroups: ISkillGroup[];
    timeline: ITimelineEntry[];
}

//About page: bio, stats, skills, and the education/work timeline
function About({active, aboutText, resume, stats, skillGroups, timeline}: IAboutProps){
    return (
        <Section id="about" className="sec2 about" active={active}>
            <MainTitle lead="About" highlight="me" background="my stats" />
            <div className="about-container">
                <div className="left-about">
                    <h4>Information about me</h4>
                    <p>{aboutText}</p>
                    <div className="btn-con">
                        <DownloadButton {...resume} />
                    </div>
                </div>
                <div className="right-about">
                    {stats.map((stat) => {
                        //The label breaks onto two lines before its last word, e.g. "Credit hours / Earned"
                        const split = stat.label.lastIndexOf(" ");
                        return (
                            <div className="about-item" key={stat.label}>
                                <div className="abt-text">
                                    <p className="large-text">{stat.value.toFixed(stat.decimals ?? 0)}</p>
                                    <p className="small-text">
                                        {stat.label.slice(0, split)}
                                        <br /> {stat.label.slice(split + 1)}
                                    </p>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>

            <div className="about-stats">
                <h4 className="stat-title">My Skills</h4>
                <div className="skill-groups">
                    {skillGroups.map((group) => (
                        <div className="skill-group" key={group.title}>
                            <h5>{group.title}</h5>
                            <ul className="skill-tags">
                                {group.skills.map((skill) => (
                                    <li key={skill}>{skill}</li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>
            </div>

            <h4 className="stat-title">My Timeline</h4>
            <div className="timeline">
                {timeline.map((entry) => (
                    <div className="timeline-item" key={`${entry.title}-${entry.duration}`}>
                        <div className="tl-icon">
                            <i
                                className={entry.kind === "education" ? "fa-solid fa-graduation-cap" : "fa-solid fa-briefcase"}
                                aria-hidden="true"
                            />
                        </div>
                        <p className="tl-duration">{entry.duration}</p>
                        <h5>
                            {entry.title} <span>-{entry.organization}</span>
                        </h5>
                        <p>{entry.description}</p>
                    </div>
                ))}
            </div>
        </Section>
    );
}

export default About;
