import userImg1 from "../assets/s1.jpeg";
import userImg2 from "../assets/s2.jpeg";
import userImg3 from "../assets/s3.jpeg";
import userImg4 from "../assets/s4.jpg";
import userImg5 from "../assets/s5.jpeg";
import userImg6 from "../assets/s6.jpeg";
import userImg7 from "../assets/s7.jpeg";
import userImg8 from "../assets/s8.jpeg";

const ProductCart = (props) => {

  function AddToCart() {
    props.selectedProduct(props.pdtName);
  }

  return (
    <>
      <div className="grid grid-cols-4 gap-3 border rounded p-3">
        <div className="border rounded m-3 p-5">
          <img src={userImg1} alt="" />
          <div className="text-lg font-bold text-gray-400">
            {props.pdtName}
          </div>
          <p>Men Slides</p>
          <span className="mt-3 text-lg font-bold text-gray-900">₹229</span>
          <span className="text-sm text-gray-500 line-through"> ₹285</span>
          <span className="text-sm font-medium text-green-600"> 19% off</span>
          <button
            className="rounded mt-3 px-5 py-3 bg-[#F7EB45] hover:bg-[#E0D541]"
            onClick={AddToCart}
          >
            Add to Cart
          </button>
        </div>

        <div className="border rounded m-3 p-5">
          <img src={userImg2} alt="" />
          <div className="text-lg font-bold text-gray-400">
            {props.pdtName}
          </div>
          <p>Men Flip-Flops</p>
          <span className="text-lg font-bold text-gray-900">₹198</span>
          <span className="text-sm text-gray-500 line-through"> ₹399</span>
          <span className="text-sm font-medium text-green-600"> 50% off</span>
          <button
            className="rounded mt-3 px-5 py-3 bg-[#F7EB45] hover:bg-[#E0D541]"
            onClick={AddToCart}
          >
            Add to Cart
          </button>
        </div>

        <div className="border rounded m-3 p-5">
          <img src={userImg3} alt="" />
          <div className="text-lg font-bold text-gray-400">
            {props.pdtName}
          </div>
          <p>Men Slippers</p>
          <span className="mt-3 text-lg font-bold text-gray-900">₹229</span>
          <span className="text-sm text-gray-500 line-through">₹285</span>
          <span className="text-sm font-medium text-green-600">19% off</span>
          <button
            className="rounded mt-3 px-5 py-3 bg-[#F7EB45] hover:bg-[#E0D541]"
            onClick={AddToCart}
          >
            Add to Cart
          </button>
        </div>

        <div className="border rounded m-3 p-5">
          <img src={userImg4} alt="" />
          <div className="text-lg font-bold text-gray-400">
            {props.pdtName}
          </div>
          <p>Men Shoes</p>
          <span className="mt-3 text-lg font-bold text-gray-900">₹253</span>
          <span className="text-sm text-gray-500 line-through">₹899</span>
          <span className="text-sm font-medium text-green-600">71% off</span>
          <button
            className="rounded mt-3 px-5 py-3 bg-[#F7EB45] hover:bg-[#E0D541]"
            onClick={AddToCart}
          >
            Add to Cart
          </button>
        </div>

        <div className="border rounded m-3 p-5">
          <img src={userImg5} alt="" />
          <div className="text-lg font-bold text-gray-400">
            {props.pdtName}
          </div>
          <p>Unisex Slides</p>
          <span className="mt-3 text-lg font-bold text-gray-900">₹424</span>
          <span className="text-sm text-gray-500 line-through">₹599</span>
          <span className="text-sm font-medium text-green-600">29% off</span>
          <button
            className="rounded mt-3 px-5 py-3 bg-[#F7EB45] hover:bg-[#E0D541]"
            onClick={AddToCart}
          >
            Add to Cart
          </button>
        </div>

        <div className="border rounded m-3 p-5">
          <img src={userImg6} alt="" />
          <div className="text-lg font-bold text-gray-400">
            {props.pdtName}
          </div>
          <p>Men Slides</p>
          <span className="mt-3 text-lg font-bold text-gray-900">₹189</span>
          <span className="text-sm text-gray-500 line-through">₹799</span>
          <span className="text-sm font-medium text-green-600">76% off</span>
          <button
            className="rounded mt-3 px-5 py-3 bg-[#F7EB45] hover:bg-[#E0D541]"
            onClick={AddToCart}
          >
            Add to Cart
          </button>
        </div>

        <div className="border rounded m-3 p-5">
          <img src={userImg7} alt="" />
          <div className="text-lg font-bold text-gray-400">
            {props.pdtName}
          </div>
          <p>Men Slides</p>
          <span className="mt-3 text-lg font-bold text-gray-900">₹216</span>
          <span className="text-sm text-gray-500 line-through">₹999</span>
          <span className="text-sm font-medium text-green-600">78% off</span>
          <button
            className="rounded mt-3 px-5 py-3 bg-[#F7EB45] hover:bg-[#E0D541]"
            onClick={AddToCart}
          >
            Add to Cart
          </button>
        </div>

        <div className="border rounded m-3 p-5">
          <img src={userImg8} alt="" />
          <div className="text-lg font-bold text-gray-400">
            {props.pdtName}
          </div>
          <p>Men Slides</p>
          <span className="mt-3 text-lg font-bold text-gray-900">₹245</span>
          <span className="text-sm text-gray-500 line-through">₹899</span>
          <span className="text-sm font-medium text-green-600">72% off</span>
          <button
            className="rounded mt-3 px-5 py-3 bg-[#F7EB45] hover:bg-[#E0D541]"
            onClick={AddToCart}
          >
            Add to Cart
          </button>
        </div>
      </div>
    </>
  );
};

export default ProductCart;
