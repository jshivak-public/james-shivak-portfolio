# Deploy this website

This is a static website. Do not run `npm install`.

## Preview locally

```powershell
cd C:\Users\jimsh\j_web
python -m http.server 8000
```

Open `http://localhost:8000`.

## Push updates

```powershell
git add .
git commit -m "Update portfolio website"
git push
```

Vercel will redeploy automatically when the connected GitHub repository receives the push.
