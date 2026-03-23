import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { Provider } from "react-redux";
import App from "./App.tsx";
import "./index.css"; // Tailwind + global CSS variables
import { store } from "./store";
import "./styles/main.scss"; // Your SCSS partials

async function enableMocking(): Promise<void> {
  // Only start MSW in development. In production, real API calls go through.
  if (import.meta.env.DEV) {
    const { worker } = await import("./mocks/browser");
    await worker.start({
      // onUnhandledRequest: 'bypass' means any request without a handler
      // passes through to the network rather than throwing a warning
      onUnhandledRequest: "bypass",
    });
  }
}

// Start MSW first, then mount the app. This ensures no API calls happen
// before the mock service worker is ready to intercept them.
enableMocking().then(() => {
  createRoot(document.getElementById("root")!).render(
    <StrictMode>
      {/* Provider makes the Redux store available to every component */}
      <Provider store={store}>
        <App />
      </Provider>
    </StrictMode>,
  );
});
