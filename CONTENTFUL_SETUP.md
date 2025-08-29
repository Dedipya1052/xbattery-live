# Contentful Integration Setup Guide

This guide will help you set up Contentful CMS integration with your Xbattery clone website.

## Step 1: Create Contentful Account

1. Go to [https://www.contentful.com/sign-up/](https://www.contentful.com/sign-up/)
2. Sign up for a free account
3. Complete the registration process

## Step 2: Create a New Space

1. After logging in, click "Create a space"
2. Choose "Start from scratch"
3. Name your space: "Xbattery Website"
4. Click "Create space"

## Step 3: Get API Credentials

1. Go to **Settings** → **API keys**
2. Click **Add API key**
3. Name it: "Xbattery Website API Key"
4. Copy the **Space ID** and **Content Delivery API - access token**
5. Keep these credentials safe - you'll need them for the environment variables

## Step 4: Create Content Model

### Create Blog Post Content Type

1. Go to **Content model** in the sidebar
2. Click **Add content type**
3. Name it: "Blog Post"
4. Add the following fields:

#### Required Fields:

1. **Title** (Short text)
   - Field ID: `title`
   - Required: Yes

2. **Slug** (Short text)
   - Field ID: `slug`
   - Required: Yes
   - Validation: Unique values only

3. **Excerpt** (Long text)
   - Field ID: `excerpt`
   - Required: Yes
   - Maximum length: 200 characters

4. **Content** (Rich text)
   - Field ID: `content`
   - Required: Yes

5. **Featured Image** (Media)
   - Field ID: `featuredImage`
   - Required: Yes
   - Allowed media types: Images only

6. **Publish Date** (Date and time)
   - Field ID: `publishDate`
   - Required: Yes

7. **Tags** (Short text - List)
   - Field ID: `tags`
   - Required: No

8. **Author** (Short text)
   - Field ID: `author`
   - Required: Yes

## Step 5: Add Sample Blog Posts

### Blog Post 1: "Switched Capacitor Based Active Balancing"

**Title:** Switched Capacitor Based Active Balancing: A Guide
**Slug:** switched-capacitor-active-balancing
**Excerpt:** Active charge balancing in Li-ion battery packs improves efficiency, battery life, and safety. Learn how it works and why it's crucial for modern battery systems.
**Content:** 
```html
<h2>Understanding Active Balancing</h2>
<p>Active charge balancing is a sophisticated technique used in lithium-ion battery packs to ensure all cells maintain similar charge levels. Unlike passive balancing, which dissipates excess energy as heat, active balancing transfers energy between cells, making it more efficient.</p>

<h3>How Switched Capacitor Balancing Works</h3>
<p>The switched capacitor method uses capacitors to transfer charge between battery cells. Here's how it works:</p>
<ul>
<li>Capacitors are connected to adjacent cells</li>
<li>Charge is transferred from higher-voltage cells to lower-voltage cells</li>
<li>This process continues until all cells reach equilibrium</li>
</ul>

<h3>Benefits of Active Balancing</h3>
<p>Active balancing offers several advantages over passive methods:</p>
<ul>
<li>Higher efficiency - no energy is wasted as heat</li>
<li>Faster balancing times</li>
<li>Better battery pack longevity</li>
<li>Improved safety through better cell monitoring</li>
</ul>

<h2>Implementation in Modern BMS</h2>
<p>Modern Battery Management Systems (BMS) integrate active balancing capabilities to maximize battery pack performance. The BharatBMS platform includes advanced active balancing algorithms that adapt to different cell chemistries and operating conditions.</p>
```
**Publish Date:** 2025-07-07
**Tags:** Active Balancing, BMS, Battery Technology
**Author:** Xbattery Engineering Team

### Blog Post 2: "Active Charge Balancing of Li-ion Battery Packs"

**Title:** Active Charge Balancing of Li-ion Battery Packs: An In-Depth Guide
**Slug:** active-charge-balancing-li-ion-batteries
**Excerpt:** Discover the advanced techniques used in active charge balancing for lithium-ion battery packs and how they improve overall system performance.
**Content:**
```html
<h2>Introduction to Active Charge Balancing</h2>
<p>Active charge balancing is a critical technology in modern battery energy storage systems. It ensures that all cells in a battery pack maintain optimal charge levels, maximizing performance and safety.</p>

<h3>Why Active Balancing Matters</h3>
<p>In a battery pack, individual cells may have slightly different capacities or charge/discharge characteristics. Over time, these differences can lead to:</p>
<ul>
<li>Reduced overall pack capacity</li>
<li>Increased risk of cell damage</li>
<li>Shorter battery life</li>
<li>Safety concerns</li>
</ul>

<h2>Advanced Balancing Techniques</h2>
<p>Modern active balancing systems use sophisticated algorithms to:</p>
<ul>
<li>Monitor individual cell voltages in real-time</li>
<li>Calculate optimal charge distribution</li>
<li>Execute precise energy transfers</li>
<li>Adapt to changing operating conditions</li>
</ul>

<h3>BharatBMS Integration</h3>
<p>The BharatBMS platform incorporates cutting-edge active balancing technology, designed specifically for Indian power conditions and battery chemistries commonly used in the region.</p>
```
**Publish Date:** 2025-05-15
**Tags:** Li-ion Battery Packs, Active Balancing, Battery Safety
**Author:** Dr. Priya Sharma

### Blog Post 3: "Role of Contactors in BESS and BMS"

**Title:** Role of Contactors in Battery Energy Storage Systems (BESS) and BMS
**Slug:** contactors-bess-bms
**Excerpt:** Learn about the crucial role of contactors in Battery Energy Storage Systems and how they work with Battery Management Systems to ensure safe operation.
**Content:**
```html
<h2>Understanding Contactors in BESS</h2>
<p>Contactors are electromechanical switches that play a vital role in Battery Energy Storage Systems (BESS). They control the flow of electrical current between the battery pack and external systems.</p>

<h3>Types of Contactors in BESS</h3>
<p>In a typical BESS configuration, you'll find several types of contactors:</p>
<ul>
<li><strong>Main Contactor (K1):</strong> Controls the main battery pack connection</li>
<li><strong>Precharge Contactor (K2):</strong> Manages initial charging to prevent voltage spikes</li>
<li><strong>Discharge Contactor (K3):</strong> Controls power output to loads</li>
<li><strong>Charging Contactor (K4):</strong> Manages charging from external sources</li>
</ul>

<h2>BMS Integration</h2>
<p>The Battery Management System (BMS) coordinates all contactor operations:</p>
<ul>
<li>Monitors system conditions</li>
<li>Determines when to open or close contactors</li>
<li>Ensures safe switching sequences</li>
<li>Provides fault protection</li>
</ul>

<h3>Safety Considerations</h3>
<p>Proper contactor operation is critical for system safety. The BMS must:</p>
<ul>
<li>Prevent simultaneous charging and discharging</li>
<li>Monitor contactor health and status</li>
<li>Implement emergency shutdown procedures</li>
<li>Provide diagnostic information</li>
</ul>
```
**Publish Date:** 2025-04-02
**Tags:** BESS, Contactors, BMS, Safety
**Author:** Xbattery Safety Team

## Step 6: Configure Environment Variables

1. Copy the `env.example` file to `.env.local`:
   ```bash
   cp env.example .env.local
   ```

2. Edit `.env.local` and add your Contentful credentials:
   ```env
   CONTENTFUL_SPACE_ID=your_space_id_here
   CONTENTFUL_ACCESS_TOKEN=your_access_token_here
   NEXT_PUBLIC_SITE_URL=http://localhost:3000
   ```

## Step 7: Test the Integration

1. Start your development server:
   ```bash
   npm run dev
   ```

2. Visit `http://localhost:3000` to see the homepage with blog posts
3. Visit `http://localhost:3000/blog` to see the blog listing page
4. Click on any blog post to view the individual article

## Step 8: Publish Content

1. In Contentful, go to your blog posts
2. Click "Publish" for each post
3. Your website will automatically fetch the published content

## Troubleshooting

### Common Issues:

1. **"Cannot find name 'blogPosts'" error**
   - Make sure you've added the blogPosts state and useEffect in the homepage
   - Check that the Contentful imports are correct

2. **"Failed to load blog posts" error**
   - Verify your environment variables are set correctly
   - Check that your Contentful space ID and access token are valid
   - Ensure your blog posts are published in Contentful

3. **Images not loading**
   - Make sure the featured images are uploaded and published in Contentful
   - Check that the image URLs are being generated correctly

4. **Styling issues**
   - Verify that all CSS classes are properly defined in `page.module.css`
   - Check that the BlogCard component is importing styles correctly

### Environment Variables Check:

Make sure your `.env.local` file contains:
```env
CONTENTFUL_SPACE_ID=abc123def456
CONTENTFUL_ACCESS_TOKEN=CFPAT-xyz789abc123...
NEXT_PUBLIC_SITE_URL=http://localhost:3000
```

## Next Steps

1. **Add more content types** for products, whitepapers, etc.
2. **Implement content preview** for draft posts
3. **Add search functionality** to the blog
4. **Implement content caching** for better performance
5. **Add multi-language support** for international markets

## Support

If you encounter any issues:
1. Check the browser console for error messages
2. Verify your Contentful API credentials
3. Ensure all content is published in Contentful
4. Check the Network tab in browser dev tools for API calls
