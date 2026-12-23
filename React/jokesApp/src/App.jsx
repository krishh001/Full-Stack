import { useEffect, useState } from "react";

const App = () => {
  const [setup, setSetup] = useState("");
  const [delivery, setDelivery] = useState("");

  const [isloading, setIsloading] = useState(false);

  const fetchJokes = async () => {
    setIsloading(true);
    try {
      const response = await fetch(
        "https://v2.jokeapi.dev/joke/Dark,Pun,Spooky?blacklistFlags=nsfw,sexist,explicit",
      );
      const data = await response.json();
      setSetup(data.setup);
      setDelivery(data.delivery);
    } catch (error) {
      console.log("Error fetching jokes");
      console.log(error.message);
    } finally {
      setIsloading(false);
    }
  };
  useEffect(() => {
    fetchJokes();
    return () => {
      setSetup("");
      setDelivery("");
    };
  }, []);

  return (
    <>
      {isloading ? (
        <h1>Loading...</h1>
      ) : (
        <div>
          <h2>{setup}</h2>
          <p>{delivery}</p>
        </div>
      )}
    </>
  );
};

export default App;
