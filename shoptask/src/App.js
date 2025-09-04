import React, { useState } from "react";
import "./App.css";

function App() {
  const [items, setItems] = useState([]);
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");

  const addItem = () => {
    if (!name || !price) return;

    if (items.some(item => item.name.toLowerCase() === name.toLowerCase())) {
      alert("this product is already exists");
      return;
    }

    setItems([...items, { name, price: parseFloat(price) }]);
    setName("");
    setPrice("");
  };

  const deleteItem = (index) => {
    setItems(items.filter((_, i) => i !== index));
  };

  const clearAll = () => setItems([]);

  const editItem = (index) => {
    const newName = prompt("new item name:", items[index].name);
    const newPrice = prompt("new price:", items[index].price);
    if (newName && newPrice) {
      const updatedItems = [...items];
      updatedItems[index] = { name: newName, price: parseFloat(newPrice) };
      setItems(updatedItems);
    }
  };

  const total = items.reduce((sum, item) => sum + item.price, 0);

  const getPriceClass = (price) => {
    if (price < 20) return "price-low";
    if (price <= 50) return "price-medium";
    return "price-high";
  };

  return (
    <div className="app">
      <h1>🛍️ Shopping List</h1>
      <p className="subtitle"> Track your purchases</p>

      
      <div className="card total">
        <div>
          <p>items:</p>
          <h3>{items.length}</h3>
        </div>
        <div>
          <p>total:</p>
          <h3>${total.toFixed(2)}</h3>
        </div>
      </div>

      <div className="card">
        <h3>➕ Add new item</h3>
        <input
          type="text"
          placeholder="item name ..."
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <input
          type="number"
          placeholder="price($)"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
        />
        <button className="btn add" onClick={addItem}>Add</button>
      </div>

     
      <div className="card">
        <h3>📋 products ({items.length})</h3>
        {items.length === 0 ? (
          <p className="empty">📝 No products yet <br /> Add your first item </p>
        ) : (
          <ul>
            {items.map((item, index) => (
              <li key={index}>
                <span>
                  {item.name} - 
                  <span className={getPriceClass(item.price)}>
                    ${item.price.toFixed(2)}
                  </span>
                </span>
                <div>
                  <button className="btn edit" onClick={() => editItem(index)}> Edit ✏️</button>
                  <button className="btn delete" onClick={() => deleteItem(index)}> Delete ❌</button>
                </div>
              </li>
            ))}
          </ul>
        )}
        {items.length > 0 && <button className="btn clear" onClick={clearAll}>🗑️ Delete All </button>}
      </div>
    </div>
  );
}

export default App;