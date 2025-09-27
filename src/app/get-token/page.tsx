'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';

// FastAPI sunucunuzun adresi
const API_URL = 'http://127.0.0.1:8000';

export default function LoginPage() {
  const [username, setUsername] = useState<string>('kullanici1');
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const router = useRouter();

  // Form gönderildiğinde çalışacak fonksiyon
  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault(); // Formun sayfayı yenilemesini engelle
    if (!username) {
      setError('Lütfen bir kullanıcı adı girin.');
      return;
    }
    setLoading(true);
    setError(null);

    try {
      // FastAPI'deki /token-al/{username} adresine istek at
      const response = await fetch(`${API_URL}/token-al/${username}`, {
        method: 'POST',
      });
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.detail || 'Giriş işlemi başarısız oldu.');
      }
      
      // Gelen token'ı tarayıcının yerel deposuna (localStorage) kaydet
      localStorage.setItem('access_token', data.access_token);
      
      // Kullanıcıyı korumalı panel sayfasına yönlendir
      router.push('/');

    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-gray-900 text-white min-h-screen flex items-center justify-center font-sans">
      <div className="w-full max-w-md p-8 space-y-6 bg-gray-800 rounded-xl shadow-lg">
        <h1 className="text-3xl font-bold text-center text-indigo-400">
          Giriş Yap
        </h1>
        <form onSubmit={handleLogin} className="space-y-6">
          <div>
            <label htmlFor="username" className="block text-sm font-medium text-gray-300">
              Kullanıcı Adı
            </label>
            <div className="mt-1">
              <input
                id="username"
                name="username"
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                required
                className="w-full p-3 bg-gray-700 border border-gray-600 rounded-md focus:ring-2 focus:ring-indigo-500 focus:outline-none"
              />
            </div>
          </div>

          {error && <p className="text-sm text-red-400 text-center">{error}</p>}

          <div>
            <button
              type="submit"
              disabled={loading}
              className="w-full px-4 py-3 font-semibold text-white bg-indigo-600 rounded-md hover:bg-indigo-700 disabled:bg-gray-500 transition-colors"
            >
              {loading ? 'Giriş Yapılıyor...' : 'Token Al ve Giriş Yap'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

