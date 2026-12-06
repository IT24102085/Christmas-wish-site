# 🎄 Christmas Wish Website

Next.js (frontend + API) + MongoDB Atlas (database) + Vercel (hosting)

## Step 1 - MongoDB Atlas
1. https://www.mongodb.com/cloud/atlas ekata giyilla free account ekak hadanna.
2. "Create" -> **M0 Free** cluster ekak hadanna.
3. **Database Access** -> Add New Database User -> username + password ekak hadanna (password eke @ : / wage symbols epa).
4. **Network Access** -> Add IP Address -> **Allow access from anywhere (0.0.0.0/0)** (Vercel ekata meka oni).
5. Cluster -> **Connect** -> Drivers -> connection string eka copy karanna.
   `mongodb+srv://USER:PASSWORD@cluster0.xxxx.mongodb.net/?retryWrites=true&w=majority`
   (<password> thanata password eka damma)

## Step 2 - Local eke run karala balanna
```bash
npm install
cp .env.example .env.local     # Windows: copy .env.example .env.local
# .env.local eka open karala MONGODB_URI eka paste karanna
npm run dev
```
http://localhost:3000 open karanna.

## Step 3 - GitHub ekata danna
```bash
git init
git add .
git commit -m "Christmas wish site"
# github.com eke aluth repo ekak hadala, eke commands tika run karanna:
git remote add origin https://github.com/USERNAME/christmas-wish.git
git branch -M main
git push -u origin main
```

## Step 4 - Vercel ekata deploy
1. https://vercel.com -> GitHub walin login.
2. **Add New -> Project** -> repo eka select -> Import.
3. **Environment Variables** walata:
   - `MONGODB_URI` = Atlas connection string
   - `MONGODB_DB` = christmas_wish
4. **Deploy** click karanna. Tikak inna: `https://your-app.vercel.app` ekak enawa.

## Use karana widiha
1. Home page eke nama + wish eka gahala "Wish link eka hadanna".
2. Link eka WhatsApp walin yawanna.
3. Ayata link eka open karama: **Open** button -> card + music -> **Your Gift** button -> rose mal boki + chocolate box. 🌹🍫

Database eke (wishes collection) monawada wenne:
`toName, fromName, message, createdAt, opened, openedAt, giftOpened` - ayata card/gift eka open kala da kiyala balanna puluwan.

## Music eka maru karanna
Dan music eka code eken hadapu Jingle Bells ekak. Oyata ihala mp3 ekak ona nam:
mp3 eka `public/music.mp3` ekata damma, `components/useMusic.js` eka wenuwata `new Audio("/music.mp3")` use karanna kiyala mata kiyanna, mama hadala dennam.
