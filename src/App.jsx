import CourseList from './components/CourseList.jsx';

export default function App() {
  return (
    <main className="page">
      <header className="hero">
        <div>
          <p className="topline">MY CHRISTMAS STUDY PLAN</p>
          <h1>Study Planner Until Christmas</h1>
        </div>
        <span className="tag">CHRISTMAS EDITION</span>
      </header>
      <CourseList />
      <footer className="bottom"><span>OSS Week 11 · React</span><span>Local state only · Refresh resets data</span></footer>
    </main>
  );
}
