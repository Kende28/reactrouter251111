import { useState } from "react";
import { Link } from "react-router";

export function Products() {
  const [products, setProducts] = useState([
    {
      id: 1,
      name: "Iphone 17",
    },
    {
      id: 2,
      name: "Iphone 17 pro",
    },
    {
      id: 3,
      name: "Iphone 17 pro max",
    },
    {
      id: 4,
      name: "Iphone 17 air",
    },
  ]);

  return (
    <>
      <div>Termékek</div>
      <ul>
        {products.map(p=><li>
            <Link to = {`/products/${p.id}`}>{p.name}</Link>
        </li>)}
      </ul>
    </>
  );
}
