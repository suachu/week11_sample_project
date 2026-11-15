import { useState } from 'react';
import CourseItem from './CourseItem.jsx';
import { initialCourses } from '../data/courses.js';

export default function CourseList() {
  // [제공] 초기 배열을 useState로 관리합니다.
  const [courses, setCourses] = useState(initialCourses);
  const [newName, setNewName] = useState('');
  const [error, setError] = useState('');
  const [search, setSearch] = useState('');

  // [제공] 삭제 기능: filter로 새 배열을 만들어 업데이트합니다.
  function handleDelete(id) {
    if (!window.confirm('이 과목을 삭제하시겠습니까?')) return;
    setCourses(previous => previous.filter(course => course.id !== id));
  }

  // 입력한 과목을 목록에 추가합니다.
  function handleAdd(event) {
    event.preventDefault();
    const name = newName.trim();

    if (name === '') {
      setError('과목명을 입력해 주세요.');
      return;
    }

    const newCourse = {
      id: Date.now(),
      name: name,
      category: 'Major',
      completed: false,
    };

    setCourses(previous => [...previous, newCourse]);
    setNewName('');
    setError('');
  }

  // 선택한 과목의 완료 상태만 반대로 바꿉니다.
  function handleToggle(id) {
    setCourses(previous => previous.map(course => {
      if (course.id === id) {
        return { ...course, completed: !course.completed };
      }
      return course;
    }));
  }

  const doneCount = courses.filter(course => course.completed).length;
  const filteredCourses = courses.filter(course =>
    course.name.toLowerCase().includes(search.trim().toLowerCase())
  );

  return (
    <>
      <section className="stats" aria-label="과목 통계">
        <div className="stat"><span>전체 과목</span><strong>{courses.length}</strong></div>
        <div className="stat"><span>완료</span><strong className="green">{doneCount}</strong></div>
        <div className="stat"><span>진행 중</span><strong className="blue">{courses.length - doneCount}</strong></div>
      </section>
      <section className="panel">
        <div className="panel-header"><h2>My Courses</h2><span className="small-note">{courses.length} courses</span></div>
        <p className="todo">크리스마스까지 공부할 과목을 하나씩 추가해 보세요.</p>
        <form className="add-form" onSubmit={handleAdd}>
          <input className="input" value={newName} onChange={event => setNewName(event.target.value)} placeholder="새 과목명을 입력하세요" aria-label="새 과목명" />
          <button className="btn primary" type="submit">+ Add Course</button>
        </form>
        {error && <p className="error" role="alert">{error}</p>}
        <div className="tools">
          <input
            className="input"
            type="search"
            value={search}
            onChange={event => setSearch(event.target.value)}
            placeholder="과목명을 검색하세요"
            aria-label="과목명 검색"
          />
        </div>
        <div className="list-head"><span>COURSE</span><span>CATEGORY</span><span>ACTIONS</span></div>
        {courses.length === 0 && <div className="empty">등록된 과목이 없습니다.</div>}
        {courses.length > 0 && filteredCourses.length === 0 && (
          <div className="empty">검색 결과가 없습니다.</div>
        )}
        {filteredCourses.map(course => (
          <CourseItem key={course.id} course={course} onDelete={handleDelete} onToggle={handleToggle} />
        ))}
      </section>
    </>
  );
}
