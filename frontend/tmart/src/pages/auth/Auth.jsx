import Container from "react-bootstrap/esm/Container";
import Row from "react-bootstrap/esm/Row";
import { Link } from "react-router";
import "./Auth.css";
import Login from "./Login";
import Register from "./Register";
import { useState } from "react";
import { useRef } from "react";
import { useEffect } from "react";

export default function Auth() {
  const [render,setRender] = useState(true);
  const activeRef = useRef();
  const handleShowAuth = () => {
    setRender(!render);
  }

  
  return (
    <>
      <Container>
        <Row>
          <div className="auth">
            <div className="auth-header">
              <div className="auth-login">
                <Link to="/auth" onClick={handleShowAuth} >Đăng nhập</Link>
                <p className={render ? "line" : ""}></p>

              </div>
              <div className="auth-register">
                <Link to="/auth" onClick={handleShowAuth} >Đăng ký</Link>
                <p className={!render ? "line" : ""}></p>

              </div>
            </div>
            
          </div>
        </Row>
        <Row>
          {render && <Login />}
          {!render && <Register />}
        </Row>
      </Container>
    </>
  );
}
