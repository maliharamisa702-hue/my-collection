import { items } from "../data/items";

function Home() {
  return (
    <div>
      <div className="banner">
        <h1>Welcome to My Collection</h1>
        <p>Famous places in Chittagong</p>
      </div>
      <p>I have <strong>{items.length}</strong> places in my collection.</p>
    </div>
  );
}

export default Home;
