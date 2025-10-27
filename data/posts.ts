
import { Post } from '../types';

export const posts: Post[] = [
  {
    slug: 'mengenal-react-lebih-dalam',
    judul: 'Mengenal React Lebih Dalam',
    tanggal: '29 Juli 2024',
    penulis: 'Andi Pratama',
    deskripsiSingkat: 'Pelajari dasar-dasar React, library JavaScript populer untuk membangun antarmuka pengguna yang interaktif dan dinamis.',
    konten: `React adalah library JavaScript deklaratif, efisien, dan fleksibel untuk membangun antarmuka pengguna (UI). Ia memungkinkan Anda untuk menyusun UI kompleks dari potongan-potongan kode kecil yang terisolasi yang disebut "komponen".\n\nReact memiliki beberapa konsep kunci yang perlu dipahami, seperti JSX, komponen, state, dan props. JSX adalah ekstensi sintaks untuk JavaScript yang memungkinkan Anda menulis kode yang terlihat seperti HTML di dalam file JavaScript Anda. Ini membuat pembuatan komponen menjadi lebih intuitif.\n\nState adalah objek data yang menentukan bagaimana komponen dirender dan berperilaku. Ketika state sebuah komponen berubah, React akan secara efisien memperbarui dan me-render ulang komponen tersebut untuk mencerminkan perubahan. Props, kependekan dari properties, adalah cara komponen berkomunikasi satu sama lain. Anda dapat meneruskan data dari komponen induk ke komponen anak melalui props.`,
    gambar: 'https://picsum.photos/seed/react/1200/800',
  },
  {
    slug: 'panduan-tailwind-css-untuk-pemula',
    judul: 'Panduan Tailwind CSS untuk Pemula',
    tanggal: '25 Juli 2024',
    penulis: 'Citra Lestari',
    deskripsiSingkat: 'Mulai perjalanan Anda dengan Tailwind CSS, sebuah framework CSS utility-first yang mempercepat proses desain web.',
    konten: `Tailwind CSS adalah framework CSS utility-first yang dikemas dengan kelas-kelas seperti 'flex', 'pt-4', 'text-center' dan 'rotate-90' yang dapat disusun untuk membangun desain apa pun, langsung di dalam markup Anda.\n\nBerbeda dengan framework lain seperti Bootstrap atau Foundation, Tailwind tidak datang dengan komponen UI yang sudah jadi. Sebaliknya, ia menyediakan blok bangunan tingkat rendah (utility classes) yang memungkinkan Anda membuat desain yang sepenuhnya kustom tanpa harus meninggalkan HTML Anda. Ini memberikan kebebasan luar biasa dan mencegah Anda dari keharusan menimpa gaya yang sudah ada.\n\Pendekatan ini mungkin terasa berbeda pada awalnya, tetapi begitu Anda terbiasa, proses pengembangan menjadi sangat cepat dan efisien. Anda tidak perlu lagi memikirkan nama kelas yang baik atau beralih antara file HTML dan CSS.`,
    gambar: 'https://picsum.photos/seed/tailwind/1200/800',
  },
  {
    slug: 'memahami-app-router-di-next-js-14',
    judul: 'Memahami App Router di Next.js 14',
    tanggal: '20 Juli 2024',
    penulis: 'Budi Santoso',
    deskripsiSingkat: 'Jelajahi fitur dan keunggulan App Router baru di Next.js 14, yang dirancang untuk pengembangan aplikasi React yang modern.',
    konten: `Next.js 14 memperkenalkan App Router, sebuah perubahan paradigma dari Pages Router tradisional. Dibangun di atas React Server Components, App Router membawa rendering sisi server ke level berikutnya, memungkinkan pengembang untuk membangun aplikasi yang lebih cepat dan lebih dinamis.\n\nBeberapa fitur utama dari App Router termasuk layout bersarang, penanganan loading dan error yang lebih baik, serta dukungan untuk streaming UI. Dengan App Router, Anda dapat dengan mudah membuat layout yang dibagikan antar beberapa halaman, dan secara otomatis menampilkan UI loading saat data sedang diambil.\n\nStruktur folder juga menjadi lebih intuitif. Setiap folder di dalam direktori 'app' menjadi sebuah segmen rute, dan file 'page.js' atau 'page.tsx' digunakan untuk mendefinisikan UI untuk rute tersebut. Ini membuat organisasi proyek menjadi lebih rapi dan scalable.`,
    gambar: 'https://picsum.photos/seed/nextjs/1200/800',
  },
  {
    slug: 'esensi-desain-responsif-di-era-mobile',
    judul: 'Esensi Desain Responsif di Era Mobile',
    tanggal: '15 Juli 2024',
    penulis: 'Dewi Anggraini',
    deskripsiSingkat: 'Mengapa desain responsif sangat penting dan bagaimana cara menerapkannya secara efektif menggunakan teknik modern.',
    konten: `Di dunia di mana sebagian besar lalu lintas internet berasal dari perangkat mobile, desain web responsif bukan lagi pilihan, melainkan keharusan. Desain responsif memastikan bahwa situs web Anda terlihat dan berfungsi dengan baik di berbagai ukuran layar, dari ponsel kecil hingga monitor desktop besar.\n\nPrinsip inti dari desain responsif adalah penggunaan grid fleksibel, gambar fleksibel, dan media queries. Grid fleksibel memungkinkan layout untuk beradaptasi dengan lebar layar. Gambar fleksibel memastikan gambar tidak melebihi wadahnya. Media queries memungkinkan Anda menerapkan gaya CSS yang berbeda berdasarkan karakteristik perangkat, seperti lebar layar.\n\nDengan framework seperti Tailwind CSS, menerapkan desain responsif menjadi lebih mudah. Anda dapat menggunakan breakpoint prefixes seperti 'sm:', 'md:', dan 'lg:' untuk menerapkan gaya yang berbeda pada ukuran layar yang berbeda, langsung di dalam HTML Anda.`,
    gambar: 'https://picsum.photos/seed/responsive/1200/800',
  }
];
