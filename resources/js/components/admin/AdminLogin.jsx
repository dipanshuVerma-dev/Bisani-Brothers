
import React, { useState } from 'react';
import { Eye, EyeOff, LockKeyhole, Mail } from 'lucide-react';

function AdminLogin() {
    const [showPassword, setShowPassword] = useState(false);
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();

        console.log({
            email,
            password,
        });
    };

    return (
        <div className="admin-login-page">
            <div className="admin-login-card">

                <div className="admin-login-header">
                    <div className="admin-login-logo">
                        <LockKeyhole size={25} />
                    </div>

                    <h1>Admin Portal</h1>
                    <p>Sign in to manage your website</p>
                </div>

                <form onSubmit={handleSubmit}>
                    <div className="admin-form-group">
                        <label htmlFor="email">Email Address</label>

                        <div className="admin-input-wrapper">
                            <Mail size={18} />

                            <input
                                id="email"
                                type="email"
                                placeholder="Enter your email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                required
                            />
                        </div>
                    </div>

                    <div className="admin-form-group">
                        <label htmlFor="password">Password</label>

                        <div className="admin-input-wrapper">
                            <LockKeyhole size={18} />

                            <input
                                id="password"
                                type={showPassword ? 'text' : 'password'}
                                placeholder="Enter your password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                required
                            />

                            <button
                                type="button"
                                className="admin-password-toggle"
                                onClick={() => setShowPassword(!showPassword)}
                            >
                                {showPassword ? (
                                    <EyeOff size={18} />
                                ) : (
                                    <Eye size={18} />
                                )}
                            </button>
                        </div>
                    </div>

                    <button type="submit" className="admin-login-button">
                        Sign In
                    </button>
                </form>

                <p className="admin-login-footer">
                    © {new Date().getFullYear()} Bisani Brothers. All rights reserved.
                </p>

            </div>
        </div>
    );
}

export default AdminLogin;
