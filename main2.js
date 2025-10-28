const STATION_NAMES = [
    "북악중학교", 
    "봉국사", 
    "정릉2동주민센터", 
    "숭덕초교", 
    "정릉길음시장", 
    "길음역",
];


const TARGET_STATION = "길음역";


const stationDisplay = document.getElementById('station-display');
const actionButton = document.getElementById('action-button');
const message = document.getElementById('message');

let intervalId = null; 
let isRunning = false; 


function changeStation() {
    const randomIndex = Math.floor(Math.random() * STATION_NAMES.length);
    stationDisplay.textContent = STATION_NAMES[randomIndex];

    if (stationDisplay.textContent === TARGET_STATION) {
        stationDisplay.style.color = 'red'; 
    } else {
        stationDisplay.style.color = '#007bff';
    }
}


function toggleGame() {
    if (!isRunning) {
 
        actionButton.textContent = '하차벨';
        actionButton.style.backgroundColor = '#dc3545'; // 정지 버튼 색상 (빨간색)
        message.textContent = `목표 정류장: ${TARGET_STATION}에서 멈추세요!`;
        

        intervalId = setInterval(changeStation, 100); 
        isRunning = true;
        
    } else {
        // 게임 정지 (STOP)
        
        // 타이머 멈추기
        clearInterval(intervalId);
        isRunning = false;
        
        // 결과 확인
        const finalStation = stationDisplay.textContent;
        
        if (finalStation === TARGET_STATION) {
            // 성공!
            message.textContent = `축하합니다! ${TARGET_STATION}에서 정확히 내리셨습니다.`;
            message.classList.remove('lose');
            message.classList.add('win');
            stationDisplay.style.borderColor = 'green';

        } else {
            // 실패!
            message.textContent = `실패! ${finalStation}에서 내려서 어느세월에 집가려고..`;
            message.classList.remove('win');
            message.classList.add('lose');
            stationDisplay.style.borderColor = 'red';
        }
        
        // 버튼 텍스트를 "다시 시작"으로 변경
        actionButton.textContent = '다시 시작';
        actionButton.style.backgroundColor = '#17a2b8'; 
    }
}

// 버튼 클릭 이벤트 리스너 등록
actionButton.addEventListener('click', toggleGame);