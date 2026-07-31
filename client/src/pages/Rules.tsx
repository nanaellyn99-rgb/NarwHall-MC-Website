import React from 'react';
import { Navbar } from '@/components/Navbar';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { AlertCircle, CheckCircle2 } from 'lucide-react';

export default function Rules() {
  const rules = [
    {
      category: 'Perilaku Umum',
      items: [
        'Hormati semua pemain dan admin',
        'Jangan melakukan harassment atau bullying',
        'Jangan spam chat atau command',
        'Gunakan bahasa yang sopan dan ramah',
      ],
    },
    {
      category: 'Gameplay',
      items: [
        'Jangan menggunakan cheat atau mod yang tidak diizinkan',
        'Jangan melakukan griefing atau merusak bangunan orang lain',
        'Jangan steal item dari pemain lain tanpa izin',
        'Jangan membuat farm yang berlebihan (lag)',
      ],
    },
    {
      category: 'Ekonomi & Trading',
      items: [
        'Jangan melakukan scam atau penipuan',
        'Jangan membuat harga item yang tidak masuk akal',
        'Jangan melakukan money laundering',
        'Laporkan bug atau exploit ke admin',
      ],
    },
    {
      category: 'Bangunan & Konstruksi',
      items: [
        'Jangan membangun di area spawn tanpa izin',
        'Jangan membuat bangunan yang mengganggu view',
        'Jangan membangun terlalu dekat dengan pemain lain',
        'Gunakan material yang sesuai dengan tema area',
      ],
    },
  ];

  const punishments = [
    { level: 'Warning', description: 'Peringatan pertama untuk pelanggaran minor' },
    { level: 'Mute', description: 'Tidak bisa chat untuk waktu tertentu' },
    { level: 'Temporary Ban', description: 'Banned sementara (1-7 hari)' },
    { level: 'Permanent Ban', description: 'Banned permanen untuk pelanggaran serius' },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-900 via-blue-900 to-slate-900">
      <Navbar />

      <div className="max-w-4xl mx-auto px-4 py-12">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold mb-4 text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 via-blue-300 to-cyan-300">
            Aturan Server
          </h1>
          <p className="text-cyan-200 text-lg">
            Baca dengan seksama dan patuhi semua aturan untuk pengalaman bermain yang menyenangkan
          </p>
        </div>

        <div className="space-y-6">
          {/* Rules */}
          {rules.map((section, idx) => (
            <Card key={idx} className="bg-blue-900/50 border-cyan-500/30">
              <CardHeader>
                <CardTitle className="text-cyan-300 text-xl flex items-center gap-2">
                  <CheckCircle2 className="h-5 w-5" />
                  {section.category}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2">
                  {section.items.map((item, itemIdx) => (
                    <li key={itemIdx} className="flex items-start gap-3 text-cyan-200">
                      <span className="text-cyan-400 font-bold mt-1">•</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          ))}

          {/* Punishments */}
          <Card className="bg-blue-900/50 border-cyan-500/30">
            <CardHeader>
              <CardTitle className="text-cyan-300 text-xl flex items-center gap-2">
                <AlertCircle className="h-5 w-5" />
                Sistem Hukuman
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-2 gap-4">
                {punishments.map((punishment, idx) => (
                  <div
                    key={idx}
                    className="bg-blue-900/50 rounded-lg p-4 border border-cyan-500/20"
                  >
                    <h3 className="font-semibold text-cyan-300 mb-1">{punishment.level}</h3>
                    <p className="text-sm text-cyan-200">{punishment.description}</p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Important Notice */}
          <Card className="bg-red-900/30 border-red-500/50">
            <CardHeader>
              <CardTitle className="text-red-300 text-lg">⚠️ Perhatian Penting</CardTitle>
            </CardHeader>
            <CardContent className="text-red-200 space-y-2">
              <p>
                Admin memiliki hak untuk memberikan hukuman berdasarkan penilaian mereka terhadap pelanggaran aturan.
              </p>
              <p>
                Jika Anda merasa hukuman tidak adil, silakan hubungi admin melalui Discord atau WhatsApp dengan bukti yang jelas.
              </p>
              <p>
                Pelanggaran aturan yang serius dapat mengakibatkan permanent ban tanpa peringatan.
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
