import { FriendListItem } from "../FriendListItem/FriendListItem";
import "./FriendList.css";

export const FriendList = ({ friends }) => {
  return (
    <ul className="friend-list">
      {friends.map((friend) => (
        <FriendListItem key={friend.id} {...friend} />
      ))}
    </ul>
  );
};
