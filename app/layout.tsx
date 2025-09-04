import './globals.css'
import { Providers } from './providers'

export const metadata = {
  title: 'ChronoFilter - Curate Your Twitter Feed',
  description: 'Cut through the noise and focus on relevant content using advanced AI filtering',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className="bg-background text-text-primary">
        <Providers>{children}</Providers>
      </body>
    </html>
  )
}
