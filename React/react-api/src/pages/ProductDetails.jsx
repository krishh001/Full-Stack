import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import api from "../config/AxiosConfig";
import { FaRegHeart } from "react-icons/fa";
import { FaRegShareSquare } from "react-icons/fa";
import { FaStar } from "react-icons/fa";
import { FaStarHalfAlt } from "react-icons/fa";

const ProductDetails = () => {

  const productId = useParams().id;

  const [product, setProduct] = useState({});

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchProductDetails = async (productId) => {
    try {
      const res = await api.get(`/products/${productId}`);
      setProduct(res.data);
    } catch (error) {
      setError(error.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProductDetails(productId);
  }, []);

  return (
    <>
      {loading ? (
        <div className="w-full h-[90vh] flex justify-center items-center">
          <div className="text-6xl">
            <AiOutlineLoading className="animate-spin text-green-500" />
          </div>
        </div>
      ) : error ? (
        <div className="w-full h-[90vh] flex justify-center items-center">
          <div className="flex flex-col gap-4 items-center justify-center">
            <VscErrorCompact className=" text-red-500 text-6xl" />
            {error}
          </div>
        </div>
      ) : (
        <div className="w-full h-[90vh] flex flex-row gap-5 p-5">
          <div className="h-full w-1/2 border-none rounded shadow relative">
            <img
              src={product.image}
              alt=""
              className="w-full h-full object-contain"
            />
            {/* Action buttons */}
            <div className="flex gap-3 absolute top-2 right-2">
              <button className="text-3xl p-1.5 border-none rounded-full shadow">
                <FaRegShareSquare />
              </button>
              <button className="text-3xl p-1.5 border-none rounded-full shadow">
                <FaRegHeart />
              </button>
            </div>
          </div>
          <div className="h-full w-1/2 border-none rounded shadow p-5">
            <div className="text-3xl font-bold">{product.title}</div>
            <br />
            <div className="text-xl">{product.description}</div>
            <div><span className="text-xl font-bold">rating</span> <span className="text-orange-300">★★★★★</span> (5/5)</div>
            <div className="font-bold text-4xl">₹ {product.price*100}</div>
          </div>
        </div>
      )}
    </>
  );
};

export default ProductDetails;
