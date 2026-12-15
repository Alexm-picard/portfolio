import type {INavItem} from "../types/INavItem";

interface INavControlsProps{
    items: INavItem[];
    active: string;
    onNavigate: (id: string) => void;
}

//Round buttons on the side of the page (bottom bar on phones) that switch sections
function NavControls({items, active, onNavigate}: INavControlsProps){
    return (
        <div className="controlls">
            {items.map((item, index) => (
                <div
                    key={item.id}
                    className={`control control-${index + 1}${item.id === active ? " active-btn" : ""}`}
                    data-id={item.id}
                    onClick={() => onNavigate(item.id)}
                >
                    <i className={item.icon} aria-hidden="true" />
                </div>
            ))}
        </div>
    );
}

export default NavControls;
