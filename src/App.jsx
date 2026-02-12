const courseTitle = "React Fundamentals";

function App() {
  const studentName = "Mariam Ayadi";

  const student = {
    name: "Mariam Ayadi",
    age: 20,
    track: "Computer Science"
  };

  function sayHello() {
    return `Hello ${studentName}! You're doing great in ${courseTitle}.`;
  }

  return (
    <div style={{ fontFamily: "Verdana", padding: "20px" }}>
      <h1>Welcome to My React Journey ✨</h1>

      <p>Student: {studentName}</p>

      <p>Course Title: {courseTitle}</p>

      <p>
        Welcome to {courseTitle}, {studentName}! 🚀
      </p>

      <label htmlFor="inputName">Enter your name:</label>
      <input type="text" id="inputName" placeholder="Type here..." />

      <h3>Profile Details</h3>
      <p>Name: {student.name}</p>
      <p>Age: {student.age}</p>
      <p>Track: {student.track}</p>

      <p>{sayHello()}</p>

      {/*
      I understand well: how JSX connects JavaScript with HTML.
      Still confusing: when to structure components in separate files.
      My mistake: I forgot to wrap everything inside one parent element.
      */}
    </div>
  );
}

export default App;
