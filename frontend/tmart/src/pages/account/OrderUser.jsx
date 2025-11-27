import { useState } from "react";
import { Outlet } from "react-router";

export default function OrderUser() {
    const [orders] = useState([
        {
          id: "DH1001",
          date: "2025-11-10",
          total: 1299000,
          status: "Đã giao",
        },
        {
          id: "DH1002",
          date: "2025-10-21",
          total: 259000,
          status: "Đang xử lý",
        },
      ]);
  return (
    <>
      <div className="card p-4 mb-4">
        <h5 className="mb-3">Đơn hàng gần đây</h5>
        <table className="table table-bordered table-striped">
          <thead>
            <tr>
              <th>Mã đơn</th>
              <th>Ngày</th>
              <th>Tổng tiền</th>
              <th>Trạng thái</th>
            </tr>
          </thead>
          <tbody>
            {orders.map((o) => (
              <tr key={o.id}>
                <td>{o.id}</td>
                <td>{o.date}</td>
                <td>{o.total.toLocaleString("vi-VN")} đ</td>
                <td>
                  <span
                    className={`badge ${
                      o.status === "Đã giao"
                        ? "bg-success"
                        : "bg-warning text-dark"
                    }`}
                  >
                    {o.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}
