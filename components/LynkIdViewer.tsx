import React from 'react';
import ExternalLinkIcon from './icons/ExternalLinkIcon';
import ShoppingBagIcon from './icons/ShoppingBagIcon';

const products = [
  {
    title: 'PAKET BUNDLING JAGO VEO 3 ECOURSE + GEMINI PRO 1 TAHUN',
    description: 'Anda bisa dapat 2 produk yaitu Ecourse dan akses Gemini Pro 1 tahun, termasuk grup belajar WA 2 arah yang aktif.',
    link: 'https://lynk.id/cuanbarengrsk/14pk97zlge3p',
  },
  {
    title: 'Mini Ecourse Jago Veo 3',
    description: 'Belajar buat Video AI dari 0 sampai jago, Grup WA, Grup Telegram, Video Generator.',
    link: 'https://lynk.id/cuanbarengrsk/pw95r381kx9n',
  },
  {
    title: 'AKUN GEMINI PRO 1 TAHUN RESMI AKSES VEO3, FLOW DLL',
    description: '1 Tahun Gemini Pro dengan email pribadi kamu, 2TB penyimpanan, tanpa VPN, akses VEO 3, FLOW, dll.',
    link: 'https://lynk.id/cuanbarengrsk/kovpv48lkrd1',
  },
  {
    title: 'GENOVA Tools Generator for Affiliate dan Short video',
    description: 'GENOVA adalah tools generator berbasis AI yang terhubung langsung dengan semua fitur Google AI Studio, mempermudah kamu membuat banyak gambar dan video hanya dengan satu klik.',
    link: 'https://lynk.id/cuanbarengrsk/lz510lo56d9x',
  },
];

const LynkIdViewer: React.FC = () => {
  const allProductsUrl = 'https://lynk.id/cuanbarengrsk';

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {products.map((product, index) => (
          <div key={index} className="bg-gray-800/50 backdrop-blur-sm border border-gray-700 rounded-xl p-6 flex flex-col justify-between shadow-lg h-full">
            <div>
              <h3 className="text-lg font-bold text-white mb-2">{product.title}</h3>
              <p className="text-gray-400 text-sm mb-6 flex-grow">{product.description}</p>
            </div>
            <a
              href={product.link}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-auto w-full inline-flex items-center justify-center gap-2 px-6 py-3 border border-transparent text-sm font-bold rounded-lg shadow-sm text-white bg-green-600 hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-900 focus:ring-green-500 transition-all duration-200 transform hover:scale-105"
            >
              <ShoppingBagIcon className="w-5 h-5" />
              <span>Checkout</span>
            </a>
          </div>
        ))}
      </div>
      <div className="text-center pt-4">
        <a
          href={allProductsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2 px-8 py-3 border border-transparent text-base font-bold rounded-lg shadow-sm text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-900 focus:ring-indigo-500 transition-all duration-200 transform hover:scale-105"
        >
          <ExternalLinkIcon className="w-5 h-5" />
          <span>Lihat Produk AI Lainnya</span>
        </a>
      </div>
    </div>
  );
};

export default LynkIdViewer;