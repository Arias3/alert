import { BrowserRouter } from "react-router-dom";
import App from "./App";

export default function Root() {
  return (
    <BrowserRouter basename="/alert">
      <App />
    </BrowserRouter>
  );
}