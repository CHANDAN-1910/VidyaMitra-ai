import React, { useEffect } from "react";
import ReactDOM from "react-dom/client";

import App from "./App";
import "./index.css";

import { ThemeProvider }
  from "./context/ThemeContext";

// ✅ OFFLINE NETWORK DETECTION
import {
  initNetworkStatusListener
} from "./utils/networkStatus";

function Root() {

  useEffect(() => {

    initNetworkStatusListener();

  }, []);

  return (

    <React.StrictMode>

      <ThemeProvider>

        <App />

      </ThemeProvider>

    </React.StrictMode>

  );
}

const root =
  ReactDOM.createRoot(
    document.getElementById("root")
  );

root.render(<Root />);