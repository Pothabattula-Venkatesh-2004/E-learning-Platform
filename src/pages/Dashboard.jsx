import { useEffect, useState, useContext } from "react";
import axios from "axios";
import { AuthContext } from "../context/AuthContext.jsx";
import LessonPlayer from "../components/LessonPlayer.jsx";
import { Link } from "react-router-dom";

const Dashboard = () => {
  const { user } = useContext(AuthContext);
  const [enrollments, setEnrollments] = useState([]);
  const [selectedCourse, setSelectedCourse] = useState(null);
  const [progress, setProgress] = useState({});

  // Fetch user enrollments
  const fetchEnrollments = async () => {
    const { data } = await axios.get("http://localhost:5000/api/enrollments/me", {
      headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
    });
    setEnrollments(data);
  };

  useEffect(() => {
    fetchEnrollments();
  }, []);

  // Select course to view lessons
  const handleSelectCourse = (enroll) => {
    setSelectedCourse(enroll.courseId);
    setProgress(enroll.progress || {});
  };

  // Mark lesson as complete
  const markLessonComplete = async (lessonId) => {
    const enrollment = enrollments.find(e => e.courseId._id === selectedCourse._id);
    const updatedProgress = { ...progress, [lessonId]: true };

    // Update backend
    await axios.put(
      `http://localhost:5000/api/enrollments/${enrollment._id}/progress`,
      { progress: { [lessonId]: true } },
      { headers: { Authorization: `Bearer ${localStorage.getItem("token")}` } }
    );

    setProgress(updatedProgress);
    fetchEnrollments(); // Refresh enrollment data
  };

  if (!user) return <p className="p-8">Please login</p>;

  return (
    <div className="p-8 max-w-6xl mx-auto">
      <h2 className="text-3xl font-bold mb-6">Welcome, {user.name}</h2>

      <div className="flex flex-col md:flex-row gap-8">
        {/* Sidebar: Enrolled Courses */}
        <div className="md:w-1/3">
          <h3 className="text-2xl font-semibold mb-4">Your Courses</h3>
          <ul className="space-y-2">
            {enrollments.map(enroll => (
              <li key={enroll._id}>
                <button
                  className={`w-full text-left px-4 py-2 rounded ${
                    selectedCourse?._id === enroll.courseId._id
                      ? "bg-blue-600 text-white"
                      : "bg-gray-100 hover:bg-gray-200"
                  }`}
                  onClick={() => handleSelectCourse(enroll)}
                >
                  {enroll.courseId.title}
                </button>
              </li>
            ))}
          </ul>
        </div>

        {/* Main: Lessons */}
        <div className="md:w-2/3">
          {selectedCourse ? (
            <div>
              <h3 className="text-2xl font-semibold mb-4">{selectedCourse.title} Lessons</h3>
              {selectedCourse.lessons.map(lesson => (
                <LessonPlayer
                  key={lesson._id}
                  lesson={lesson}
                  completed={progress[lesson._id]}
                  onComplete={() => markLessonComplete(lesson._id)}
                />
              ))}
            </div>
          ) : (
            <p>Select a course to view lessons.</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
