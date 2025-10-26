import "./UserList.css";

function UserList({ users, handleDelete }) {
  return (
    <div className="userList">
      <div className="userList-container container">
        {users.map((user) => {
          return (
            <div className="card" key={user.id}>
              <div className="card-inner">
                <img
                  src={user.imageUrl}
                  alt={user.firstName}
                  width={150}
                  height={150}
                />
                <h3>
                  {user.firstName} {user.lastName}, {user.age} age
                </h3>
                <p>From: {user.from}</p>
                <p>Job: {user.job}</p>
                <p>Gander: {user.gender}</p>
                <button onClick={() => handleDelete(user.id)} className="button">Delete</button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default UserList;
