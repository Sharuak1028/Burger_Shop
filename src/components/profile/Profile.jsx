import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { MdDashboard } from 'react-icons/md';

const ProfilePage = ({ navigate, user, isAdmin, handleLogout }) => {
  // Define animation properties for Framer Motion
  const options = {
    initial: {
      y: '-100%',
      opacity: 0,
    },
    animate: {
      y: 0,
      opacity: 1,
    },
  };
  
  // This function would handle logging the user out.
  // In a real app, this would clear local state/tokens and redirect.
  const logoutUser = () => {
    if (handleLogout) {
      handleLogout();
    }
    navigate('login');
  };

  return (
    <div className="profile-page-container">
      <main className="profile-card">
        <motion.img 
          src={user?.photo || 'https://via.placeholder.com/150'} 
          alt="User Profile" 
          {...options} 
        />
        <motion.h5 {...options} transition={{ delay: 0.3 }}>
          {user?.name || 'Guest User'}
        </motion.h5>
        
        {isAdmin && (
          <motion.div
            initial={{ x: '-100vw', opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
          >
            <Link to="/admin/dashboard" className="admin-link">
              <MdDashboard /> Dashboard
            </Link>
          </motion.div>
        )}

        <motion.div
          initial={{ x: '-100vw', opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ delay: 0.3 }}
        >
          <Link to="/myorders" className="orders-link">
            Orders
          </Link>
        </motion.div>

        <motion.button
          initial={{ x: '-100vw', opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ delay: 0.6 }}
          onClick={logoutUser}
          className="logout-button"
        >
          Logout
        </motion.button>
      </main>
    </div>
  );
};

export default ProfilePage;
