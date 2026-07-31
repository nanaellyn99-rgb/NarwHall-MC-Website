import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { WaveAnimation } from '@/components/WaveAnimation';
import { Navbar } from '@/components/Navbar';
import { PageBackground } from '@/components/PageBackground';
import { Copy, Check, Users, Zap, Crown, MessageCircle, Send } from 'lucide-react';
import { toast } from 'sonner';
import { SERVER_CONFIG } from '@shared/config';

export default function Home() {
  const [copied, setCopied] = useState(false);

  const handleCopyIP = async () => {
    try {
      await navigator.clipboard.writeText(SERVER_CONFIG.serverIP);
      setCopied(true);
      toast.success(`IP ${SERVER_CONFIG.serverIP} berhasil disalin!`, {
        description: 'Paste ke Minecraft server list',
      });
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      toast.error('Gagal menyalin IP');
    }
  };

  const handleJoinWhatsApp = () => {
    const message = 'Halo, saya mau tanya-tanya soal server Narwhall MC';
    window.open(
      `https://wa.me/${SERVER_CONFIG.whatsappNumber}?text=${encodeURIComponent(message)}`,
      '_blank'
    );
  };

  const handleJoinDiscord = () => {
    window.open(SERVER_CONFIG.discordInvite, '_blank');
  };

  return (
    <div className="relative min-h-screen bg-slate-900">
      <PageBackground />

      <div className="relative z-10">
        <Navbar />

        {/* Hero Section */}
        <section className="relative min-h-[90vh] flex flex-col items-center justify-center px-4 py-16 overflow-hidden">
          <div className="relative z-10 text-center max-w-4xl mx-auto">
            {/* Logo */}
            <div className="mb-6 animate-bounce">
              <img
                src="/images/logo-mascot.png"
                alt="Narwhall MC"
                className="h-28 sm:h-32 mx-auto drop-shadow-lg"
              />
            </div>

            {/* Title */}
            <h1 className="text-5xl md:text-7xl font-bold mb-4 text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 via-blue-300 to-cyan-300">
              NARWHALL MC
            </h1>

            {/* Subtitle */}
            <p className="text-lg md:text-2xl text-cyan-200 mb-8 font-light">
              {SERVER_CONFIG.serverDescription}
            </p>

            {/* Server Stats */}
            <div className="grid grid-cols-3 gap-3 md:gap-8 mb-10 max-w-2xl mx-auto">
              <div className="bg-blue-900/50 backdrop-blur-sm rounded-2xl p-4 border border-cyan-500/30">
                <div className="text-xl md:text-3xl font-bold text-cyan-300">{SERVER_CONFIG.serverVersion}</div>
                <div className="text-xs md:text-sm text-cyan-200">Version</div>
              </div>
              <div className="bg-blue-900/50 backdrop-blur-sm rounded-2xl p-4 border border-cyan-500/30">
                <div className="text-xl md:text-3xl font-bold text-cyan-300">{SERVER_CONFIG.serverMembers}</div>
                <div className="text-xs md:text-sm text-cyan-200">Members</div>
              </div>
              <div className="bg-blue-900/50 backdrop-blur-sm rounded-2xl p-4 border border-cyan-500/30">
                <div className="text-xl md:text-3xl font-bold text-cyan-300">{SERVER_CONFIG.serverStatus}</div>
                <div className="text-xs md:text-sm text-cyan-200">Online</div>
              </div>
            </div>

            {/* Satu widget IP + Salin (gabungan, gak dobel lagi) */}
            <button
              onClick={handleCopyIP}
              className="group flex items-center gap-3 mx-auto bg-gradient-to-r from-cyan-500/20 to-blue-500/20 hover:from-cyan-500 hover:to-blue-500 backdrop-blur-sm rounded-full pl-6 pr-2 py-2 border border-cyan-500/40 transition-all shadow-lg hover:shadow-cyan-500/30"
            >
              <span className="text-cyan-200 group-hover:text-white font-mono text-base md:text-lg transition-colors">
                {SERVER_CONFIG.serverIP}
              </span>
              <span className="flex items-center gap-1.5 bg-cyan-500 group-hover:bg-white/20 text-white text-sm font-semibold px-4 py-2 rounded-full transition-colors">
                {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                {copied ? 'Disalin' : 'Salin IP'}
              </span>
            </button>
          </div>

          {/* Wave Animation */}
          <div className="absolute bottom-0 left-0 right-0 z-20">
            <WaveAnimation />
          </div>
        </section>

        {/* Features Section */}
        <section className="py-20 px-4">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-cyan-300">Fitur Server</h2>

            <div className="grid md:grid-cols-3 gap-6">
              <Card className="bg-blue-900/50 border-cyan-500/30 hover:border-cyan-500/60 hover:-translate-y-1 transition-all backdrop-blur-sm">
                <CardHeader>
                  <div className="h-12 w-12 rounded-2xl bg-cyan-500/10 flex items-center justify-center mb-2">
                    <Crown className="h-6 w-6 text-cyan-400" />
                  </div>
                  <CardTitle className="text-cyan-300">Rank System</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-cyan-200">
                    Tingkatkan rank Anda dan dapatkan keuntungan eksklusif
                  </p>
                </CardContent>
              </Card>

              <Card className="bg-blue-900/50 border-cyan-500/30 hover:border-cyan-500/60 hover:-translate-y-1 transition-all backdrop-blur-sm">
                <CardHeader>
                  <div className="h-12 w-12 rounded-2xl bg-cyan-500/10 flex items-center justify-center mb-2">
                    <Users className="h-6 w-6 text-cyan-400" />
                  </div>
                  <CardTitle className="text-cyan-300">Komunitas Aktif</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-cyan-200">
                    Bergabung dengan ribuan pemain di seluruh dunia
                  </p>
                </CardContent>
              </Card>

              <Card className="bg-blue-900/50 border-cyan-500/30 hover:border-cyan-500/60 hover:-translate-y-1 transition-all backdrop-blur-sm">
                <CardHeader>
                  <div className="h-12 w-12 rounded-2xl bg-cyan-500/10 flex items-center justify-center mb-2">
                    <Zap className="h-6 w-6 text-cyan-400" />
                  </div>
                  <CardTitle className="text-cyan-300">Survival Seru</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-cyan-200">
                    Pengalaman survival yang menantang dan menyenangkan
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Call to Action Section - sekarang beda fungsi dari hero: ajak gabung komunitas */}
        <section className="py-20 px-4">
          <div className="max-w-4xl mx-auto text-center bg-gradient-to-r from-blue-900/60 to-slate-900/60 backdrop-blur-sm rounded-3xl border border-cyan-500/20 p-8 md:p-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-cyan-300">
              Siap Bergabung?
            </h2>
            <p className="text-cyan-200 text-lg mb-8">
              Gabung komunitas kami di WhatsApp atau Discord untuk info event dan update terbaru!
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                onClick={handleJoinWhatsApp}
                size="lg"
                className="bg-green-600 hover:bg-green-700 text-white font-bold text-lg px-8 py-6 rounded-full"
              >
                <MessageCircle className="mr-2 h-5 w-5" />
                WhatsApp
              </Button>
              <Button
                onClick={handleJoinDiscord}
                size="lg"
                className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-lg px-8 py-6 rounded-full"
              >
                <Send className="mr-2 h-5 w-5" />
                Discord
              </Button>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
