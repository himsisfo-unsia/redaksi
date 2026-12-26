import { PageShell, formatPageTitle } from '@himsisfo/ui'
import { email, instagram } from '../lib/links'
import startup from '../lib/startup.js?raw'
export default function MainLayout({
  site,
  title,
  description,
  children,
  scripts = [],
  noIndex = false,
  share,
}) {
  const { asset, canonical, ogImage } = site
  const pageTitle = formatPageTitle(title)
  const resolvedCanonical = share?.url || canonical
  const resolvedImage = share?.imageUrl || ogImage
  const resolvedAlt = share?.imageAlt || 'Redaksi HIMSISFO UNSIA'
  const resolvedType = share ? 'article' : 'website'
  return (
    <html lang="id">
      <head>
        <meta charSet="UTF-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <title>{pageTitle}</title>
        {description && <meta name="description" content={description} />}
        {!noIndex && resolvedCanonical && (
          <>
            <link rel="canonical" href={resolvedCanonical} />
            <meta property="og:type" content={resolvedType} />
            <meta property="og:site_name" content="Redaksi HIMSISFO UNSIA" />
            <meta property="og:locale" content="id_ID" />
            <meta property="og:title" content={share ? title : pageTitle} />
            {description && <meta property="og:description" content={description} />}
            <meta property="og:url" content={resolvedCanonical} />
            {resolvedImage && (
              <>
                <meta property="og:image" content={resolvedImage} />
                <meta property="og:image:width" content="1200" />
                <meta property="og:image:height" content="630" />
                <meta property="og:image:alt" content={resolvedAlt} />
              </>
            )}
            <meta name="twitter:card" content="summary_large_image" />
          </>
        )}
        {noIndex && <meta name="robots" content="noindex, nosnippet" />}
        <meta name="theme-color" content="#0B1F3A" />
        <link rel="icon" href={asset('img/favicon.ico')} sizes="any" />
        <link rel="icon" href={asset('img/favicon-16x16.png')} sizes="16x16" type="image/png" />
        <link rel="icon" href={asset('img/favicon-32x32.png')} sizes="32x32" type="image/png" />
        <link rel="apple-touch-icon" href={asset('img/apple-touch-icon.png')} sizes="180x180" />
        <link rel="stylesheet" href={asset('css/app.css')} />
        <script>{startup}</script>
      </head>
      <body>
        <PageShell site={site} contacts={{ email, instagram }}>
          {children}
        </PageShell>
        {['app', ...scripts].map((name) => (
          <script key={name} src={asset('js/' + name + '.js')} defer />
        ))}
      </body>
    </html>
  )
}
