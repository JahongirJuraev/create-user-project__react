import "./Navbar.css";

function Navbar({ usersLength }) {
  return (
    <div>
      <div className="navbar">
        <div className="navbar-container container">
          <h1 className="navbar-logo">CUser</h1>
          <h3 className="navbar-counter">
            {usersLength > 0 ? "U have " + usersLength + " user" : "No users :("}
          </h3>
        </div>
      </div>
    </div>
  );
}

export default Navbar;
