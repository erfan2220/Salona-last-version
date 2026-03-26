// import { StrictMode } from 'react';
import { createRoot } from "react-dom/client";
import App from "./App.tsx";

createRoot(document.getElementById("root")!).render(
  // For sms auto fill I had to remove the StrictMode
  // https://stackoverflow.com/questions/75242951/domexception-signal-is-aborted-without-reason-in-useeffect-with-async-call
  // <StrictMode>
  <App />
  // </StrictMode>,
);
