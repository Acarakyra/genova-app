import React from 'react';
import XCircleIcon from './icons/XCircleIcon';

interface ToSProps {
  onClose: () => void;
}

const ToS: React.FC<ToSProps> = ({ onClose }) => {
  return (
    <div
      className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center z-50 p-4"
      aria-modal="true"
      role="dialog"
    >
      <div className="relative w-full max-w-2xl bg-gray-800 border border-gray-700 rounded-xl p-6 md:p-8 shadow-2xl max-h-[90vh] overflow-y-auto">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-2xl font-bold text-white">Syarat dan Ketentuan</h2>
          <button onClick={onClose} aria-label="Tutup Syarat dan Ketentuan">
            <XCircleIcon className="w-7 h-7 text-gray-400 hover:text-white transition-colors" />
          </button>
        </div>
        <div className="text-gray-300 space-y-4 text-sm sm:text-base">
          <p>Dengan menggunakan aplikasi GENOVA ("Aplikasi"), Anda setuju untuk terikat oleh syarat dan ketentuan berikut:</p>
          
          <h3 className="text-xl font-semibold text-white pt-2">1. Kepemilikan</h3>
          <p>
            Aplikasi ini, termasuk semua kode, desain, teks, grafis, dan konten lainnya, adalah milik eksklusif dari <strong>akursk</strong> ("Pemilik"). Semua hak dilindungi undang-undang.
          </p>

          <h3 className="text-xl font-semibold text-white pt-2">2. Lisensi Penggunaan</h3>
          <p>
            Pemilik memberi Anda lisensi terbatas, non-eksklusif, tidak dapat dialihkan, dan dapat dibatalkan untuk menggunakan Aplikasi ini hanya untuk tujuan pribadi dan non-komersial Anda, sesuai dengan Syarat ini.
          </p>

          <h3 className="text-xl font-semibold text-white pt-2">3. Pembatasan</h3>
          <p>Anda dilarang keras untuk melakukan hal-hal berikut tanpa izin tertulis sebelumnya dari Pemilik:</p>
          <ul className="list-disc list-inside space-y-1 pl-4">
            <li>Mempublikasikan ulang, menjual, menyewakan, atau mensublisensikan materi dari Aplikasi.</li>
            <li>Mereproduksi, menduplikasi, atau menyalin materi dari Aplikasi untuk tujuan komersial.</li>
            <li>Mendistribusikan kembali konten dari Aplikasi.</li>
            <li>Melakukan rekayasa balik (reverse engineer), dekompilasi (decompile), atau membongkar (disassemble) bagian mana pun dari Aplikasi.</li>
            <li>Menghapus atau mengubah pemberitahuan hak cipta atau kepemilikan lainnya dari Aplikasi.</li>
          </ul>

          <h3 className="text-xl font-semibold text-white pt-2">4. Penafian (Disclaimer)</h3>
          <p>
            Aplikasi ini disediakan "sebagaimana adanya" tanpa jaminan dalam bentuk apa pun, baik tersurat maupun tersirat. Pemilik tidak bertanggung jawab atas segala kerusakan langsung, tidak langsung, insidental, atau konsekuensial yang timbul dari penggunaan atau ketidakmampuan untuk menggunakan Aplikasi ini.
          </p>

          <h3 className="text-xl font-semibold text-white pt-2">5. Perubahan Syarat</h3>
          <p>
            Pemilik berhak untuk mengubah syarat dan ketentuan ini kapan saja. Dengan terus menggunakan Aplikasi setelah perubahan tersebut, Anda dianggap menyetujui syarat dan ketentuan yang telah direvisi.
          </p>
          
          <p className="pt-4 mt-4 border-t border-gray-700 text-xs text-gray-500">Terakhir diperbarui: 25 Juli 2024</p>
        </div>
        <div className="mt-6 text-right">
            <button
                onClick={onClose}
                className="px-6 py-2 text-sm font-bold rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white transition-colors"
            >
                Mengerti
            </button>
        </div>
      </div>
    </div>
  );
};

export default ToS;
