import { Title } from "@solidjs/meta";
import { Router } from "./router";
import "./styles/app.css";
import { ThemeProvider } from "./contexts/ThemeContext";

export default function App() {
  return (
    <ThemeProvider>
      <Router>
        {(props) => (
          <>
            <Title>StarTasks</Title>
            {props.children}
          </>
        )}
      </Router>
    </ThemeProvider>
  );
}