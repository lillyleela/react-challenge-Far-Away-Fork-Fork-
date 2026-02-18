export default function Item({ items1, handleDeleteItems, onupdateItem }) {
  console.log(items1.quantity);
  console.log(items1.description);
  return (
    <li>
      <input
        type="checkbox"
        value={items1.packed}
        onChange={() => {
          onupdateItem(items1.id);
        }}
      />
      <span style={items1.packed ? { textDecoration: "line-through" } : {}}>
        {items1.quantity}
        {items1.description}
      </span>
      <button onClick={() => handleDeleteItems(items1.id)}>❌</button>
    </li>
  );
}
