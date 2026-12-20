import Product from "../components/Product";

const Home = () => {
    function selectedProduct(productName){
        console.log(productName);
    }
  return (
    <>
      <div>Home</div>
      <div className="flex justify-between gap-3">
        <Product selectedProduct={selectedProduct} pdtName="Laptop"/>
        <Product selectedProduct={selectedProduct} pdtName="Mobile"/>
        <Product selectedProduct={selectedProduct} pdtName="TV"/>
      </div>
    </>
  );
};

export default Home;