import { Helmet } from 'react-helmet-async'

const SITE_URL = 'https://bee-ai-website.vercel.app'
const DEFAULT_IMAGE = `${SITE_URL}/og-image.png`

export default function Seo({ title, description, path = '/', noindex = false }) {
  const url = `${SITE_URL}${path}`
  const fullTitle = title
    ? `${title} | BEE AI Automation Agency`
    : 'BEE AI Automation Agency | Automate Smarter. Grow Faster.'

  return (
    <Helmet>
      <title>{fullTitle}</title>
      <meta name="description" content={description} />
      {noindex ? (
        <meta name="robots" content="noindex" />
      ) : (
        <link rel="canonical" href={url} />
      )}

      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={url} />
      <meta property="og:image" content={DEFAULT_IMAGE} />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={DEFAULT_IMAGE} />
    </Helmet>
  )
}