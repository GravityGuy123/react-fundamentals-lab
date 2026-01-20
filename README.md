# React Fundamentals Lab

A comprehensive Next.js project designed for learning and practicing React props, hooks, and core concepts through hands-on examples and exercises.

## Overview

This project serves as a learning playground for mastering React fundamentals, including component composition, props management, and hooks implementation. Each section contains practical examples and exercises to reinforce your understanding.

## Getting Started

### Prerequisites

- Node.js 18.x or higher
- npm, yarn, or pnpm package manager
- Basic understanding of JavaScript and HTML

### Installation

```bash
# Clone the repository
git clone <your-repo-url>

# Navigate to project directory
cd react-fundamentals-lab

# Install dependencies
npm install
# or
yarn install
# or
pnpm install

# Run the development server
npm run dev
# or
yarn dev
# or
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser to see the application.

## Project Structure

```
react-fundamentals-lab/
├── app/
│   ├── layout.js          # Root layout
│   ├── page.js            # Home page
│   └── components/        # Reusable components
├── public/                # Static assets
├── styles/                # Global styles
└── README.md
```

## Learning Modules

### 1. Props (Properties)

Props are arguments passed to React components, similar to function parameters.

#### Basic Props Example

```javascript
// Component that receives props
function Greeting({ name, age }) {
  return (
    <div>
      <h2>Hello, {name}!</h2>
      <p>You are {age} years old.</p>
    </div>
  );
}

// Using the component
<Greeting name="Alice" age={25} />
```

#### Props Types to Practice

- **String Props**: Passing text data
- **Number Props**: Passing numeric values
- **Boolean Props**: Conditional rendering
- **Function Props**: Passing callbacks
- **Object Props**: Passing complex data
- **Array Props**: Passing lists
- **Children Props**: Nested content

### 2. React Hooks

Hooks let you use state and other React features in functional components.

#### useState Hook

Manages component state.

```javascript
import { useState } from 'react';

function Counter() {
  const [count, setCount] = useState(0);

  return (
    <div>
      <p>Count: {count}</p>
      <button onClick={() => setCount(count + 1)}>
        Increment
      </button>
    </div>
  );
}
```

#### useEffect Hook

Performs side effects in components.

```javascript
import { useState, useEffect } from 'react';

function Timer() {
  const [seconds, setSeconds] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setSeconds(s => s + 1);
    }, 1000);

    // Cleanup function
    return () => clearInterval(interval);
  }, []); // Empty dependency array = run once on mount

  return <p>Seconds: {seconds}</p>;
}
```

#### useContext Hook

Shares data across component tree without prop drilling.

```javascript
import { createContext, useContext } from 'react';

const ThemeContext = createContext('light');

function ThemedButton() {
  const theme = useContext(ThemeContext);
  return <button className={theme}>Click me</button>;
}
```

#### useRef Hook

Creates a mutable reference that persists across renders.

```javascript
import { useRef } from 'react';

function TextInput() {
  const inputRef = useRef(null);

  const focusInput = () => {
    inputRef.current.focus();
  };

  return (
    <>
      <input ref={inputRef} type="text" />
      <button onClick={focusInput}>Focus Input</button>
    </>
  );
}
```

#### useMemo Hook

Memoizes expensive calculations.

```javascript
import { useMemo, useState } from 'react';

function ExpensiveComponent({ numbers }) {
  const [multiplier, setMultiplier] = useState(1);

  const sum = useMemo(() => {
    console.log('Calculating sum...');
    return numbers.reduce((a, b) => a + b, 0);
  }, [numbers]); // Only recalculate when numbers change

  return <p>Sum × {multiplier} = {sum * multiplier}</p>;
}
```

#### useCallback Hook

Memoizes callback functions.

```javascript
import { useCallback, useState } from 'react';

function ParentComponent() {
  const [count, setCount] = useState(0);

  const handleClick = useCallback(() => {
    console.log('Button clicked');
  }, []); // Function reference stays the same

  return <ChildComponent onClick={handleClick} />;
}
```

### 3. Custom Hooks

Create reusable logic by building custom hooks.

```javascript
// useLocalStorage.js
import { useState, useEffect } from 'react';

function useLocalStorage(key, initialValue) {
  const [value, setValue] = useState(() => {
    const stored = localStorage.getItem(key);
    return stored ? JSON.parse(stored) : initialValue;
  });

  useEffect(() => {
    localStorage.setItem(key, JSON.stringify(value));
  }, [key, value]);

  return [value, setValue];
}

// Usage
function App() {
  const [name, setName] = useLocalStorage('name', '');
  
  return (
    <input 
      value={name} 
      onChange={(e) => setName(e.target.value)} 
    />
  );
}
```

## Practice Exercises

### Beginner Level

1. **Props Practice**: Create a `UserCard` component that accepts name, email, and avatar props
2. **useState Practice**: Build a toggle button that switches between "ON" and "OFF"
3. **useEffect Practice**: Create a component that fetches data from an API on mount

### Intermediate Level

1. **Props & State Combined**: Build a controlled form with multiple inputs
2. **useContext Practice**: Implement a theme switcher (light/dark mode)
3. **useRef Practice**: Create a stopwatch with start/stop/reset functionality

### Advanced Level

1. **Custom Hook**: Build a `useFetch` hook for API calls
2. **Performance Optimization**: Use `useMemo` and `useCallback` to optimize a list rendering
3. **Complex State**: Manage a shopping cart with `useReducer`

## Best Practices

1. **Props Naming**: Use camelCase for prop names
2. **Destructuring**: Destructure props in function parameters
3. **PropTypes**: Validate props during development
4. **Hook Rules**: 
   - Only call hooks at the top level
   - Only call hooks from React functions
5. **State Management**: Keep state as local as possible
6. **Effect Dependencies**: Always specify all dependencies in `useEffect`

## Common Patterns

### Conditional Rendering

```javascript
function Greeting({ isLoggedIn }) {
  return isLoggedIn ? <h1>Welcome back!</h1> : <h1>Please sign in</h1>;
}
```

### List Rendering

```javascript
function TodoList({ todos }) {
  return (
    <ul>
      {todos.map(todo => (
        <li key={todo.id}>{todo.text}</li>
      ))}
    </ul>
  );
}
```

### Event Handling

```javascript
function Form() {
  const handleSubmit = (e) => {
    e.preventDefault();
    // Handle form submission
  };

  return <form onSubmit={handleSubmit}>...</form>;
}
```

## Resources

- [React Official Documentation](https://react.dev)
- [Next.js Documentation](https://nextjs.org/docs)
- [React Hooks Reference](https://react.dev/reference/react)
- [Thinking in React](https://react.dev/learn/thinking-in-react)

## Contributing

Contributions are welcome! This is a learning project designed to grow with the community's understanding.

### How to Contribute

1. Fork the repository
2. Create a new branch (`git checkout -b feature/new-example`)
3. Make your changes
4. Commit your changes (`git commit -m 'Add new hook example'`)
5. Push to the branch (`git push origin feature/new-example`)
6. Open a Pull Request

Please ensure your code follows the project's coding standards and includes appropriate comments for learning purposes.

## Author

**Your Name**
- GitHub: [@GravityGuy123](https://github.com/yourusername)
- LinkedIn: [Ifeanyi Ejidike](https://www.linkedin.com/in/ifeanyi-ejidike-310029357)
- Facebook: [Simmy Jid](https://web.facebook.com/billy.rex.7334)
- WhatsApp: [Gravity Concepts](https://wa.link/k9dm3u)
- Email: simmyifeanyi@gmail.com
- Portfolio: [ejidike-simon.vercel.app/](https://ejidike-simon.vercel.app/)

## Acknowledgments

- Thanks to the React and Next.js teams for excellent documentation
- Inspired by various React learning resources and tutorials
- Community contributors who help improve this learning resource

## Version History

- **v1.0.0** (Initial Release)
  - Basic props examples
  - Core hooks implementation
  - Practice exercises

## Support

If you find this project helpful, please consider:
- Giving it a ⭐ on GitHub
- Sharing it with others learning React
- Contributing your own examples and improvements

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

### MIT License

```
MIT License

Copyright (c) 2026 Your Name

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```

## Disclaimer

This project is created for educational purposes. The examples and code snippets are meant for learning and may not be production-ready without further optimization and security considerations.

---

**Happy Learning! 🚀**

Keep practicing, and don't hesitate to experiment with different patterns and approaches. Remember, the best way to learn React is by building projects!