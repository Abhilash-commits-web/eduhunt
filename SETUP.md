# Quick Setup Guide

Follow these steps to get your Prompt Database App running locally on your Mac.

## 1. Prerequisites Check

Open Terminal and verify you have Node.js installed:

```bash
node --version
# Should show v18.0.0 or higher
```

If not installed, download from [nodejs.org](https://nodejs.org/)

## 2. Install Dependencies

```bash
npm install
```

This will install all required packages including Next.js, Prisma, and Tailwind CSS.

## 3. Set Up Database

```bash
# Generate Prisma client
npm run prisma:generate

# Create SQLite database and tables
npm run prisma:push
```

You should see output confirming the database was created at `prisma/dev.db`.

## 4. Seed Sample Data (Optional but Recommended)

```bash
npm run seed
```

This adds 8 example prompts covering different categories like Development, Documentation, Database, etc.

## 5. Start the Application

```bash
npm run dev
```

You should see:

```
▲ Next.js 14.2.5
- Local:        http://localhost:3000
```

## 6. Open in Browser

Visit: [http://localhost:3000](http://localhost:3000)

You should see your Prompt Database with sample prompts (if you ran the seed script).

## 7. Test the Features

Try these actions to verify everything works:

1. **Create a new prompt**: Click "New Prompt" button
2. **Search**: Type in the search bar
3. **Filter by category**: Use the category dropdown
4. **Mark as favorite**: Click the star icon
5. **Edit a prompt**: Click "Edit" on any card
6. **Copy prompt text**: Click "Copy" button
7. **Export data**: Click "Export" to download JSON backup
8. **Import data**: Click "Import" to restore from backup

## Common Issues

### Issue: "Module not found" errors

**Solution:**
```bash
rm -rf node_modules package-lock.json
npm install
```

### Issue: Prisma client errors

**Solution:**
```bash
npm run prisma:generate
```

### Issue: Database locked

**Solution:** Close Prisma Studio if it's running:
```bash
# Find and kill the process
lsof prisma/dev.db
kill -9 [PID]
```

### Issue: Port 3000 in use

**Solution:**
```bash
# Use a different port
PORT=3001 npm run dev
```

## Next Steps

- Customize categories in `components/PromptForm.tsx`
- Add your own prompts
- Export backups regularly
- Explore packaging as a desktop app (see README.md)

## Data Location

Your data is stored in:
- **Database**: `prisma/dev.db`
- **Backups**: Your Downloads folder (when exported)

## Getting Help

- Check the main [README.md](README.md) for detailed documentation
- Review API routes in the `app/api/prompts/` directory
- Inspect component code in the `components/` directory

---

That's it! You're ready to organize your AI prompts locally.
