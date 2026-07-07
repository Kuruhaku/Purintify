import data from "./data/dummy.json";
import Dashboard from "./routes/Dashboard";

export default function App() {
  console.log(data.issues);
  return (
    <>
      <Dashboard />
    </>
  );
}
