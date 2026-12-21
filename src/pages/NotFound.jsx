import PagePlaceholder from '../components/PagePlaceholder.jsx'
import Seo from '../components/Seo.jsx'

    <Seo title="Page not found" description="This page could not be found." path="/404" noindex />

export default function NotFound() {
  return <PagePlaceholder title="Page Not Found" />
}