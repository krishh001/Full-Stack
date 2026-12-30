function InputComponent({ name, setName }) {
  return (
    <div>
      <label>Enter Your Name: </label>

      <input
        type="text"
        value={name}
        onChange={(event) => setName(event.target.value)}
      />
    </div>
  );
}

export default InputComponent;