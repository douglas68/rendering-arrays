// src/components/Learner.jsx
import Score from "./Score";

export default function Learner({ learner }) {
  const { name, bio, scores = [] } = learner || {};
  return (
    <article style={{ padding: "1rem 0", borderBottom: "1px solid #ddd" }}>
      <h2 style={{ margin: 0 }}>{name}</h2>
      <p>{bio}</p>

      <h3>Scores</h3>
      <ul>
        {scores.map((s, i) => (
          <Score key={`${name}-score-${i}`} score={s} />
        ))}
      </ul>
    </article>
  );
}
