import { Link } from "react-router-dom";

function Header() {
  return (
    <header>
      <Link to="/">90s shop</Link>
      <nav>
        <ul>
          <li>
            <Link to="/">Home</Link>
          </li>
          <li>
            <Link to="/cart">Cart (0)</Link>
          </li>
        </ul>
      </nav>
      <hr />
    </header>
  );
}

export default Header;
