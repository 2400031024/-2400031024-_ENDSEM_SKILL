import students from "./students.json";
import Student from "./Student";

export default function App() {
  return (
    <div style={{ padding: "20px" }}>
      <h1>Student Details</h1>

      <div style={{ display: "flex", gap: "20px", flexWrap: "wrap" }}>
        {students.map((stud) => (
          <Student key={stud.id} student={stud} />
        ))}
      </div>
    </div>
  );
}
