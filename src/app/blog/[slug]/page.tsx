"use client";
import { useState, useEffect } from "react";
import { useParams } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import type { BlogPost } from "@/lib/contentful";
import { getBlogPostBySlug } from "@/lib/contentful";
import styles from "../../page.module.css";

function Navbar() {
  return (
    <nav className={styles.heroHeader} style={{ position: 'fixed', top: 0, left: 0, right: 0, zIndex: 1000, background: 'rgba(0,0,0,0.9)', backdropFilter: 'blur(10px)' }}>
      <div className={styles.heroLogo}>
        <Link href="/">
          <img src="/logo1.webp" alt="Xbattery Logo" width={140} height={40} />
        </Link>
      </div>
      <div className={styles.heroNav}>
        <Link href="/#energy-storage" className={styles.heroNavLink}>Energy Storage</Link>
        <Link href="/bharat-bms" className={styles.heroNavLink}>BharatBMS</Link>
        <Link href="/about" className={styles.heroNavLink}>About</Link>
        <Link href="/blog" className={styles.heroNavLink}>Blog</Link>
        <Link href="/whitepapers" className={styles.heroNavLink}>Whitepapers</Link>
      </div>
      <a className={styles.customerPortalBtn} href="/customer-portal">Customer Portal</a>
    </nav>
  );
}

function Footer() {
  return (
    <footer className={styles.footerSection}>
      <div className={styles.footerContent}>
        <div className={styles.footerSocials}>
          <a href="#" className={styles.footerSocialIcon} aria-label="Email"><span>📧</span></a>
          <a href="#" className={styles.footerSocialIcon} aria-label="X"><span>✖️</span></a>
          <a href="#" className={styles.footerSocialIcon} aria-label="LinkedIn"><span>🔗</span></a>
        </div>
        <div className={styles.footerColumns}>
          <div className={styles.footerCol}>
            <div className={styles.footerLogoWrap}>
              <img src="/logo1.webp" alt="Xbattery Logo" className={styles.footerLogo} />
            </div>
            <p className={styles.footerDesc}>
              Xbattery™ is building lithium battery packs in India, including electronics and software, to help businesses, EVs and grids store energy affordably and access it on demand.
            </p>
          </div>
          <div className={styles.footerCol}>
            <h4 className={styles.footerColTitle}>Products</h4>
            <ul className={styles.footerLinks}>
              <li><Link href="/">Xbattery 5kWh</Link></li>
              <li><Link href="/bharat-bms">BharatBMS</Link></li>
            </ul>
          </div>
          <div className={styles.footerCol}>
            <h4 className={styles.footerColTitle}>Resources</h4>
            <ul className={styles.footerLinks}>
              <li><Link href="/blog">Blog</Link></li>
              <li><Link href="/whitepapers">Whitepapers</Link></li>
              <li><a href="#">Learn</a></li>
              <li><a href="#">API</a></li>
            </ul>
          </div>
          <div className={styles.footerCol}>
            <h4 className={styles.footerColTitle}>Company</h4>
            <ul className={styles.footerLinks}>
              <li><Link href="/about">About</Link></li>
              <li><a href="#">Careers</a></li>
              <li><a href="#">Contact</a></li>
              <li><a href="#">Media</a></li>
              <li><a href="#">Support</a></li>
            </ul>
          </div>
        </div>
      </div>
      <div className={styles.footerBottom}>
        <span>© 2025 Xbattery Energy Private Limited. All rights reserved. <a href="#">Terms and Privacy</a>.</span>
      </div>
    </footer>
  );
}

export default function BlogPost() {
  const params = useParams();
  const slug = params.slug as string;
  
  const [post, setPost] = useState<BlogPost | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchBlogPost = async () => {
      try {
        setLoading(true);
        const blogPost = await getBlogPostBySlug(slug);
        if (blogPost) {
          setPost(blogPost);
        } else {
          setError('Blog post not found');
        }
      } catch (err) {
        setError('Failed to load blog post');
        console.error('Error fetching blog post:', err);
      } finally {
        setLoading(false);
      }
    };

    if (slug) {
      fetchBlogPost();
    }
  }, [slug]);

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

  if (loading) {
    return (
      <>
        <Navbar />
        <div style={{ paddingTop: '100px' }}>
          <div className={styles.loadingContainer}>
            <div className={styles.loadingSpinner}></div>
            <p>Loading blog post...</p>
          </div>
        </div>
      </>
    );
  }

  if (error || !post) {
    return (
      <>
        <Navbar />
        <div style={{ paddingTop: '100px' }}>
          <div className={styles.errorContainer}>
            <h1>Blog Post Not Found</h1>
            <p className={styles.errorMessage}>
              {error || 'The blog post you are looking for does not exist.'}
            </p>
            <Link href="/blog" className={styles.retryButton}>
              Back to Blog
            </Link>
          </div>
        </div>
      </>
    );
  }

  return (
    <>
      <Navbar />
      <div style={{ paddingTop: '100px' }}>
        {/* Blog Post Header */}
        <section className={styles.blogPostHeader}>
          <div className={styles.blogPostContainer}>
            <div className={styles.blogPostMeta}>
              <Link href="/blog" className={styles.backToBlog}>
                ← Back to Blog
              </Link>
              <div className={styles.blogPostDate}>
                {formatDate(post.publishDate)}
              </div>
              {post.tags.length > 0 && (
                <div className={styles.blogPostTags}>
                  {post.tags.map((tag, index) => (
                    <span key={index} className={styles.blogPostTag}>
                      {tag}
                    </span>
                  ))}
                </div>
              )}
            </div>
            
            <h1 className={styles.blogPostTitle}>{post.title}</h1>
            <p className={styles.blogPostExcerpt}>{post.excerpt}</p>
            
            <div className={styles.blogPostAuthor}>
              <span>By {post.author}</span>
            </div>
          </div>
        </section>

        {/* Featured Image */}
        {post.featuredImage && (
          <section className={styles.blogPostImage}>
            <div className={styles.blogPostImageContainer}>
              <Image
                src={post.featuredImage.url}
                alt={post.featuredImage.alt}
                width={1200}
                height={600}
                className={styles.blogPostFeaturedImage}
              />
            </div>
          </section>
        )}

        {/* Blog Post Content */}
        <section className={styles.blogPostContent}>
          <div className={styles.blogPostContainer}>
            <div 
              className={styles.blogPostBody}
              dangerouslySetInnerHTML={{ __html: post.content }}
            />
          </div>
        </section>

        {/* Related Posts Section */}
        <section className={styles.relatedPostsSection}>
          <div className={styles.blogPostContainer}>
            <h2 className={styles.relatedPostsTitle}>Related Articles</h2>
            <p className={styles.relatedPostsSubtitle}>
              Explore more insights about energy storage and battery technology
            </p>
            <Link href="/blog" className={styles.viewAllPostsBtn}>
              View All Posts →
            </Link>
          </div>
        </section>
      </div>
      <Footer />
    </>
  );
}
