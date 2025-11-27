export default function SettingUser() {
  return (
    <>
      <div className="card p-4 mb-4">
        <h5 className="mb-3">Cài đặt tài khoản</h5>

        <h6 className="mb-2">Đổi mật khẩu</h6>
        <div className="row g-3">
          <div className="col-md-4">
            <input
              type="password"
              className="form-control"
              placeholder="Mật khẩu hiện tại"
            />
          </div>
          <div className="col-md-4">
            <input
              type="password"
              className="form-control"
              placeholder="Mật khẩu mới"
            />
          </div>
          <div className="col-md-4">
            <button className="btn btn-primary w-100">Đổi mật khẩu</button>
          </div>
        </div>
      </div>
    </>
  );
}
