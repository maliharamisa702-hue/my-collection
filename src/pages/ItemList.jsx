import { useState } from "react";
import { items } from "../data/items";
import ItemCard from "../components/ItemCard";

function ItemList() {
  const [search, setSearch] = useState("");

  const filtered = items.filter((item) =>
    item.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div>
      <h2>All Places</h2>
      <input
        type="text"
        placeholder="Search by name..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />
      <p>Showing {filtered.length} of {items.length}</p>

      {filtered.length === 0 ? (
        <p className="message">No places found.</p>
      ) : (
        <div className="grid">
          {filtered.map((item) => (
            <ItemCard key={item.id} item={item} />
          ))}
        </div>
      )}
    </div>
  );
}

export default ItemList;
