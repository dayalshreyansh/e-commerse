import React, { useContext, useEffect, useState } from "react";
import { useParams, useSearchParams } from "react-router-dom";
import Card from "../../Components/Card";
import FilterContext from "../../context/FilterContext";

function Shop() {
  const { slug } = useParams();
  const [searchParams] = useSearchParams();
  const search = searchParams.get("search");

  const [color, setColor] = useState([]);
  const [brand, setBrand] = useState([]);
  const [categories, setCategories] = useState([]);
  const [products, setProducts] = useState([]);

  const [group, category] = slug?.split("-") || [];

  const { filter, updateFilter, clearFilter } = useContext(FilterContext);

  useEffect(() => {
    fetchProducts();
    fetchCategories();
  }, [group, category, filter, search]);

  const fetchProducts = async () => {
    try {
      const baseURL = `http://localhost:3001/ecommerceapi/product/get`;
      const queryParams = new URLSearchParams();

      if (search) {
        queryParams.append("search", search);
      } else {
        queryParams.append("parentGroup", group);
        queryParams.append("parentCategory", category);
      }

      if (filter.categories.length > 0) {
        queryParams.append("subCategory", filter.categories.join(","));
      }

      if (filter.brands.length > 0) {
        queryParams.append("brand", filter.brands.join(","));
      }

      if (filter.colors.length > 0) {
        queryParams.append("color", filter.colors.join(","));
      }

      const res = await fetch(`${baseURL}?${queryParams.toString()}`);
      const data = await res.json();

      if (!data.success) {
        console.log(data.error);
        return;
      }

      setProducts(data.products);
      setColor(data.colors);
      setBrand(data.brands);
      if (search && data.categories) {
        setCategories(data.categories);
      }
    } catch (error) {
      console.error("Failed to fetch products:", error);
    }
  };

  const fetchCategories = async () => {
    if (search) return;
    try {
      const res = await fetch(
        `http://localhost:3001/ecommerceapi/category/get?parentGroup=${group}&parentCategory=${
          category || "null"
        }`
      );
      const data = await res.json();
      if (!data.success) return;
      setCategories(data.categories);
    } catch (err) {
      console.error("Error fetching categories:", err);
    }
  };

  const handleCheckbox = (type, value) => {
    const current = filter[type] || [];
    const updated = current.includes(value)
      ? current.filter((v) => v !== value)
      : [...current, value];
    updateFilter(type, updated);
  };

  return (
    <>
      <div className="h-[5vh] w-full"></div>
      <div className="flex flex-row min-h-screen">
        <div className="w-[15%] px-5 border-r border-gray-200">
          <h2 className="text-center font-semibold text-xl mb-6 text-[#0c1a38]">
            Filters
          </h2>

          <div className="mb-6 bg-white p-4 rounded-lg shadow-sm">
            <h3 className="text-lg font-semibold mb-3 text-gray-800">
              Category
            </h3>
            <form className="space-y-2 text-sm text-gray-600">
              {categories &&
                categories.map((e, idx) => (
                  <label key={idx} className="flex items-center gap-2">
                    <input
                      type="checkbox"
                      checked={filter.categories?.includes(e.name || e)}
                      onChange={() =>
                        handleCheckbox("categories", e.name || e)
                      }
                      className="accent-[#0c1a38]"
                    />
                    <span className="capitalize">{e.name || e}</span>
                  </label>
                ))}
            </form>
          </div>

          <div className="mb-6 bg-white p-4 rounded-lg shadow-sm">
            <h3 className="text-lg font-semibold mb-3 text-gray-800">Brand</h3>
            <form className="space-y-2 text-sm text-gray-600">
              {brand &&
                brand.map((e, idx) => (
                  <label key={idx} className="flex items-center gap-2">
                    <input
                      type="checkbox"
                      checked={filter.brands?.includes(e)}
                      onChange={() => handleCheckbox("brands", e)}
                      className="accent-[#0c1a38]"
                    />
                    <span className="capitalize">{e}</span>
                  </label>
                ))}
            </form>
          </div>

          <div className="bg-white p-4 rounded-lg shadow-sm">
            <h3 className="text-lg font-semibold mb-3 text-gray-800">Color</h3>
            <form className="space-y-2 text-sm text-gray-600">
              {color &&
                color.map((e, idx) => (
                  <label key={idx} className="flex items-center gap-2">
                    <input
                      type="checkbox"
                      checked={filter.colors?.includes(e)}
                      onChange={() => handleCheckbox("colors", e)}
                      className="accent-[#0c1a38]"
                    />
                    <span className="capitalize">{e}</span>
                  </label>
                ))}
            </form>
          </div>
        </div>

        <div className="w-[85%] px-8 py-6">
          {products.length === 0 ? (
            <div className="text-center text-xl text-gray-500 font-semibold mt-20">
              No products found.
            </div>
          ) : (
            <div className="flex flex-wrap justify-center gap-6">
              {products.map((product) => (
                <Card item={product} key={product._id} />
              ))}
            </div>
          )}
        </div>
      </div>
    </>
  );
}

export default Shop;
