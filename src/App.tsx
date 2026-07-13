import data from "./data/dummy.json";
import Dashboard from "./routes/Dashboard";
import BoardTask from "./components/Board/BoardTask";
import Summary from "./routes/Summary";
import Backlog from "./routes/Backlog";

export default function App() {
  console.log(data.issues);
  return (
    <>
      <Dashboard />
      <BoardTask />
      <Summary />
      <Backlog />
    </>
  );
}
