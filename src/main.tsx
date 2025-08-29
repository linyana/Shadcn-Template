import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
// import "shadcn-plus/expand.css";
import "shadcn-plus/style.css";
import App from "./App.tsx";
import { BrowserRouter } from "react-router-dom";

createRoot(document.getElementById("root")!).render(
	<StrictMode>
		<BrowserRouter>
			<App />
		</BrowserRouter>
	</StrictMode>
);
