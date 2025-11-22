# FSD Next.js App

A simple [Next.js](https://nextjs.org) project with [Feature-Sliced Design (FSD)](https://feature-sliced.design/) architecture.

## 📁 Project Structure

```
src/
├── app/              # Next.js App Router and global layout
├── features/         # User-facing features (e.g., Counter)
├── entities/         # Business domain entities (e.g., Article)
├── widgets/          # Composite components (e.g., Header)
├── shared/           # Shared utilities and UI components
│   ├── ui/          # Reusable UI components
│   └── lib/         # Utility functions
└── pages/           # Additional page components
```

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ installed
- npm or yarn package manager

### Installation & Running

Install dependencies:
```bash
npm install
```

Run the development server:
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser to see the application.

## 📚 Features

- **Counter Feature** - Interactive counter with increment, decrement, and reset functionality
- **Article Entity** - Displays article cards with title, description, author, and date
- **Header Widget** - Navigation widget with links to Home and About pages
- **Shared Components** - Reusable Button component with variants
- **Shared Utilities** - Class name utility function for better style management

## 🏗️ FSD Architecture

This project follows Feature-Sliced Design principles:

- **Layers**: Ordered by abstraction level (app → features → entities → shared)
- **Slices**: Vertical features that contain related code (counter, article)
- **Segments**: Horizontal divisions within slices (ui, model, api)

Benefits:
- Clear code organization
- Easy to navigate and maintain
- Scalable for team development
- Clear separation of concerns

## 📝 Available Scripts

```bash
npm run dev      # Start development server
npm run build    # Build for production
npm run start    # Start production server
npm run lint     # Run ESLint
```

## 🎨 Styling

This project uses [Tailwind CSS](https://tailwindcss.com/) for styling, configured with:
- Responsive design utilities
- Dark mode support
- Customizable configuration

## 📖 Learn More

- [Feature-Sliced Design Documentation](https://feature-sliced.design/)
- [Next.js Documentation](https://nextjs.org/docs)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)

## 🤝 Contributing

Feel free to modify this project and add new features following the FSD architecture!

## 📄 License

This project is open source and available under the MIT License.

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
