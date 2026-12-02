const workdays = [1, 2, 3, 4, 5];

const schedule = [
    { time: '06:30', title: 'Тан намаз' },
    { time: '07:20', title: 'Выход на работу', days: workdays },
    { time: '08:00', title: 'Начало работы', days: workdays },
    { time: '10:00', title: 'Объезд ситуационного центра', days: workdays },
    { time: '12:00–13:00', title: 'Обед', days: workdays },
    { time: '12:30', title: 'Бесин намаз' },
    { time: '13:00', title: 'Работа после обеда', days: workdays },
    { time: '15:00', title: 'Асыр намаз' },
    { time: '16:30', title: 'Акшам намаз' },
    { time: '17:00', title: 'Конец рабочего дня', days: workdays },
    { time: '17:15', title: 'Выход домой', days: workdays },
    { time: '18:00', title: 'Ужин' },
    { time: '19:00', title: 'Учёба онлайн', days: [1, 3, 5] },
    { time: '19:00', title: 'Чтение книги', days: [2, 4] },
    { time: '21:00', title: 'Куптан намаз' },
    { time: '22:30', title: 'Отбой' },
];

const weekdayFormat = new Intl.DateTimeFormat('ru-RU', { weekday: 'long' });
const dateFormat = new Intl.DateTimeFormat('ru-RU', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
});

const weekdayLabel = document.querySelector('#schedule-weekday');
const dateLabel = document.querySelector('#schedule-date');
const scheduleList = document.querySelector('#schedule-list');
let selectedDate = new Date();

function renderSchedule() {
    const weekday = selectedDate.getDay();
    const year = selectedDate.getFullYear();
    const month = String(selectedDate.getMonth() + 1).padStart(2, '0');
    const day = String(selectedDate.getDate()).padStart(2, '0');

    weekdayLabel.textContent = weekdayFormat.format(selectedDate);
    dateLabel.textContent = dateFormat.format(selectedDate);
    dateLabel.dateTime = `${year}-${month}-${day}`;

    const items = schedule.filter(({ days }) => !days || days.includes(weekday));
    const rows = items.map(({ time, title }) => {
        const row = document.createElement('li');
        const timeLabel = document.createElement('span');
        const titleLabel = document.createElement('span');

        timeLabel.className = 'schedule-time';
        timeLabel.textContent = time;
        titleLabel.textContent = title;
        row.append(timeLabel, titleLabel);

        return row;
    });

    scheduleList.replaceChildren(...rows);
}

function moveDay(offset) {
    selectedDate = new Date(
        selectedDate.getFullYear(),
        selectedDate.getMonth(),
        selectedDate.getDate() + offset,
        12,
    );
    renderSchedule();
}

document.querySelector('#previous-day').addEventListener('click', () => moveDay(-1));
document.querySelector('#next-day').addEventListener('click', () => moveDay(1));
document.querySelector('#today').addEventListener('click', () => {
    selectedDate = new Date();
    renderSchedule();
});

renderSchedule();
