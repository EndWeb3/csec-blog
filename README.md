# ✍️ CSEC Blog

A multi-page React blog built for the CSEC Dev Bootcamp (Session 4: Hooks, Routing and Forms).

![Screenshot](screenshot.png)

## Live Demo

https://csec-blog.vercel.app

## Features

- React Router pages: Home, Post Detail, New Post, About and a 404 page
- Active page highlighted in the navigation with NavLink
- Posts loaded from the JSONPlaceholder API with useEffect, with loading, error and empty states
- Detail page reads the id with useParams and handles unknown ids
- Controlled form with labels and per-field validation
- A valid post is added to the list, then the app navigates home with no page reload
- Responsive layout for phone and desktop
- Stretch: new posts are saved with a custom useLocalStorage Hook

## Run Locally

```
npm install
npm run dev
```

## Built With

- React + Vite
- React Router
- CSS

Developer: Nahom
