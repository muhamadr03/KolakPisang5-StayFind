import { useState, useEffect } from 'react';
import { useNavigate, useLocation, Link } from 'react-router-dom';
import api from '../lib/axios';

const ResetPasswordPage = () => {
    const [formData, setFormData] = useState({
        email: '',
        password: '',
        password_confirmation: '',
        token: ''
    });
    const [message, setMessage] = useState({ type: '', text: '' });
    const [isLoading, setIsLoading] = useState(false);
    
    const navigate = useNavigate();
    const location = useLocation();

    useEffect(() => {
        // Ambil token dan email dari URL (jika Laravel mengirim format query parameter)
        const params = new URLSearchParams(location.search);
        const token = params.get('token');
        const email = params.get('email');

        if (token) {
            setFormData(prev => ({ ...prev, token }));
        }
        if (email) {
            setFormData(prev => ({ ...prev, email }));
        }
    }, [location]);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setMessage({ type: '', text: '' });

        if (formData.password !== formData.password_confirmation) {
            return setMessage({ type: 'error', text: 'Password dan konfirmasi tidak cocok.' });
        }

        setIsLoading(true);

        try {
            const response = await api.post('/reset-password', formData);
            setMessage({ type: 'success', text: response.data.message });
            setTimeout(() => {
                navigate('/login');
            }, 3000);
        } catch (error) {
            setMessage({ 
                type: 'error', 
                text: error.response?.data?.message || 'Terjadi kesalahan saat mereset password.' 
            });
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-brand-50 to-gray-100 py-12 px-4 sm:px-6 lg:px-8">
            <div className="max-w-md w-full space-y-8 bg-white p-10 rounded-2xl shadow-xl border border-gray-100">
                <div>
                    <h2 className="mt-2 text-center text-3xl font-extrabold text-gray-900 tracking-tight">
                        Reset Password
                    </h2>
                    <p className="mt-2 text-center text-sm text-gray-600">
                        Silakan masukkan password baru Anda.
                    </p>
                </div>
                
                {message.text && (
                    <div className={`p-4 rounded-md border-l-4 ${message.type === 'success' ? 'bg-green-50 border-green-500 text-green-700' : 'bg-red-50 border-red-500 text-red-700'}`}>
                        <p className="text-sm">{message.text}</p>
                    </div>
                )}

                <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1" htmlFor="email">Email address</label>
                        <input
                            id="email"
                            name="email"
                            type="email"
                            required
                            readOnly={!!new URLSearchParams(location.search).get('email')}
                            className="input-field bg-gray-50"
                            value={formData.email}
                            onChange={handleChange}
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1" htmlFor="password">Password Baru</label>
                        <input
                            id="password"
                            name="password"
                            type="password"
                            required
                            className="input-field"
                            placeholder="••••••••"
                            value={formData.password}
                            onChange={handleChange}
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1" htmlFor="password_confirmation">Konfirmasi Password</label>
                        <input
                            id="password_confirmation"
                            name="password_confirmation"
                            type="password"
                            required
                            className="input-field"
                            placeholder="••••••••"
                            value={formData.password_confirmation}
                            onChange={handleChange}
                        />
                    </div>

                    <div>
                        <button type="submit" disabled={isLoading} className="btn-primary disabled:opacity-70 disabled:cursor-not-allowed">
                            {isLoading ? 'Menyimpan...' : 'Simpan Password Baru'}
                        </button>
                    </div>
                </form>
                
                <p className="mt-4 text-center text-sm text-gray-600">
                    <Link to="/login" className="font-medium text-brand-600 hover:text-brand-500 transition-colors">
                        Kembali ke Login
                    </Link>
                </p>
            </div>
        </div>
    );
};

export default ResetPasswordPage;
