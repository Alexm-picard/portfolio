import {useState} from "react";
import Home from "./components/Home";
import About from "./components/About";
import Portfolio from "./components/Portfolio";
import Classes from "./components/Classes";
import Contact from "./components/Contact";
import NavControls from "./components/NavControls";
import ThemeToggle from "./components/ThemeToggle";
import siteData from "./data/site.json";
import projectData from "./data/projects.json";
import courseData from "./data/courses.json";
import type {INavItem} from "./types/INavItem";
import type {IProject} from "./types/IProject";
import type {ICourseGroup} from "./types/ICourse";
import type {IImageCredit} from "./types/IImageCredit";

//Site content loaded from the JSON files
const navItems: INavItem[] = siteData.navItems;
const projects: IProject[] = projectData.projects;
const courseGroups: ICourseGroup[] = courseData.courseGroups;
const imageCredits: IImageCredit[] = courseData.imageCredits;

//Only one section is shown at a time
function App(){
    const [active, setActive] = useState("home");

    return (
        <>
            <Home active={active === "home"} intro={siteData.intro} resume={siteData.resume} />
            <main>
                <About
                    active={active === "about"}
                    aboutText={siteData.aboutText}
                    resume={siteData.resume}
                    stats={siteData.stats}
                    skillGroups={siteData.skillGroups}
                    timeline={siteData.timeline}
                />
                <Portfolio active={active === "portfolio"} intro={siteData.portfolioIntro} projects={projects} />
                <Classes
                    active={active === "blogs"}
                    courseGroups={courseGroups}
                    imageCredits={imageCredits}
                    transcripts={siteData.transcripts}
                />
                <Contact active={active === "contact"} contactItems={siteData.contactItems} socialLinks={siteData.socialLinks} />
            </main>
            <NavControls items={navItems} active={active} onNavigate={setActive} />
            <ThemeToggle />
        </>
    );
}

export default App;
