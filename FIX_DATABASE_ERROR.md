# Fix Database Connection Error

## Current Issue
MongoDB Atlas connection is failing because your IP address is not whitelisted in MongoDB Atlas.

## Solutions

### Option 1: Whitelist Your IP in MongoDB Atlas (Recommended)
1. Go to https://cloud.mongodb.com
2. Navigate to Network Access
3. Click "Add IP Address"
4. Add `0.0.0.0/0` to allow all IPs (for development only) OR add your specific IP
5. Restart the server

### Option 2: Install Local MongoDB
```bash
# On macOS
brew tap mongodb/brew
brew install mongodb-community

# Start MongoDB
brew services start mongodb-community
```

Then the app will use: `mongodb://localhost:27017/nestjs`

### Option 3: Use Docker (Alternative)
```bash
docker run -d -p 27017:27017 --name mongodb mongo
```

## Creating .env File
Create a `.env` file in the project root:

```env
MONGO_URL=your_mongodb_connection_string_here
```

If using local MongoDB:
```env
MONGO_URL=mongodb://localhost:27017/nestjs
```

