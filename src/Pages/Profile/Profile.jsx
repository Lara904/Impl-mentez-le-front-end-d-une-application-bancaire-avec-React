import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { fetchUserProfile } from '../../store/userSlice';
import Header from '../../components/Header/Header';
import Footer from '../../components/Footer/Footer';
import UserHeader from '../../components/UserHeader/UserHeader';
import Account from '../../components/Account/Account';

const Profile = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  
  // Récupère l'état depuis Redux
  const { isLoggedIn } = useSelector((state) => state.auth);
  const { profile, isLoading } = useSelector((state) => state.user);

  // Redirige vers Login si pas connecté
  useEffect(() => {
    if (!isLoggedIn) {
      navigate('/login');
    } else {
      // Récupère les données utilisateur
      dispatch(fetchUserProfile());
    }
  }, [isLoggedIn, dispatch, navigate]);
  useEffect(() => {
    console.log('Token actuel:', localStorage.getItem('token'));
    console.log('isLoggedIn:', isLoggedIn);
    console.log('Profile data:', profile);
  }, [isLoggedIn, profile]);

  const accounts = [
    {
      title: 'Argent Bank Checking (x8349)',
      amount: '$2,082.79',
      description: 'Available Balance'
    },
    {
      title: 'Argent Bank Savings (x6712)',
      amount: '$10,928.42',
      description: 'Available Balance'
    },
    {
      title: 'Argent Bank Credit Card (x8349)',
      amount: '$184.30',
      description: 'Current Balance'
    }
  ];

  if (isLoading) {
    return (
      <>
        <Header />
        <main className="main bg-dark">
          <div style={{ color: 'white', padding: '2rem' }}>
            Loading...
          </div>
        </main>
        <Footer />
      </>
    );
  }

  return (
    <>
      <Header />
      <main className="main bg-dark">
        {profile && (
          <>
            <UserHeader 
              firstName={profile.firstName} 
              lastName={profile.lastName} 
            />
            <h2 className="sr-only">Accounts</h2>
            {accounts.map((account, index) => (
              <Account 
                key={index}
                title={account.title}
                amount={account.amount}
                description={account.description}
              />
            ))}
          </>
        )}
      </main>
      <Footer />
    </>
  );
};

export default Profile;