import { useContext } from "react";
import UserContext from "./UserContext";

function Child() {
  const user = useContext(UserContext);

  return (
    <div>
      <h2>Child Component</h2>
      <p>User: {user}</p>
    </div>
  );
}

export default Child;