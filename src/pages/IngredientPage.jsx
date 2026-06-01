import React from "react";

function IngredientPage({ dish, goBack }) {
  if (!dish) return null;

  return (
    <div
      style={{
        maxWidth: "420px",
        margin: "auto",
        padding: "20px",
        background: "white",
        minHeight: "100vh"
      }}
    >
      <button
        onClick={goBack}
        style={{
          border: "none",
          background: "none",
          fontSize: "18px",
          cursor: "pointer"
        }}
      >
        ← Back
      </button>

      <h2>Ingredient List</h2>

      <img
        src={dish.image}
        alt={dish.name}
        style={{
          width: "100%",
          borderRadius: "16px",
          marginBottom: "20px"
        }}
      />

      <h2>{dish.name}</h2>
      <p>{dish.description}</p>

      <h3>Ingredients</h3>

      {dish.ingredients.map((item, index) => (
        <div
          key={index}
          style={{
            display: "flex",
            justifyContent: "space-between",
            padding: "10px 0",
            borderBottom: "1px solid #eee"
          }}
        >
          <span>{item.name}</span>
          <span>{item.qty}</span>
        </div>
      ))}
    </div>
  );
}

export default IngredientPage;