import { useEffect, useState } from "react";
import axios from "axios";

const AdminPanel = () => {
  const [courses, setCourses] = useState([]);

  const fetchCourses = async () => {
    const { data } = await axios.get("http://localhost:5000/api/courses");
    setCourses(data);
  };

  const deleteCourse = async (id) => {
    await axios.delete(`http://localhost:5000/api/courses/${id}`, {
      headers: { Authorization: `Bearer ${localStorage.getItem("token")}` }
    });
    fetchCourses();
  };

  useEffect(() => { fetchCourses(); }, []);

  return (
    <div className="p-8">
      <h2 className="text-3xl font-bold mb-4">Admin Panel</h2>
      <table className="w-full border">
        <thead>
          <tr className="bg-gray-200">
            <th className="p-2">Title</th>
            <th className="p-2">Category</th>
            <th className="p-2">Actions</th>
          </tr>
        </thead>
        <tbody>
          {courses.map(c => (
            <tr key={c._id} className="border-t">
              <td className="p-2">{c.title}</td>
              <td className="p-2">{c.category}</td>
              <td className="p-2">
                <button onClick={() => deleteCourse(c._id)} className="px-3 py-1 bg-red-600 text-white rounded hover:bg-red-700">Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default AdminPanel;
