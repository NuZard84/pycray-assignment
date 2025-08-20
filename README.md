# Event Manager - Mini Event Management App

A beautiful and intuitive event management application built with Next.js, TypeScript, and Tailwind CSS. This app allows users to add, search, and delete events with a modern, responsive design.

## 🚀 Features

- **Add Events**: Simple form with event name and date inputs
- **Event List**: Display all events with beautiful formatting
- **Search Functionality**: Filter events by name in real-time
- **Delete Events**: Remove events with a single click
- **Local Storage**: Events persist across browser sessions
- **Responsive Design**: Works perfectly on desktop and mobile
- **Dark Mode Support**: Automatic theme switching
- **Modern UI**: Beautiful gradients, animations, and micro-interactions

## 🛠️ Tech Stack

- **Framework**: Next.js 15 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Icons**: Lucide React
- **State Management**: React useState hooks
- **Package Manager**: pnpm
- **Monorepo**: Turborepo

## 📦 Installation & Setup

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd pycray-assignment
   ```

2. **Install dependencies**
   ```bash
   pnpm install
   ```

3. **Start the development server**
   ```bash
   pnpm dev --filter=app
   ```

4. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## 🎯 How to Use

1. **Home Page**: Visit the root URL to see the landing page
2. **Events Page**: Navigate to `/events` to access the event manager
3. **Add Event**: Fill in the event name and date, then click "Add Event"
4. **Search Events**: Use the search box to filter events by name
5. **Delete Event**: Click the trash icon next to any event to remove it

## 📁 Project Structure

```
apps/app/
├── app/
│   ├── events/
│   │   └── page.tsx          # Main event manager page
│   ├── layout.tsx            # Root layout
│   ├── page.tsx              # Home page
│   └── styles.css            # Global styles
├── package.json              # App dependencies
└── tsconfig.json            # TypeScript configuration
```

## 🎨 Design Features

- **Gradient Backgrounds**: Beautiful blue-to-purple gradients
- **Card-based Layout**: Clean, organized event cards
- **Smooth Animations**: Hover effects and transitions
- **Icon Integration**: Lucide React icons throughout
- **Mobile-First**: Responsive design for all screen sizes
- **Accessibility**: Proper labels, focus states, and semantic HTML

## 🔧 Development

The app is built using the Next-Forge Turbo template, which provides:

- **Monorepo Structure**: Organized with Turborepo
- **Shared Packages**: Reusable components and utilities
- **Type Safety**: Full TypeScript support
- **Hot Reloading**: Fast development experience

## 📱 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

##  Deployment

The app can be deployed to any platform that supports Next.js:

- **Vercel**: Recommended for Next.js apps
- **Netlify**: Static site hosting
- **Railway**: Full-stack deployment
- **Docker**: Containerized deployment

## 📄 License

This project is part of a coding assignment and is for educational purposes.

## 🤝 Contributing

This is a demo project, but feel free to fork and experiment with the code!

---

**Built with ❤️ using Next.js, TypeScript, and Tailwind CSS**
