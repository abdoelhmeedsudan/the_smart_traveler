import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { ThemeProvider } from "./contexts/ThemeContext";
import { LanguageProvider } from "./contexts/LanguageContext";
import { Dashboard } from "./screens/Dashboard";
import { Assistant } from "./screens/Assistant";
import { CreateReport } from "./screens/CreateReport";
import { Reports } from "./screens/Reports";
import { Auth } from "./screens/Auth";

createRoot(document.getElementById("app") as HTMLElement).render(
  <StrictMode>
    <ThemeProvider>
      <LanguageProvider>
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/login" element={<Auth />} />
            <Route path="/signup" element={<Auth />} />
            <Route path="/reports" element={<Reports />} />
            <Route path="/reports/new" element={<CreateReport />} />
            <Route path="/assistant" element={<Assistant />} />
          </Routes>
        </BrowserRouter>
      </LanguageProvider>
    </ThemeProvider>
  </StrictMode>,
);
