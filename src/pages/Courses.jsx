import { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";

const Courses = () => {
  const [courses, setCourses] = useState([]);

  useEffect(() => {
    const fetchCourses = async () => {
      const { data } = await axios.get("http://localhost:5000/api/courses");
      setCourses(data);
    };
    fetchCourses();
  }, []);

  return (
    <div className="p-8">
      <h2 className="text-3xl font-bold mb-6">All Courses</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {courses.map(course => (
          <div key={course._id} className="border p-4 rounded shadow hover:shadow-lg transition">
            <img src={course.thumbnailUrl || "https://via.placeholder.com/300"} alt={course.title} className="rounded w-full h-48 object-cover" />
            <h3 className="mt-4 font-semibold text-xl">{course.title}</h3>
            <p className="text-gray-600">{course.description.slice(0, 100)}...</p>
            <Link to={`/courses/${course._id}`} className="mt-2 inline-block text-blue-600 hover:underline">View Details</Link>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Courses;
