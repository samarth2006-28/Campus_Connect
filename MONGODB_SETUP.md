# MongoDB Setup Guide for CampusConnect

## Option 1: MongoDB Atlas (Cloud - Recommended - FREE)

MongoDB Atlas is a cloud database service that's free to use and doesn't require local installation.

### Step 1: Create MongoDB Atlas Account
1. Go to https://www.mongodb.com/cloud/atlas/register
2. Sign up for a free account (or log in if you have one)

### Step 2: Create a Free Cluster
1. After logging in, click "Build a Database"
2. Choose the **FREE** (M0) tier
3. Select a cloud provider and region (choose the closest to you)
4. Click "Create Cluster" (takes 3-5 minutes)

### Step 3: Create Database User
1. Go to "Database Access" in the left sidebar
2. Click "Add New Database User"
3. Choose "Password" authentication
4. Enter a username and password (save these!)
5. Set privileges to "Atlas admin" or "Read and write to any database"
6. Click "Add User"

### Step 4: Whitelist Your IP Address
1. Go to "Network Access" in the left sidebar
2. Click "Add IP Address"
3. Click "Allow Access from Anywhere" (for development) or add your current IP
4. Click "Confirm"

### Step 5: Get Your Connection String
1. Go to "Database" in the left sidebar
2. Click "Connect" on your cluster
3. Choose "Connect your application"
4. Copy the connection string (looks like: `mongodb+srv://username:password@cluster.mongodb.net/`)
5. Replace `<password>` with your database user password
6. Add database name at the end: `mongodb+srv://username:password@cluster.mongodb.net/campusconnect`

### Step 6: Update Your .env File
Create a file `backend/.env` with:
```
MONGODB_URI=mongodb+srv://your-username:your-password@cluster.mongodb.net/campusconnect
PORT=5000
```

Replace `your-username` and `your-password` with your actual database user credentials.

---

## Option 2: Install MongoDB Locally (Windows)

### Step 1: Download MongoDB
1. Go to https://www.mongodb.com/try/download/community
2. Select:
   - Version: Latest (7.0 or newer)
   - Platform: Windows
   - Package: MSI
3. Click "Download"

### Step 2: Install MongoDB
1. Run the downloaded MSI file
2. Choose "Complete" installation
3. Check "Install MongoDB as a Service"
4. Check "Install MongoDB Compass" (optional GUI tool)
5. Click "Install"

### Step 3: Start MongoDB
MongoDB should start automatically as a Windows service.

To verify:
1. Press `Win + R`, type `services.msc`
2. Look for "MongoDB" service - it should be "Running"

To start manually (if needed):
```powershell
# Run as Administrator
net start MongoDB
```

### Step 4: Verify Installation
Open a new terminal and run:
```bash
mongosh
```

If you see the MongoDB shell, it's working!

### Step 5: Create .env File
Create `backend/.env`:
```
MONGODB_URI=mongodb://localhost:27017/campusconnect
PORT=5000
```

---

## Quick Test

After setting up either option, test the connection:

1. Navigate to backend folder:
```bash
cd backend
```

2. Install dependencies (if not done):
```bash
npm install
```

3. Start the server:
```bash
npm start
```

You should see: "MongoDB connected" in the console.

---

## Troubleshooting

### MongoDB Atlas Connection Issues
- Make sure your IP is whitelisted in Network Access
- Verify your username and password are correct
- Check that the connection string includes the database name

### Local MongoDB Issues
- Make sure the MongoDB service is running
- Check if port 27017 is available
- Try restarting the MongoDB service

### Still Having Issues?
- Check the error message in the console
- Verify your .env file is in the `backend` folder
- Make sure you've installed all dependencies: `npm install`

