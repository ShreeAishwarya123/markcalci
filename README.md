# Student Marks Analyzer 🎓

A beautiful, responsive web application for tracking and analyzing student marks with a stunning neon light blue UI on a black background.

## Features ✨

- 📊 Add students with marks for Math, Science, and English
- 📈 Real-time statistics (Highest Scorer, Lowest Scorer, Class Average)
- 📱 Fully responsive design (Mobile, Tablet, Desktop)
- 🎨 Beautiful neon light blue UI with glowing effects
- 💾 Client-side data storage (no backend required)
- 🚀 Fast and lightweight

## Technologies Used

- HTML5
- CSS3 (with Neon Effects & Animations)
- Vanilla JavaScript (ES6+)
- Responsive Design (Mobile First)

## Getting Started

### Local Development

1. Clone or download this repository
2. Open `index.html` in your web browser
3. That's it! No build process or dependencies required.

### Using a Local Server (Recommended)

```bash
# Using Python
python -m http.server 8000

# Using Node.js (http-server)
npx http-server

# Using PHP
php -S localhost:8000
```

Then open `http://localhost:8000` in your browser.

## Deployment Options

### Option 1: Netlify (Recommended - Easiest)

1. **Via Netlify Drop:**
   - Go to [app.netlify.com/drop](https://app.netlify.com/drop)
   - Drag and drop your project folder
   - Your site will be live instantly!

2. **Via Git:**
   - Push your code to GitHub
   - Connect your repository to Netlify
   - Netlify will automatically deploy

3. **Via Netlify CLI:**
   ```bash
   npm install -g netlify-cli
   netlify deploy
   netlify deploy --prod
   ```

### Option 2: Vercel

1. **Via Vercel CLI:**
   ```bash
   npm install -g vercel
   vercel
   vercel --prod
   ```

2. **Via GitHub:**
   - Push your code to GitHub
   - Import your repository on [vercel.com](https://vercel.com)
   - Vercel will automatically deploy

### Option 3: GitHub Pages

1. Push your code to a GitHub repository
2. Go to repository Settings > Pages
3. Select source branch (usually `main` or `master`)
4. Your site will be available at `https://username.github.io/repository-name`

### Option 4: Firebase Hosting

```bash
npm install -g firebase-tools
firebase login
firebase init hosting
firebase deploy
```

### Option 5: Surge.sh

```bash
npm install -g surge
surge
# Follow the prompts
```

### Option 6: Any Static Hosting

This is a static website, so it can be deployed to any static hosting service:
- AWS S3 + CloudFront
- Google Cloud Storage
- Azure Static Web Apps
- Cloudflare Pages
- Render
- Railway

## Project Structure

```
priya-project/
│
├── index.html          # Main HTML file
├── style.css           # Stylesheet with neon effects
├── script.js           # JavaScript logic
├── manifest.json       # PWA manifest
├── netlify.toml        # Netlify configuration
├── vercel.json         # Vercel configuration
└── README.md           # This file
```

## Usage

1. **Add a Student:**
   - Enter student name
   - Enter marks for Math, Science, and English (0-100)
   - Click "Add Student"

2. **View Statistics:**
   - Statistics update automatically
   - See highest scorer, lowest scorer, class average, and total students

3. **Clear All:**
   - Click "Clear All Students" to remove all entries

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## Customization

### Changing Colors

Edit `style.css` and modify the color values:
- Neon Blue: `#00f0ff`
- Background: `#000000`
- Accent: `#00aaff`

### Adjusting Layout

Modify the grid layout in `style.css`:
```css
.main-content {
    grid-template-columns: 1fr 1fr; /* Adjust columns */
}
```

## Performance

- Zero dependencies
- No build process required
- Fast load times
- Works offline (after first load)

## License

This project is open source and available for personal and educational use.

## Contributing

Feel free to fork this project and submit pull requests for any improvements!

## Support

If you encounter any issues, please open an issue on the repository.

---

Made with ❤️ and Neon Blue 💙

