import { useEffect, useState } from "react";
import StudentForm from "./StudentForm";
import StudentList from "./StudentList";

function App() {

  const [students, setStudents] = useState(() => {
    const savedStudents = localStorage.getItem("students");
    return savedStudents ? JSON.parse(savedStudents) : [];
  })
  const [editingStudent, setEditingStudent] = useState(null)

  useEffect(() => {
    localStorage.setItem("students", JSON.stringify(students));
  }, [students])

  //create + update
  const saveStudent = (student) => {
    if (student.id) {
      //update
      setStudents(
        students.map((s) => s.id == student.id ? student : s)
      )
      setEditingStudent(null)
    }
    else {
      //create
      student.id = Date.now()
      setStudents([...students, student])
    }
  }
  //delete
  const deleteStudent = (id) => {
    setStudents(students.filter((s) => s.id != id))
  }

  const editStudent = (student) => {
    setEditingStudent(student)
  }



  return (
    <>
      <div className="container">
        <h2 className="text-center m-4 
      text-primary">Student Information System</h2>

        <StudentForm saveStudent={saveStudent}
          editingStudent={editingStudent}
          key={editingStudent?.id ?? 'new'} />


        <StudentList students={students}
          deleteStudent={deleteStudent}
          editStudent={editStudent} />


      </div>
    </>
  );
}
export default App;