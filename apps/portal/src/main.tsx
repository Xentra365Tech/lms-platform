import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App";
import { AppProvider } from "./context/AppContext.tsx";
import "./index.css";

const root = document.getElementById("root");
if (!root) throw new Error("Could not find the app root element");

ReactDOM.createRoot(root).render(
  <BrowserRouter><AppProvider><App /></AppProvider></BrowserRouter>
);
