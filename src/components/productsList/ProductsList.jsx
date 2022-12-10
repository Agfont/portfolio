import "./productsList.css"
import Product from "../product/Product"
import { products } from "../../data"

const ProductsList = () => {
    return (
      <div className="pl">
        <div className="pl-texts">
            <h1 className="pl-title">Work & projects</h1>
            <p className="pl-desc">
            Relevant work in several areas such as Web Development, Machine Learning and Data Science. 
            </p>
        </div>
        <div className="pl-list">
            {products.map((item) => (
              <Product key={item.id} img={item.img} link={item.link}/>
            ))}
        </div>
      </div>
    )
  }
  
  export default ProductsList;