import { Container, Nav, Navbar, NavDropdown, Row, Col} from 'react-bootstrap';
import "./App.css";
import bg from './img/bg.avif';
import data from './data';
import { useState } from 'react';

function App() {
  
  let [shoes] = useState(data);

  return (
    <>
      <Navbar expand="lg" className="bg-body-tertiary col-12">
        <Container>
          <Navbar.Brand href="#home">Magenta</Navbar.Brand>
          <Navbar.Toggle aria-controls="basic-navbar-nav" />
          <Navbar.Collapse id="basic-navbar-nav">
            <Nav className="me-auto">
              <Nav.Link href="#home">Home</Nav.Link>
              <Nav.Link href="#link1">Shop</Nav.Link>
              <Nav.Link href="#link2">Cart</Nav.Link>
              <NavDropdown title="Dropdown" id="basic-nav-dropdown">
                <NavDropdown.Item href="#action/3.1">Action</NavDropdown.Item>
                <NavDropdown.Item href="#action/3.2">
                  Another action
                </NavDropdown.Item>
                <NavDropdown.Item href="#action/3.3">
                  Something
                </NavDropdown.Item>
                <NavDropdown.Divider />
                <NavDropdown.Item href="#action/3.4">
                  Separated link
                </NavDropdown.Item>
              </NavDropdown>
            </Nav>
          </Navbar.Collapse>
        </Container>
      </Navbar>

      <div className='main-bg' style={{ backgroundImage: `url(${bg})` }}></div>

      <Container>
      <Row>
          { shoes.map((a, i) => {
            return (
              <Card shoes={shoes} i={i} key={i} />
            )
          }) }
      </Row>
      
    </Container>
    </>
  );
}
function Card(props) {
  return (
    <div className='col-md-4'>
      <img src={`https://codingapple1.github.io/shop/shoes${props.i + 1}.jpg`} width="80%" />
      <h4>{ props.shoes[props.i].title }</h4>
      <p>{ props.shoes[props.i].content }</p>
    </div>
  )
}
export default App;
