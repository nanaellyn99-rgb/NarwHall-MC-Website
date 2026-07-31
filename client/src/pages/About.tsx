import React from 'react';
import { Navbar } from '@/components/Navbar';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { PageBackground } from '@/components/PageBackground';
import { Info } from 'lucide-react';

export default function About() {
  return (
    <div className="relative min-h-screen bg-slate-900">
      <PageBackground />
      <div className="relative z-10">
        <Navbar />

        <div className="max-w-4xl mx-auto px-4 py-14">
          <div className="text-center mb-12">
            <div className="inline-flex items-center justify-center h-14 w-14 rounded-2xl bg-cyan-500/10 border border-cyan-500/30 mb-4">
              <Info className="h-7 w-7 text-cyan-300" />
            </div>
            <h1 className="text-4xl md:text-5xl font-bold mb-3 text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 via-blue-300 to-cyan-300">
              Tentang Narwhall MC
            </h1>
          </div>

          <div className="space-y-8">
          {/* Lore Section */}
          <Card className="bg-blue-900/40 border-cyan-500/30 backdrop-blur-sm rounded-2xl">
            <CardHeader>
              <CardTitle className="text-cyan-300 text-2xl">Lore Server</CardTitle>
            </CardHeader>
            <CardContent className="text-cyan-200 space-y-4">
              <p>
                Narwhall MC adalah sebuah server Minecraft yang berlatar belakang dunia laut yang misterius dan penuh keajaiban. Dikatakan bahwa ribuan tahun yang lalu, sebuah peradaban maju bernama Atlantis pernah berkembang di kedalaman laut.
              </p>
              <p>
                Ketika Atlantis runtuh, mereka meninggalkan berbagai artefak dan teknologi canggih yang tersebar di seluruh penjuru dunia. Para penjelajah dari berbagai belahan dunia berkumpul untuk mencari harta karun dan misteri yang tersembunyi.
              </p>
              <p>
                Sebagai pemain, Anda adalah salah satu penjelajah yang berani memasuki dunia Narwhall untuk mengungkap rahasia kuno, membangun kerajaan, dan menjadi bagian dari komunitas yang terus berkembang.
              </p>
              <p>
                Setiap pemain memiliki peran penting dalam membangun sejarah server ini. Apakah Anda siap untuk memulai petualangan Anda?
              </p>
            </CardContent>
          </Card>

          {/* Features Section */}
          <Card className="bg-blue-900/40 border-cyan-500/30 backdrop-blur-sm rounded-2xl">
            <CardHeader>
              <CardTitle className="text-cyan-300 text-2xl">Fitur Utama</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-2 gap-4 text-cyan-200">
                <div className="bg-slate-900/50 rounded-xl p-4 border border-cyan-500/20 hover:border-cyan-500/40 transition-colors">
                  <h3 className="font-semibold text-cyan-300 mb-2">Survival Multiplayer</h3>
                  <p className="text-sm">Pengalaman survival yang menantang dengan komunitas yang solid</p>
                </div>
                <div className="bg-slate-900/50 rounded-xl p-4 border border-cyan-500/20 hover:border-cyan-500/40 transition-colors">
                  <h3 className="font-semibold text-cyan-300 mb-2">Rank System</h3>
                  <p className="text-sm">Tingkatkan rank Anda dan dapatkan keuntungan eksklusif</p>
                </div>
                <div className="bg-slate-900/50 rounded-xl p-4 border border-cyan-500/20 hover:border-cyan-500/40 transition-colors">
                  <h3 className="font-semibold text-cyan-300 mb-2">Points System</h3>
                  <p className="text-sm">Kumpulkan poin untuk membuka fitur dan item spesial</p>
                </div>
                <div className="bg-slate-900/50 rounded-xl p-4 border border-cyan-500/20 hover:border-cyan-500/40 transition-colors">
                  <h3 className="font-semibold text-cyan-300 mb-2">Komunitas Aktif</h3>
                  <p className="text-sm">Bergabung dengan ribuan pemain dari seluruh dunia</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Contact Section */}
          <Card className="bg-blue-900/40 border-cyan-500/30 backdrop-blur-sm rounded-2xl">
            <CardHeader>
              <CardTitle className="text-cyan-300 text-2xl">Hubungi Kami</CardTitle>
            </CardHeader>
            <CardContent className="text-cyan-200 space-y-2">
              <p>
                <span className="font-semibold">Discord:</span> Bergabunglah dengan server Discord kami untuk chat, support, dan event
              </p>
              <p>
                <span className="font-semibold">WhatsApp:</span> Hubungi kami melalui WhatsApp untuk pertanyaan atau bantuan
              </p>
              <p>
                <span className="font-semibold">Server IP:</span> play.narwhall.mc
              </p>
            </CardContent>
          </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
