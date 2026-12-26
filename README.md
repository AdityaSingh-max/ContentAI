# ContentAI – AI-Powered Content Generator 

ContentAI is an AI-powered content generation platform that helps users create high-quality content effortlessly. It uses Google's Gemini AI to generate blog posts, YouTube descriptions, and social media captions based on user-provided topics, keywords, and instructions.

## Features

- **User Authentication:** Secure user registration and login using JWT authentication.
- **Blog Generator:** Generate detailed and SEO-friendly blog posts.
- **YouTube Description Generator:** Create engaging video descriptions with relevant keywords and hashtags.
- **Social Media Captions:** Generate creative captions for social media platforms.
- **Custom Instructions:** Customize generated content using keywords, tone, and additional instructions.
- **Content Management:** Store generated content in a database for future access.
- **Responsive UI:** Clean and user-friendly interface built with Tailwind CSS.

## Tech Stack

**Frontend**
- React.js
- Tailwind CSS
- Shadcn UI
- Axios
- React Router

**Backend**
- Node.js
- Express.js
- Prisma ORM
- PostgreSQL
- JWT Authentication
- Cookie Parser

**AI Integration**
- Google Gemini AI
- LangChain

## Project Structure

```text
ContentAI/
├── client/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── api.js
│   │   └── App.jsx
│   └── package.json
│
├── server/
│   ├── controllers/
│   ├── middleware/
│   ├── routes/
│   ├── lib/
│   ├── prisma/
│   ├── server.js
│   └── package.json
│
└── README.md
```

## Installation & Setup

**1. Clone the repository**

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
cd ContentAI
```

**2. Install frontend dependencies**

```bash
cd client
npm install
```

**3. Install backend dependencies**

```bash
cd ../server
npm install
```

**4. Configure environment variables**

Create a `.env` file inside the server directory:

```env
PORT=8000
CLIENT_URL=http://localhost:5173
DATABASE_URL=your_postgresql_connection_string
JWT_SECRET=your_jwt_secret
GOOGLE_API_KEY=your_gemini_api_key
```

Create a `.env` file inside the client directory:

```env
VITE_SERVER_URL=http://localhost:8000
```

**5. Run Prisma migrations**

```bash
npx prisma migrate dev
npx prisma generate
```

**6. Start the application**

Start the backend:

```bash
cd server
npm run dev
```

Start the frontend in another terminal:

```bash
cd client
npm run dev
```

Open `http://localhost:5173` in your browser.

## Future Improvements

- Content history and management dashboard.
- Download generated content in PDF format.
- More AI-powered content generation tools.
- Multiple content tones and language support.

## Author

**Aditya Singh**

- GitHub: [AdityaSingh-max](https://github.com/AdityaSingh-max)

---
 If you find this project useful, don't forget to give it a star!
