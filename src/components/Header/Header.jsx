import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { logout } from '../../store/authSlice';
import { clearUserData } from '../../store/userSlice';

const Header = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  
  // Récupère l'état depuis Redux
  const { isLoggedIn } = useSelector((state) => state.auth);
  const { profile } = useSelector((state) => state.user);

  const handleLogout = () => {
    // Déconnexion
    dispatch(logout());
    dispatch(clearUserData());
    navigate('/');
  };

  return (
    <nav className="main-nav">
      <Link className="main-nav-logo" to="/">
        <img
          className="main-nav-logo-image"
          src="/src/assets/images/argentBankLogo.png"
          alt="Argent Bank Logo"
        />
        <h1 className="sr-only">Argent Bank</h1>
      </Link>
      
      <div>
        {!isLoggedIn ? (
          <Link className="main-nav-item" to="/login">
            <i className="fa fa-user-circle"></i>
            Sign In
          </Link>
        ) : (
          <>
            <Link className="main-nav-item" to="/profile">
              <i className="fa fa-user-circle"></i>
              {profile?.userName || profile?.firstName || 'User'}
            </Link>
            <a 
              className="main-nav-item" 
              onClick={handleLogout}
              style={{ cursor: 'pointer' }}
            >
              <i className="fa fa-sign-out"></i>
              Sign Out
            </a>
          </>
        )}
      </div>
    </nav>
  );
};

export default Header;