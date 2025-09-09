import React, { useEffect, useState } from 'react';
import './App.css';
import Profile from './page/Profile';
import { BrowserRouter, useNavigate } from 'react-router-dom';
import AppRouter from './router/AppRouter';
import Navbar from './components/Navbar';
import { setupStore } from './store/store';
import { Provider } from 'react-redux';
import Footer from './components/Footer';
import { supabase } from './supabase/supabaseClient';
import { useAppSelector } from './hooks/redux';
import AuthComponent from './components/AuthComponentr';


const store = setupStore();

function App() {

  return (
    <Provider store={store}>
      <BrowserRouter>
        <AuthComponent>
          <Navbar />
          <AppRouter />
          <Footer />
        </AuthComponent>
      </BrowserRouter>
    </Provider>
  );
}

export default App;
