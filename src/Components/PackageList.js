import { useState } from "react";
import Item from "./Item";
export default function PackageList({
  items,
  handleDeleteItems,
  onUpdateItem,
  onClearList,
}) {
  const [sortBy, setSortBy] = useState("input");
  let sortItems;
  if (sortBy === "input") {
    sortItems = items;
  }
  if (sortBy === "description") {
    sortItems = items
      .slice()
      .sort((a, b) => a.description.localeCompare(b.description));
  }
  if (sortBy === "packed") {
    sortItems = items
      .slice()
      .sort((a, b) => Number(a.packed) - Number(b.packed));
  }
  console.log(items.id);
  return (
    <div className="list">
      <ul>
        {sortItems.map((item) => (
          <Item
            items1={item}
            key={item.id}
            handleDeleteItems={handleDeleteItems}
            onupdateItem={onUpdateItem}
          />
        ))}
      </ul>

      <div className="actions">
        <select value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
          <option value="input">Sort by input order</option>
          <option value="description">Sort by description</option>
          <option value="packed">sort by packed status</option>
        </select>
        <button onClick={onClearList}>Clear List</button>
      </div>
    </div>
  );
}
