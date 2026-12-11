// default props
const Product = (props) => {
  console.log("props:", props);

  const { name, price } = props.item;

  return (
    <div>
      <h3>Product Name: {name}</h3>
      <h3>Price: {price}</h3>
    </div>
  );
};

export default Product;
