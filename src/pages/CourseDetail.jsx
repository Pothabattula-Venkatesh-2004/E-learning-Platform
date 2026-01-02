import { useEffect, useState, useContext } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";
import { AuthContext } from "../context/AuthContext.jsx";

const CourseDetail = () => {
  const { id } = useParams();
  const [course, setCourse] = useState(null);
  const { user } = useContext(AuthContext);

  const enroll = async () => {
    if (!user) return alert("Please login to enroll");
    await axios.post("http://localhost:5000/api/enrollments", { courseId: id }, {
      headers: { Authorization: `Bearer ${localStorage.getItem("token")}` }
    });
    alert("Enrolled successfully!");
  };

  useEffect(() => {
    const fetchCourse = async () => {
      const { data } = await axios.get(`http://localhost:5000/api/courses/${id}`);
      setCourse(data);
    };
    fetchCourse();
  }, [id]);

  if (!course) return <p className="p-8">Loading...</p>;

  return (
    <div className="p-8 max-w-4xl mx-auto">
      <h2 className="text-4xl font-bold">{course.title}</h2>
      <p className="mt-2 text-gray-700">{course.description}</p>
      <p className="mt-2 font-semibold">Category: {course.category}</p>
      <p className="mt-1 font-semibold">Difficulty: {course.difficulty}</p>
      <p className="mt-1 font-semibold">Price: ${course.price}</p>
      <button onClick={enroll} className="mt-4 px-6 py-2 bg-green-600 text-white rounded hover:bg-green-700">Enroll Now</button>

      <h3 className="mt-8 text-2xl font-semibold">Lessons</h3>
      <ul className="mt-2 list-decimal ml-5">
        {course.lessons.map(lesson => (
          <li key={lesson._id} className="mt-1">{lesson.title}</li>
        ))}
      </ul>
    </div>
  );
};

export default CourseDetail;
