function studentCard({ name,age,bday,studnum,course }) {
  return (
    <div className="student-card">
      <h3>{name}</h3>
      <p>{age}</p>
      <p>{bday}</p>
      <p>{studnum}</p>
      <p>{course}</p>
    </div>
  );
}
export default studentCard;