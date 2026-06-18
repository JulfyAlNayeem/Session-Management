
import './App.css'
import { Button } from './components/ui/button'

export default function App() {
  return (
    <div className="flex min-h-screen items-center justify-center">
      <h1 className="text-4xl font-bold">
        React + Tailwind + Shadcn
        <Button>Button</Button>
      </h1>
    </div>
  );
}