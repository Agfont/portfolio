import "./product.css"

const Product = ({img, link}) => {
  return (
    <div className="p">
      <div className="p-browser">
        <div className="p-circle" style={{backgroundColor: 'red'}} ></div>
        <div className="p-circle" style={{backgroundColor: 'orange'}} ></div>
        <div className="p-circle" style={{backgroundColor: 'green'}} ></div>
      </div>
      <a href={link} target="_blank" rel="noreferrer">
        <img src={img} alt="" className="p-img" />
      </a>
    </div>
  )
}

export default Product;