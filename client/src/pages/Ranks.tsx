import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Navbar } from '@/components/Navbar';
import { trpc } from '@/lib/trpc';
import { MessageCircle, Send } from 'lucide-react';
import { Skeleton } from '@/components/ui/skeleton';
import { SERVER_CONFIG } from '@shared/config';

export default function Ranks() {
  const { data: ranks, isLoading } = trpc.ranks.list.useQuery();

  const handleWhatsApp = (rankName: string) => {
    const message = `Halo, saya ingin membeli rank ${rankName}`;
    const url = `https://wa.me/${SERVER_CONFIG.whatsappNumber}?text=${encodeURIComponent(message)}`;
    window.open(url, '_blank');
  };

  const handleDiscord = (rankName: string) => {
    window.open(SERVER_CONFIG.discordInvite, '_blank');
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-900 via-blue-900 to-slate-900">
      <Navbar />

      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold mb-4 text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 via-blue-300 to-cyan-300">
            Pilih Rank Anda
          </h1>
          <p className="text-cyan-200 text-lg">
            Tingkatkan pengalaman bermain dengan berbagai keuntungan eksklusif
          </p>
        </div>

        {isLoading ? (
          <div className="grid md:grid-cols-3 gap-6">
            {[1, 2, 3].map((i) => (
              <Card key={i} className="bg-blue-900/50 border-cyan-500/30">
                <CardHeader>
                  <Skeleton className="h-8 w-32 mb-2" />
                  <Skeleton className="h-4 w-48" />
                </CardHeader>
                <CardContent>
                  <Skeleton className="h-24 w-full mb-4" />
                  <Skeleton className="h-10 w-full" />
                </CardContent>
              </Card>
            ))}
          </div>
        ) : ranks && ranks.length > 0 ? (
          <div className="grid md:grid-cols-3 gap-6">
            {ranks.map((rank) => (
              <Card
                key={rank.id}
                className="bg-blue-900/50 border-cyan-500/30 hover:border-cyan-500/60 transition-all hover:shadow-lg hover:shadow-cyan-500/20 group"
              >
                <CardHeader>
                  {rank.icon && (
                    <img
                      src={rank.icon}
                      alt={rank.name}
                      className="h-12 w-12 mb-2 group-hover:scale-110 transition-transform"
                    />
                  )}
                  <CardTitle className="text-cyan-300 text-2xl">{rank.name}</CardTitle>
                  <CardDescription className="text-cyan-200">
                    {rank.description}
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  {rank.features && (
                    <div className="bg-blue-900/50 rounded-lg p-3 border border-cyan-500/20">
                      <p className="text-sm text-cyan-200 whitespace-pre-wrap">
                        {rank.features}
                      </p>
                    </div>
                  )}

                  <div className="text-2xl font-bold text-cyan-300">
                    Rp {rank.price.toLocaleString('id-ID')}
                  </div>

                  <div className="flex gap-2">
                    <Button
                      onClick={() => handleWhatsApp(rank.name)}
                      className="flex-1 bg-green-600 hover:bg-green-700 text-white"
                    >
                      <MessageCircle className="h-4 w-4 mr-2" />
                      WhatsApp
                    </Button>
                    <Button
                      onClick={() => handleDiscord(rank.name)}
                      className="flex-1 bg-indigo-600 hover:bg-indigo-700 text-white"
                    >
                      <Send className="h-4 w-4 mr-2" />
                      Discord
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <p className="text-cyan-200 text-lg">Belum ada rank yang tersedia</p>
          </div>
        )}
      </div>
    </div>
  );
}
