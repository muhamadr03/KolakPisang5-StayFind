import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate, Link } from 'react-router-dom';

const RegisterPage = () => {
    const { register } = useAuth();
    const navigate = useNavigate();
    const [formData, setFormData] = useState({ 
        full_name: '', 
        email: '', 
        phone: '',
        password: '', 
        password_confirmation: '', 
        role: 'student' 
    });
    const [error, setError] = useState(null);
    const [isLoading, setIsLoading] = useState(false);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError(null);
        if (formData.password !== formData.password_confirmation) {
            return setError('Password dan konfirmasi password tidak cocok.');
        }
        setIsLoading(true);
        try {
            await register(formData);
            // After successful registration, navigate to login
            navigate('/login');
        } catch (err) {
            setError(err.response?.data?.message || 'Registrasi gagal. Silakan coba lagi.');
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-brand-50 to-gray-100 py-12 px-4 sm:px-6 lg:px-8">
            <div className="max-w-md w-full space-y-8 bg-white p-10 rounded-2xl shadow-xl border border-gray-100">
                <div>
                    <h2 className="mt-2 text-center text-3xl font-extrabold text-gray-900 tracking-tight">
                        Buat Akun StayFind
                    </h2>
                    <p className="mt-2 text-center text-sm text-gray-600">
                        Bergabunglah dengan komunitas pencari dan pemilik kost
                    </p>
                </div>
                <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
                    {error && (
                        <div className="bg-red-50 border-l-4 border-red-500 p-4 rounded-md">
                            <p className="text-sm text-red-700">{error}</p>
                        </div>
                    )}
                    <div className="space-y-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1" htmlFor="full_name">Nama Lengkap</label>
                            <input
                                id="full_name"
                                name="full_name"
                                type="text"
                                required
                                className="input-field"
                                placeholder="John Doe"
                                value={formData.full_name}
                                onChange={handleChange}
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1" htmlFor="phone">Nomor Telepon</label>
                            <input
                                id="phone"
                                name="phone"
                                type="tel"
                                required
                                className="input-field"
                                placeholder="08123456789"
                                value={formData.phone}
                                onChange={handleChange}
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1" htmlFor="email">Email address</label>
                            <input
                                id="email"
                                name="email"
                                type="email"
                                autoComplete="email"
                                required
                                className="input-field"
                                placeholder="nama@email.com"
                                value={formData.email}
                                onChange={handleChange}
                            />
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1" htmlFor="password">Password</label>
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
                                <label className="block text-sm font-medium text-gray-700 mb-1" htmlFor="password_confirmation">Konfirmasi</label>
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
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">Saya mendaftar sebagai:</label>
                            <div className="flex gap-4">
                                <label className="flex items-center gap-2 cursor-pointer border border-gray-200 rounded-xl p-3 flex-1 hover:border-brand-500 transition-colors">
                                    <input 
                                        type="radio" 
                                        name="role" 
                                        value="student" 
                                        checked={formData.role === 'student'} 
                                        onChange={handleChange} 
                                        className="text-brand-600 focus:ring-brand-500" 
                                    />
                                    <span className="text-sm font-medium text-gray-900">Student (Pencari)</span>
                                </label>
                                <label className="flex items-center gap-2 cursor-pointer border border-gray-200 rounded-xl p-3 flex-1 hover:border-brand-500 transition-colors">
                                    <input 
                                        type="radio" 
                                        name="role" 
                                        value="owner" 
                                        checked={formData.role === 'owner'} 
                                        onChange={handleChange} 
                                        className="text-brand-600 focus:ring-brand-500" 
                                    />
                                    <span className="text-sm font-medium text-gray-900">Owner (Pemilik)</span>
                                </label>
                            </div>
                        </div>
                    </div>

                    <div>
                        <button type="submit" disabled={isLoading} className="btn-primary disabled:opacity-70 disabled:cursor-not-allowed">
                            {isLoading ? 'Processing...' : 'Daftar Sekarang'}
                        </button>
                    </div>
                </form>
                
                <p className="mt-4 text-center text-sm text-gray-600">
                    Sudah punya akun?{' '}
                    <Link to="/login" className="font-medium text-brand-600 hover:text-brand-500 transition-colors">
                        Masuk di sini
                    </Link>
                </p>
            </div>
        </div>
    );
};

export default RegisterPage;
