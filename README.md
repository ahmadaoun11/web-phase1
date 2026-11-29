## How to Run

### Option 1: Unified Full-Stack Server (Recommended)
Run the Node.js backend which serves the built React frontend and API on port 5000:
```bash
npm start
```
Then open your browser at:
 **`http://localhost:5000`**

### Option 2: Development Mode with Hot Reload
In terminal 1 (Backend API):
```bash
npm run dev:backend
```
In terminal 2 (Vite Client):
```bash
npm run dev:client
```
Then visit `http://localhost:3000` (API calls automatically proxied to port 5000).


1. Initialize a Git repository in the project folder

bash
git init

2. Stage all project files for commit

bash
git add .

3. Commit the staged files

bash
git commit -m "Initial commit"

4. Set the main branch name

bash
git branch -M main

5. Connect the local repository to your GitHub repository

bash
git remote add origin https://github.com/<USERNAME>/<REPO_NAME>.git

6. Push the project to GitHub

bash
git push -u origin main