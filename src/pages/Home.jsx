import React, { useState } from "react";
import menuData from "../data/menuData";
import "../styles/Home.css";
import IngredientPage from "./IngredientPage";

function Home() {
  const [category, setCategory] = useState("Starter");
  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState([]);
  const [selectedDish, setSelectedDish] = useState(null);

  const categories = ["Starter", "Main Course", "Dessert", "Sides"];

  const toggleDish = (id) => {
    if (selected.includes(id)) {
      setSelected(selected.filter((item) => item !== id));
    } else {
      setSelected([...selected, id]);
    }
  };

  const filteredDishes = menuData.filter(
    (dish) =>
      dish.category === category &&
      dish.name.toLowerCase().includes(search.toLowerCase())
  );

  if (selectedDish) {
    return (
      <IngredientPage
        dish={selectedDish}
        goBack={() => setSelectedDish(null)}
      />
    );
  }

  return (
    <div className="container">
      <input
        className="search"
        type="text"
        placeholder="Search dish for your party..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <div className="tabs">
        {categories.map((cat) => (
          <button
            key={cat}
            className={`tab ${category === cat ? "active" : ""}`}
            onClick={() => setCategory(cat)}
          >
            {cat}
          </button>
        ))}
      </div>

      <h2>{category} Selected ({selected.length})</h2>

      {filteredDishes.map((dish) => (
        <div className="card" key={dish.id}>
          <div className="left">
            <h3>{dish.name}</h3>
            <p>{dish.description}</p>

            <p
              style={{
                color: "orange",
                fontWeight: "bold",
                cursor: "pointer"
              }}
              onClick={() => setSelectedDish(dish)}
            >
              🍲 Ingredient
            </p>

            <button
              className={`btn ${selected.includes(dish.id) ? "remove" : ""}`}
              onClick={() => toggleDish(dish.id)}
            >
              {selected.includes(dish.id) ? "Remove" : "Add +"}
            </button>
          </div>

          <img src={dish.image} alt={dish.name} />
        </div>
      ))}

      <div className="bottom">
        <h3>Total Dish Selected {selected.length}</h3>
        <button className="continue">Continue</button>
      </div>
    </div>
  );
}

export default Home;