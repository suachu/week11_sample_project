import CourseList from './components/CourseList.jsx';

export default function App() {
  return (
    <main className="page">
      <header className="hero">
        <div>
          <p className="topline">MY CHRISTMAS STUDY PLAN</p>
          <h1>Study Planner Until Christmas</h1>
          <p className="subtitle">크리스마스까지 공부할 과목을 등록하고 완료 여부를 체크해 보세요.</p>
        </div>
        <span className="tag">CHRISTMAS EDITION</span>
      </header>
      <CourseList />
      <footer className="bottom"><span>OSS Week 11 · React</span><span>Local state only · Refresh resets data</span></footer>
    </main>
  );
}
