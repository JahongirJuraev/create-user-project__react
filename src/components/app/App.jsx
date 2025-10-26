import "./App.css";
import { useState } from "react";

import Navbar from "../navbar/Navbar";
import UserList from "../userList/UserList";
import NewUserForm from "../newUserForm/NewUserForm";
import Footer from "../footer/Footer";
function App() {
  const [users, setUsers] = useState([]);

  const [showModal, setShowModal] = useState(false);
  const closeModal = (e) => {
    if (e.target.className === "overlay") setShowModal(false);
    if (e.key === "Escape") setShowModal(false);
  };

  //add user onClick Submit
  const addUser = (user) => {
    setUsers((prev) => {
      return [...prev, user];
    });
    setShowModal(false)
  };

  const handleDelete = (id) => {
    setUsers((prev) => {
      return prev.filter((event) => {
        return event.id !== id;
      });
    });
  };

  return (
    <div onClick={closeModal} onKeyDown={closeModal} className="App">
      <Navbar usersLength={users.length} />
      <main>
        <UserList users={users} handleDelete={handleDelete} />
        <div>
          {users.length === 0 && <h2 className="no-users">No Users</h2>}
        </div>
      </main>
      {showModal && <NewUserForm addUser={addUser} />}
      <button className="create-user" onClick={() => setShowModal(true)}>
        Create user
      </button>
      <Footer />
    </div>
  );
}

export default App;
