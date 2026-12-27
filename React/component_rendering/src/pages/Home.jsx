// import Product from "../components/Product";
import ProductCart from "../components/ProductCart";

const Home = () => {
    function selectedProduct(productName){
        console.log(productName);
    }
  return (
    <>
      <div>Home</div>
      <div className="flex justify-between gap-3">
        {/* <Product selectedProduct={selectedProduct} pdtName="Laptop"/>
        <Product selectedProduct={selectedProduct} pdtName="Mobile"/>
        <Product selectedProduct={selectedProduct} pdtName="TV"/> */}
        <ProductCart selectedProduct={selectedProduct} pdtName="action"/>
      </div>
    </>
  );
};

export default Home;