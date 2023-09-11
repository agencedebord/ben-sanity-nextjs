import AlertBanner from 'components/AlertBanner'
// eslint-disable-next-line @next/next/no-document-import-in-page
import { Head } from 'next/document'

export default function BlogLayout({
  preview,
  loading,
  children,
}: {
  preview: boolean
  loading?: boolean
  children: React.ReactNode
}) {
  return (
    <>
      <div className="min-h-screen">
        <AlertBanner preview={preview} loading={loading} />
        <main>{children}</main>
      </div>
    </>
  )
}
