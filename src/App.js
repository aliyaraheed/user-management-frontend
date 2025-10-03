// App.js
import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Navbar from './Components/common/Navbar';
import LoginPage from './Components/auth/LoginPage';
import RegistrationPage from './Components/auth/RegistrationPage';
import FooterComponent from './Components/common/Footer';
import UserService from './Components/service/UsersService';
import UpdateUser from './Components/userspage/UpdateUser';
import UserManagementPage from './Components/userspage/UserManagementPage';
import ProfilePage from './Components/userspage/ProfilePage';




function App() {

  return (
    <BrowserRouter>
      <div className="App">
        <Navbar />
        <div className="content">
          <Routes>
            <Route  path="/" element={<LoginPage />} />
            <Route  path="/login" element={<LoginPage />} />
            <Route path="/profile" element={<ProfilePage />} />

            {/* Check if user is authenticated and admin before rendering admin-only routes */}
            {UserService.adminOnly() && (
              <>
                <Route path="/register" element={<RegistrationPage />} />
                <Route path="/admin/user-management" element={<UserManagementPage />} />
                <Route path="/update-user/:userId" element={<UpdateUser />} />
              </>
            )}
            <Route path="*" element={<Navigate to="/login" />} />
          </Routes>
        </div>
        <FooterComponent />
      </div>
    </BrowserRouter>
  );
}

export default App;