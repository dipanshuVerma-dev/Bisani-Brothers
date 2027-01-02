
import React from 'react';
import { createRoot } from 'react-dom/client';
import AdminLogin from './components/admin/AdminLogin';
import '../css/admin.css';

function AdminApp() {
    return <AdminLogin />;
}

createRoot(document.getElementById('admin-app')).render(
    <React.StrictMode>
        <AdminApp />
    </React.StrictMode>
);
