import { Link } from "react-router-dom";
import { MdLightMode } from "react-icons/md";
import { MdDarkMode } from "react-icons/md";
import { useTheme } from "../context/ThemeContext";

const Header = () => {
  const { isDark, setIsDark } = useTheme();

  console.log(isDark);

  return (
    <>
      <div className="bg-green-500 px-10 py-2 flex justify-between items-center sticky top-0 z-999">
        <Link to={"/"} className="text-white text-2xl font-bold">
          My Store
        </Link>

        <div className="text-white flex gap-5">
          <Link
            to={"/products"}
            className="p-3 rounded border hover:text-green-500 hover:bg-amber-50"
          >
            Products
          </Link>
          <Link
            to={"/add-product"}
            className="p-3 rounded border hover:text-green-500 hover:bg-amber-50"
          >
            Add Product
          </Link>

          <div
            className="relative flex gap-6 items-center border px-2 rounded-full w-20"
            onClick={() => setIsDark(!isDark)}
          >
            <div
              className={`absolute bg-white border w-1/2 h-full rounded-full ${isDark ? "left-1/2" : "left-0"} duration-200`}
            ></div>
            <MdLightMode className="text-2xl" />
            <MdDarkMode className="text-2xl" />
          </div>
        </div>
      </div>
    </>
  );
};

export default Header;
