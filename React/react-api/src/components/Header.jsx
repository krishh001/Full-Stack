import { Link } from "react-router-dom";
const Header = () => {
  return (
    <>
      <div className="bg-green-500 px-10 py-2 flex justify-between items-center sticky top-0 z-50">
        <Link to={"/"} className="text-white text-2xl font-bold">
          My Store
        </Link>

        <div className="text-white flex gap-5">
          <Link to={"/products"} className="p-3 rounded border hover:text-green-500 hover:bg-amber-50">Products</Link>
          <Link to={"/add-product"} className="p-3 rounded border hover:text-green-500 hover:bg-amber-50">Add Product</Link>
        </div>
      </div>
    </>
  );
};

export default Header;