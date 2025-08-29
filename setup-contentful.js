#!/usr/bin/env node

const fs = require('fs');
const path = require('path');
const readline = require('readline');

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

console.log('🚀 Xbattery Contentful Setup Helper\n');

function question(prompt) {
  return new Promise((resolve) => {
    rl.question(prompt, resolve);
  });
}

async function setupContentful() {
  try {
    // Check if .env.local already exists
    const envPath = path.join(__dirname, '.env.local');
    if (fs.existsSync(envPath)) {
      const overwrite = await question('⚠️  .env.local already exists. Overwrite? (y/N): ');
      if (overwrite.toLowerCase() !== 'y') {
        console.log('Setup cancelled.');
        rl.close();
        return;
      }
    }

    console.log('📝 Please provide your Contentful credentials:\n');

    const spaceId = await question('Space ID: ');
    const accessToken = await question('Content Delivery API Access Token: ');
    
    if (!spaceId || !accessToken) {
      console.log('❌ Space ID and Access Token are required!');
      rl.close();
      return;
    }

    // Create .env.local content
    const envContent = `# Contentful Configuration
CONTENTFUL_SPACE_ID=${spaceId}
CONTENTFUL_ACCESS_TOKEN=${accessToken}

# Next.js Configuration
NEXT_PUBLIC_SITE_URL=http://localhost:3000
`;

    // Write .env.local file
    fs.writeFileSync(envPath, envContent);

    console.log('\n✅ Environment variables configured successfully!');
    console.log('\n📋 Next steps:');
    console.log('1. Create your Contentful space and content model');
    console.log('2. Add blog posts to Contentful');
    console.log('3. Run: npm run dev');
    console.log('4. Visit: http://localhost:3000');
    console.log('\n📖 See CONTENTFUL_SETUP.md for detailed instructions');

  } catch (error) {
    console.error('❌ Error during setup:', error.message);
  } finally {
    rl.close();
  }
}

setupContentful();
