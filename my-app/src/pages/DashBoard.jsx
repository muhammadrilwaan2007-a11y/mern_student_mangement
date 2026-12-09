import StudentCard from '../components/StudentCard'
import StudentForm from '../components/StudentForm'
import { useEffect, useState } from 'react'
import { socket } from '../services/socket'

function DashBoard() {
  const [name, setName] = useState("");
  const [students, setStudents] = useState([]);

  useEffect(() => {
    document.title = "Student count " + students.length;
  }, [students.length]);

  const addStudent = (student) => {
    setStudents([...students, student]);
  };

  useEffect(() => {

    const onConnect = () => {
      console.log("Connected to server", socket.id);
    };

    const onError = (error) => {
      console.error("Authentication required:", error.message);
    };

    socket.on("connect", onConnect);
    socket.on("connect_error", onError);

    if (socket.connected) {
      onConnect();
    }

    return () => {
      socket.off("connect", onConnect);
      socket.off("connect_error", onError);
    };

  }, []);

  return (
    <div className="mt-4 w-full max-w-md bg-slate-900 border border-slate-800 rounded-xl p-5 flex flex-col gap-2 hover:border-slate-700 transition">

      <h1>Student Dashboard</h1>

      <p className="text-lg text-white bg-gray-500 p-2 rounded-lg max-w-sm">
        Student Dashboard: {students.length}
      </p>

      <StudentForm addOn={addStudent} />

      {students.map((s, index) => (
        <StudentCard key={index} {...s} />
      ))}

    </div>
  );
}

export default DashBoard;