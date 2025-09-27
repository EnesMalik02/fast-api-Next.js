import Link from 'next/link';

// Buton ve link bilgilerini içeren veri tipi (TypeScript için önerilir)
interface NavigationItem {
  text: string;
  href: string;
}

// Render edilecek butonların listesi.
// Yeni bir buton eklemek için bu listeye yeni bir obje eklemeniz yeterlidir.
const navigationItems: NavigationItem[] = [
  { text: 'Erişim Al', href: '/get-token' },
  { text: 'Kimlik Doğrulama', href: '/check-token' },
];

export default function HomePage() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-gray-100 p-8">
      <div className="w-full max-w-md text-center">
        <h1 className="text-4xl font-bold text-gray-800 mb-8">
          Ana Sayfa
        </h1>
        
        <p className="text-gray-600 mb-10">
          Aşağıdaki butonlardan istediğiniz sayfaya gidebilirsiniz.
        </p>

        {/* Butonların listelendiği alan */}
        <div className="flex flex-col space-y-4">
          {navigationItems.map((item) => (
            <Link 
              key={item.href} 
              href={item.href}
              className="bg-blue-600 text-white font-semibold py-3 px-6 rounded-lg shadow-md hover:bg-blue-700 transition-all duration-300 ease-in-out transform hover:scale-105"
            >
              {item.text}
            </Link>
          ))}
        </div>
      </div>
    </main>
  );
}