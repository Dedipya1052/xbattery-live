"use client";
import { useState, useEffect } from "react";
import { BlogPost, getBlogPosts } from "@/lib/contentful";
import BlogCard from "@/components/BlogCard";
import styles from "../page.module.css";
import Link from "next/link";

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

export default function Blog() {
  const [blogPosts, setBlogPosts] = useState<BlogPost[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchBlogPosts = async () => {
      try {
        setLoading(true);
        const posts = await getBlogPosts();
        setBlogPosts(posts);
      } catch (err) {
        setError('Failed to load blog posts');
        console.error('Error fetching blog posts:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchBlogPosts();
  }, []);

  return (
    <>
      <Navbar />
      <div style={{ paddingTop: '100px' }}>
        {/* Hero Section */}
        <section className={styles.blogHeroSection}>
          <div className={styles.blogHeroContent}>
            <h1 className={styles.blogHeroTitle}>
              <span className={styles.animatedGradientText}>
                Xbattery Blog
              </span>
            </h1>
            <p className={styles.blogHeroSubtitle}>
              Insights into energy storage, battery technology, and sustainable energy solutions
            </p>
          </div>
        </section>

        {/* Blog Posts Section */}
        <section className={styles.blogPostsSection}>
          {loading && (
            <div className={styles.loadingContainer}>
              <div className={styles.loadingSpinner}></div>
              <p>Loading blog posts...</p>
            </div>
          )}

          {error && (
            <div className={styles.errorContainer}>
              <p className={styles.errorMessage}>{error}</p>
              <button 
                onClick={() => window.location.reload()} 
                className={styles.retryButton}
              >
                Try Again
              </button>
            </div>
          )}

          {!loading && !error && blogPosts.length === 0 && (
            <div className={styles.emptyState}>
              <h3>No blog posts found</h3>
              <p>Check back soon for new content about energy storage and battery technology.</p>
            </div>
          )}

          {!loading && !error && blogPosts.length > 0 && (
            <>
              <div className={styles.blogsGrid}>
                {blogPosts.map((post) => (
                  <BlogCard key={post.slug} post={post} />
                ))}
              </div>
              
              <div className={styles.blogsButtonWrap}>
                <a className={styles.blogsViewAllBtn} href="#">
                  View All Blogs →
                </a>
              </div>
            </>
          )}
        </section>
      </div>
      <Footer />
    </>
  );
} 