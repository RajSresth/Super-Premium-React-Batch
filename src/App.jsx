/** 
 * ! props as object
import Product from "./Topic-3 Default Props/Product";

const App = () => {
  const product1 = {
    name: "Iphone 18",
    price: 179900,
  };

  const product2 = {
    name: "Samsung S26 Ultra",
    price: 139000,
  };

  const product3 = {
    name: "OPPO Find X10 Series",
    price: 139999,
  };

  
  return (
    <div>
      <Product item={product1} />
      <Product item={product2} />
      <Product item={product3} />
    </div>
  );
};

export default App;
*/

import React from "react";
import Product from "./Topic-3 Default Props/Product";

const App = () => {
  const productsArr = [
    {
      name: "Iphone 18",
      price: 179900,
    },
    {
      name: "Samsung S26 Ultra",
      price: 139000,
    },
    {
      name: "OPPO Find X10 Series",
      price: 139999,
    },
    {
      name: "CMF by Nothing",
      price: 20000,
    },
    {
      name: "CMF by Nothing",
      price: 20000,
    },
  ];

  return (
    <div>
      {/* <Product item={productsArr[0]} />
      <Product item={productsArr[1]} />
      <Product item={productsArr[2]} />
      <Product item={productsArr[3]} /> */}

      {productsArr.map((element) => (
        <Product item={element} />
      ))}
    </div>
  );
};

export default App;
