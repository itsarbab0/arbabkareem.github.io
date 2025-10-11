# Welcome to MY Portfolio project

# Step 1: Clone the repository using the project's Git URL.
git clone <YOUR_GIT_URL>

# Step 2: Navigate to the project directory.
cd <YOUR_PROJECT_NAME>

# Step 3: Install the necessary dependencies.
npm i

# Step 4: Start the development server with auto-reloading and an instant preview.
npm run dev
```

**Edit a file directly in GitHub**

- Navigate to the desired file(s).
- Click the "Edit" button (pencil icon) at the top right of the file view.
- Make your changes and commit the changes.

**Use GitHub Codespaces**

- Navigate to the main page of your repository.
- Click on the "Code" button (green button) near the top right.
- Select the "Codespaces" tab.
- Click on "New codespace" to launch a new Codespace environment.
- Edit files directly within the Codespace and commit and push your changes once you're done.

## What technologies are used for this project?

This project is built with:

- Vite
- TypeScript
- React
- shadcn-ui
- Tailwind CSS

## How can I deploy this project?

### GitHub Pages Deployment

This project is configured for automatic deployment to GitHub Pages. Here's how it works:

1. **Automatic Deployment**: Every time you push to the `main` branch, GitHub Actions will automatically build and deploy your portfolio.

2. **Manual Deployment Steps**:
   ```bash
   # Build the project locally (optional, for testing)
   npm run build
   
   # Commit and push your changes
   git add .
   git commit -m "Update portfolio"
   git push origin main
   ```

3. **GitHub Pages Settings**:
   - Go to your repository settings
   - Navigate to "Pages" section
   - Set source to "GitHub Actions"
   - Your site will be available at: `https://itsarbab0.github.io/arbabkareem.github.io/`

4. **Build Process**: The GitHub Action workflow will:
   - Install dependencies
   - Build the Vite React application
   - Deploy the `dist` folder to GitHub Pages

### Local Preview
```bash
# Preview the built version locally
npm run build
npm run preview
```



