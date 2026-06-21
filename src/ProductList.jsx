import Product from "./Product.jsx";

function ProductList(){
    return(
        <>
            <Product name = "Mobile" price = {15000}/>
            <Product name = "Laptop" price = {45000}/>
            <Product name = "Watch" price = {1200}/>
        </>
    )
}

export default ProductList;