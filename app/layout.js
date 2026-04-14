export const metadata = {
  title: 'Pirav Coffee Studio',
  description: 'Specialty coffee studio in Mangalore',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
