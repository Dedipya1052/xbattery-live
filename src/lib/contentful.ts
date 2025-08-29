import { createClient } from 'contentful';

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

export const getBlogPosts = async (): Promise<BlogPost[]> => {
  try {
    const response = await client.getEntries({
      content_type: 'blogPost',
      order: ['-fields.publishDate'],
      limit: 10,
    });

    return (response.items as any[]).map((item: any) => {
      const f = item.fields || {};
      const img = f.featuredImage?.fields || {};
      const file = img.file || {};
      return {
        title: f.title || '',
        slug: f.slug || '',
        excerpt: f.excerpt || '',
        content: f.content || '',
        featuredImage: {
          url: file.url ? `https:${file.url}` : '',
          alt: img.title || f.title || '',
        },
        publishDate: f.publishDate || '',
        tags: f.tags || [],
        author: f.author || '',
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

    const f: any = (response.items[0] as any).fields || {};
    const img = f.featuredImage?.fields || {};
    const file = img.file || {};

    return {
      title: f.title || '',
      slug: f.slug || '',
      excerpt: f.excerpt || '',
      content: f.content || '',
      featuredImage: {
        url: file.url ? `https:${file.url}` : '',
        alt: img.title || f.title || '',
      },
      publishDate: f.publishDate || '',
      tags: f.tags || [],
      author: f.author || '',
    } as BlogPost;
  } catch (error) {
    console.error('Error fetching blog post:', error);
    return null;
  }
};

export default client;
