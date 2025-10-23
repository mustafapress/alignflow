# AlignFlow: A Collaborative Project Management Tool 🚀

AlignFlow is a full-stack, Kanban-style project management application built with the MERN stack and Next.js. It provides a highly visual and intuitive way for users to manage their projects and tasks, inspired by tools like Trello.

This project features a secure authentication system, a real-time-ready frontend, and a "Guest Mode" for users who want to try the app without signing up.

**Live Demo:** [Link to your deployed site on Vercel]

---

## Features ✨

- **Authentication**: Secure user registration and login system built with **NextAuth.js**.
- **Guest Mode**: Users can try the app without an account, with their board state saved to local storage.
- **Project Boards**: Fetches and displays user-specific boards from a MongoDB database.
- **CRUD for Lists & Cards**:
  - Create, rename, and delete lists (columns).
  - Create, delete, and move cards (tasks).
- **Drag & Drop**: Smooth, accessible drag-and-drop for cards between lists, built with `dnd-kit`.
- **Optimistic UI Updates**: Actions like creating or deleting items feel instant, with data being saved in the background.
- **Toast Notifications**: User-friendly feedback for actions like creating a list or deleting a card, with "Undo" functionality.
- **Responsive Design**: A clean, responsive grid layout that works on desktop, tablet, and mobile.
- **Polished UI/UX**: Includes animations, hover effects, and custom form validation for a professional feel.

---

## Tech Stack 🛠️

- **Framework**: [Next.js](https://nextjs.org/) (React)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **Backend**: Next.js API Routes
- **Database**: [MongoDB](https://www.mongodb.com/) with [Mongoose](https://mongoosejs.com/)
- **Authentication**: [NextAuth.js](https://next-auth.js.org/)
- **Drag & Drop**: [`dnd-kit`](https://dndkit.com/)
- **Animations**: [Framer Motion](https://www.framer.com/motion/)
- **Notifications**: [React Hot Toast](https://react-hot-toast.com/)
- **Deployment**: [Vercel](https://vercel.com/)

---

## Getting Started

To get a local copy up and running, follow these simple steps.

### Prerequisites

Make sure you have Node.js and npm installed on your machine.

### Installation

1.  **Clone the repository:**
    ```sh
    git clone [https://github.com/your-username/alignflow.git](https://github.com/your-username/alignflow.git)
    ```
2.  **Navigate into the project directory:**
    ```sh
    cd alignflow
    ```
3.  **Install NPM packages:**
    ```sh
    npm install
    ```
4.  **Set up environment variables:**
    Create a file named `.env.local` in the root of your project and add the following variables.

    ```env
    # Your MongoDB connection string from Atlas
    MONGODB_URI=mongodb+srv://...

    # A secret for NextAuth.js (generate one with `openssl rand -base64 32`)
    NEXTAUTH_SECRET=your-nextauth-secret

    # The base URL of your application
    NEXTAUTH_URL=http://localhost:3000
    ```
5.  **Run the development server:**
    ```sh
    npm run dev
    ```
    Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.



    