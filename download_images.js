const fs = require('fs');
const https = require('https');
const path = require('path');

const urls = {
  'pills.jpg': 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=400',
  'kit.jpg': 'https://images.unsplash.com/photo-1603398938378-e54eab446dde?w=400',
  'syrup.jpg': 'https://plus.unsplash.com/premium_photo-1664302152996-52eb3210d19e?w=400',
  'bandage.jpg': 'https://images.unsplash.com/photo-1583947581924-860bda6a5c10?w=400',
  'cream.jpg': 'https://images.unsplash.com/photo-1550572017-edb3b0718610?w=400'
};

const targetDir = path.join(__dirname, 'frontend', 'public', 'images', 'products');

if (!fs.existsSync(targetDir)) {
  fs.mkdirSync(targetDir, { recursive: true });
}

Object.entries(urls).forEach(([filename, url]) => {
  const filePath = path.join(targetDir, filename);
  https.get(url, (res) => {
    // Follow redirect if 302
    if (res.statusCode === 302 || res.statusCode === 301) {
       https.get(res.headers.location, (redirectRes) => {
          const file = fs.createWriteStream(filePath);
          redirectRes.pipe(file);
       });
    } else {
      const file = fs.createWriteStream(filePath);
      res.pipe(file);
    }
  });
});

console.log('Downloading images...');
