# Deploying to Vercel

Since this project is already a Git repository, deploying to Vercel is straightforward.

## Option 1: Using Vercel Dashboard (Recommended)

1. **Push to GitHub/GitLab/Bitbucket**:
   - Create a new repository on your preferred git provider.
   - Run the following commands in your terminal:
     ```bash
     git remote add origin <your-repo-url>
     git push -u origin master
     ```

2. **Import into Vercel**:
   - Go to [Vercel Dashboard](https://vercel.com/dashboard).
   - Click "Add New..." -> "Project".
   - Select your git repository.
   - Vercel will automatically detect it's a Next.js project.

3. **Configure Environment Variables**:
   - In the Vercel project settings (during import or later in Settings -> Environment Variables), add the following:
     - `NEXT_PUBLIC_SUPABASE_URL`: Your Supabase Project URL
     - `NEXT_PUBLIC_SUPABASE_ANON_KEY`: Your Supabase Anon Key
     - `SUPABASE_SERVICE_ROLE_KEY`: Your Supabase Service Role Key

4. **Deploy**:
   - Click "Deploy". Vercel will build and deploy your site.

## Option 2: Using Vercel CLI

If you have the Vercel CLI installed (`npm i -g vercel`), you can deploy directly:

1. Run `vercel` in this directory.
2. Follow the prompts to link to your Vercel account.
3. Set up the environment variables when prompted or via the dashboard later.
