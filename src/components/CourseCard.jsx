import { Link } from "react-router-dom"
import { useLearning } from "../context/LearningContext"
import { motion } from "framer-motion"

const CourseCard = ({ id, imgUrl, courseName, courseInstructor, rating }) => {
    const { myLearning } = useLearning()
    const isDone = myLearning.includes(id)
    return (
        <Link to={`/${id}`}>
            <motion.div
                layoutId={`course-${id}`}
                onClick={() => navigate(`/${course.id}`)}
            >
                <article className="relative h-55 hover:cursor-pointer hover:scale-105 transition-all hover:shadow-lg">
                    {isDone && <span className="absolute w-10 h-5 right-3 top-2 border-green-900 border rounded-full bg-green-600 text-white font-semibold pb-1 pl-1 text-xs ">Done</span>}
                    <img className="w-full h-2/3 object-cover rounded-md" src={imgUrl} alt={courseName} />
                    <h1 className="font-bold text-xl my-2 ml-2">{courseName}</h1>
                    <div className="flex justify-between w-full px-2 text-gray-600 font-semibold">
                        <p>{courseInstructor}</p>
                        <p className="text-yellow-300 mr-1">★<span className="text-black ml-0.5">{rating}</span></p>
                    </div>
                </article>
            </motion.div>
        </Link>
    )
}

export default CourseCard