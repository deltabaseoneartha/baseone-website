'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import VideoPlayer from '@/components/video-player';
import { 
  Droplets, 
  Shield, 
  Zap, 
  Heart, 
  Award, 
  CheckCircle,
  Phone,
  Mail,
  Instagram,
  MessageCircle,
  FileText,
  Building,
  Users,
  Target,
  Eye,
  Lightbulb,
  Beaker,
  TestTube,
  Activity,
  Star,
  ChevronRight,
  ArrowRight
} from 'lucide-react';

export default function BaseoneHomepage() {
  const [activeTab, setActiveTab] = useState('overview');
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const products = [
    {
      name: 'Galon 19 Liter',
      size: '19 L',
      image: 'https://z-cdn-media.chatglm.cn/files/e4abca42-9f4a-424a-95c7-dd1b23505447_galon-19l.jpg?auth_key=1863814290-936e73df768946d6a02e1f70fedd24dd-0-8fd0441dfe033f32bc16e6ce49d27d4e',
      features: ['TDS Rendah', 'Reverse Osmosis', 'Premium Packaging']
    },
    {
      name: 'Botol 330 ml',
      size: '330 ml',
      image: 'https://z-cdn-media.chatglm.cn/files/96b7bc6d-f1c4-4925-b105-e3b065c4b3e3_botol%20baseone-330ml.jpg?auth_key=1863814290-2a5869e4165d4add9fda72b75404b744-0-9b7a1982e740ad4e6f015f1c11590727',
      features: ['Portable', 'Daily Use', 'Crystal Clear']
    },
    {
      name: 'Botol 600 ml',
      size: '600 ml',
      image: 'https://z-cdn-media.chatglm.cn/files/96b7bc6d-f1c4-4925-b105-e3b065c4b3e3_botol%20baseone-330ml.jpg?auth_key=1863814290-2a5869e4165d4add9fda72b75404b744-0-9b7a1982e740ad4e6f015f1c11590727',
      features: ['Family Size', 'Sports Active', 'Hydration Plus']
    }
  ];

  const legalitas = [
    {
      name: 'NIB',
      value: '0802220016154',
      icon: Building,
      description: 'Nomor Induk Berusaha',
      logo: '/images/logos/nib-logo.png',
      image: '/images/certificates/nib-certificate.jpg'
    },
    {
      name: 'BPOM',
      value: 'MD 265228041766',
      icon: Shield,
      description: 'Badan Pengawas Obat dan Makanan',
      logo: '/images/logos/bpom-logo.png',
      image: '/images/certificates/bpom-certificate.jpg'
    },
    {
      name: 'HALAL',
      value: 'ID00110000239720821',
      icon: Award,
      description: 'Sertifikat Halal Indonesia',
      logo: '/images/logos/halal-logo.png',
      image: '/images/certificates/halal-certificate.jpg'
    },
    {
      name: 'HAKI',
      value: 'IDM 000937442',
      icon: FileText,
      description: 'Hak Atas Kekayaan Intelektual',
      logo: '/images/logos/haki-logo.png',
      image: '/images/certificates/haki-certificate.jpg'
    },
    {
      name: 'SNI',
      value: 'SNI 3553-2015',
      icon: Award,
      description: 'Standar Nasional Indonesia',
      logo: '/images/logos/sni-logo.png',
      image: '/images/certificates/sni-certificate.jpg'
    }
  ];

  const tdsTools = [
    {
      name: 'Elektrolizer',
      description: 'Menguji kualitas air dengan perubahan warna',
      image: 'https://filtroagua.pt/wp-content/uploads/2022/11/Electrolysis-test.jpg'
    },
    {
      name: 'Lamp Test',
      description: 'Mendeteksi konduktivitas listrik air',
      image: 'http://victoria-ro.com/gambar/test_lampu.jpg'
    },
    {
      name: 'TDS Meter',
      description: 'Mengukur jumlah zat terlarut dalam air',
      image: 'https://media.dinomarket.com/docs/imgTD/2020-07/_SMine_1595228231189_200720130711_ll.jpg_xl.jpg'
    }
  ];

  // Video data dengan file lokal
  const videos = [
    {
      title: 'Video 1',
      thumbnailSrc: '/videos/video1-thumb.jpg',
      videoSrc: '/videos/video1.mp4'
    },
    {
      title: 'Video 2',
      thumbnailSrc: '/videos/video2-thumb.jpg',
      videoSrc: '/videos/video2.mp4'
    },
    {
      title: 'Video 3',
      thumbnailSrc: '/videos/video3-thumb.jpg',
      videoSrc: '/videos/video3.mp4'
    },
    {
      title: 'Video 4',
      thumbnailSrc: '/videos/video4-thumb.jpg',
      videoSrc: '/videos/video4.mp4'
    },
    {
      title: 'Video 5',
      thumbnailSrc: '/videos/video5-thumb.jpg',
      videoSrc: '/videos/video5.mp4'
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-white via-blue-50 to-cyan-50 overflow-visible">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden mb-32 overflow-visible">
        <div className="absolute inset-0 water-gradient opacity-30"></div>
        
        {/* Animated Background Elements */}
        <div className="absolute inset-0">
          {[
            { left: '10%', top: '20%', delay: 0 },
            { left: '80%', top: '10%', delay: 1 },
            { left: '50%', top: '60%', delay: 2 },
            { left: '20%', top: '80%', delay: 3 },
            { left: '70%', top: '40%', delay: 4 },
            { left: '30%', top: '30%', delay: 5 }
          ].map((pos, i) => (
            <motion.div
              key={i}
              className="absolute w-32 h-32 bg-blue-400/10 rounded-full blur-xl"
              style={{
                left: pos.left,
                top: pos.top,
              }}
              animate={{
                y: [0, -30, 0],
                x: [0, 20, 0],
                opacity: [0.3, 0.6, 0.3],
              }}
              transition={{
                duration: 5 + i * 2,
                repeat: Infinity,
                ease: "easeInOut"
              }}
            />
          ))}
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center overflow-visible">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <Badge className="mb-6 bg-red-500 text-white px-6 py-2 text-sm font-semibold">
              Bukan Air Minum Biasa
            </Badge>
            
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold mb-6">
              <span className="text-red-500">BASEONE</span>
              <br />
              <span className="text-4xl md:text-5xl lg:text-6xl text-gradient-water">
                Healthy Drinking Water
              </span>
            </h1>
            
            <p className="text-xl md:text-2xl text-gray-600 mb-8 max-w-3xl mx-auto leading-relaxed">
              Air Demineral dengan teknologi Reverse Osmosis. TDS rendah untuk kesehatan optimal dan kemurnian absolut.
            </p>
            
            {/* Product Showcase */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16 overflow-visible">
              {products.map((product, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 50 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.2 }}
                  className="relative group overflow-visible"
                >
                  <div className="glass-morphism rounded-2xl p-6 hover:shadow-2xl transition-all duration-300 transform hover:scale-105 overflow-visible">
                    <div className="relative h-48 mb-4 overflow-hidden rounded-xl">
                      <img
                        src={product.image}
                        alt={product.name}
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
                    </div>
                    <h3 className="text-xl font-bold text-gray-800 mb-2">{product.name}</h3>
                    <p className="text-gray-600 mb-4">{product.size}</p>
                    <div className="flex flex-wrap gap-2">
                      {product.features.map((feature, idx) => (
                        <Badge key={idx} variant="secondary" className="text-xs">
                          {feature}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.div
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <ChevronRight className="h-6 w-6 text-gray-400 rotate-90" />
        </motion.div>
      </section>

      {/* Tentang Kami Section */}
      <section className="py-32 px-4 sm:px-6 lg:px-8 mb-32 overflow-visible">
        <div className="max-w-7xl mx-auto overflow-visible">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-24 overflow-visible"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-gradient-water mb-12 overflow-visible">
              Tentang Kami
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto overflow-visible">
              Perusahaan AMDK kategori Air Demineral / TDS Rendah
            </p>
          </motion.div>

          <div className="max-w-4xl mx-auto overflow-visible">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <div className="glass-morphism rounded-2xl p-12 pb-24 overflow-visible">
                <div className="prose prose-lg max-w-none overflow-visible">
                  <p className="text-gray-700 leading-relaxed mb-8 overflow-visible">
                    PT. DELTA BASEONE ARTHA hadir dan ikut berpartisipasi melalui usaha penyediaan Produk Air Minum Dalam Kemasan (AMDK) dalam kategori Air Demineral Berkaitan dengan kesehatan dan pola kehidupan masyarakat di Indonesia, kami atas nama PT. DELTA BASEONE ARTHA, berfokus pada Unique Selling Proposition (USP) telah membuat nama dagang untuk produk AIR MINUM DALAM KEMASAN (AMDK) yang bernama BASEONE dalam kategori Air Demineral.
                  </p>
                  <p className="text-gray-700 leading-relaxed mb-8 overflow-visible">
                    Jenis produk unggulan yang akan kami tawarkan adalah AIR MINUM DALAM KEMASAN (AMDK) merk BASEONE dengan standarisasi yang sudah disahkan oleh Badan Pengawas Obat dan Makanan (BPOM) yang kami sajikan dalam bentuk kemasan botol ukuran 330 ml, 600 ml dan 19 Liter (galon) dan memiliki berbagai manfaat dan khasiat yang sesuai dengan kategori AMDK kelas Air Demineral yang sangat baik dan cocok untuk minum setiap harinya.
                  </p>
                  <p className="text-gray-700 leading-relaxed mb-8 overflow-visible">
                    Air Demineral merk BASEONE sebagai air yang telah melalui proses pemurnian paling canggih (seperti reverse osmosis atau distilasi) untuk menghilangkan hampir semua zat terlarut, termasuk mineral alami maupun kontaminan potensial karena menurut kami "semakin murni air, semakin baik bagi tubuh", yang membedakannya dari air mineral biasa yang masih mengandung berbagai elemen terlarut.
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Visi, Misi, Motto Section - New Design */}
      <section className="py-32 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-blue-50 via-white to-cyan-50 mb-32 overflow-visible">
        <div className="max-w-7xl mx-auto overflow-visible">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-24 overflow-visible"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-gradient-water mb-12 overflow-visible">
              Visi, Misi & Motto
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-cyan-500 mx-auto rounded-full"></div>
          </motion.div>

          {/* Motto - Featured Section */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            className="mb-24 overflow-visible"
          >
            <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-red-500 to-red-600 p-1 overflow-visible">
              <div className="bg-white rounded-3xl p-12 text-center overflow-visible">
                <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
                  <div className="bg-red-500 text-white px-6 py-2 rounded-full text-sm font-semibold shadow-lg">
                    MOTTO
                  </div>
                </div>
                <div className="mt-8 overflow-visible">
                  <div className="mb-8 overflow-visible">
                    <span className="text-3xl md:text-4xl font-bold text-gray-800 overflow-visible">
                      "Bukan Air Minum Biasa"
                    </span>
                  </div>
                  <div className="mb-8 overflow-visible">
                    <span className="text-5xl md:text-6xl font-bold text-red-500 overflow-visible">
                      BASEONE
                    </span>
                  </div>
                  <div className="overflow-visible">
                    <span className="text-2xl md:text-3xl font-light text-gray-600 italic overflow-visible">
                      "Healthy Drinking Water"
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Visi dan Misi - Side by Side */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 overflow-visible">
            {/* Visi */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <div className="glass-morphism rounded-2xl p-8 h-full border-l-4 border-blue-500 overflow-visible">
                <div className="flex items-center mb-6 overflow-visible">
                  <div className="bg-blue-500 text-white w-12 h-12 rounded-full flex items-center justify-center mr-4">
                    <Eye className="h-6 w-6" />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-800">Visi</h3>
                </div>
                <p className="text-gray-700 leading-relaxed text-lg overflow-visible">
                  Memperkenalkan AMDK kategori air minum murni, yang diakui sebagai standar tertinggi untuk hidrasi yang bersih dan bebas kontaminan, serta menjadi pilihan utama bagi konsumen yang memprioritaskan kemurnian absolut dan gaya hidup sehat modern.
                </p>
              </div>
            </motion.div>

            {/* Misi */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <div className="glass-morphism rounded-2xl p-8 h-full border-l-4 border-green-500 overflow-visible">
                <div className="flex items-center mb-6 overflow-visible">
                  <div className="bg-green-500 text-white w-12 h-12 rounded-full flex items-center justify-center mr-4">
                    <Target className="h-6 w-6" />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-800">Misi</h3>
                </div>
                <div className="space-y-4 max-h-96 overflow-y-auto pr-2 overflow-visible">
                  <div className="flex items-start gap-3 overflow-visible">
                    <div className="bg-green-100 w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                      <span className="text-green-600 font-bold text-sm">1</span>
                    </div>
                    <p className="text-gray-700 leading-relaxed overflow-visible">
                      <strong>Menyediakan produk yang memenuhi standar kualifikasi kesehatan.</strong>
                    </p>
                  </div>
                  <div className="flex items-start gap-3 overflow-visible">
                    <div className="bg-green-100 w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                      <span className="text-green-600 font-bold text-sm">2</span>
                    </div>
                    <p className="text-gray-700 leading-relaxed overflow-visible">
                      <strong>Berkontribusi pada perkembangan Kesehatan generasi muda.</strong>
                    </p>
                  </div>
                  <div className="flex items-start gap-3 overflow-visible">
                    <div className="bg-green-100 w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                      <span className="text-green-600 font-bold text-sm">3</span>
                    </div>
                    <p className="text-gray-700 leading-relaxed overflow-visible">
                      <strong>Membangun Kesadaran akan "Kemurnian Superior".</strong> Secara konsisten mengedukasi pasar tentang perbedaan mendasar antara air demineral dan air mineral biasa, menekankan proses pemurnian canggih (seperti reverse osmosis) yang menghilangkan zat terlarut (TDS).
                    </p>
                  </div>
                  <div className="flex items-start gap-3 overflow-visible">
                    <div className="bg-green-100 w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                      <span className="text-green-600 font-bold text-sm">4</span>
                    </div>
                    <p className="text-gray-700 leading-relaxed overflow-visible">
                      <strong>Menargetkan Segmen Konsumen Spesifik.</strong> Fokus pada konsumen yang memiliki kebutuhan kesehatan khusus, sadar akan teknologi pemrosesan air atau mencari air yang rasanya netral untuk konsumsi harian atau keperluan spesifik.
                    </p>
                  </div>
                  <div className="flex items-start gap-3 overflow-visible">
                    <div className="bg-green-100 w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                      <span className="text-green-600 font-bold text-sm">5</span>
                    </div>
                    <p className="text-gray-700 leading-relaxed overflow-visible">
                      <strong>Menonjolkan Manfaat "Bebas Residu".</strong> Memposisikan produk sebagai air yang tidak meninggalkan "beban" mineral tambahan pada tubuh, serta menonjolkan kegunaan tambahannya untuk peralatan rumah tangga.
                    </p>
                  </div>
                  <div className="flex items-start gap-3 overflow-visible">
                    <div className="bg-green-100 w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                      <span className="text-green-600 font-bold text-sm">6</span>
                    </div>
                    <p className="text-gray-700 leading-relaxed overflow-visible">
                      <strong>Menciptakan Citra Merek yang Higienis dan Modern.</strong> Menggunakan kemasan yang menarik, bersih, dan komunikasi visual yang mencerminkan sains, teknologi, dan kebersihan tingkat tinggi.
                    </p>
                  </div>
                  <div className="flex items-start gap-3 overflow-visible">
                    <div className="bg-green-100 w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                      <span className="text-green-600 font-bold text-sm">7</span>
                    </div>
                    <p className="text-gray-700 leading-relaxed overflow-visible">
                      <strong>Memberikan kepuasan terbaik bagi pelanggan.</strong> Agar tercipta kepercayaan sehingga organisasi dapat melangkah bersama-sama dengan stake holders tersebut.
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* TDS Rendah Section */}
      <section className="py-32 px-4 sm:px-6 lg:px-8 mb-32 overflow-visible">
        <div className="max-w-7xl mx-auto overflow-visible">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-24 overflow-visible"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-gradient-water mb-12 overflow-visible">
              Apa itu TDS Rendah?
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto overflow-visible">
              Total Dissolved Solids (TDS) adalah ukuran kandungan zat-zat yang ada atau terlarut dalam air
            </p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-12 overflow-visible">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <div className="glass-morphism rounded-2xl p-8 overflow-visible">
                <h3 className="text-2xl font-bold text-gray-800 mb-6">Standar Kualitas Air</h3>
                <div className="space-y-4 overflow-visible">
                  <div className="bg-green-50 border-l-4 border-green-500 p-4 rounded overflow-visible">
                    <p className="font-semibold text-green-800">WHO - Level Excellent</p>
                    <p className="text-green-600">TDS dibawah 300 mg/liter</p>
                  </div>
                  <div className="bg-blue-50 border-l-4 border-blue-500 p-4 rounded overflow-visible">
                    <p className="font-semibold text-blue-800">SNI Indonesia</p>
                    <p className="text-blue-600">TDS maksimum 500 mg/L</p>
                  </div>
                  <div className="bg-purple-50 border-l-4 border-purple-500 p-4 rounded overflow-visible">
                    <p className="font-semibold text-purple-800">FDA Amerika</p>
                    <p className="text-purple-600">Low mineral content: TDS dibawah 500 ppm</p>
                  </div>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <div className="glass-morphism rounded-2xl p-8 overflow-visible">
                <h3 className="text-2xl font-bold text-gray-800 mb-6">Manfaat TDS Rendah</h3>
                <div className="space-y-4 overflow-visible">
                  <div className="flex items-start gap-3 overflow-visible">
                    <Heart className="h-6 w-6 text-red-500 mt-1" />
                    <div>
                      <p className="font-semibold">Kesehatan Ginjal</p>
                      <p className="text-gray-600">Mengurangi beban kerja ginjal dalam menyaring kotoran</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3 overflow-visible">
                    <Activity className="h-6 w-6 text-blue-500 mt-1" />
                    <div>
                      <p className="font-semibold">Detoksifikasi</p>
                      <p className="text-gray-600">Membersihkan usus besar dan saluran darah dari racun</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3 overflow-visible">
                    <Zap className="h-6 w-6 text-yellow-500 mt-1" />
                    <div>
                      <p className="font-semibold">Oksigenasi</p>
                      <p className="text-gray-600">Meningkatkan asupan oksigen dalam darah</p>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>

          {/* TDS Tools */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-12 overflow-visible"
          >
            <h3 className="text-3xl font-bold text-gray-800 mb-8">Alat Pengujian TDS</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 overflow-visible">
              {tdsTools.map((tool, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.2 }}
                >
                  <div className="glass-morphism rounded-2xl p-6 hover:shadow-xl transition-all duration-300 overflow-visible">
                    <div className="relative h-40 mb-4 overflow-hidden rounded-xl">
                      <img
                        src={tool.image}
                        alt={tool.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <h4 className="text-xl font-bold text-gray-800 mb-2">{tool.name}</h4>
                    <p className="text-gray-600">{tool.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* MAKSUD dan TUJUAN Section */}
      <section className="py-32 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-gray-50 to-blue-50 mb-32 overflow-visible">
        <div className="max-w-7xl mx-auto overflow-visible">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-24 overflow-visible"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-gradient-water mb-12 overflow-visible">
              MAKSUD dan TUJUAN
            </h2>
          </motion.div>

          <div className="max-w-4xl mx-auto overflow-visible">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <div className="glass-morphism rounded-2xl p-12 pb-24 overflow-visible">
                <div className="prose prose-lg max-w-none overflow-visible">
                  <p className="text-gray-700 leading-relaxed mb-8 overflow-visible">
                    AMDK Merk BASEONE dengan Kategori Air Demineral ini adalah untuk menciptakan produk air yang mencapai tingkat kemurnian tertinggi dengan menghilangkan hampir semua zat terlarut, yang ada di dalamnya, baik yang tidak diperlukan maupun yang merugikan bagi tubuh (kondisi pasien tertentu), menghasilkan air yang secara kimiawi "kosong" atau murni yaitu melalui proses yang sudah sering kita kenal dan kenal seperti proses Distilasi (penyulingan), Deionisasi, atau Reverse Osmosis (RO) sehingga hasilnya adalah air dengan Total Dissolved Solids (TDS) yang sangat rendah.
                  </p>
                  <p className="text-gray-700 leading-relaxed mb-8 overflow-visible">
                    Tujuan penggunaan AMDK kategori Air Demineral merk BASEONE fokus pada Kesehatan yaitu menyediakan pilihan air minum bagi konsumen yang mengutamakan Kemurnian Ekstrem (menawarkan air yang dijamin bebas dari segala bentuk kontaminan potensial, memberikan rasa aman bagi konsumen) dan Rasa Netral (Memberikan pengalaman minum air yang jernih dan tidak berbau, tanpa sisa rasa zat mineral atau zat polutan lainnya) serta Memenuhi kebutuhan individu yang atas saran medis harus atau membatasi asupan mineral tertentu dalam proses kesembuhan mereka.
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Legalitas Section */}
      <section className="py-32 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-gray-50 to-blue-50 mb-32 overflow-visible">
        <div className="max-w-7xl mx-auto overflow-visible">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-24 overflow-visible"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-gradient-water mb-12 overflow-visible">
              Legalitas Perusahaan
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto overflow-visible">
              Terdaftar dan bersertifikat sesuai standar yang berlaku
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 overflow-visible">
            {legalitas.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <div className="glass-morphism rounded-2xl p-6 text-center hover:shadow-xl transition-all duration-300 overflow-visible">
                  <div className="mb-4 overflow-visible">
                    <img
                      src={item.logo}
                      alt={`${item.name} Logo`}
                      className="w-16 h-16 mx-auto object-contain"
                    />
                  </div>
                  <h3 className="text-lg font-bold text-gray-800 mb-2">{item.name}</h3>
                  <p className="text-sm text-gray-600 mb-2">{item.value}</p>
                  <p className="text-xs text-gray-500 mb-4">{item.description}</p>
                  <div className="relative h-24 overflow-hidden rounded-lg">
                    <img
                      src={item.image}
                      alt={`${item.name} Certificate`}
                      className="w-full h-full object-cover opacity-75 hover:opacity-100 transition-opacity duration-300"
                    />
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Video Gallery Section */}
      <section className="py-32 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-gray-50 to-blue-50 mb-32 overflow-visible">
        <div className="max-w-7xl mx-auto overflow-visible">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-24 overflow-visible"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-gradient-water mb-12 overflow-visible">
              Video Gallery
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto overflow-visible">
              Temukan lebih banyak tentang BASEONE melalui video-video kami
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-8 overflow-visible">
            {videos.map((video, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <VideoPlayer
                  title={video.title}
                  thumbnailSrc={video.thumbnailSrc}
                  videoSrc={video.videoSrc}
                />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Kontak Section */}
      <section className="py-32 px-4 sm:px-6 lg:px-8 mb-32 overflow-visible">
        <div className="max-w-7xl mx-auto overflow-visible">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-24 overflow-visible"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-gradient-water mb-12 overflow-visible">
              Hubungi Kami
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto overflow-visible">
              Bergabunglah menjadi distributor kami dan rasakan kualitas air terbaik
            </p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 overflow-visible">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <div className="glass-morphism rounded-2xl p-12 pb-24 overflow-visible">
                <h3 className="text-2xl font-bold text-gray-800 mb-6">Informasi Kontak</h3>
                <div className="space-y-4 overflow-visible">
                  <div className="flex items-center gap-4 overflow-visible">
                    <Mail className="h-6 w-6 text-blue-500" />
                    <div>
                      <p className="font-semibold">Email</p>
                      <a 
                        href="mailto:deltabaseoneartha@gmail.com" 
                        className="text-blue-600 hover:text-blue-800 hover:underline transition-colors duration-200"
                      >
                        deltabaseoneartha@gmail.com
                      </a>
                    </div>
                  </div>
                  <div className="flex items-center gap-4 overflow-visible">
                    <Phone className="h-6 w-6 text-blue-500" />
                    <div>
                      <p className="font-semibold">Telepon</p>
                      <div className="space-y-1">
                        <a 
                          href="https://wa.me/6285880043011" 
                          className="text-blue-600 hover:text-blue-800 hover:underline transition-colors duration-200 block"
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          085880043011
                        </a>
                        <a 
                          href="https://wa.me/6289669447829" 
                          className="text-blue-600 hover:text-blue-800 hover:underline transition-colors duration-200 block"
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          089669447829
                        </a>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-4 overflow-visible">
                    <Instagram className="h-6 w-6 text-blue-500" />
                    <div>
                      <p className="font-semibold">Instagram</p>
                      <a 
                        href="https://www.instagram.com/baseone_official/" 
                        className="text-blue-600 hover:text-blue-800 hover:underline transition-colors duration-200"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        @baseone_official
                      </a>
                    </div>
                  </div>
                  <div className="flex items-center gap-4 overflow-visible">
                    <MessageCircle className="h-6 w-6 text-blue-500" />
                    <div>
                      <p className="font-semibold">TikTok</p>
                      <a 
                        href="https://www.tiktok.com/@delta_base_one_artha?is_from_webapp=1&sender_device=pc" 
                        className="text-blue-600 hover:text-blue-800 hover:underline transition-colors duration-200"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        @delta_base_one_artha
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <div className="glass-morphism rounded-2xl p-12 text-center overflow-visible">
                <h3 className="text-2xl font-bold text-gray-800 mb-6">Menjadi Distributor</h3>
                <p className="text-gray-600 mb-8">
                  Bergabunglah dengan kami dan jadilah bagian dari revolusi air minum sehat di Indonesia.
                </p>
                <a 
                  href="https://wa.me/6285880043011?text=Halo%20BASEONE,%20saya%20tertarik%20untuk%20menjadi%20distributor%20produk%20BASEONE."
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Button size="lg" className="bg-red-500 hover:bg-red-600 text-white px-8 py-4 text-lg font-semibold rounded-full shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105">
                    Hubungi Kami Sekarang
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Button>
                </a>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12 px-4 sm:px-6 lg:px-8 overflow-visible">
        <div className="max-w-7xl mx-auto text-center overflow-visible">
          <div className="mb-8 overflow-visible">
            <h3 className="text-2xl font-bold text-red-500 mb-2">BASEONE</h3>
            <p className="text-gray-400">Bukan Air Minum Biasa - Healthy Drinking Water</p>
          </div>
          <div className="border-t border-gray-800 pt-8 overflow-visible">
            <p className="text-gray-400">
              © 2025 PT. DELTA BASEONE ARTHA. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}