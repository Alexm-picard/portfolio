//Matches the shape of each class in data/courses.json
export interface ICourse{
    id: string; //Unique, two classes can share a code (e.g. ECE 498 topics)
    code: string;
    name: string;
    image: string; //Path to the class image in /public
    alt: string;
    fit?: boolean; //Show the whole image instead of cropping it
    status: string; //"completed" or "in-progress", decides "Why I took" vs "Why I'm taking"
    grade?: string; //Shown on the details side as "Grade: <value>"
    required?: string;
    why?: string;
    description?: string;
}

//A heading with the classes under it, e.g. Math Classes
export interface ICourseGroup{
    heading: string;
    courses: ICourse[];
}
