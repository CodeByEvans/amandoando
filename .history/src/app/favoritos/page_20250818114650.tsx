import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import { FavoritesContent } from "@/components/favorites-content"

export default function FavoritesPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-purple-50 to-blue-50">
      <SiteHeader />
      <FavoritesContent />
      <SiteFooter />
    </div>
  )
}
