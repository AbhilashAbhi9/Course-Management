import { useState,useEffect} from "react";
import users from './db.json';

export default function CourseList() {
  console.log(useState(1));
  const [course, setCourse]=useState('');

  useEffect(()=>{
    fetch('http://localhost:8000/users')
    .then((res)=>res.json())
    .then((data)=> {
      setCourse(data);
        // if (Array.isArray(data)) setCourse(data);
        // else if (data?.users && Array.isArray(data.users)) setCourse(data.users);
        // else setCourse([]);
      })
    .catch((err)=>
      console.log(err.message))
    setCourse(users.users)
    // if (Array.isArray(users)) setCourse(users);
    // else if (users?.users && Array.isArray(users.users)) setCourse(users.users);
  }, []);

  return (
    <div>
      <table className="table">
        <thead>
          <tr>
            <th>#</th>
            <th>Name</th>
            <th>Course</th>
            <th>Fees</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody className="table-group-divider">
          {course.length > 0 ? (
            course.map((student) => (
            <tr key={student.id}>
              <th scope="row">{student.id}</th>
              <td>{student.name}</td>
              <td>{student.course}</td>
              <td>{student.fee}</td>
              <td>
                <button className="e-btn">Edit</button>
                <button className="d-btn">Delete</button>
              </td>
            </tr>
          ))):(
            <tr>
              <td colSpan="5" style={{ textAlign: "center" }}>
                No data available
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}
