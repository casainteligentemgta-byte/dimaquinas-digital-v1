
import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Home from './components/Home';
import AdminLogin from './components/AdminLogin';
import AdminDashboard from './components/AdminDashboard';

function App() {
    // Simple authentication state with simple persistence
    const [isAuthenticated, setIsAuthenticated] = useState(() => {
        return localStorage.getItem('isAdminAuthenticated') === 'true';
    });

    const handleLogin = () => {
        localStorage.setItem('isAdminAuthenticated', 'true');
        setIsAuthenticated(true);
    };

    const handleLogout = () => {
        localStorage.removeItem('isAdminAuthenticated');
        setIsAuthenticated(false);
    };

    return (
        <Router>
            <Routes>
                {/* Public Route */}
                <Route path="/" element={<Home />} />

                {/* Admin Login Route */}
                <Route
                    path="/admin"
                    element={
                        isAuthenticated ? (
                            <Navigate to="/admin/dashboard" replace />
                        ) : (
                            <AdminLogin onLogin={handleLogin} />
                        )
                    }
                />

                {/* Protected Admin Dashboard Route */}
                <Route
                    path="/admin/dashboard"
                    element={
                        isAuthenticated ? (
                            <AdminDashboard onLogout={handleLogout} />
                        ) : (
                            <Navigate to="/admin" replace />
                        )
                    }
                />

                {/* Catch all redirect to Home */}
                <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
        </Router>
    );
}

export default App;
