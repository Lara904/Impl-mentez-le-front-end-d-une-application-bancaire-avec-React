import React from 'react';
import Header from '../../components/Header/Header';
import Footer from '../../components/Footer/Footer';
import SignInForm from '../../components/SignInForm/SignInForm';

const Login = () => {
  return (
    <>
      <Header />
      <main className="main bg-dark">
        <SignInForm />
      </main>
      <Footer />
    </>
  );
};

export default Login;''