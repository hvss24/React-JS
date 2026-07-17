import "./Product.css";

function Product({product, desc1, desc2, price, oldPrice}){
    let styles = {textDecorationLine: "line-through"}   
    return(
        <div className="productBox">
            <h3>{product}</h3>
            <p>{desc1}</p>
            <p>{desc2}</p>
            <div className="price"><span style={styles}>{oldPrice}</span> &nbsp; &nbsp; {price}</div>
        </div>
    )
}

export default Product;