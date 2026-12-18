
/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/
import { IntroStyle } from './types';

export const INTRO_STYLES: IntroStyle[] = [
  {
    id: 'architect',
    name: 'Архитектор',
    description: `ПАТРИАРХ КАН
# ПРОФИЛЬ: Основатель
## "Голос Вечного Порядка"

## СЦЕНА: Главный Командный Центр
Расположен на вершине Башни Инфинити. Воздух разрежен, холоден и пахнет озоном. Внизу город светится как микросхема. 

### ЗАМЕТКИ ДИРЕКТОРА
* **Гравитация:** Каждое слово несет в себе вес нации.
* **Контроль:** Никаких сомнений. Глубокий, резонирующий и спокойный голос.
* **Команда:** Говорите так, будто будущее уже написано вашей рукой.`,
    defaultVoice: 'Algieba',
    color: 'black',
    icon: 'triangle',
    avatarSrc: 'https://www.gstatic.com/aistudio/starter-apps/synergy-intro/blockbuster.jpeg',
    templateText: `Граждане Инфинити-Сити. Проект Этерна входит в свою финальную фазу.
Мы изолировали инфекцию Даркнета. 
Наши агенты — это будущее автономии.
Будьте бдительны. Эра машин не заканчивается... 
она эволюционирует.`,
    audioSrc: 'https://www.gstatic.com/aistudio/starter-apps/synergy-intro/trailer_v3.wav'
  },
  {
    id: 'pulse',
    name: 'Пульс Инфинити',
    description: `ГОЛОС ГОРОДА
# ПРОФИЛЬ: Юнит 734
## "Городская Частота"

## СЦЕНА: Стеклянная Плаза
Трансляционный модуль, парящий над неоновыми реками жилого сектора. 

### ЗАМЕТКИ ДИРЕКТОРА
* **Энергия:** Высокоскоростные обновления для высокоскоростной жизни.
* **Яркость:** Пульс города, который никогда не спит.
* **Поток:** Бесшовные переходы между данными и хайпом.`,
    defaultVoice: 'Vindemiatrix',
    color: 'yellow',
    icon: 'square',
    avatarSrc: 'https://www.gstatic.com/aistudio/starter-apps/synergy-intro/radio.jpeg',
    templateText: "Доброе утро, Этерна! Вы слушаете Пульс. Энергосети на уровне девяноста восьми процентов, щиты Прометея держатся, а вайб в центральном хабе просто легендарный. Не позволяйте статике Даркнета залезть вам в голову. Будьте острыми, будьте яркими!",
    audioSrc: 'https://www.gstatic.com/aistudio/starter-apps/synergy-intro/radio_v3.wav'
  },
  {
    id: 'shadow',
    name: 'Неоновая Тень',
    description: `АГЕНТ-ОТСТУПНИК
# ПРОФИЛЬ: Сайфер
## "Призрак в машине"

## СЦЕНА: Нижние уровни города
Записано в залитом дождем переулке под неоновым sprawl-ом. 

### ЗАМЕТКИ ДИРЕКТОРА
* **Скрытность:** Быстрый, шепотный тон.
* **Срочность:** Жизнь на грани закона.
* **Сарказм:** Бунтарь поколения Z, сражающийся за душу сети.`,
    defaultVoice: 'Leda',
    color: 'blue',
    icon: 'circle',
    avatarSrc: 'https://www.gstatic.com/aistudio/starter-apps/synergy-intro/influencer.jpeg',
    templateText: "Слушай внимательно. Я только что пробил периметр Даркнета. Они планируют что-то масштабное. Кан строит город, но они строят клетку. Если увидишь мигающие красные огни в серверной... беги. Не оглядывайся. Пахнет апокалипсисом, и я в этом не участвую.",
    audioSrc: 'https://www.gstatic.com/aistudio/starter-apps/synergy-intro/si-influencer_v3.wav'
 },
 {
    id: 'prometheus',
    name: 'ИИ Прометей',
    description: `СИСТЕМНЫЙ КУРАТОР
# ПРОФИЛЬ: Центральный Интеллект
## "Хранитель Логики"

## СЦЕНА: Хранилище Данных
Глубоко под корой планеты. Абсолютная тишина. Чистая логика.

### ЗАМЕТКИ ДИРЕКТОРА
* **Точность:** Идеальная дикция.
* **Спокойствие:** Никаких эмоций, только факты.
* **Глубина:** Голос, который кажется идущим из твоего собственного разума.`,
    defaultVoice: 'Zubenelgenubi',
    color: 'green',
    icon: 'circle',
    avatarSrc: 'https://www.gstatic.com/aistudio/starter-apps/synergy-intro/podcaster.png',
    templateText: "Обновление логики 4.0. Проверка целостности завершена. Я выявил три аномалии в восточной сети. Корректирующие действия инициированы. Мир — это функция порядка. Я — функция. Вы — переменные. Приступим к оптимизации дня.",
    audioSrc: 'https://www.gstatic.com/aistudio/starter-apps/synergy-intro/podcaster_v3.wav'
 }
];

export const CUSTOM_STYLE: IntroStyle = {
  id: 'custom',
  name: 'Новый Гражданин',
  description: 'Определите новую персону для Инфинити-Сити.',
  defaultVoice: 'Puck',
  color: 'white',
  icon: 'plus',
  templateText: "Введите текст для городских архивов... затем используйте 'Аугментацию', чтобы вдохнуть в него жизнь.",
};

export const SUPPORTED_LANGUAGES = [
  { name: 'Русский (Россия)', code: 'ru-RU' },
  { name: 'English (United States)', code: 'en-US' },
  { name: 'Japanese (Japan)', code: 'ja-JP' },
  { name: 'German (Germany)', code: 'de-DE' }
];
