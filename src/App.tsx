import data from "./data/dummy.json";
import Dashboard from "./routes/Dashboard";
import BoardTask from "./components/Board/BoardTask";
import Summary from "./routes/Summary";

export default function App() {
  console.log(data.issues);
  return (
    <>
      <Dashboard />
      <BoardTask />
      <Summary />
    </>
  );
}
