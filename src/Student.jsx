export default function Student({ student }) {
  return (
    <div style={{
      border: "1px solid #ccc",
      padding: "10px",
      margin: "10px",
      borderRadius: "8px",
      width: "250px"
    }}>
      <img 
        src={student.image} 
        alt={student.name} 
        style={{ width: "100%", borderRadius: "8px" }} 
      />

      <h2>{student.name}</h2>
      <p>Age: {student.age}</p>
      <p>Course: {student.course}</p>
    </div>
  );
}
