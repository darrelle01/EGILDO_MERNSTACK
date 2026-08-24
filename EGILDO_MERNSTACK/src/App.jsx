import StudentCard from "./components/studentcard";

function App() {
  return (
    <div className="min-h-screen bg-gray-100 flex flex-col items-center justify-center">
      <StudentCard 
      name="Tristan Torres"
      age={20}
      bday="1999-01-01"
      studnum="12345"
      course="Computer Science"
      />
    </div>

  );
}

export default App;