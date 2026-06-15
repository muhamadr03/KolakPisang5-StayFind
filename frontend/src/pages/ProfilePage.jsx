import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import api from '../lib/axios';

const ProfilePage = () => {
    const { user, setUser, logout } = useAuth();
    const [formData, setFormData] = useState({
        full_name: user?.full_name || '',
        email: user?.email || '',
        phone: user?.phone || '',
        password: '',
        password_confirmation: ''
    });
    const [message, setMessage] = useState({ type: '', text: '' });
    const [isLoading, setIsLoading] = useState(false);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setMessage({ type: '', text: '' });

        if (formData.password && formData.password !== formData.password_confirmation) {
            return setMessage({ type: 'error', text: 'Password dan konfirmasi tidak cocok.' });
        }

        setIsLoading(true);
        try {
            const dataToUpdate = { full_name: formData.full_name, email: formData.email, phone: formData.phone };
            if (formData.password) {
                dataToUpdate.password = formData.password;
                dataToUpdate.password_confirmation = formData.password_confirmation;
            }

            const response = await api.put('/profile', dataToUpdate);
            setUser(response.data.user);
            setMessage({ type: 'success', text: 'Profil berhasil diperbarui!' });
            setFormData({ ...formData, password: '', password_confirmation: '' });
        } catch (err) {
            setMessage({ type: 'error', text: err.response?.data?.message || 'Gagal memperbarui profil.' });
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-gray-50 py-10">
            <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
                    <div className="bg-brand-600 px-6 py-8 sm:p-10 text-white flex justify-between items-center">
                        <div>
                            <h2 className="text-2xl font-bold">Profil Pengguna</h2>
                            <p className="mt-1 text-brand-100 text-sm">Kelola informasi akun Anda</p>
                        </div>
                        <div className="bg-brand-500 bg-opacity-50 px-4 py-2 rounded-full border border-brand-400">
                            <span className="text-sm font-semibold uppercase tracking-wider">{user?.role}</span>
                        </div>
                    </div>

                    <div className="px-6 py-8 sm:p-10">
                        {message.text && (
                            <div className={`mb-6 p-4 rounded-md border-l-4 ${message.type === 'success' ? 'bg-green-50 border-green-500 text-green-700' : 'bg-red-50 border-red-500 text-red-700'}`}>
                                {message.text}
                            </div>
                        )}

                        <form onSubmit={handleSubmit} className="space-y-6">
                            <div className="grid grid-cols-1 gap-y-6 gap-x-4 sm:grid-cols-2">
                                <div className="sm:col-span-2">
                                    <label htmlFor="full_name" className="block text-sm font-medium text-gray-700">Nama Lengkap</label>
                                    <input
                                        type="text"
                                        name="full_name"
                                        id="full_name"
                                        value={formData.full_name}
                                        onChange={handleChange}
                                        className="mt-1 input-field"
                                    />
                                </div>

                                <div className="sm:col-span-2">
                                    <label htmlFor="phone" className="block text-sm font-medium text-gray-700">Nomor Telepon</label>
                                    <input
                                        type="tel"
                                        name="phone"
                                        id="phone"
                                        value={formData.phone}
                                        onChange={handleChange}
                                        className="mt-1 input-field"
                                    />
                                </div>

                                <div className="sm:col-span-2">
                                    <label htmlFor="email" className="block text-sm font-medium text-gray-700">Email Address</label>
                                    <input
                                        type="email"
                                        name="email"
                                        id="email"
                                        value={formData.email}
                                        onChange={handleChange}
                                        className="mt-1 input-field"
                                    />
                                </div>

                                <div className="sm:col-span-2 pt-4 border-t border-gray-200">
                                    <h3 className="text-lg font-medium leading-6 text-gray-900">Ubah Password</h3>
                                    <p className="mt-1 text-sm text-gray-500">Kosongkan jika tidak ingin mengubah password.</p>
                                </div>

                                <div>
                                    <label htmlFor="password" className="block text-sm font-medium text-gray-700">Password Baru</label>
                                    <input
                                        type="password"
                                        name="password"
                                        id="password"
                                        value={formData.password}
                                        onChange={handleChange}
                                        className="mt-1 input-field"
                                        placeholder="••••••••"
                                    />
                                </div>

                                <div>
                                    <label htmlFor="password_confirmation" className="block text-sm font-medium text-gray-700">Konfirmasi Password</label>
                                    <input
                                        type="password"
                                        name="password_confirmation"
                                        id="password_confirmation"
                                        value={formData.password_confirmation}
                                        onChange={handleChange}
                                        className="mt-1 input-field"
                                        placeholder="••••••••"
                                    />
                                </div>
                            </div>

                            <div className="pt-5 border-t border-gray-200 flex justify-between items-center">
                                <button
                                    type="button"
                                    onClick={logout}
                                    className="inline-flex justify-center py-2 px-4 border border-transparent shadow-sm text-sm font-medium rounded-xl text-red-600 bg-red-50 hover:bg-red-100 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500 transition-colors"
                                >
                                    Keluar (Logout)
                                </button>
                                <button
                                    type="submit"
                                    disabled={isLoading}
                                    className="inline-flex justify-center py-2 px-6 border border-transparent shadow-sm text-sm font-medium rounded-xl text-white bg-brand-600 hover:bg-brand-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-brand-500 disabled:opacity-50 transition-colors"
                                >
                                    {isLoading ? 'Menyimpan...' : 'Simpan Perubahan'}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ProfilePage;
