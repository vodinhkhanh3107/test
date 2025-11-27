import { useEffect, useRef, useState } from "react";
import { apiService } from "../../services/apiService";
import { Alert } from "antd";

export default function Register() {
  const [showAlert, setShowAlert] = useState(false);
  const [alert, setAlert] = useState({
    message: "",
    type: "",
  });
  const [value, setValue] = useState({
    fullName: {
      text_color: "",
      text: "",
    },
    email: {
      text_color: "",
      text: "",
    },
    password: {
      text_color: "",
      text: "",
    },
    confirmPassword: {
      text_color: "",
      text: "",
    },
  });

  const [textAccess, setTextAccess] = useState({
    text_color: "",
    text_content: "",
  });
  const refPassword = useRef();
  useEffect(() => {
    const timer = setTimeout(() => {
      setShowAlert(false);
    }, 3000);
    return () => clearTimeout(timer);
  }, [showAlert]);
  const handleSubmit = async (e) => {
    e.preventDefault();
    const [fullName, email, password] = e.target.querySelectorAll("input");
    const fullNameValue = fullName.value;
    const emailValue = email.value;
    const passwordValue = password.value;
    const response = await apiService.postRegister(
      fullNameValue,
      emailValue,
      passwordValue
    );
    if (response.data.code === 200) {
      setAlert({
        message: response.data.message,
        type: "success",
      });
      setShowAlert(true);
    } else {
      setAlert({
        message: response.data.message,
        type: "error",
      });
      setShowAlert(true);
    }
  };

  const handleAccessPassword = (e) => {
    if (e.target.value === refPassword.current.value) {
      setTextAccess({
        text_color: "text-success",
        text_content: "Mật khẩu trùng khớp",
      });
    } else {
      setTextAccess({
        text_color: "text-danger",
        text_content: "Mật khẩu không trùng khớp",
      });
    }
  };

  const handleChange = (e) => {
    console.log(e.target.name);
    if (e.target.value !== "" && e.target.name) {
      setValue((prev) => ({
        ...prev,
        [e.target.name]: {
          text_color: "text-success",
          text: "",
        },
      }));
    } else {
      setValue((prev) => ({
        ...prev,
        [e.target.name]: {
          text_color: "text-danger",
          text: `${
            e.target.name === "fullName"
              ? "Họ tên"
              : e.target.name === "Email"
              ? "Email"
              : e.target.password === "Password"
              ? "Password"
              : "Xác nhận mật khẩu"
          } không được để trống`,
        },
      }));
    }
  };

  return (
    <>
      {showAlert && (
        <Alert
          message={alert.message}
          type={alert.type}
          showIcon
          closable
          className="box-alert"
        />
      )}
      <div className="register">
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Họ tên</label>
            <input
              type="fullName"
              placeholder="Nhập họ tên"
              name="fullName"
              onChange={handleChange}
            />
            <p className={`${value.fullName.text_color}`}>
              {value.fullName.text}
            </p>
          </div>
          <div className="form-group">
            <label>Email</label>
            <input
              type="email"
              placeholder="Nhập email"
              name="email"
              onChange={handleChange}
            />
            <p className={`${value.email.text_color}`}>{value.email.text}</p>
          </div>
          <div className="form-group">
            <label>Mật khẩu</label>
            <input
              type="password"
              placeholder="Nhập mật khẩu"
              name="password"
              ref={refPassword}
              onChange={handleChange}
            />
            <p className={`${value.password.text_color}`}>
              {value.password.text}
            </p>
            <label>Xác nhận mật khẩu</label>
            <input
              type="password"
              placeholder="Xác nhận mật khẩu"
              name="password"
              onChange={handleAccessPassword}
            />
            <p className={`${value.confirmPassword.text_color}`}>
              {value.confirmPassword.text}
            </p>
            <p className={`access-password ${textAccess.text_color}`}>
              {textAccess.text_content}
            </p>
            <button
              type="submit"
              className={
                textAccess.text_color === "text-success" &&
                (value.fullName.text === "" &&
                  value.email.text === "" &&
                  value.password.text) === ""
                  ? "form-control no-disable"
                  : "form-control disable"
              }
              disabled={
                textAccess.text_color === "text-success" &&
                (value.fullName.text === "" &&
                  value.email.text === "" &&
                  value.password.text) === ""
                  ? false
                  : true
              }
            >
              Đăng ký
            </button>
          </div>
        </form>
      </div>
    </>
  );
}
