export default function ScoreTable({ records }) {
  return (
    <>
      <h4>Score</h4>
      <table>
        <thead>
          <tr>
            <th>User</th>
            <th>Word</th>
            <th>Score</th>
            <th>Attempt</th>
            <th>Wrong Guessed</th>
          </tr>
        </thead>
        <tbody>
          {records.map((r, i) => (
            <tr key={i}>
              <td>{r.username}</td>
              <td>{r.word}</td>
              <td>{r.score}</td>
              <td>{r.attempts}</td>
              <td>{r.wrong}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </>
  );
}
