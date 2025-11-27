import React, { useState } from "react";
import "./Account.css"
import { Link, Outlet } from "react-router";

// UserAccountPage.jsx — phiên bản dùng Bootstrap

export default function Account() {
  const [user, setUser] = useState({
    name: "Nguyễn Văn A",
    email: "nguyenvana@example.com",
    phone: "+84 912 345 678",
  });

  
  

  return (
    
    <div className="container py-4">
      <div className="row g-4">
        {/* Sidebar */}
        <aside className="col-lg-3">
          <div className="card p-3 mb-3">
            <div className="d-flex align-items-center">
              <div className="inner-avartar">
                <img src="https://images.unsplash.com/photo-1763661582974-ee6218176217?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxmZWF0dXJlZC1waG90b3MtZmVlZHw3fHx8ZW58MHx8fHx8" />
              </div>
              <div className="ms-3">
                <h6 className="mb-1">{user.name}</h6>
                <p className="mb-0 small text-muted">{user.email}</p>
                <p className="mb-0 small text-muted">{user.phone}</p>
              </div>
            </div>

            <hr />

            <div className="list-group">
              <Link to="/account/user" className="list-group-item list-group-item-action">Hồ sơ cá nhân</Link>
              <Link to="/account/order" className="list-group-item list-group-item-action">Đơn hàng</Link>
              <Link to="/account/address" className="list-group-item list-group-item-action">Địa chỉ</Link>
              <Link to="/account/setting" className="list-group-item list-group-item-action">Cài đặt</Link>
            </div>
          </div>
        </aside>

        {/* Main content */}
        <main className="col-lg-9">
          <Outlet />
        
        </main>
      </div>
    </div>
  );
}
