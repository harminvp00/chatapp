import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";

// main App file 
import App from "./App.jsx";

// for routers 
import { BrowserRouter } from "react-router-dom";

// context providers 
import AuthProvider from "./context/AuthContext.jsx";
import DashboardProvider from "./context/DashboardContext.jsx";
import ProfileProvider from "./context/ProfileContext.jsx";
import SocketProvider from "./context/SocketContext.jsx";

/*
  ---------------------------------------------------------------
  This app was poor state management, I just used context api for 
  manage the states,
  future tip: replace context api with the ZuStand or Redux Toolkit
  ---------------------------------------------------------------
*/

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <AuthProvider>
      <SocketProvider>
       <DashboardProvider>
         <ProfileProvider>
            <BrowserRouter>
              <App />
            </BrowserRouter>
         </ProfileProvider>
       </DashboardProvider>
      </SocketProvider>
    </AuthProvider>
  </StrictMode>
);
