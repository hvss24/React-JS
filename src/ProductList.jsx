import Product from "./Product.jsx";
import "./Product.css";

function ProductList(){
    return(
        <div className="container">
            <Product
                product = "Logitech MX Master"
                desc1 = "8000 DPI"
                desc2 = "5 Programmable Buttons"
                oldPrice = {12495}
                price = {8999}
            />
            <Product
                product = "Apple Pencil (2nd Gen)"
                desc1 = "Intuitive Touch Surface"
                desc2 = "Designed for iPad Pro"
                oldPrice = {10499}
                price = {9199}
            />
            <Product
                product = "Zebronics"
                desc1 = "Intuitive Touch Surface" 
                desc2 = "Designed for iPad Pro" 
                oldPrice = {1199} 
                price = {899}
            />
            <Product 
                product = "Petronics Toad" 
                desc1 = "Wireless Mouse 2.4GHz" 
                desc2 = "Optical Orientation"
                oldPrice = {499} 
            price = {278}/>
        </div>
    )
}

export default ProductList;