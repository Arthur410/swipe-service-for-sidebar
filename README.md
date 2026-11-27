# Swipe service for sidebar

Пример боковой панели на Vue 2. На сенсорном экране потяните панель влево, чтобы закрыть, или потяните вправо за видимую кнопку, чтобы открыть. Кнопкой также можно управлять с клавиатуры.

## Запуск

Node.js 22 или 24. Установите зависимости через `npm ci` и запустите демо командой `npm run serve`.

- `npm run build` собирает статическое демо в `dist`.
- `npm run lint` проверяет исходники.
- `npm test` проверяет распознавание жестов и границы сдвига.

Сервис в `src/services/swipeDetect.mjs` распознаёт направление жеста и возвращает горизонтальное смещение. Компонент управляет отрисовкой и состоянием панели. Вертикальные жесты пропускаются для прокрутки. Касание без движения, отмена жеста и второй палец не должны менять состояние панели.

## Демонстрация

![firefox_vt3qv7Rqpc](https://github.com/Arthur410/swipe-service-for-sidebar/assets/67192703/bb94ae29-2b1d-4c05-b548-6e7b41d328d2)
![firefox_EO3upVRcsO](https://github.com/Arthur410/swipe-service-for-sidebar/assets/67192703/91eb8606-b84a-447f-9468-298090ece6a9)
![firefox_eeuy2slGM3](https://github.com/Arthur410/swipe-service-for-sidebar/assets/67192703/19cc3d03-05dd-478f-ba0d-265b5f95d28c)
