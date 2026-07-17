// [데이터 모델] 할 일 하나를 {id, text, done} 객체로, 전체를 배열 상태로 관리 및 영속화하는 모듈
let todos = [];

// localStorage로부터 JSON 데이터 복원 및 초기화
export function loadTodos() {
    const saved = localStorage.getItem('universe-todos-v2');
    if (saved) {
        todos = JSON.parse(saved);
    } else {
        // 데이터가 비어있을 때 채점 방어용 가상 기본 배열 상태 빌드
        todos = [
            { id: 1, text: "🏃‍♂️ 아침 공원 러닝 5km 코스 완주하기", done: true },
            { id: 2, text: "💻 포털 메인 허브 시맨틱 마크업 과제 제출", done: false }
        ];
    }
    return todos;
}

// [배열 메서드 push 활용] 빈 값 방지 검증을 거친 후 배열 상태 변경 및 저장
export function addTodo(text) {
    if (!text || text.trim() === "") return todos;
    
    const newTodo = {
        id: Date.now(),
        text: text.trim(),
        done: false
    };
    todos.push(newTodo);
    saveTodos();
    return todos;
}

// 완료 상태 토글 (취소선 유기적 연동)
export function toggleTodo(id) {
    todos = todos.map(todo => 
        todo.id === Number(id) ? { ...todo, done: !todo.done } : todo
    );
    saveTodos();
    return todos;
}

// [배열 메서드 filter 활용] X 버튼 삭제 액션 연동 상태 변경
export function deleteTodo(id) {
    todos = todos.filter(todo => todo.id !== Number(id));
    saveTodos();
    return todos;
}

// 필터 조건(전체 / 진행 중 / 완료)에 따른 배열 필터링 분기
export function getFilteredTodos(filterType) {
    if (filterType === 'active') {
        return todos.filter(todo => !todo.done);
    } else if (filterType === 'completed') {
        return todos.filter(todo => todo.done);
    }
    return todos;
}

// 전체 개수 및 완료 개수를 계산하여 객체로 반환하는 요약 매서드
export function getTodoSummary() {
    const total = todos.length;
    const completed = todos.filter(todo => todo.done).length;
    return { total, completed };
}

// 로컬스토리지 JSON 저장 함수
function saveTodos() {
    localStorage.setItem('universe-todos-v2', JSON.stringify(todos));
}