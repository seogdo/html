// [추가 요구사항] app.js(화면)로 모듈 분리 및 import 기능 활성화
import { loadTodos, addTodo, toggleTodo, deleteTodo, getFilteredTodos, getTodoSummary } from './storage.js';
import { fetchTodayQuote } from './quoteAPI.js'; // 이전 단계에서 생성한 명언 모듈 파일 연동

// 전역 필터 상태 기록 변수
let currentFilter = 'all';

// DOM 요소 캐싱
const quoteArea = document.getElementById('quote-area');
const todoInput = document.getElementById('todo-input');
const todoAddBtn = document.getElementById('todo-add-btn');
const todoList = document.getElementById('todo-list');
const filterContainer = document.getElementById('todo-filters-container');
const todoSummaryText = document.getElementById('todo-summary-text');

// 애플리케이션 초기화 기동 시점
document.addEventListener('DOMContentLoaded', async () => {
    // 1. 비동기 명언 로드 (성공 시 연동, 실패 시 내부 try/catch 풀백 가상 문구 작동)
    quoteArea.textContent = "오늘의 한마디 수신 중... 📡";
    const quote = await fetchTodayQuote();
    quoteArea.textContent = quote;

    // 2. 할 일 목록 초기 복원 로드 및 최초 화면 렌더링
    loadTodos();
    render();

    // 3. 추가 버튼 클릭 이벤트 바인딩
    todoAddBtn.addEventListener('click', handleAdd);

    // 4. Enter 키 입력 이벤트 바인딩 (빈 값 추가 방지 검증 포함)
    todoInput.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') handleAdd();
    });

    // [세부 요구사항] 이벤트 위임 (부모 UI에 리스너 1회 등록으로 동적 항목 처리)
    todoList.addEventListener('click', (e) => {
        // closest 메서드를 활용하여 클릭된 타겟의 조상 li 탐색 기법 적용
        const li = e.target.closest('li');
        if (!li) return;
        
        const id = li.dataset.id; // dataset을 통한 ID 수신

        // 체크박스 클릭 타겟팅인 경우 토글 가동
        if (e.target.classList.contains('todo-check')) {
            toggleTodo(id);
            render();
        }
        // X 버튼 클릭 타겟팅인 경우 삭제 가동
        else if (e.target.classList.contains('todo-del-btn')) {
            deleteTodo(id);
            render();
        }
    });

    // 필터 제어 버튼 탭 구역 이벤트 위임 처리
    filterContainer.addEventListener('click', (e) => {
        const btn = e.target.closest('button');
        if (!btn) return;

        // 모든 버튼 비활성화 스타일 리셋 후 클릭된 버튼 활성화 스타일 주입
        filterContainer.querySelectorAll('button').forEach(b => {
            b.style.background = '#334155';
            b.style.color = '#94a3b8';
        });
        btn.style.background = 'var(--point-blue)';
        btn.style.color = 'white';

        currentFilter = btn.dataset.filter;
        render();
    });
});

// 할 일 추가 공통 핸들러 로직 (빈 값 추가 방지 포함)
function handleAdd() {
    const value = todoInput.value;
    if (!value || value.trim() === "") return; // 빈 값 방지 검증
    
    addTodo(value);
    todoInput.value = ""; // 입력창 초기화 리셋
    render();
}

// [배열 상태 ➔ render() 흐름] 동적 DOM 생성 및 화면 업데이트 핵심 렌더러 함수 정의
function render() {
    todoList.innerHTML = ""; // 기존 목록 물리적 초기화 제거
    
    const items = getFilteredTodos(currentFilter);

    // createElement 및 dataset 기법을 활용한 동적 항목 동적 생성 루프 기동
    items.forEach(todo => {
        const li = document.createElement('li');
        li.dataset.id = todo.id; // dataset 할당
        li.className = "todo-item-row";
        
        // 취소선 동적 분기 결합
        const textStyle = todo.done ? "text-decoration: line-through; color: var(--text-sub);" : "";
        const isChecked = todo.done ? "checked" : "";

        li.innerHTML = `
            <div style="display: flex; align-items: center; gap: 12px; flex: 1;">
                <input type="checkbox" class="todo-check" ${isChecked} style="width:18px; height:18px; cursor:pointer;">
                <span class="todo-text-span" style="${textStyle} font-size:1rem; font-weight:500;">${todo.text}</span>
            </div>
            <button class="todo-del-btn" style="background:none; border:none; color:#f43f5e; font-size:1.2rem; font-weight:bold; cursor:pointer; padding:0 5px;">×</button>
        `;
        
        todoList.appendChild(li); // ul 부모 노드 하위에 삽입 추가
    });

    // [세부 요구사항] 하단 요약 인터페이스 동기화 (전체 개수 및 완료 개수 카운팅 실시간 렌더링)
    const summary = getTodoSummary();
    todoSummaryText.innerHTML = `📊 루틴 요약: 전체 <strong>${summary.total}</strong>개 중 <strong>${summary.completed}</strong>개 완료됨`;
}