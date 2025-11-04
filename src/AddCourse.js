import { useState } from "react";
import "./AddCourse.css";
import { useNavigate } from "react-router-dom";

function AddCourse() {
  const [id,setId]=useState('');
  const [name,setName]=useState('');
  const [course,setCourse]=useState('');
  const [fee,setFee]=useState('');
  const navigate=useNavigate();
  const handleSubmit=(e)=>{
    e.preventDefault();
    const courseData={id,name,course,fee};
    console.log(courseData);
    fetch('http://localhost:8000/users',{
      method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify(courseData)
    })
    .then((res)=>{
      alert("Course data Added Successfully");
      navigate('/courselist');
    })
    .catch((err)=>console.log(err.message)
  )
  }
  return (
    <div className="form-container">
    <form className="course-form row gy-2 gx-3 m-3" onSubmit={handleSubmit} >
      <h6 className="names">Id</h6>
      <div className="col-auto">
        <label className="visually-hidden" htmlFor="id">id</label>
        <input type="text" className="form-control" id="fullname" placeholder="#1" value={id} onChange={e=>setId(e.target.value)} />
      </div>

      {<p className="names">Username</p>}
      <div className="col-auto">
        <label className="visually-hidden" htmlFor="username">Username</label>
        <div className="input-group">
          <div className="input-group-text">@</div>
          <input type="text " className="form-control" id="username" placeholder="Username" value={name} onChange={e=>setName(e.target.value)}/>
        </div>
      </div>

      
      <p className="names">Courses</p>
      <div className="col-auto">
        <label className="visually-hidden" htmlFor="preference">Preference</label>
        <select className="form-select" id="preference" value={course} onChange={e=>setCourse(e.target.value)}>
          <option defaultValue="">Choose...</option>
          <option value="Java Full Stack">Java Full Stack</option>
          <option value="AWS">AWS</option>
          <option value="Data Science">Data Science</option>
          <option value="Generative AI">Generative AI</option>
          <option value="DevOps">DevOps</option>
          <option value="Digital Marketing">Digital Marketing</option>
          <option value="UI/UX">UI/UX</option>
          <option value="Graphic Design">Graphic Design</option>
          <option value="SalesForse">SalesForce</option>
        </select>
      </div>

      
      <div className="col-auto">
        <p className="names">Fees</p>
        <label className="visually-hidden" htmlFor="fees">Fees</label>
        <input type="text" className="form-control" id="fees" placeholder="Fees" value={fee} onChange={e=>setFee(e.target.value)}/>
      </div>
      <hr/>
      <div className="col-auto">
        <button type="submit" className="btn btn-primary">Submit</button>
      </div>
    </form>
    </div>
  );
}
export default AddCourse;
