import { NavLink,Link } from "react-router-dom"
import { useLearning } from "../context/LearningContext"

const Navbar = () => {
    const {myLearning} = useLearning()
    return (
        <header className='w-full'>
            <nav className='flex sticky top-0 justify-between px-10 align-middle py-4'>
                <div>
                    <Link to={"/"}><h1 className='font-bold font-mono text-2xl'>SkillHub</h1></Link>
                </div>
                <ul className='md:w-30 md:flex md:justify-between hidden'>
                   <NavLink
    to="/"
    className={({ isActive }) =>
      isActive
        ? "font-semibold underline cursor-pointer"
        : "hover:cursor-pointer hover:text-gray-400"
    }
  >
    <li>Home</li>
  </NavLink>

  <NavLink
    to="/all-courses"
    className={({ isActive }) =>
      isActive
        ? "font-semibold underline cursor-pointer"
        : "hover:cursor-pointer hover:text-gray-400"
    }
  >
    <li>Courses</li>
  </NavLink>
                </ul>
                <div className='flex align-middle gap-x-5'>
                    <Link to={'/my-learnings'}><button className='relative cursor-pointer'>My Learnings{myLearning && myLearning.length > 0 && (
                            <span className="
                                absolute -top-3 -right-4
                              bg-red-600 text-black text-xs
                                rounded-full px-2 py-0.5
                                ">
                                {myLearning.length}
                            </span>
                        )}</button> {/* Badge */}
                        </Link>
                    <button className='bg-blue-500 py-1 px-1.5 rounded-sm text-white cursor-pointer hover:bg-blue-600'>Sign in</button>
                </div>
            </nav>
        </header>
    )
}

export default Navbar