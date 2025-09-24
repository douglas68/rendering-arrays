// src/components/Score.jsx
export default function Score({ score }) {
  const { date, score: value } = score || {};
  return (
    <li>
      <time dateTime={date}>{date}</time>: <strong>{value}</strong>
    </li>
  );
}