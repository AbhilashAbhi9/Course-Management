import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import {BrowserRouter, NavLink, Route,Routes} from 'react-router-dom';
import AddCourse from './AddCourse';
import CourseList from './CourseList';
export default function NavBar() {
    return(
      <BrowserRouter>
        <Navbar expand="lg" className="bg-body-tertiary ">
        <Container>
        <Navbar.Brand href="/">COURSES</Navbar.Brand>
        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="me-auto">
          <NavLink to='/AddCourse' style={{textDecoration:'none'}} className="nav-link">Add Courses</NavLink>
          <NavLink to='/CourseList' style={{textDecoration:'none'}} className="nav-link">Course List</NavLink>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
    <Routes>
      <Route path="/AddCourse" element={<AddCourse/>}/>
      <Route path ="/CourseList" element={<CourseList/>}/>
    </Routes>
    </BrowserRouter>
    );
}