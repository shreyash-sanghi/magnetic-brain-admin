// import { Navigate, Route, Routes } from 'react-router-dom'
// import Navbar from './components/NavBar'
// import Sidebar from './components/SideBar'
// import Users from './pages/Users'
// import AddProduct from './pages/AddProduct'
// import Products from './pages/Products'
// import Orders from './pages/Orders'

// function App() {
//   return (
// <div className="flex">
//       <Sidebar />

//       <div className="ml-64 w-full min-h-screen bg-gray-100">
//         <Navbar title="Dashboard" />
//      <Routes>
//           <Route path="/" element={<Navigate to="/users" />} />
//           <Route path="/users" element={<Users />} />
//           <Route path="/add-product" element={<AddProduct />} />
//           <Route path="/products" element={<Products />} />
//           <Route path="/orders" element={<Orders />} />
//         </Routes>
//       </div>
//     </div>
//   )
// }

// export default App
import { Navigate, Route, Routes } from "react-router-dom";
import Navbar from "./components/NavBar";
import Sidebar from "./components/SideBar";
import Users from "./pages/Users";
import AddProduct from "./pages/AddProduct";
import Products from "./pages/Products";
import Orders from "./pages/Orders";

function App() {
  return (
    <div className="flex   h-screen overflow-hidden">
      {/* Sidebar */}
      <Sidebar />

      {/* Right Section */}
      <div className="ml-64 flex flex-col w-full">
        {/* Navbar (fixed height, no scroll) */}
        <Navbar title="Dashboard" />

        {/* Main Content (scrollable only) */}
        <div className="flex-1 overflow-y-auto bg-gray-100 p-4">
          <Routes>
            <Route path="/" element={<Navigate to="/users" />} />
            <Route path="/users" element={<Users />} />
            <Route path="/add-product" element={<AddProduct />} />
            <Route path="/products" element={<Products />} />
            <Route path="/orders" element={<Orders />} />
          </Routes>
        </div>
      </div>
    </div>
  );
}

export default App;
