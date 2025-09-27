'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';

// FastAPI sunucunuzun adresi
const API_URL = 'http://127.0.0.1:8000';

export default function DashboardPage() {
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const router = useRouter();

  // Bu component yüklendiğinde bir kerelik çalışacak olan effect
  useEffect(() => {
    const fetchData = async () => {
      // Tarayıcının yerel deposundan token'ı almayı dene
      const token = localStorage.getItem('access_token');
      
      if (!token) {
        // Eğer token yoksa, kullanıcıyı giriş sayfasına geri yönlendir
        router.push('/get-token');
        return;
      }

      try {
        // Token varsa, /korumali-alan adresine Authorization başlığı ile istek at
        const response = await fetch(`${API_URL}/korumali-alan`, {
          headers: {
            'Authorization': `Bearer ${token}`,
          },
        });
        const data = await response.json();

        if (!response.ok) {
          // Token geçersiz veya süresi dolmuş ise hata fırlat
          throw new Error(data.detail || 'Yetkiniz bulunmamaktadır. Lütfen tekrar giriş yapın.');
        }

        // Başılı olursa sunucudan gelen mesajı state'e kaydet
        setMessage(data.message);
      } catch (err: any) {
        setError(err.message);
        // Hata durumunda (örn: geçersiz token), token'ı temizle ve giriş sayfasına yönlendir
        localStorage.removeItem('access_token');
        router.push('/');
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [router]); // router bağımlılığı eklendi

  // Çıkış yapma fonksiyonu
  const handleLogout = () => {
    localStorage.removeItem('access_token');
    router.push('/');
  };
  
  if (loading) {
    return (
        <div className="bg-gray-900 text-white min-h-screen flex items-center justify-center">
            <p className="text-xl text-indigo-400">Yükleniyor...</p>
        </div>
    )
  }

  return (
    <div className="bg-gray-900 text-white min-h-screen flex items-center justify-center font-sans">
      <div className="w-full max-w-2xl p-8 space-y-6 bg-gray-800 rounded-xl shadow-lg text-center">
        <h1 className="text-3xl font-bold text-indigo-400">
          Korumalı Panele Hoş Geldiniz
        </h1>
        {message && <p className="text-xl text-green-400 font-mono p-4 bg-gray-900 rounded-md">{message}</p>}
        {error && <p className="text-xl text-red-400">{error}</p>}
        <button
            onClick={handleLogout}
            className="mt-6 px-6 py-3 font-semibold text-white bg-red-600 rounded-md hover:bg-red-700 transition-colors"
        >
            Çıkış Yap
        </button>
      </div>
    </div>
  );
}

