import { useContext } from "react";
import axios from "axios";
import { AuthContext } from "../context/AuthContext.jsx";

const EnrollmentButton = ({ courseId, onEnroll }) => {
  const { user } = useContext(AuthContext);

  const handleEnroll = async () => {
    if (!user) return alert("Please login to enroll");
    await axios.post("http://localhost:5000/api/enrollments", { courseId }, {
      headers: { Authorization: `Bearer ${localStorage.getItem("token")}` }
    });
    alert("Enrolled successfully!");
    onEnroll && onEnroll();
  };

  return (
    <button 
      onClick={handleEnroll} 
      className="px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700"
    >
      Enroll Now
    </button>
  );
};

export default EnrollmentButton;
