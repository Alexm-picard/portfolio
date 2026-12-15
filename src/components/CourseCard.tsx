import type {ICourse} from "../types/ICourse";

interface ICourseCardProps{
    course: ICourse;
    revealed: boolean;
    onReveal: () => void;
}

//Picture card for a class, clicking it fades the picture to show the details underneath
function CourseCard({course, revealed, onReveal}: ICourseCardProps){
    return (
        <div className="blogs">
            {/*Details side, covered by the picture until it is revealed*/}
            <div className="class">
                <div className="blog-text">
                    <h4>{course.code}</h4>
                    {course.required && <p>Required?: {course.required}</p>}
                    {course.grade && <p>Grade: {course.grade}</p>}
                    {course.why && (
                        <p>{course.status === "completed" ? "Why I took this course" : "Why I'm taking this course"}: {course.why}</p>
                    )}
                    {course.description && <p>Description: {course.description}</p>}
                </div>
            </div>
            {/*Picture side*/}
            <div className={revealed ? "blog revealed" : "blog"} onClick={onReveal}>
                <img className={course.fit ? "fit" : undefined} src={course.image} alt={course.alt} />
                <div className="blog-text">
                    <h4>{course.code}</h4>
                    <p>{course.name}</p>
                </div>
            </div>
        </div>
    );
}

export default CourseCard;
