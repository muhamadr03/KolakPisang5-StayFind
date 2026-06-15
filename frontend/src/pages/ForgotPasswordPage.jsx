import { useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../lib/axios';

const ForgotPasswordPage = () => {
    const [email, setEmail] = useState('');
    const [message, setMessage] = useState({ type: '', text: '' });
    const [isLoading, setIsLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setMessage({ type: '', text: '' });
        setIsLoading(true);

        try {
            const response = await api.post('/forgot-password', { email });
            setMessage({ type: 'success', text: response.data.message });
        } catch (error) {
            setMessage({ 
                type: 'error', 
                text: error.response?.data?.message || 'Terjadi kesalahan. Silakan coba lagi.' 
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
                        Lupa Password?
                    </h2>
                    <p className="mt-2 text-center text-sm text-gray-600">
                        Masukkan email Anda dan kami akan mengirimkan tautan untuk mereset password.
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
                            className="input-field"
                            placeholder="nama@email.com"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                        />
                    </div>

                    <div>
                        <button type="submit" disabled={isLoading} className="btn-primary disabled:opacity-70 disabled:cursor-not-allowed">
                            {isLoading ? 'Mengirim...' : 'Kirim Tautan Reset'}
                        </button>
                    </div>
                </form>
                
                <p className="mt-4 text-center text-sm text-gray-600">
                    Ingat password Anda?{' '}
                    <Link to="/login" className="font-medium text-brand-600 hover:text-brand-500 transition-colors">
                        Kembali ke Login
                    </Link>
                </p>
            </div>
        </div>
    );
};

export default ForgotPasswordPage;
