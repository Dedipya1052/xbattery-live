import { createClient, type Asset } from 'contentful';

const space = process.env.CONTENTFUL_SPACE_ID || process.env.NEXT_PUBLIC_CONTENTFUL_SPACE_ID || '';
const accessToken = process.env.CONTENTFUL_ACCESS_TOKEN || process.env.NEXT_PUBLIC_CONTENTFUL_ACCESS_TOKEN || '';

const client = createClient({
  space,
  accessToken,
});

export interface BlogPost {
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  featuredImage: {
    url: string;
    alt: string;
  };
  publishDate: string;
  tags: string[];
  author: string;
}

type UnknownEntry = { fields: Record<string, unknown> };

export const getBlogPosts = async (): Promise<BlogPost[]> => {
  try {
    const response = await client.getEntries({
      content_type: 'blogPost',
      order: ['-fields.publishDate'],
 
      limit: 10,
    });

    const items = (response.items as unknown as UnknownEntry[]) || [];
    return items.map((item) => {
      const f = item.fields;
      const asset = f.featuredImage as Asset | undefined;
      const imgFields = asset?.fields as Asset['fields'] | undefined;
      const file = (imgFields?.file as { url?: string } | undefined);
      return {
        title: String(f.title ?? ''),
        slug: String(f.slug ?? ''),
        excerpt: String(f.excerpt ?? ''),
        content: String(f.content ?? ''),
        featuredImage: {
          url: file?.url ? `https:${file.url}` : '',
          alt: String(imgFields?.title ?? f.title ?? ''),
        },
        publishDate: String(f.publishDate ?? ''),
        tags: (Array.isArray(f.tags) ? (f.tags as unknown[]) : []).map(v => String(v)),
        author: String(f.author ?? ''),
      } as BlogPost;
    });
  } catch (error) {
    console.error('Error fetching blog posts:', error);
    return [];
  }
};

export const getBlogPostBySlug = async (slug: string): Promise<BlogPost | null> => {
  try {
    const response = await client.getEntries({
      content_type: 'blogPost',
      'fields.slug': slug,
      limit: 1,
    });

    if (!response.items || response.items.length === 0) {
      return null;
    }

    const first = response.items[0] as unknown as UnknownEntry;
    const f = first.fields;
    const asset = f.featuredImage as Asset | undefined;
    const imgFields = asset?.fields as Asset['fields'] | undefined;
    const file = imgFields?.file as { url?: string } | undefined;

    return {
      title: String(f.title ?? ''),
      slug: String(f.slug ?? ''),
      excerpt: String(f.excerpt ?? ''),
      content: String(f.content ?? ''),
      featuredImage: {
        url: file?.url ? `https:${file.url}` : '',
        alt: String(imgFields?.title ?? f.title ?? ''),
      },
      publishDate: String(f.publishDate ?? ''),
      tags: (Array.isArray(f.tags) ? (f.tags as unknown[]) : []).map(v => String(v)),
      author: String(f.author ?? ''),
    } as BlogPost;
  } catch (error) {
    console.error('Error fetching blog post:', error);
    return null;
  }
};

export default client;
