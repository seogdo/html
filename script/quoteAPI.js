export async function fetchTodayQuote() {
    try {
        const response = await fetch('https://quotable.io');
        
        if (!response.ok) {
            throw new Error('네트워크 응답 주소에 오류가 발생했습니다.');
        }
        
        const data = await response.json();
        return `💬 "${data.content}" — ${data.author}`;
    } catch (error) {
        console.error('명언 로드 실패:', error);
        const fallbackQuotes = [
            "💬 고통 없는 프로세스는 없다. 매일의 루틴이 위대함을 만든다.",
            "💬 내일을 바꾸는 유일한 방법은 오늘 나의 할 일을 마치는 것이다.",
            "💬 웹 표준 시맨틱 태그 설계는 사용자 접근성을 향상시키는 첫걸음이다."
        ];
        const randomIndex = Math.floor(Math.random() * fallbackQuotes.length);
        return fallbackQuotes[randomIndex];
    }
}