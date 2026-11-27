# ProSwim. News — автоматизация публикаций

**Схема:** Google Sheet (календарь) → `Approval.gs` (запрос одобрения владельцу) → **ваше «Approve»** → `Publisher.gs` (каждые 15 мин) → Instagram Graph API (Reels / карусели) + YouTube Data API (Shorts / long) → ID публикаций записываются обратно в таблицу, файлы переносятся в `06_Published_Archive`, отчёт приходит на email.

## Одобрение перед публикацией (обязательно)

**Без вашего «Approve» не публикуется ничего.**

1. За 48 часов до времени поста (настраивается) вам приходит письмо **«Approve? W01-8 · Instagram (carousel post) · Tue Dec 1 07:30 ET»**. В письме:
   - **ЧТО** — все слайды или обложка, ссылка на видео, полный текст подписи с хэштегами, заголовок YouTube;
   - **ГДЕ** — Instagram Reels + YouTube Shorts / Instagram-карусель / YouTube;
   - **КОГДА** — день и время по Торонто;
   - статус прав на материал.
2. Кнопки **✅ APPROVE** / **❌ REJECT** / **👁 Open preview**. Ссылки подписаны секретным ключом: подделать их нельзя.
3. Approve: статус «Approved», пост выйдет точно в указанное время. Reject: «Rejected», пост не выйдет.
4. Если не ответить до времени публикации, пост **не** публикуется (статус «Missed — not approved»), и приходит письмо.
5. Одобрить можно и прямо в таблице: поставить `status = Approved` и дату в `approved_at`.

Статусы: `Planned` → `Ready — needs footage` → `Ready` (файлы вписаны в `media_file_ids`) → `Awaiting approval` → `Approved` → `Published`.
Другие исходы: `Rejected`, `Missed — not approved`, `Error` (причина в `last_error`).

## Процесс подготовки

1. Тренер снимает материал по сценарию из `02_Ready_To_Publish/Wxx/... Post Packages` и кладёт исходники в `07_Raw_Footage_Coach_Pavlo`.
2. Монтаж (9:16, 1080×1920, ≤ 90 с) → файл в `03_In_Production`. Обложка уже лежит в папке недели.
3. В `media_file_ids` вписать Drive ID: для Reel — `видео, обложка`; для карусели — слайды по порядку (у готовых каруселей уже заполнено).
4. Для `LINK_ONLY`: проверить, что в ролике нет чужих кадров, и поставить `media_check = OWN FOOTAGE OK`.
5. `status = Ready`. Дальше система сама запросит ваше одобрение.

## Подключение (один раз)

1. Instagram переводится в **Business/Creator** и привязывается к странице Facebook. В Meta for Developers создаётся приложение с правами `instagram_basic`, `instagram_content_publish`, `pages_show_list`; получается **long-lived token** и `IG_USER_ID`.
2. Supabase (проект PRO SWIM): создаётся **приватный** bucket `social-media`. Instagram скачивает видео по ссылке, поэтому скрипт загружает файл туда и выдаёт подписанную ссылку на 1 час.
3. Открыть таблицу → **Extensions → Apps Script** → вставить `Publisher.gs`. Затем **Services → YouTube Data API v3**.
4. Вставить второй файл `Approval.gs` (+ → Script).
5. **Deploy → New deployment → Web app**: Execute as **Me**, Who has access **Anyone**. Скопировать URL.
6. **Project Settings → Script properties**: `IG_USER_ID`, `IG_ACCESS_TOKEN`, `SUPABASE_URL`, `SUPABASE_SERVICE_KEY`, `SUPABASE_BUCKET`, `ADMIN_EMAIL`, `OWNER_EMAIL` (кто одобряет), `APPROVAL_SECRET` (длинная случайная строка), `WEBAPP_URL` (из шага 5), `APPROVAL_WINDOW_HOURS` (по умолчанию 48), `ARCHIVE_FOLDER_ID` (= `1lvIDgFkuSCUdq2L404GXz5uzBPhGjGD0`).
7. Запустить `setup()` и войти в Google-аккаунт, к которому привязан YouTube-канал ProSwim.
8. Проверка: тестовая карусель со `status = Ready` и временем через 2 часа → приходит письмо → Approve → пост выходит в назначенное время.

Ключи хранятся **только** в Script properties: не в таблице и не в коде.

## Ограничения

- Instagram API: до 50 публикаций в сутки. Reels 3–90 с. Музыку из библиотеки Instagram через API добавить нельзя, поэтому музыка вшивается при монтаже и должна быть royalty-free.
- YouTube: квота API ~6 загрузок в сутки на проект (по умолчанию 10 000 единиц, загрузка = 1 600). Для 1–2 видео в день этого хватает.
- Stories через API не публикуются по расписанию. Их публикует SMM вручную по ежедневному дайджесту (письмо в 7:00).
