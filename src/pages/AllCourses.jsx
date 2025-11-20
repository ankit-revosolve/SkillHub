import CourseCard from "../components/CourseCard"
import { courses } from "../data"

const AllCourses = () => {
    return (
        <main className="flex flex-col items-center w-full">
            <div className="w-full px-10 my-5  gap-y-5 gap-x-5 grid lg:grid-cols-4 md:grid-cols-2">
                {courses && courses.map((course,index) => <CourseCard
                    key={index}
                    id={course.id}
                    courseName={course.courseName}
                    courseInstructor={course.courseInstructor}
                    imgUrl={course.imgUrl}
                    rating={course.rating}
                    description={course.description}
                    modules={course.modules} />)}
            </div>
        </main>
    )
}

export default AllCourses