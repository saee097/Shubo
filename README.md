# Shubo

A modern e-commerce web application inspired by the Apple Store, built with React and Vite. Shubo provides a sleek shopping experience for browsing and purchasing Apple products including Mac, iPad, iPhone, Watches, AirPods, and accessories.

## Tech Stack

- **React 19** - UI library
- **Vite** - Build tool and dev server
- **Tailwind CSS 4** - Styling
- **React Router 7** - Client-side routing
- **Formik + Yup** - Form handling and validation
- **Axios** - HTTP client
- **Framer Motion** - Animations
- **React Toastify** - Toast notifications
- **React Icons** - Icon library
- **ESLint** - Code linting

## Features

- Product browsing by category (Mac, iPad, iPhone, Watches, AirPods, etc.)
- Product detail pages
- User authentication (login/register)
- Shopping cart functionality
- Responsive design with Tailwind CSS
- Smooth animations and transitions
- Form validation

## Getting Started

### Prerequisites

- Node.js >= 18
- npm or yarn

### Installation

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Run linter
npm run lint
```

## Project Structure

```
src/
├── components/
│   ├── Header/
│   ├── Footer/
│   ├── Login.jsx
│   ├── Account.jsx
│   ├── data/
│   │   └── Product.js
│   └── pages/
│       ├── Home.jsx
│       ├── Store.jsx
│       ├── Mac.jsx
│       ├── Ipad.jsx
│       ├── Iphone.jsx
│       ├── Watches.jsx
│       ├── Airpods.jsx
│       ├── Electronics.jsx
│       ├── Entertainment.jsx
│       ├── Accessories.jsx
│       └── ProductDetails.jsx
├── App.jsx
└── main.jsx
```

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.
