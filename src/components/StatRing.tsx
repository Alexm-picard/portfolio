import {useAnimatedNumber} from "../hooks/useAnimatedNumber";
import type {IStat} from "../types/IStat";

const SIZE = 120;
const STROKE = 10;
const RADIUS = (SIZE - STROKE) / 2;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;

interface IStatRingProps{
    stat: IStat;
    animate: boolean;
}

//SVG progress ring: a stat with a max fills to value / max, a plain count draws a full ring while the number counts up
function StatRing({stat, animate}: IStatRingProps){
    const progress = useAnimatedNumber(1, animate);
    const decimals = stat.decimals ?? 0;
    const fraction = stat.max ? stat.value / stat.max : 1;

    //strokeDashoffset hides part of the circle's outline, so a smaller offset shows more of the ring
    const dashOffset = CIRCUMFERENCE * (1 - fraction * progress);
    //The label breaks onto two lines before its last word, e.g. "Credit hours / Earned"
    const split = stat.label.lastIndexOf(" ");
    const description = stat.max
        ? `${stat.label}: ${stat.value.toFixed(decimals)} out of ${stat.max}`
        : `${stat.label}: ${stat.value.toFixed(decimals)}`;

    return (
        <div className="about-item">
            <div className="abt-text stat-ring">
                <svg viewBox={`0 0 ${SIZE} ${SIZE}`} width={SIZE} height={SIZE} role="img" aria-label={description}>
                    <circle className="ring-track" cx={SIZE / 2} cy={SIZE / 2} r={RADIUS} strokeWidth={STROKE} fill="none" />
                    {/*Rotated -90 degrees so the ring starts filling from the top*/}
                    <circle
                        className="ring-fill"
                        cx={SIZE / 2}
                        cy={SIZE / 2}
                        r={RADIUS}
                        strokeWidth={STROKE}
                        fill="none"
                        strokeLinecap="round"
                        strokeDasharray={CIRCUMFERENCE}
                        strokeDashoffset={dashOffset}
                        transform={`rotate(-90 ${SIZE / 2} ${SIZE / 2})`}
                    />
                    <text className="ring-value" x="50%" y="50%" dominantBaseline="central" textAnchor="middle">
                        {(stat.value * progress).toFixed(decimals)}
                    </text>
                </svg>
                {/*Hidden from screen readers, the ring's label already says it*/}
                <p className="small-text" aria-hidden="true">
                    {stat.label.slice(0, split)}
                    <br /> {stat.label.slice(split + 1)}
                </p>
            </div>
        </div>
    );
}

export default StatRing;
