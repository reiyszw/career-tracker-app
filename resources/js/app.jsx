import React from "react";
import ReactDOM from "react-dom/client";

const App = () => {
    return (
        <div>
            <h1>Hello, React!</h1>
        </div>
    );
};

const rootElement = document.getElementById("root");

if (rootElement) {
    ReactDOM.createRoot(rootElement).render(<App />);
}
