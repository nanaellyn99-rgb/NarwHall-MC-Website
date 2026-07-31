import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { WaveAnimation } from '@/components/WaveAnimation';
import { Copy, Users, Zap, Crown } from 'lucide-react';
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

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-900 via-blue-900 to-slate-900">
      {/* Hero Section */}
      <section className="relative min-h-screen flex flex-col items-center justify-center px-4 py-20 overflow-hidden">
        {/* Background Image */}
        <div
          className="absolute inset-0 opacity-20 z-0"
          style={{
            backgroundImage: 'url(/images/bg-laut.jpg)',
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }}
        />

        {/* Content */}
        <div className="relative z-10 text-center max-w-4xl mx-auto">
          {/* Logo */}
          <div className="mb-8 animate-bounce">
            <img
              src="/images/logo-mascot.png"
              alt="Narwhall MC"
              className="h-32 mx-auto drop-shadow-lg"
            />
          </div>

          {/* Title */}
          <h1 className="text-5xl md:text-7xl font-bold mb-6 text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 via-blue-300 to-cyan-300">
            NARWHALL MC
          </h1>

          {/* Subtitle */}
          <p className="text-xl md:text-2xl text-cyan-200 mb-8 font-light">
            Jelajahi dunia laut yang penuh petualangan dan keajaiban
          </p>

          {/* Server Stats */}
          <div className="grid grid-cols-3 gap-4 md:gap-8 mb-12 max-w-2xl mx-auto">
            <div className="bg-blue-900/50 backdrop-blur-sm rounded-lg p-4 border border-cyan-500/30">
              <div className="text-2xl md:text-3xl font-bold text-cyan-300">1.20.4</div>
              <div className="text-sm text-cyan-200">Version</div>
            </div>
            <div className="bg-blue-900/50 backdrop-blur-sm rounded-lg p-4 border border-cyan-500/30">
              <div className="text-2xl md:text-3xl font-bold text-cyan-300">500+</div>
              <div className="text-sm text-cyan-200">Members</div>
            </div>
            <div className="bg-blue-900/50 backdrop-blur-sm rounded-lg p-4 border border-cyan-500/30">
              <div className="text-2xl md:text-3xl font-bold text-cyan-300">24/7</div>
              <div className="text-sm text-cyan-200">Online</div>
            </div>
          </div>

          {/* CTA Button */}
          <Button
            onClick={handleCopyIP}
            size="lg"
            className="bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-600 hover:to-blue-600 text-white font-bold text-lg px-8 py-6 rounded-full shadow-lg hover:shadow-xl transition-all mb-8"
          >
            <Zap className="mr-2 h-5 w-5" />
            {copied ? 'IP Disalin!' : 'Mulai Bermain'}
          </Button>

          {/* Server IP Display */}
          <div className="bg-blue-900/50 backdrop-blur-sm rounded-lg p-4 border border-cyan-500/30 inline-block mb-12">
            <p className="text-cyan-300 font-mono text-lg">{SERVER_CONFIG.serverIP}</p>
          </div>
        </div>

        {/* Wave Animation */}
        <div className="absolute bottom-0 left-0 right-0 z-20">
          <WaveAnimation />
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-4 bg-slate-900">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-12 text-cyan-300">Fitur Server</h2>

          <div className="grid md:grid-cols-3 gap-6">
            {/* Feature 1 */}
            <Card className="bg-blue-900/50 border-cyan-500/30 hover:border-cyan-500/60 transition-all">
              <CardHeader>
                <Crown className="h-8 w-8 text-cyan-400 mb-2" />
                <CardTitle className="text-cyan-300">Rank System</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-cyan-200">
                  Tingkatkan rank Anda dan dapatkan keuntungan eksklusif
                </p>
              </CardContent>
            </Card>

            {/* Feature 2 */}
            <Card className="bg-blue-900/50 border-cyan-500/30 hover:border-cyan-500/60 transition-all">
              <CardHeader>
                <Users className="h-8 w-8 text-cyan-400 mb-2" />
                <CardTitle className="text-cyan-300">Komunitas Aktif</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-cyan-200">
                  Bergabung dengan ribuan pemain di seluruh dunia
                </p>
              </CardContent>
            </Card>

            {/* Feature 3 */}
            <Card className="bg-blue-900/50 border-cyan-500/30 hover:border-cyan-500/60 transition-all">
              <CardHeader>
                <Zap className="h-8 w-8 text-cyan-400 mb-2" />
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

      {/* Call to Action Section */}
      <section className="py-20 px-4 bg-gradient-to-r from-blue-900 to-slate-900">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6 text-cyan-300">
            Siap Bergabung?
          </h2>
          <p className="text-cyan-200 text-lg mb-8">
            Klik tombol di bawah untuk menyalin IP server dan mulai petualangan Anda sekarang!
          </p>
          <Button
            onClick={handleCopyIP}
            size="lg"
            className="bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-600 hover:to-blue-600 text-white font-bold text-lg px-8 py-6 rounded-full"
          >
            <Copy className="mr-2 h-5 w-5" />
            Salin IP & Bermain
          </Button>
        </div>
      </section>
    </div>
  );
}
