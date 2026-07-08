import data from "./data/dummy.json";
import Dashboard from "./routes/Dashboard";
import BoardTask from "./components/BoardTask";

export default function App() {
  console.log(data.issues);
  return (
    <>
      <Dashboard />
      <BoardTask />
    </>
  );
}
