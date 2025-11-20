import Navbar from "./components/Navbar"
import Home from "./pages/Home"
import CourseDetails from "./pages/CourseDetails"
import MyLearnings from "./pages/MyLearnings"
import AllCourses from "./pages/AllCourses"
import { useLocation, Route, Routes } from "react-router-dom"
import { AnimatePresence } from "framer-motion";


const App = () => {
  return (
    <div>
      <Navbar />
       <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<Home />} />
        <Route path="/my-learnings" element={<MyLearnings />} />
        <Route path="/all-courses" element={<AllCourses/>}/>
        <Route path="/:id" element={<CourseDetails />} />
      </Routes>
      </AnimatePresence>
    </div>
  )
}

export default App