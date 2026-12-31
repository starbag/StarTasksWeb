import { Title } from "@solidjs/meta";
import { Router } from "./router";
import "./styles/app.css";

export default function App() {
  return (
    <Router>
      {(props) => (
        <>
          <Title>StarTasks</Title>
          {props.children}
        </>
      )}
    </Router>
  );
}