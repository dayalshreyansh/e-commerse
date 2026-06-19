import { useEffect, useState } from "react";
import CategoryCard from "./CategoryCard";
export default function CategoryComponents({parentGroup}) {
  const [groupCategories, setGroupCategories] = useState([]);

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const res = await fetch(
          `http://localhost:3001/ecommerceapi/category/get?parentGroup=${parentGroup}&parentCategory=null`
        );
        const data = await res.json();
        if (!data.success) {
          console.log(data.error);
          return;
        }
        console.log(data.categories);
        setGroupCategories(data.categories);
      } catch (error) {
        console.error("Failed to fetch group categories:", error);
      }
    };
    fetchCategories();
  }, []);

  return (
    <div className="m-10" >
      <div className="text-3xl md:text-5xl tracking-widest font-bold font-serif text-center">Shop By Categories</div>
      <div className="m-3 mt-10  flex flex-row items-center flex-wrap justify-center">
        {groupCategories.map((e) => (
          <CategoryCard key={e._id} img={e.imageUrl} category={e.name} slug={e.slug} />
        ))}
      </div>
    </div>
  );
}
