import { courses } from "../data";
import { useLearning } from "../context/LearningContext";

const MyLearnings = () => {
  const { myLearning } = useLearning();

  const filteredLearnings = courses.filter((c) =>
    myLearning.includes(c.id)
  );

  return (
    <main className="flex flex-col items-center w-full">
      <h1 className="font-bold text-4xl tracking-wider mb-5">
        My Learnings
      </h1>

      <div className="w-full px-10 my-5 gap-y-5 gap-x-5 grid lg:grid-cols-4 md:grid-cols-2">
        {filteredLearnings.length > 0 ? (
          filteredLearnings.map((l) => (
            <div key={l.id} className="border p-2 rounded-lg">
              <p className="font-bold text-xl">{l.courseName}</p>
              <p>{l.courseInstructor}</p>
            </div>
          ))
        ) : (
          <p className="text-gray-500 col-span-full text-center">
            No courses added yet.
          </p>
        )}
      </div>
    </main>
  );
};

export default MyLearnings;
