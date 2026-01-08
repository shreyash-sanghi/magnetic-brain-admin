import { useContext, useEffect } from "react";
import { TitleContext } from "../context/TitleContext";

const Products = () => {
  const { setTitle } = useContext(TitleContext);

  useEffect(() => {
    setTitle("All Products");
  }, []);

  return <div className="p-6">Products Page</div>;
};

export default Products;
