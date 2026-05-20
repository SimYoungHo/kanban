// Supabase Initialization
const SUPABASE_URL = 'https://fjboothlgeffcztelgxx.supabase.co';
const SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImZqYm9vdGhsZ2VmZmN6dGVsZ3h4Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzkyNDAwMjQsImV4cCI6MjA5NDgxNjAyNH0.IFknBCnjZ0Q7az0oPiW3aM8_vcU450_9sX1g7j5cTNE';

// 글로벌로 선언된 supabase 객체와의 충돌을 피하기 위해 변수명을 supabaseClient로 변경합니다.
const supabaseClient = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

document.addEventListener('DOMContentLoaded', () => {
    // --- UI Elements ---
    const loginContainer = document.getElementById('login-container');
    const mainApp = document.getElementById('main-app');
    
    // Auth Buttons
    const btnLoginGoogle = document.getElementById('btn-login-google');
    const btnLoginGithub = document.getElementById('btn-login-github');
    const btnLogout = document.getElementById('btn-logout');

    // Kanban Elements
    const inputEl = document.getElementById('new-task-input');
    const addBtn = document.getElementById('add-task-btn');
    const taskLists = document.querySelectorAll('.task-list');

    let draggedCard = null;
    let tasks = [];
    let currentUser = null; // 현재 로그인한 사용자 정보

    // --- Authentication Logic ---

    // 인증 상태에 따른 UI 토글 및 초기화
    function handleAuthChange(session) {
        if (session) {
            currentUser = session.user;
            loginContainer.classList.add('hidden');
            mainApp.classList.remove('hidden');
            loadTasks(); // 사용자별 데이터 로드
        } else {
            currentUser = null;
            mainApp.classList.add('hidden');
            loginContainer.classList.remove('hidden');
        }
    }

    // 세션 체크 (초기 진입 시)
    async function checkSession() {
        console.log("1. checkSession 시작, 현재 URL:", window.location.href);
        const { data: { session }, error } = await supabaseClient.auth.getSession();
        
        if (error) {
            console.error("Session check error (401 등):", error);
        } else {
            console.log("2. 가져온 세션 정보:", session);
        }
        
        handleAuthChange(session);
    }

    // 세션 변경 리스너 (로그인, 로그아웃 이벤트 발생 시 자동 호출)
    supabaseClient.auth.onAuthStateChange((event, session) => {
        console.log("Auth Event 발생:", event, "세션:", session);
        handleAuthChange(session);
    });

    // 소셜 로그인 트리거
    async function signInWithProvider(provider) {
        console.log(`${provider} 로그인 시도... 리다이렉트 주소:`, window.location.origin);
        const { data, error } = await supabaseClient.auth.signInWithOAuth({
            provider: provider,
            options: {
                // 명시적으로 현재 접속 중인 주소로 리다이렉트 요청
                redirectTo: window.location.origin + window.location.pathname
            }
        });
        if (error) {
            alert('로그인 에러: ' + error.message);
            console.error("Login Error:", error);
        }
    }

    btnLoginGoogle.addEventListener('click', () => signInWithProvider('google'));
    btnLoginGithub.addEventListener('click', () => signInWithProvider('github'));

    // 로그아웃
    btnLogout.addEventListener('click', async () => {
        const { error } = await supabaseClient.auth.signOut();
        if (error) alert('로그아웃 에러: ' + error.message);
    });

    // 시작 시 세션 체크 실행
    checkSession();


    // --- Kanban Logic ---

    // 로컬 스토리지 키 생성 (사용자별 격리)
    function getStorageKey() {
        if (!currentUser) return null;
        return `kanban-tasks-${currentUser.id}`;
    }

    // 데이터 로드
    function loadTasks() {
        const storageKey = getStorageKey();
        if (!storageKey) return;

        const storedTasks = JSON.parse(localStorage.getItem(storageKey));
        
        if (storedTasks) {
            tasks = storedTasks;
        } else {
            // 처음 로그인한 사용자를 위한 기본 더미 데이터
            tasks = [
                { id: `task-${Date.now()}-1`, content: '작업 1 (예시)', status: 'todo' },
                { id: `task-${Date.now()}-2`, content: '작업 2 (예시)', status: 'todo' },
                { id: `task-${Date.now()}-3`, content: '작업 3 (예시)', status: 'in-progress' }
            ];
            saveTasks();
        }
        renderAllTasks();
    }

    // 데이터 저장
    function saveTasks() {
        const storageKey = getStorageKey();
        if (storageKey) {
            localStorage.setItem(storageKey, JSON.stringify(tasks));
        }
    }

    // 할 일 추가
    addBtn.addEventListener('click', addTask);
    inputEl.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') addTask();
    });

    function addTask() {
        const content = inputEl.value.trim();
        if (!content) return;

        const newTask = {
            id: `task-${Date.now()}`,
            content: content,
            status: 'todo' 
        };

        tasks.push(newTask);
        saveTasks();
        
        const card = createCardElement(newTask);
        document.getElementById('todo').querySelector('.task-list').appendChild(card);
        
        inputEl.value = ''; 
        inputEl.focus();
    }

    // 할 일 수정
    function editTask(taskId) {
        const task = tasks.find(t => t.id === taskId);
        if (!task) return;

        const newContent = prompt('작업 내용을 수정하세요:', task.content);
        if (newContent !== null && newContent.trim() !== '') {
            task.content = newContent.trim();
            saveTasks();
            
            const cardEl = document.getElementById(taskId);
            if (cardEl) {
                cardEl.querySelector('.card-content').textContent = task.content;
            }
        }
    }

    // 할 일 삭제
    function deleteTask(taskId) {
        if (!confirm('정말로 이 작업을 삭제하시겠습니까?')) return;

        tasks = tasks.filter(t => t.id !== taskId);
        saveTasks();

        const cardEl = document.getElementById(taskId);
        if (cardEl) {
            cardEl.remove();
        }
    }

    // DOM 요소 생성
    function createCardElement(task) {
        const card = document.createElement('div');
        card.className = 'card';
        card.draggable = true;
        card.id = task.id;
        
        const contentSpan = document.createElement('span');
        contentSpan.className = 'card-content';
        contentSpan.textContent = task.content;

        const actionsDiv = document.createElement('div');
        actionsDiv.className = 'card-actions';

        const editBtn = document.createElement('button');
        editBtn.textContent = '수정';
        editBtn.onclick = () => editTask(task.id);

        const deleteBtn = document.createElement('button');
        deleteBtn.textContent = '삭제';
        deleteBtn.onclick = () => deleteTask(task.id);

        actionsDiv.appendChild(editBtn);
        actionsDiv.appendChild(deleteBtn);

        card.appendChild(contentSpan);
        card.appendChild(actionsDiv);

        card.addEventListener('dragstart', (e) => {
            draggedCard = card;
            setTimeout(() => card.classList.add('dragging'), 0);
            e.dataTransfer.setData('text/plain', card.id);
        });

        card.addEventListener('dragend', () => {
            draggedCard = null;
            card.classList.remove('dragging');
        });

        return card;
    }

    // 전체 렌더링
    function renderAllTasks() {
        taskLists.forEach(list => list.innerHTML = '');

        tasks.forEach(task => {
            const card = createCardElement(task);
            const column = document.getElementById(task.status);
            if (column) {
                column.querySelector('.task-list').appendChild(card);
            }
        });
    }

    // 드래그 앤 드롭 이벤트
    taskLists.forEach(list => {
        list.addEventListener('dragover', (e) => {
            e.preventDefault(); 
            list.classList.add('drag-over');
        });

        list.addEventListener('dragleave', () => {
            list.classList.remove('drag-over');
        });

        list.addEventListener('drop', (e) => {
            e.preventDefault();
            list.classList.remove('drag-over');
            
            if (draggedCard) {
                const taskId = draggedCard.id;
                const newStatus = list.parentElement.id; 

                const task = tasks.find(t => t.id === taskId);
                if (task && task.status !== newStatus) {
                    task.status = newStatus;
                    saveTasks();
                }

                list.appendChild(draggedCard);
            }
        });
    });
});
