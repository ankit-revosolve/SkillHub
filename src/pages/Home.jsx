import { useState } from "react"
import CourseCard from "../components/CourseCard"
import { courses } from "../data"
import { Link } from "react-router-dom"

const Home = () => {
    const [search, setSearch] = useState("")

    const filteredCourses = courses.slice(0,7).filter((course => course.courseName.toLowerCase().includes(search.toLowerCase())))

    return (
        <main className="flex flex-col items-center w-full">
            <h1 className="font-bold text-4xl tracking-wider mb-5">Explore Online Courses</h1>

            <input type="text" value={search} onChange={(e) => setSearch(e.target.value)} className="border rounded-md w-100 h-8 px-2" placeholder="Search for Courses..." />

            <div className="w-full px-10 my-5  gap-y-5 gap-x-5 grid lg:grid-cols-4 md:grid-cols-2">
                {filteredCourses.length > 0 ? filteredCourses.map((course, index) =>
                    <CourseCard
                        key={index}
                        id={course.id}
                        courseName={course.courseName}
                        courseInstructor={course.courseInstructor}
                        imgUrl={course.imgUrl}
                        rating={course.rating}
                        description={course.description}
                        modules={course.modules} />
                ) : <p>No such course available</p>}
                <Link to={'/all-courses'}><button className='bg-blue-500 h-10 w-fit py-1 px-1.5 rounded-sm text-white cursor-pointer hover:bg-blue-600'>Explore</button></Link>
            </div>
        </main>
    )
}

export default Home