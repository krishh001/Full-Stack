import { useState } from "react";
import InputComponent from "./InputComponent";
import DisplayComponent from "./DisplayComponent";

function App() {
  const [name, setName] = useState("");

  return (
    <div>
      <h2>Lifting State Up</h2>

      <InputComponent
        name={name}
        setName={setName}
      />

      <DisplayComponent
        name={name}
      />
    </div>
  );
}

export default App;