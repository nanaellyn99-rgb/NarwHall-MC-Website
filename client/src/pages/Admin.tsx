import React, { useState } from 'react';
import { useAdminAuth } from '@/hooks/useAdminAuth';
import { Navbar } from '@/components/Navbar';
import { PageBackground } from '@/components/PageBackground';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { trpc } from '@/lib/trpc';
import { toast } from 'sonner';
import { Loader2, Plus, Trash2 } from 'lucide-react';
import { TRPCError } from '@trpc/server';

function AdminLoginForm() {
  const { login, loginError, loginPending } = useAdminAuth();
  const [password, setPassword] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await login(password);
    } catch {
      // error tersedia lewat loginError
    }
  };

  return (
    <div className="relative min-h-screen bg-slate-900">
      <PageBackground />
      <div className="relative z-10">
      <Navbar />
      <div className="max-w-md mx-auto px-4 py-20">
        <Card className="bg-blue-900/40 border-cyan-500/30 backdrop-blur-sm shadow-xl shadow-cyan-500/10">
          <CardHeader>
            <CardTitle className="text-cyan-300 text-2xl text-center">Admin Login</CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <Label htmlFor="password" className="text-cyan-200 mb-2 block">
                  Password Admin
                </Label>
                <Input
                  id="password"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Masukkan password"
                  className="bg-slate-900/60 border-cyan-500/30 text-cyan-100"
                  autoFocus
                />
              </div>
              {loginError && (
                <p className="text-red-400 text-sm text-center">{loginError}</p>
              )}
              <Button
                type="submit"
                disabled={loginPending || !password}
                className="w-full bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-600 hover:to-blue-600 text-white font-semibold"
              >
                {loginPending ? (
                  <Loader2 className="h-4 w-4 animate-spin mr-2" />
                ) : null}
                Masuk
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
      </div>
    </div>
  );
}

export default function Admin() {
  const { isAdmin, loading, logout } = useAdminAuth();
  const [activeTab, setActiveTab] = useState('ranks');

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-slate-900 via-blue-900 to-slate-900 flex items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-cyan-400" />
      </div>
    );
  }

  if (!isAdmin) {
    return <AdminLoginForm />;
  }

  return (
    <div className="relative min-h-screen bg-slate-900">
      <PageBackground />
      <div className="relative z-10">
      <Navbar />

      <div className="max-w-6xl mx-auto px-4 py-12">
        <div className="mb-8 flex items-center justify-between flex-wrap gap-4">
          <div>
            <h1 className="text-4xl font-bold text-cyan-300 mb-2">Admin Dashboard</h1>
            <p className="text-cyan-200">Kelola konten server Narwhall MC</p>
          </div>
          <Button
            onClick={() => logout()}
            variant="outline"
            className="border-cyan-500/30 text-cyan-200 hover:bg-cyan-500/10"
          >
            Logout
          </Button>
        </div>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full grid-cols-4 bg-blue-900/50 border border-cyan-500/30">
            <TabsTrigger value="ranks" className="text-cyan-200 data-[state=active]:text-cyan-300">
              Ranks
            </TabsTrigger>
            <TabsTrigger value="gallery" className="text-cyan-200 data-[state=active]:text-cyan-300">
              Galeri
            </TabsTrigger>
            <TabsTrigger value="categories" className="text-cyan-200 data-[state=active]:text-cyan-300">
              Kategori
            </TabsTrigger>
            <TabsTrigger value="topup" className="text-cyan-200 data-[state=active]:text-cyan-300">
              Top Up
            </TabsTrigger>
          </TabsList>

          {/* Ranks Tab */}
          <TabsContent value="ranks" className="mt-6">
            <RanksManagement />
          </TabsContent>

          {/* Gallery Tab */}
          <TabsContent value="gallery" className="mt-6">
            <GalleryManagement />
          </TabsContent>

          {/* Categories Tab */}
          <TabsContent value="categories" className="mt-6">
            <GalleryCategoriesManagement />
          </TabsContent>

          {/* Top Up Tab */}
          <TabsContent value="topup" className="mt-6">
            <TopUpManagement />
          </TabsContent>
        </Tabs>
      </div>
      </div>
    </div>
  );
}

// Ranks Management Component
function RanksManagement() {
  const { data: ranks, isLoading, refetch } = trpc.ranks.list.useQuery();
  const createMutation = trpc.ranks.create.useMutation();
  const deleteMutation = trpc.ranks.delete.useMutation();

  const [formData, setFormData] = useState({
    name: '',
    description: '',
    features: '',
    price: '',
    icon: '',
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await createMutation.mutateAsync({
        name: formData.name,
        description: formData.description,
        features: formData.features,
        price: parseInt(formData.price),
        icon: formData.icon,
      });
      toast.success('Rank berhasil ditambahkan');
      setFormData({ name: '', description: '', features: '', price: '', icon: '' });
      refetch();
    } catch (error) {
      toast.error('Gagal menambahkan rank');
    }
  };

  const handleDelete = async (id: number) => {
    if (!confirm('Apakah Anda yakin ingin menghapus rank ini?')) return;
    try {
      await deleteMutation.mutateAsync({ id });
      toast.success('Rank berhasil dihapus');
      refetch();
    } catch (error) {
      toast.error('Gagal menghapus rank');
    }
  };

  return (
    <div className="grid md:grid-cols-3 gap-6">
      {/* Form */}
      <Card className="bg-blue-900/50 border-cyan-500/30 md:col-span-1">
        <CardHeader>
          <CardTitle className="text-cyan-300">Tambah Rank</CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <Label className="text-cyan-200">Nama</Label>
              <Input
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="bg-blue-900/50 border-cyan-500/30 text-cyan-200"
                required
              />
            </div>
            <div>
              <Label className="text-cyan-200">Deskripsi</Label>
              <Input
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                className="bg-blue-900/50 border-cyan-500/30 text-cyan-200"
              />
            </div>
            <div>
              <Label className="text-cyan-200">Fitur (pisahkan dengan ,)</Label>
              <Textarea
                value={formData.features}
                onChange={(e) => setFormData({ ...formData, features: e.target.value })}
                className="bg-blue-900/50 border-cyan-500/30 text-cyan-200"
              />
            </div>
            <div>
              <Label className="text-cyan-200">Harga (Rp)</Label>
              <Input
                type="number"
                value={formData.price}
                onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                className="bg-blue-900/50 border-cyan-500/30 text-cyan-200"
                required
              />
            </div>
            <div>
              <Label className="text-cyan-200">Icon URL</Label>
              <Input
                value={formData.icon}
                onChange={(e) => setFormData({ ...formData, icon: e.target.value })}
                className="bg-blue-900/50 border-cyan-500/30 text-cyan-200"
              />
            </div>
            <Button
              type="submit"
              className="w-full bg-cyan-500 hover:bg-cyan-600 text-white"
              disabled={createMutation.isPending}
            >
              {createMutation.isPending ? (
                <Loader2 className="h-4 w-4 animate-spin mr-2" />
              ) : (
                <Plus className="h-4 w-4 mr-2" />
              )}
              Tambah Rank
            </Button>
          </form>
        </CardContent>
      </Card>

      {/* List */}
      <div className="md:col-span-2 space-y-4">
        {isLoading ? (
          <div className="text-center py-8">
            <Loader2 className="h-8 w-8 animate-spin text-cyan-400 mx-auto" />
          </div>
        ) : ranks && ranks.length > 0 ? (
          ranks.map((rank) => (
            <Card key={rank.id} className="bg-blue-900/50 border-cyan-500/30">
              <CardContent className="pt-6 flex justify-between items-start">
                <div className="flex-1">
                  <h3 className="text-cyan-300 font-bold">{rank.name}</h3>
                  <p className="text-cyan-200 text-sm">{rank.description}</p>
                  <p className="text-cyan-400 font-semibold mt-2">Rp {rank.price.toLocaleString('id-ID')}</p>
                </div>
                <Button
                  variant="destructive"
                  size="sm"
                  onClick={() => handleDelete(rank.id)}
                  disabled={deleteMutation.isPending}
                >
                  <Trash2 className="h-4 w-4" />
                </Button>
              </CardContent>
            </Card>
          ))
        ) : (
          <div className="text-center py-8 text-cyan-200">
            Belum ada rank
          </div>
        )}
      </div>
    </div>
  );
}

// Gallery Management Component
function GalleryManagement() {
  const { data: gallery, isLoading, refetch } = trpc.gallery.list.useQuery();
  const deleteMutation = trpc.gallery.delete.useMutation();

  const handleDelete = async (id: number) => {
    if (!confirm('Apakah Anda yakin ingin menghapus foto ini?')) return;
    try {
      await deleteMutation.mutateAsync({ id });
      toast.success('Foto berhasil dihapus');
      refetch();
    } catch (error) {
      toast.error('Gagal menghapus foto');
    }
  };

  return (
    <div className="space-y-4">
      <Card className="bg-blue-900/50 border-cyan-500/30 p-6">
        <p className="text-cyan-200 mb-4">
          Untuk menambahkan foto ke galeri, silakan upload melalui halaman admin yang lebih lengkap atau hubungi admin.
        </p>
      </Card>

      {isLoading ? (
        <div className="text-center py-8">
          <Loader2 className="h-8 w-8 animate-spin text-cyan-400 mx-auto" />
        </div>
      ) : gallery && gallery.length > 0 ? (
        <div className="grid md:grid-cols-4 gap-4">
          {gallery.map((item) => (
            <Card key={item.id} className="bg-blue-900/50 border-cyan-500/30 overflow-hidden">
              <img
                src={item.imageUrl}
                alt={item.memberName || 'Gallery'}
                className="w-full h-40 object-cover"
              />
              <CardContent className="pt-4 flex justify-between items-center">
                <span className="text-cyan-200 text-sm">{item.memberName}</span>
                <Button
                  variant="destructive"
                  size="sm"
                  onClick={() => handleDelete(item.id)}
                  disabled={deleteMutation.isPending}
                >
                  <Trash2 className="h-4 w-4" />
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      ) : (
        <div className="text-center py-8 text-cyan-200">
          Belum ada foto di galeri
        </div>
      )}
    </div>
  );
}

// Top Up Management Component
function TopUpManagement() {
  const { data: packages, isLoading, refetch } = trpc.topup.list.useQuery();
  const createMutation = trpc.topup.create.useMutation();
  const deleteMutation = trpc.topup.delete.useMutation();

  const [formData, setFormData] = useState({
    name: '',
    points: '',
    price: '',
    description: '',
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await createMutation.mutateAsync({
        name: formData.name,
        points: parseInt(formData.points),
        price: parseInt(formData.price),
        description: formData.description,
      });
      toast.success('Paket top up berhasil ditambahkan');
      setFormData({ name: '', points: '', price: '', description: '' });
      refetch();
    } catch (error) {
      toast.error('Gagal menambahkan paket');
    }
  };

  const handleDelete = async (id: number) => {
    if (!confirm('Apakah Anda yakin ingin menghapus paket ini?')) return;
    try {
      await deleteMutation.mutateAsync({ id });
      toast.success('Paket berhasil dihapus');
      refetch();
    } catch (error) {
      toast.error('Gagal menghapus paket');
    }
  };

  return (
    <div className="grid md:grid-cols-3 gap-6">
      {/* Form */}
      <Card className="bg-blue-900/50 border-cyan-500/30 md:col-span-1">
        <CardHeader>
          <CardTitle className="text-cyan-300">Tambah Paket</CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <Label className="text-cyan-200">Nama Paket</Label>
              <Input
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="bg-blue-900/50 border-cyan-500/30 text-cyan-200"
                required
              />
            </div>
            <div>
              <Label className="text-cyan-200">Jumlah Poin</Label>
              <Input
                type="number"
                value={formData.points}
                onChange={(e) => setFormData({ ...formData, points: e.target.value })}
                className="bg-blue-900/50 border-cyan-500/30 text-cyan-200"
                required
              />
            </div>
            <div>
              <Label className="text-cyan-200">Harga (Rp)</Label>
              <Input
                type="number"
                value={formData.price}
                onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                className="bg-blue-900/50 border-cyan-500/30 text-cyan-200"
                required
              />
            </div>
            <div>
              <Label className="text-cyan-200">Deskripsi</Label>
              <Input
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                className="bg-blue-900/50 border-cyan-500/30 text-cyan-200"
              />
            </div>
            <Button
              type="submit"
              className="w-full bg-cyan-500 hover:bg-cyan-600 text-white"
              disabled={createMutation.isPending}
            >
              {createMutation.isPending ? (
                <Loader2 className="h-4 w-4 animate-spin mr-2" />
              ) : (
                <Plus className="h-4 w-4 mr-2" />
              )}
              Tambah Paket
            </Button>
          </form>
        </CardContent>
      </Card>

      {/* List */}
      <div className="md:col-span-2 space-y-4">
        {isLoading ? (
          <div className="text-center py-8">
            <Loader2 className="h-8 w-8 animate-spin text-cyan-400 mx-auto" />
          </div>
        ) : packages && packages.length > 0 ? (
          packages.map((pkg) => (
            <Card key={pkg.id} className="bg-blue-900/50 border-cyan-500/30">
              <CardContent className="pt-6 flex justify-between items-start">
                <div className="flex-1">
                  <h3 className="text-cyan-300 font-bold">{pkg.name}</h3>
                  <p className="text-cyan-200 text-sm">{pkg.points} Points</p>
                  <p className="text-cyan-400 font-semibold mt-2">Rp {pkg.price.toLocaleString('id-ID')}</p>
                </div>
                <Button
                  variant="destructive"
                  size="sm"
                  onClick={() => handleDelete(pkg.id)}
                  disabled={deleteMutation.isPending}
                >
                  <Trash2 className="h-4 w-4" />
                </Button>
              </CardContent>
            </Card>
          ))
        ) : (
          <div className="text-center py-8 text-cyan-200">
            Belum ada paket top up
          </div>
        )}
      </div>
    </div>
  );
}

// Gallery Categories Management Component
function GalleryCategoriesManagement() {
  const { data: categories, isLoading, refetch } = trpc.gallery.listCategories.useQuery();
  const createMutation = trpc.gallery.createCategory.useMutation();

  const [formData, setFormData] = useState({
    name: '',
    description: '',
    icon: '',
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await createMutation.mutateAsync({
        name: formData.name,
        description: formData.description,
        icon: formData.icon,
      });
      toast.success('Kategori berhasil ditambahkan');
      setFormData({ name: '', description: '', icon: '' });
      refetch();
    } catch (error) {
      toast.error('Gagal menambahkan kategori');
    }
  };

  return (
    <div className="grid md:grid-cols-3 gap-6">
      {/* Form */}
      <Card className="bg-blue-900/50 border-cyan-500/30">
        <CardHeader>
          <CardTitle className="text-cyan-300 flex items-center gap-2">
            <Plus className="h-5 w-5" />
            Tambah Kategori
          </CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <Label className="text-cyan-200">Nama Kategori</Label>
              <Input
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                placeholder="Contoh: Event, Bangunan, PvP"
                className="bg-blue-900/50 border-cyan-500/30 text-cyan-200"
                required
              />
            </div>
            <div>
              <Label className="text-cyan-200">Deskripsi</Label>
              <Textarea
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                placeholder="Deskripsi kategori"
                className="bg-blue-900/50 border-cyan-500/30 text-cyan-200"
              />
            </div>
            <div>
              <Label className="text-cyan-200">Icon/Emoji</Label>
              <Input
                value={formData.icon}
                onChange={(e) => setFormData({ ...formData, icon: e.target.value })}
                placeholder="Contoh: 🎉 🏗️ ⚔️"
                className="bg-blue-900/50 border-cyan-500/30 text-cyan-200"
              />
            </div>
            <Button
              type="submit"
              className="w-full bg-cyan-500 hover:bg-cyan-600 text-white"
              disabled={createMutation.isPending}
            >
              {createMutation.isPending ? (
                <Loader2 className="h-4 w-4 animate-spin mr-2" />
              ) : (
                <Plus className="h-4 w-4 mr-2" />
              )}
              Tambah Kategori
            </Button>
          </form>
        </CardContent>
      </Card>

      {/* List */}
      <div className="md:col-span-2 space-y-4">
        {isLoading ? (
          <div className="text-center py-8">
            <Loader2 className="h-8 w-8 animate-spin text-cyan-400 mx-auto" />
          </div>
        ) : categories && categories.length > 0 ? (
          categories.map((category) => (
            <Card key={category.id} className="bg-blue-900/50 border-cyan-500/30">
              <CardContent className="pt-6">
                <div className="flex items-center gap-3">
                  {category.icon && <span className="text-2xl">{category.icon}</span>}
                  <div className="flex-1">
                    <h3 className="text-cyan-300 font-bold">{category.name}</h3>
                    {category.description && (
                      <p className="text-cyan-200 text-sm">{category.description}</p>
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))
        ) : (
          <div className="text-center py-8 text-cyan-200">
            Belum ada kategori
          </div>
        )}
      </div>
    </div>
  );
}
