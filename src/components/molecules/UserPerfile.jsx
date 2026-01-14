import ChevronDownIcon from "../atoms/ChevronDownIcon"

const UserProfile = ({ name, avatar, onClick }) => {
  return (
    <button className="user-profile" onClick={onClick}>
      <img src={avatar} alt={name} className="user-avatar" />
      <ChevronDownIcon />
    </button>
  )
}

export default UserProfile