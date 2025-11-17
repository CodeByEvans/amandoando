"use client";

import type React from "react";

import { useAuth } from "@/src/contexts/auth-context";
import { useRouter, usePathname } from "next/navigation";
import { useEffect } from "react";
import { Button } from "@/src/components/ui/button";
import { Card } from "@/src/components/ui/card";
import {
  Package,
  Plus,
  Settings,
  LogOut,
  Home,
  BarChart3,
  Users,
  ShoppingBag,
} from "lucide-react";
import Link from "next/link";
import Image from "next/image";

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { isAuthenticated, logout, isLoading } = useAuth();
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    if (!isLoading && !isAuthenticated && pathname !== "/admin/login") {
      router.push("/admin/login");
    }
  }, [isAuthenticated, isLoading, router, pathname]);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-pink-50 via-purple-50 to-blue-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-pink-500 mx-auto mb-4"></div>
          <p className="text-gray-600">Cargando...</p>
        </div>
      </div>
    );
  }

  // Show login page without layout
  if (pathname === "/admin/login") {
    return <>{children}</>;
  }

  if (!isAuthenticated) {
    return null;
  }

  const handleLogout = () => {
    logout();
    router.push("/admin/login");
  };

  const navigationItems = [
    {
      name: "Dashboard",
      href: "/admin/dashboard",
      icon: Home,
    },
    {
      name: "Productos",
      href: "/admin/productos",
      icon: Package,
    },
    {
      name: "Nuevo Producto",
      href: "/admin/productos/nuevo",
      icon: Plus,
    },
    {
      name: "Pedidos",
      href: "/admin/pedidos",
      icon: ShoppingBag,
    },
    {
      name: "Estadísticas",
      href: "/admin/estadisticas",
      icon: BarChart3,
    },
    {
      name: "Usuarios",
      href: "/admin/usuarios",
      icon: Users,
    },
    {
      name: "Configuración",
      href: "/admin/configuracion",
      icon: Settings,
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-purple-50 to-blue-50">
      <div className="flex">
        {/* Sidebar */}
        <aside className="w-64 min-h-screen bg-white shadow-lg border-r relative">
          <div className="p-6 border-b">
            <div className="flex items-center gap-3">
              <Image
                src="/images/logo.jpg"
                alt="Amando Logo"
                width={40}
                height={20}
                className="object-contain"
              />
              <div>
                <h2 className="font-bold text-lg bg-gradient-to-r from-pink-500 to-blue-500 bg-clip-text text-transparent">
                  AmandoAndo
                </h2>
                <p className="text-xs text-gray-500">Panel Admin</p>
              </div>
            </div>
          </div>

          <nav className="p-4">
            <ul className="space-y-2">
              {navigationItems.map((item) => {
                const isActive = pathname === item.href;
                return (
                  <li key={item.name}>
                    <Link
                      href={item.href}
                      className={`flex items-center gap-3 px-3 py-2 rounded-lg transition-colors ${
                        isActive
                          ? "bg-gradient-to-r from-pink-100 to-blue-100 text-pink-600 border border-pink-200"
                          : "text-gray-600 hover:bg-gray-100"
                      }`}
                    >
                      <item.icon className="h-5 w-5" />
                      {item.name}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="absolute bottom-4 left-4 right-4">
            <Card className="p-4">
              <Button
                onClick={handleLogout}
                variant="outline"
                size="sm"
                className="w-full flex items-center gap-2 bg-transparent hover:bg-red-50 hover:text-red-600 hover:border-red-200"
              >
                <LogOut className="h-4 w-4" />
                Cerrar Sesión
              </Button>
            </Card>
          </div>
        </aside>

        {/* Main Content */}
        <main className="flex-1">
          <header className="bg-white shadow-sm border-b">
            <div className="px-6 py-4">
              <div className="flex justify-between items-center">
                <div>
                  <h1 className="text-2xl font-bold text-gray-900">
                    {navigationItems.find((item) => item.href === pathname)
                      ?.name || "Dashboard"}
                  </h1>
                  <p className="text-gray-600 text-sm">
                    Gestiona tu tienda de papelería cristiana
                  </p>
                </div>
                <div className="flex items-center gap-4">
                  <Link href="/" target="_blank">
                    <Button variant="outline" size="sm">
                      Ver Tienda
                    </Button>
                  </Link>
                </div>
              </div>
            </div>
          </header>

          <div className="p-6">{children}</div>
        </main>
      </div>
    </div>
  );
}
