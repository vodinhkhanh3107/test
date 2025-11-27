import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router";
import { apiService } from "../../services/apiService";
import { Alert } from "antd";
import { useCookies } from "react-cookie";

export default function Login() {
    const [cookies,setCookies] = useCookies();
    const navigate = useNavigate();
  const [showAlert,setShowAlert] = useState(false);
  const [alert, setAlert] = useState({
    message: "",
  });

  useEffect(() => {

    const timer = setTimeout(() => {
        setShowAlert(false);
    },3000)
    return () => clearTimeout(timer);
  },[showAlert]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const [email, password] = e.target.querySelectorAll("input");
    const emailValue = email.value;
    const passwordValue = password.value;
    try {
      const response = await apiService.postLogin(emailValue, passwordValue,cookies.cartId);
      if (response.data.code === 200) {
        setAlert({
          message: response.data.message,
        });
        setCookies("user",response.data.user);
        sessionStorage.setItem("justLogin","true");
        navigate("/");
      } else {
        setAlert({
          message: response.data.message,
        });
        setShowAlert(true);

      }
    } catch (error) {
      setAlert({
        message: "Lỗi kết nối đến máy chủ",
        type: "error",
      });
    }
  };
  return (
    <>
      {showAlert && (
        <Alert
          message={alert.message}
          type="error"
          showIcon
          closable
          className="box-alert"
        />
      )}
      <div className="login">
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Email</label>
            <input type="email" placeholder="Nhập email" name="email" />
          </div>
          <div className="form-group">
            <label>Mật khẩu</label>
            <input
              type="password"
              placeholder="Nhập mật khẩu"
              name="password"
            />
            <Link to="/forgot-password" className="forgot-pasword">
              Quên mật khẩu?
            </Link>
            <button type="submit" className="form-control">
              Đăng nhập
            </button>
          </div>
        </form>
      </div>
    </>
  );
}
