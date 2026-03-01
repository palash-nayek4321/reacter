import { useContext } from "react";
import { cs } from "./Men";

const Home = () => {
  const val = useContext(cs);
  console.log(val);

  return <h1>{val}</h1>;
};

export default Home;