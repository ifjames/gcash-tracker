import { createRoot } from "react-dom/client";
import App from "./App";
import "./index.css";

window.addEventListener('unhandledrejection', (event) => {
  const reason = event.reason;
  if (
    reason?.name === 'AbortError' || 
    reason?.message?.toLowerCase().includes('abort') ||
    reason?.message?.toLowerCase().includes('user aborted')
  ) {
    event.preventDefault();
    return;
  }
});

const originalConsoleError = console.error;
console.error = (...args: any[]) => {
  const message = args.join(' ');
  if (
    message.includes('AbortError') || 
    message.includes('user aborted') ||
    message.includes('The user aborted a request')
  ) {
    return;
  }
  originalConsoleError.apply(console, args);
};

createRoot(document.getElementById("root")!).render(<App />);
