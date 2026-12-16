import {useEffect, useRef, useState, type DragEvent} from "react";
import Section from "./Section";
import MainTitle from "./MainTitle";
import ProjectCard from "./ProjectCard";
import {useProjectOrder} from "../hooks/useProjectOrder";
import type {IProject} from "../types/IProject";

//Custom data type so the drop only accepts project cards, not dragged text or files
const DRAG_TYPE = "text/x-project-id";

interface IPortfolioProps{
    active: boolean;
    intro: string;
    projects: IProject[];
}

//Portfolio page, visitors can reorder the projects with the HTML5 Drag and Drop API or the keyboard
function Portfolio({active, intro, projects}: IPortfolioProps){
    const {ordered, move, reset, isCustom} = useProjectOrder(projects);
    const [draggingId, setDraggingId] = useState<string | null>(null);
    const [overId, setOverId] = useState<string | null>(null);
    const [announcement, setAnnouncement] = useState("");

    //Drag handles by project id, so keyboard focus can follow a card after it moves
    //(the browser drops focus when React moves the focused card's node)
    const handles = useRef(new Map<string, HTMLButtonElement>());
    const pendingFocus = useRef<string | null>(null);

    useEffect(() => {
        if(pendingFocus.current){
            handles.current.get(pendingFocus.current)?.focus();
            pendingFocus.current = null;
        }
    });

    function titleOf(id: string){
        return projects.find((p) => p.id === id)?.title ?? "Project";
    }

    //Moves a card and tells screen readers about it, the target index is clamped to the list
    function moveAndAnnounce(id: string, toIndex: number){
        const from = ordered.findIndex((p) => p.id === id);
        const to = Math.max(0, Math.min(toIndex, ordered.length - 1));
        if(from === to){
            setAnnouncement(`${titleOf(id)} is already ${to === 0 ? "first" : "last"}.`);
            return;
        }
        move(id, to);
        setAnnouncement(`${titleOf(id)} moved to position ${to + 1} of ${ordered.length}.`);
    }

    function dragstartHandler(ev: DragEvent<HTMLDivElement>, id: string){
        ev.dataTransfer.setData(DRAG_TYPE, id);
        ev.dataTransfer.effectAllowed = "move";
        setDraggingId(id);
    }

    //preventDefault is what allows a drop on this card
    function dragoverHandler(ev: DragEvent<HTMLDivElement>, id: string){
        if(!ev.dataTransfer.types.includes(DRAG_TYPE)){
            return;
        }
        ev.preventDefault();
        ev.dataTransfer.dropEffect = "move";
        if(overId !== id){
            setOverId(id);
        }
    }

    function dropHandler(ev: DragEvent<HTMLDivElement>, toIndex: number){
        const id = ev.dataTransfer.getData(DRAG_TYPE);
        if(id){
            ev.preventDefault();
            if(id !== ordered[toIndex]?.id){
                moveAndAnnounce(id, toIndex);
            }
        }
        dragendHandler();
    }

    function dragendHandler(){
        setDraggingId(null);
        setOverId(null);
    }

    function keyboardMove(id: string, toIndex: number){
        pendingFocus.current = id;
        moveAndAnnounce(id, toIndex);
    }

    //The reset button disappears once the order is back to normal, so focus goes to the first card's handle
    function resetOrder(){
        reset();
        pendingFocus.current = projects[0]?.id ?? null;
        setAnnouncement("Original project order restored.");
    }

    return (
        <Section id="portfolio" className="sec3" active={active}>
            <MainTitle lead="My" highlight="Portfolio" background="My Work" />
            <p className="port-text">{intro}</p>
            <div className="reorder-bar">
                <p>
                    <i className="fa-solid fa-arrows-up-down-left-right" aria-hidden="true" /> Drag the projects to arrange them
                    in your own order. It is saved in this browser.
                </p>
                {isCustom && (
                    <button type="button" className="reset-order" onClick={resetOrder}>
                        <i className="fa-solid fa-rotate-left" aria-hidden="true" /> Reset order
                    </button>
                )}
            </div>
            <p className="sr-only" role="status" aria-live="polite">{announcement}</p>
            <div className="portfolios">
                {ordered.map((project, index) => (
                    <ProjectCard
                        key={project.id}
                        project={project}
                        index={index}
                        total={ordered.length}
                        isDragging={draggingId === project.id}
                        isDropTarget={overId === project.id && draggingId !== project.id}
                        handleRef={(el) => {
                            if(el){
                                handles.current.set(project.id, el);
                            }else{
                                handles.current.delete(project.id);
                            }
                        }}
                        onDragStart={dragstartHandler}
                        onDragOver={dragoverHandler}
                        onDrop={dropHandler}
                        onDragEnd={dragendHandler}
                        onMove={keyboardMove}
                    />
                ))}
            </div>
        </Section>
    );
}

export default Portfolio;
