/**
 * รวม route ทั้งหมดของแอป
 * แยกไฟล์เพื่อให้ App.tsx ไม่รก
 */
import { Routes, Route } from "react-router-dom";
import Home from "../pages/Home.tsx";
// import Login from "../pages/Login";

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      {/* <Route path="/login" element={<Login />} /> */}
    </Routes>
  );
}
