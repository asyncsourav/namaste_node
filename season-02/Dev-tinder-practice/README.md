# Dev Tinder

A simple developer-matching app built while following the Namaste Node course.

## Features
- User signup/login (JWT)
- Developer profiles (bio, skills, avatar)
- Like / Dislike / Superlike
- Match creation
- Basic chat
- MongoDB database

## Tech Stack
Node.js, Express, MongoDB (Mongoose), JWT, Multer

## Setup
1. Clone repo  
2. Install packages  
3. Create .env  
4. Run dev server  

## Commands
npm install  
npm run dev  
npm run start  
npm run seed  

## .env Example
PORT=3000  
MONGO_URI=mongodb://localhost:27017/devtinder  
JWT_SECRET=your_secret_key  
UPLOAD_DIR=./uploads  

## Scripts (package.json)
"scripts": {  
  "dev": "nodemon server.js",  
  "start": "node server.js",  
  "seed": "node scripts/seed.js"  
}

## API Summary
POST /auth/register – create account  
POST /auth/login – login  
GET /profiles – list profiles  
POST /swipes – like/dislike  
GET /matches – list matches  
POST /matches/:id/messages – send message  

## How to run
1. Start MongoDB  
2. Fill .env  
3. Run `npm run dev`  
4. Test with Postman  
