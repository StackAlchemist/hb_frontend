// import { StrictMode } from "react";
// import { createRoot } from "react-dom/client";
// import { BrowserRouter, RouterProvider } from "react-router-dom";
// import "./index.css";
// import App from "./App.jsx";
// import { CookiesProvider } from "react-cookie";

// createRoot(document.getElementById("root")).render(
//   <StrictMode>
//     <CookiesProvider>
//       <BrowserRouter>
//         <App />
//       </BrowserRouter>
//     </CookiesProvider>
//   </StrictMode>,
// );

import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { CookiesProvider } from "react-cookie";
import "./index.css";
import App from "./App.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <BrowserRouter>
      <CookiesProvider>
        <App />
      </CookiesProvider>
    </BrowserRouter>
  </StrictMode>,
);
