import { useContext, useEffect } from "react";
import { TitleContext } from "../context/TitleContext";

const Users = () => {
  const { setTitle } = useContext(TitleContext);

  useEffect(() => {
    setTitle("All Users");
  }, []);

  return <div className="p-6">Users Page</div>;
};

export default Users;
