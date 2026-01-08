import { useContext, useEffect } from "react";
import { TitleContext } from "../context/TitleContext";

const Orders = () => {
  const { setTitle } = useContext(TitleContext);

  useEffect(() => {
    setTitle("All Orders");
  }, []);

  return <div className="p-6">Orders Page</div>;
};

export default Orders;
