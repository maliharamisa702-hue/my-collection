import { useParams, Link } from "react-router-dom";
import { items } from "../data/items";

function ItemDetail() {
  const { id } = useParams();
  const item = items.find((i) => i.id === Number(id));

  if (!item) {
    return (
      <div>
        <p className="message">Item not found.</p>
        <Link to="/items">Back to list</Link>
      </div>
    );
  }

  return (
    <div className="card">
      <h2>{item.name}</h2>
      <p>ID: {item.id}</p>
      <p>Category: {item.category}</p>
      <p>Area: {item.area}</p>
      <p>Rating: {item.rating}</p>
      <Link to="/items">Back to list</Link>
    </div>
  );
}

export default ItemDetail;
