import friends from "./friends.json";
import data from "./data.json";

import { FriendList } from "./components/FriendList/FriendList";
import { Statistics } from "./components/Statistics/Statistics";

function App() {
  return (
    <div>
      <FriendList friends={friends} />

      <Statistics title="Upload stats" stats={data} />
    </div>
  );
}

export default App;
