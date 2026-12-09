import User from "./Topic-2 Props/User";

const App = () => {
  const fullname = "Nishu Singh";
  const age = 21;
  const city = "Jind";

  return (
    <div id="app">
      <User fullname={fullname} age={age} city={city} />
    </div>
  );
};

export default App;
