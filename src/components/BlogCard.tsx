import Image from 'next/image';
import Link from 'next/link';
import { BlogPost } from '@/lib/contentful';
import styles from '@/app/page.module.css';

interface BlogCardProps {
  post: BlogPost;
}

export default function BlogCard({ post }: BlogCardProps) {
  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
  };

  return (
    <Link 
      href={`/blog/${post.slug}`} 
      className={`${styles.blogCard} ${styles.hoverLift}`}
    >
      <div className={styles.blogCardImgContainer}>
        <Image
          src={post.featuredImage.url}
          alt={post.featuredImage.alt}
          width={400}
          height={250}
          className={styles.blogCardImg}
        />
      </div>
      <div className={styles.blogCardInfo}>
        <div className={styles.blogCardMeta}>
          <span className={styles.blogCardDate}>
            {formatDate(post.publishDate)}
          </span>
          {post.tags.length > 0 && (
            <span className={styles.blogCardTag}>
              {post.tags[0]}
            </span>
          )}
        </div>
        <h3 className={styles.blogCardTitle}>{post.title}</h3>
        <p className={styles.blogCardDesc}>
          {post.excerpt.length > 120 
            ? `${post.excerpt.substring(0, 120)}...` 
            : post.excerpt
          }
        </p>
        <span className={styles.blogCardReadMore}>Read More →</span>
      </div>
    </Link>
  );
}
