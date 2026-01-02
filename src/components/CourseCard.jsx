import { Link } from "react-router-dom";

const CourseCard = ({ course }) => {
  return (
    <div className="border p-4 rounded shadow hover:shadow-lg transition">
      <img src={course.thumbnailUrl || "https://via.placeholder.com/300"} alt={course.title} className="rounded w-full h-48 object-cover"/>
      <h3 className="mt-4 font-semibold text-xl">{course.title}</h3>
      <p className="text-gray-600">{course.description.slice(0, 100)}...</p>
      <Link to={`/courses/${course._id}`} className="mt-2 inline-block text-blue-600 hover:underline">View Details</Link>
    </div>
  );
};

export default CourseCard;
