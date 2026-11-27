# ProSwim. News — автоматизация публикаций

**Схема:** Google Sheet (календарь) → Apps Script `Publisher.gs` (каждые 15 мин) → Instagram Graph API (Reels / карусели) + YouTube Data API (Shorts / long) → ID публикаций записываются обратно в таблицу, файлы переносятся в `06_Published_Archive`, отчёт приходит на email.

## Процесс (человек + автомат)

1. Тренер снимает материал по сценарию из `02_Ready_To_Publish/Wxx/... Post Packages` и кладёт исходники в `07_Raw_Footage_Coach_Pavlo`.
2. Монтаж (9:16, 1080×1920, ≤ 90 с) → файл в `03_In_Production`. Обложка уже лежит в папке недели (`Wxx-N_cover.png`).
3. В таблице в колонку `media_file_ids` вписываются Drive ID: для Reel — `видео, обложка`; для карусели — ID слайдов по порядку (у готовых каруселей уже заполнено).
4. Для строк `LINK_ONLY`: проверить, что в ролике нет чужих кадров, и поставить `media_check = OWN FOOTAGE OK`.
5. `status = Scheduled`. Публикатор выпустит пост в указанное время (ET).

Статусы: `Planned` → `Ready` / `Ready — needs footage` → `Scheduled` → `Published` / `Error` (причина в `last_error`).

## Подключение (один раз)

1. Instagram переводится в **Business/Creator** и привязывается к странице Facebook. В Meta for Developers создаётся приложение с правами `instagram_basic`, `instagram_content_publish`, `pages_show_list`; получается **long-lived token** и `IG_USER_ID`.
2. Supabase (проект PRO SWIM): создаётся **приватный** bucket `social-media`. Instagram скачивает видео по ссылке, поэтому скрипт загружает файл туда и выдаёт подписанную ссылку на 1 час.
3. Открыть таблицу → **Extensions → Apps Script** → вставить `Publisher.gs`. Затем **Services → YouTube Data API v3**.
4. **Project Settings → Script properties**: `IG_USER_ID`, `IG_ACCESS_TOKEN`, `SUPABASE_URL`, `SUPABASE_SERVICE_KEY`, `SUPABASE_BUCKET`, `ADMIN_EMAIL`, `ARCHIVE_FOLDER_ID` (= `1lvIDgFkuSCUdq2L404GXz5uzBPhGjGD0`).
5. Запустить `setup()` и войти в Google-аккаунт, к которому привязан YouTube-канал ProSwim.
6. Проверка: одна тестовая карусель со `status = Scheduled` и временем в прошлом → через ≤ 15 мин она на Instagram.

Ключи хранятся **только** в Script properties: не в таблице и не в коде.

## Ограничения

- Instagram API: до 50 публикаций в сутки. Reels 3–90 с. Музыку из библиотеки Instagram через API добавить нельзя, поэтому музыка вшивается при монтаже и должна быть royalty-free.
- YouTube: квота API ~6 загрузок в сутки на проект (по умолчанию 10 000 единиц, загрузка = 1 600). Для 1–2 видео в день этого хватает.
- Stories через API не публикуются по расписанию. Их публикует SMM вручную по ежедневному дайджесту (письмо в 7:00).
