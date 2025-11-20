import { useParams } from "react-router-dom";
import { courses } from "../data";
import { useLearning } from "../context/LearningContext"
import { motion } from "framer-motion";

const CourseDetails = () => {
    const { id } = useParams();
    const { addToMyLearning, myLearning } = useLearning()
    // find the course using the id
    const course = courses.find((c) => String(c.id) === String(id));

    const buttonText = myLearning.includes(course.id) ? "Already added" : "Add to Learning Plan"
    if (!course) {
        return <div>Course not found.</div>;
    }

    return (
            <motion.div
                layoutId={`course-${course.id}`}
            >
                <div className="w-full px-10">
                    {/* Course Image */}
                    <img className="w-full h-80 rounded-md object-cover" src={course.imgUrl} alt={course.courseName} />

                    {/* Title & Instructor */}
                    <h1 className="font-bold text-5xl">{course.courseName}</h1>
                    <h3>{course.courseInstructor}</h3>

                    {/* Rating */}
                    <p>Rating: {course.rating}</p>

                    {/* Category / Duration (optional if you added these fields) */}
                    {course.category && <p>Category: {course.category}</p>}
                    {course.duration && <p>Duration: {course.duration}</p>}

                    {/* Description */}
                    <p>{course.description}</p>

                    {/* What you will learn */}
                    {course.learningPoints && (
                        <ul>
                            {course.learningPoints.map((point, idx) => (
                                <li key={idx}>{point}</li>
                            ))}
                        </ul>
                    )}

                    {/* CTA */}
                    <button disabled={buttonText === "Already added"} onClick={() => addToMyLearning(course.id)} className={`bg-blue-500 disabled:bg-gray-500 disabled:cursor-not-allowed py-1 px-1.5 rounded-sm text-white cursor-pointer hover:bg-blue-600`}>{buttonText}</button>
                </div>
            </motion.div>
    );
};

export default CourseDetails;
