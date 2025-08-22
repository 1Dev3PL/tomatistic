import './App.css'
import PomodoroCalendar from './modules/PomodoroCalendar/ui/PomodoroCalendar';
import './App.css';

function App() {
  return (
    <div>
      <h1 className={"title"}>
        <span style={{ color: '#e33212' }}>Tomatisti</span>
        <span style={{ color: '#076300' }}>c</span>
      </h1>
      <PomodoroCalendar />
    </div>
  )
}

export default App
