//A number shown in the About section
export interface IStat{
    label: string;
    value: number;
    max?: number; //Optional upper bound, e.g. 4 for a GPA
    decimals?: number;
}
