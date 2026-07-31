// Konfigurasi server Minecraft
export const SERVER_CONFIG = {
  // Server Info
  serverName: 'Narwhall MC',
  serverIP: 'play.narwhall.mc',
  serverVersion: '1.20.4',
  serverMembers: '500+',
  serverStatus: '24/7',

  // Contact Info
  whatsappNumber: '62812345678', // Ganti dengan nomor WhatsApp Anda
  discordInvite: 'https://discord.gg/narwhall', // Ganti dengan invite Discord Anda

  // Server Description
  serverDescription: 'Jelajahi dunia laut yang penuh petualangan dan keajaiban',
};

export const updateServerConfig = (config: Partial<typeof SERVER_CONFIG>) => {
  Object.assign(SERVER_CONFIG, config);
};
