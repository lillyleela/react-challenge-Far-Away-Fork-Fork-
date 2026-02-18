import { useState } from "react";
import Logo from "./Logo";
import Form from "./Form";
import PackageList from "./PackageList";
import Stats from "./Stats";

export default function App() {
  const [items, setItems] = useState([]);
  function handleAddItems(item) {
    setItems((items) => [...items, item]);
  }
  function handleDeleteItems(id) {
    setItems(items.filter((item) => item.id !== id));
  }
  function handleUpdate(id) {
    setItems(
      items.map((item) =>
        item.id === id ? { ...item, packed: !item.packed } : item,
      ),
    );
  }
  function handleClearList() {
    const conform = window.confirm("Are you sure to delete list of elements");
    if (conform) setItems([]);
  }
  return (
    <div className="app">
      <Logo />
      <Form handleItems={handleAddItems} />
      <PackageList
        items={items}
        handleDeleteItems={handleDeleteItems}
        onUpdateItem={handleUpdate}
        onClearList={handleClearList}
      />
      <Stats items={items} />
    </div>
  );
}
