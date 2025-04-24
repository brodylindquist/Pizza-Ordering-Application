import { Link, NavLink } from 'react-router-dom';
import { useContext } from 'react';
import { UserContext } from '../../context/UserContext';

export default function MainNav() {
  const user = useContext(UserContext);

  return (
    <nav id="main-nav" className="nav-list">
      <div className="nav-link">
        <NavLink to="/">Home</NavLink>
      </div>
      {user ? (
        <>
          <div className="nav-link">
            <NavLink to="/employeeProfile">
              Profile
            </NavLink>
          </div>
          <div className="nav-link">
            <Link to="/logout">
              Logout
            </Link>
          </div>
          <div className="nav-link">
            <NavLink to="/OrderStatus">
              Order Status
            </NavLink>
            <div className='nav-link'>
              <NavLink to="/Checkout">
                Checkout
              </NavLink>
          </div>
          </div>
        </>
      ) : (
          <>
            <div className="nav-link">
              
          <NavLink to="/login">
            Login
          </NavLink>
            </div>

          <div className="nav-link">
          <NavLink to="/Menu">
            Menu
          </NavLink>
            </div>
            </>
        
      )}
    </nav>
  );
}
