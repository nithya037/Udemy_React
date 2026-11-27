import logo from "../assets/images/logo.webp";

// Navbar Components

function Navbar() {
  return (
    <div class="navbar">
      <div class="navbar__s1">
        <img src={logo} />
      </div>

      <div class="navbar__s2">
        <i class="fa-solid fa-magnifying-glass"></i>
        <input placeholder="Search for anything..." />
      </div>

      <div class="navbar__s3">
        <p>Courses</p>
        <div class="my_learning">
          <p>My Learning</p>
          <div class="my_learning_popup">
            <p>You did not purchase anything yet!</p>
          </div>
        </div>
        <i class="fa-solid fa-cart-shopping"></i>
        <i class="fa-solid fa-bell"></i>
        <i class="fa-solid fa-user"></i>
      </div>

      <div class="navbar__s4">
        <i class="fa-solid fa-bars"></i>
      </div>
    </div>
  );
}

export default Navbar;
