import { Route, Routes } from "react-router-dom";
import Home from "../components/pages/home/Home";
import Orders from "../components/pages/orders/Orders";
import AdminLayout from "../admin/adminLayout/AdminLayout";
import AdminAdd from "../admin/adminLayout/adminAdd/AdminAdd";
import AdminList from "../admin/adminLayout/adminList/AdminList";
import AdminOrders from "../admin/adminLayout/adminOrders/AdminOrders";
import Checkout from "../components/pages/checkout/Checkout";
import Edit from "../components/pages/edit/Edit";
import Products from "../components/pages/products/Products";

const MainRoutes = () => {
  const routes = [
    { link: "/", element: <Home /> },
    { link: "/orders", element: <Orders /> },
    { link: "/checkout", element: <Checkout /> },
    { link: "/product/:id", element: <Edit /> },
    { link: "/products", element: <Products /> },
  ];
  return (
    <Routes>
      {routes.map((item, idx) => (
        <Route path={item.link} element={item.element} key={idx} />
      ))}
      <Route path="/admin" element={<AdminLayout />}>
        <Route path="add" element={<AdminAdd />} />
        <Route path="list" element={<AdminList />} />
        <Route path="orders" element={<AdminOrders />} />
      </Route>
    </Routes>
  );
};

export default MainRoutes;
