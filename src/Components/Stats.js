export default function Stats({ items }) {
  if (!items.length) {
    return (
      <p className="stats">
        <em>Start adding some items to your packing List</em>
      </p>
    );
  }
  const itemlength = items.length;
  const itempacked = items.filter((item) => item.packed).length;
  const percentage = Math.round((itempacked / itemlength) * 100);
  console.log(itemlength);
  console.log(itempacked);
  return (
    <footer className="stats">
      <em>
        {percentage === 100
          ? "you got everything !Ready to go"
          : `💼You have ${itemlength} items on your list,and you already packed
        ${itempacked} (${percentage})%`}
      </em>
    </footer>
  );
}
