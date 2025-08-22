import type { Metadata } from 'next'
import { Poppins } from 'next/font/google'
import './globals.css'

const poppins = Poppins({
    subsets: ['latin'],
    weight: ['300', '400', '600', '700']
})

export const metadata: Metadata = {
    title: 'Bee Cafe - Premium Coffee Shop',
    description: 'Where every cup tells a story of passion, quality, and exceptional taste',
}

export default function RootLayout({
    children,
}: {
    children: React.ReactNode
}) {
    return (
        <html lang="en">
            <head>
                <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0/css/all.min.css" />
            </head>
            <body className={poppins.className}>{children}</body>
        </html>
    )
}