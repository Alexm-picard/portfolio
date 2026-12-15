//A number shown in an SVG ring in the About section
export interface IStat{
    label: string;
    value: number;
    max?: number; //When set the ring fills to value / max, otherwise it is a plain count and draws a full ring
    decimals?: number;
}
