import {Fragment, useState} from "react";
import Section from "./Section";
import MainTitle from "./MainTitle";
import DownloadButton from "./DownloadButton";
import CourseCard from "./CourseCard";
import type {ICourseGroup} from "../types/ICourse";
import type {IImageCredit} from "../types/IImageCredit";
import type {IDownloadLink} from "../types/IDownloadLink";

interface IClassesProps{
    active: boolean;
    courseGroups: ICourseGroup[];
    imageCredits: IImageCredit[];
    transcripts: IDownloadLink[];
}

//Classes page: transcripts, then every class grouped by subject as flip cards
function Classes({active, courseGroups, imageCredits, transcripts}: IClassesProps){
    //Only one card shows its details at a time
    const [revealed, setRevealed] = useState<string | null>(null);

    function toggle(id: string){
        setRevealed((current) => (current === id ? null : id));
    }

    return (
        <Section id="blogs" className="sec4" active={active}>
            <div className="blogs-content">
                <div className="main-title">
                    <MainTitle lead="My" highlight="Classes" background="My Classes" />
                    <div className="btn-con-top">
                        {transcripts.map((transcript) => (
                            <DownloadButton key={transcript.href} {...transcript} />
                        ))}
                        <p className="class-hint">Click a class to see its grade and description.</p>
                    </div>
                    {courseGroups.map((group) => (
                        <Fragment key={group.heading}>
                            <h4 className="stat-title">{group.heading}</h4>
                            <div className="blog-hold">
                                {group.courses.map((course) => (
                                    <CourseCard
                                        key={course.id}
                                        course={course}
                                        revealed={revealed === course.id}
                                        onToggle={() => toggle(course.id)}
                                    />
                                ))}
                            </div>
                        </Fragment>
                    ))}
                </div>
                {/*Outside .main-title so the list stays left-aligned, as on the original page*/}
                <details className="img-credits">
                    <summary>Image credits</summary>
                    <ul>
                        {/*The credit html is static text from courses.json (links to the source and license), not user input*/}
                        {imageCredits.map((credit) => (
                            <li key={credit.course}>
                                {credit.course}: <span dangerouslySetInnerHTML={{__html: credit.html}} />
                            </li>
                        ))}
                    </ul>
                </details>
            </div>
        </Section>
    );
}

export default Classes;
