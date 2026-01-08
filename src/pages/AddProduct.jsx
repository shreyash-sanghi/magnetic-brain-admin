import { useContext, useEffect, useState } from "react";
import { TitleContext } from "../context/TitleContext";
import { axiosInstanceFile } from "../api/axiosInstance";

const AddProduct = () => {
  const { setTitle } = useContext(TitleContext);

  const [formData, setFormData] = useState({
    name: "",
    mrp: "",
    sellPrice: "",
    description: "",
    image: null,
  });

  useEffect(() => {
    setTitle("Add Product");
  }, []);

  const handleChange = (e) => {
    const { name, value, files } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: files ? files[0] : value,
    }));
  };

  const handleSubmit = async(e) => {
    e.preventDefault();

    console.log("Product Data:", formData);
    try {
    const data = new FormData();
    data.append("name", formData.name);
    data.append("mrp", formData.mrp);
    data.append("sellPrice", formData.sellPrice);
    data.append("description", formData.description);
    data.append("image", formData.image);
        const response = await axiosInstanceFile.post("/uplode-product/upload",data)
        console.log(response);
    } catch (error) {
        alert(error);
    }
  };

  return (
    <div className="p-6">
      <div className="max-w-3xl bg-white rounded-xl shadow-md p-6">
        <h2 className="text-xl font-semibold mb-6">Add New Product</h2>

        <form onSubmit={handleSubmit} className="space-y-5">
          
          {/* Product Name */}
          <div>
            <label className="block text-sm font-medium mb-1">
              Product Name
            </label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
              className="w-full border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Enter product name"
            />
          </div>

          {/* MRP */}
          <div>
            <label className="block text-sm font-medium mb-1">
              MRP (₹)
            </label>
            <input
              type="number"
              name="mrp"
              value={formData.mrp}
              onChange={handleChange}
              required
              className="w-full border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Enter MRP"
            />
          </div>

          {/* Selling Price */}
          <div>
            <label className="block text-sm font-medium mb-1">
              Selling Price (₹)
            </label>
            <input
              type="number"
              name="sellPrice"
              value={formData.sellPrice}
              onChange={handleChange}
              required
              className="w-full border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Enter selling price"
            />
          </div>

          {/* Image */}
          <div>
            <label className="block text-sm font-medium mb-1">
              Product Image
            </label>
            <input
              type="file"
              name="image"
              accept="image/*"
              onChange={handleChange}
              className="w-full"
            />
          </div>

          {/* Description */}
          <div>
            <label className="block text-sm font-medium mb-1">
              Description
            </label>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              rows="4"
              className="w-full border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Enter product description"
            />
          </div>

          {/* Submit Button */}
          <div className="pt-4">
            <button
              type="submit"
              className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition"
            >
              Add Product
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddProduct;
