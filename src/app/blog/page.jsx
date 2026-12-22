import BlogListView from '../../components/blog/BlogListView'

export const metadata = {
  title: 'Tech Guides & Hardware Blog | Prestige Computers',
  description:
    'Read verified buying guides, gaming laptop benchmarks and custom PC assembly tips from Prestige Computers experts.',
  alternates: {
    canonical: '/blog',
  },
}

export default function BlogPage() {
  return <BlogListView />
}
