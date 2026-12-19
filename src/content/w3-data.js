const D = (page, title) => ({ title: `Laravel 11: ${title}`, url: `https://laravel.com/docs/11.x/${page}` });
const PG = (page, title) => ({ title: `PostgreSQL: ${title}`, url: `https://www.postgresql.org/docs/current/${page}` });

export default {
  id: 'w3',
  title: 'Мир 3 · Данные',
  levels: [
    {
      id: 'db-eloquent',
      title: 'Eloquent: модели, связи, casts',
      short: 'Eloquent',
      intro: `
**Eloquent** — Active Record: модель знает, как себя сохранить (\`$lead->save()\`). В Doctrine (Data Mapper) это делает отдельный EntityManager.

- \`$fillable\` — белый список полей для массового заполнения (\`create([...])\`, \`fill()\`). Поле не в списке молча **игнорируется**. \`$guarded\` — наоборот, чёрный список.
- **casts** — как превращать колонку в PHP-значение и обратно: \`'status' => LeadStatus::class\`, \`'meta' => 'array'\`, \`'paid_at' => 'immutable_datetime'\`, \`'amount' => 'integer'\`. В Laravel 11 их пишут методом \`casts(): array\`.
- Связи: \`hasMany\` / \`belongsTo\` (внешний ключ у того, кто **belongsTo**), \`hasOne\`, \`belongsToMany\` (через pivot-таблицу).
- \`$partner->leads()\` — построитель запроса (можно дописывать условия), \`$partner->leads\` — уже загруженная коллекция.
- \`$partner->leads()->create([...])\` сам проставит \`partner_id\`.
- \`refresh()\` — перечитать модель из БД; \`updateOrCreate($find, $values)\` — найти по условию и обновить, иначе создать.
- **SoftDeletes**: \`delete()\` проставляет \`deleted_at\`, обычные запросы такие строки не видят; \`withTrashed()\`, \`forceDelete()\`.`,
      links: [D('eloquent', 'Eloquent'), D('eloquent-relationships', 'связи'), D('eloquent-mutators#attribute-casting', 'casts')],
      tasks: [
        {
          id: 'de-1', type: 'choice',
          q: 'В модели `$fillable = [\'name\', \'phone\']`. Вызов `Lead::create([\'name\' => \'A\', \'phone\' => \'1\', \'status\' => \'sent\'])`. Что со `status`?',
          options: [
            'Молча проигнорирован: в БД будет значение по умолчанию',
            'Сохранится sent',
            'Будет MassAssignmentException всегда',
            'Запрос упадёт с SQL-ошибкой',
          ],
          answer: 0,
          explain: 'По умолчанию лишние поля тихо отбрасываются. `Model::preventSilentlyDiscardingAttributes()` в dev-окружении превращает это в исключение — полезно ловить такие баги.',
        },
        {
          id: 'de-2', type: 'choice',
          q: 'У лида поле `partner_id`. Какая связь в модели Lead?',
          options: ['`belongsTo(Partner::class)`', '`hasOne(Partner::class)`', '`hasMany(Partner::class)`', '`belongsToMany(Partner::class)`'],
          answer: 0,
          explain: 'Правило: у кого внешний ключ, тот `belongsTo`. У Partner обратная связь — `hasMany(Lead::class)`.',
        },
        {
          id: 'de-3', type: 'blank',
          q: 'Laravel 11: опиши casts модели выплаты.',
          code: `protected function ___(): array
{
    return [
        'status' => PayoutStatus::class,
        'meta' => '___',
        'paid_at' => 'immutable_datetime',
    ];
}`,
          answer: ['casts', 'array'],
          extra: ['cast', 'json_decode', 'attributes'],
          explain: 'Метод `casts()` (Laravel 11) вместо свойства `$casts`. `\'array\'` хранит JSON в колонке и отдаёт PHP-массив. `immutable_datetime` → CarbonImmutable.',
        },
        {
          id: 'de-4', type: 'choice',
          q: 'Чем `$partner->leads()->where(\'status\', \'new\')->get()` отличается от `$partner->leads->where(\'status\', \'new\')`?',
          options: [
            'Первое фильтрует в SQL, второе грузит все лиды партнёра и фильтрует коллекцию в PHP',
            'Ничем',
            'Второе не работает',
            'Первое кэшируется, второе нет',
          ],
          answer: 0,
          explain: 'Скобки = запрос. Без скобок = свойство, которое загружает всю связь (и запоминает её). На больших объёмах разница огромная.',
        },
        {
          id: 'de-5', type: 'choice',
          q: 'Модель с SoftDeletes, вызвали `$lead->delete()`. Что произошло?',
          options: [
            'В `deleted_at` записано текущее время; `Lead::query()` эту строку больше не видит',
            'Строка удалена из таблицы',
            'Поле `status` стало deleted',
            'Ничего, нужен `forceDelete()`',
          ],
          answer: 0,
          explain: 'Найти удалённые: `withTrashed()` или `onlyTrashed()`, вернуть: `restore()`, удалить по-настоящему: `forceDelete()`. Помни про уникальные индексы: «удалённая» строка их всё ещё занимает.',
        },
        {
          id: 'de-6', type: 'choice',
          q: 'Что делает `Lead::updateOrCreate([\'phone\' => $p, \'offer\' => $o], [\'name\' => $n])`?',
          options: [
            'Ищет по phone+offer: нашёл — обновляет name, нет — создаёт с phone, offer и name',
            'Всегда создаёт новую строку',
            'Обновляет все лиды с таким телефоном',
            'Атомарно, без гонок, как upsert в SQL',
          ],
          answer: 0,
          explain: 'Это SELECT + INSERT/UPDATE двумя запросами: при параллельных вызовах возможен дубль. Для атомарности нужен уникальный индекс (и `upsert()` или перехват ошибки).',
        },
        {
          id: 'de-7', type: 'output', php: '8.4',
          q: 'Как работает cast в enum — модель на чистом PHP. Что выведет?',
          code: `<?php
enum LeadStatus: string { case New = 'new'; case Sent = 'sent'; }

$row = ['id' => 1, 'status' => 'sent'];          // как лежит в БД
$status = LeadStatus::from($row['status']);       // cast при чтении
$row['status'] = LeadStatus::New->value;          // cast при записи

echo $status->name, ' ', $row['status'];`,
          options: ['Sent new', 'sent New', 'Sent New', 'sent new'],
          answer: 0,
          explain: '`name` — имя case (`Sent`), `value` — значение в БД (`new`). Cast делает это преобразование автоматически при чтении и записи атрибута.',
        },
      ],
    },
    {
      id: 'db-queries',
      title: 'Запросы, N+1 и коллекции',
      short: 'N+1',
      intro: `
**N+1**: получили 50 лидов одним запросом, а потом в цикле \`$lead->partner->name\` — ещё 50 запросов. Лечится **eager loading**: \`Lead::with('partner')->get()\` — всего 2 запроса.

- \`with('partner:id,name')\` — загрузить только нужные колонки (id обязателен).
- \`load('partner')\` — догрузить связь для уже полученной коллекции.
- \`whereHas('leads', fn ($q) => ...)\` — фильтр «есть связанные записи с условием» (подзапрос EXISTS).
- \`withCount('leads')\` — посчитать связанные без загрузки.
- \`Model::preventLazyLoading()\` в dev — исключение при ленивой загрузке, ловит N+1 на этапе разработки.

**Коллекции** (\`collect([...])\`, результат \`get()\`): \`map\`, \`filter\`, \`pluck\`, \`keyBy\`, \`groupBy\`, \`sortBy\`, \`sum\`, \`first\`. После \`filter\` ключи сохраняются — \`->values()\` переиндексирует (важно для JSON: иначе вместо массива получится объект).

**Хелперы**: \`data_get($arr, '0.teams', [])\` — безопасный доступ по «точечному» пути; \`str($x)->trim()->length()\` — fluent-строки.`,
      links: [D('eloquent-relationships#eager-loading', 'eager loading'), D('collections', 'коллекции'), D('helpers#method-data-get', 'data_get')],
      tasks: [
        {
          id: 'dq-1', type: 'bug',
          q: 'Где здесь N+1?',
          code: `$leads = Lead::query()
    ->where('status', LeadStatus::New)
    ->latest()
    ->limit(50)
    ->get();

return $leads->map(fn (Lead $l) => [
    'id' => $l->id,
    'partner' => $l->partner->name,
]);`,
          answer: 8,
          explain: '`$l->partner` грузит партнёра отдельным запросом для каждого лида: 1 + 50 запросов. Решение: `->with(\'partner:id,name\')` в запросе.',
        },
        {
          id: 'dq-2', type: 'choice',
          q: 'Сколько SQL-запросов выполнит `Lead::with(\'partner\', \'offer\')->get()` для 1000 лидов?',
          options: ['3', '1', '1001', '2001'],
          answer: 0,
          explain: 'Один запрос за лидами + по одному на каждую связь (`WHERE id IN (...)`). Количество не растёт с числом строк — это и проверяют в тестах на N+1.',
        },
        {
          id: 'dq-3', type: 'output', php: '8.4',
          q: 'Почему нужен `values()` после filter: то же поведение в чистом PHP. Что выведет?',
          code: `<?php
$items = [10, 25, 3, 40];
$big = array_filter($items, fn ($x) => $x > 20);
echo json_encode($big), ' ', json_encode(array_values($big));`,
          options: ['{"1":25,"3":40} [25,40]', '[25,40] [25,40]', '{"0":25,"1":40} [25,40]', '[25,40] {"1":25,"3":40}'],
          answer: 0,
          explain: 'filter сохраняет ключи 1 и 3 → в JSON это объект, фронт ждёт массив. Коллекции Laravel ведут себя так же: `->filter()->values()`.',
        },
        {
          id: 'dq-4', type: 'blank',
          q: 'Партнёры, у которых есть хотя бы один лид в статусе failed, плюс количество их лидов.',
          code: `Partner::query()
    ->___('leads', fn ($q) => $q->where('status', 'failed'))
    ->___('leads')
    ->get();`,
          answer: ['whereHas', 'withCount'],
          extra: ['with', 'has', 'count'],
          explain: '`whereHas` фильтрует через EXISTS, `withCount` добавляет атрибут `leads_count` подзапросом, не загружая сами лиды.',
        },
        {
          id: 'dq-5', type: 'output', php: '8.4',
          q: '`data_get` против `??`. Аналог на чистом PHP. Что выведет?',
          code: `<?php
function dget(mixed $target, string $path, mixed $default = null): mixed {
    foreach (explode('.', $path) as $seg) {
        if (is_array($target) && array_key_exists($seg, $target)) $target = $target[$seg];
        else return $default;
    }
    return $target;
}
$payload = [['teams' => ['alpha']]];
echo json_encode(dget($payload, '0.teams', [])), ' ', json_encode(dget([], '0.teams', []));`,
          options: ['["alpha"] []', '["alpha"] null', 'null []', 'Warning'],
          answer: 0,
          explain: '`data_get` проходит путь по сегментам и возвращает значение по умолчанию на любом отсутствующем уровне. Плюс: умеет звёздочку `items.*.id` и объекты.',
        },
        {
          id: 'dq-6', type: 'order',
          q: 'Коллекция: сумма выплат по партнёрам, только где сумма > 0, отсортировано по убыванию.',
          lines: [
            'collect($payouts)',
            "    ->groupBy('partner_id')",
            "    ->map(fn ($rows) => $rows->sum('amount'))",
            '    ->filter(fn (int $sum) => $sum > 0)',
            '    ->sortDesc()',
          ],
          explain: 'groupBy → коллекция коллекций по ключу, map сворачивает каждую группу в сумму. Ключи (partner_id) сохраняются — здесь это то, что нужно.',
        },
        {
          id: 'dq-7', type: 'choice',
          q: 'Как в тесте доказать, что N+1 нет?',
          options: [
            'Посчитать запросы (`DB::enableQueryLog()` или слушатель) для 2 и для 20 строк: число не должно расти',
            'Проверить, что ответ пришёл за 100 мс',
            'Проверить статус 200',
            'Никак, только глазами в Telescope',
          ],
          answer: 0,
          explain: 'Сравнение количества запросов при разном объёме данных — надёжный признак. Время ответа в тестах нестабильно.',
        },
      ],
    },
    {
      id: 'db-pg',
      title: 'PostgreSQL: типы, ограничения, индексы',
      short: 'PostgreSQL',
      intro: `
Пункт KPI второго месяца: «выбор типов для идентификаторов, денежных значений и времени; ограничения unique, foreign key и check; индексы и планы запросов».

- **Идентификаторы**: \`bigint\` (в миграции \`id()\` — \`bigserial\`/identity) или \`uuid\`. uuid удобен, когда id создаётся вне БД или его нельзя угадывать.
- **Деньги**: никогда не \`float\`. Либо целые копейки в \`bigint\`, либо \`numeric(15,2)\` с явной точностью. Валюту храним рядом.
- **Время**: \`timestamptz\` (\`timestampTz()\` в миграции) хранит момент времени в UTC и не путается при смене часового пояса. \`date\` — для «дня отчёта» без времени.
- **Ограничения** — последняя линия защиты: \`unique\` (в т.ч. составной), \`foreign key\` (\`constrained()->restrictOnDelete()\`), \`check\` (\`amount >= 0\`). Приложение может ошибиться, БД — нет.
- **Индексы**: B-tree по колонкам из WHERE/ORDER BY. Составной \`(partner_id, created_at)\` работает для запросов по \`partner_id\` и по \`partner_id + created_at\`, но не по одному \`created_at\` (правило левого префикса).
- **EXPLAIN ANALYZE** показывает план: \`Seq Scan\` по большой таблице — повод подумать об индексе.`,
      links: [PG('datatype-numeric.html', 'числовые типы'), PG('datatype-datetime.html', 'дата и время'), PG('ddl-constraints.html', 'ограничения'), PG('indexes-multicolumn.html', 'составные индексы'), PG('using-explain.html', 'EXPLAIN')],
      tasks: [
        {
          id: 'dp-1', type: 'output', php: '8.4',
          q: 'Почему деньги не хранят во float? Что выведет?',
          code: `<?php
$a = 0.1 + 0.2;
var_dump($a == 0.3);
echo 10 + 20 === 30 ? 'копейки ok' : 'копейки fail';`,
          options: ['bool(false) копейки ok', 'bool(true) копейки ok', 'bool(false) копейки fail', 'bool(true) копейки fail'],
          answer: 0,
          explain: 'Двоичная дробь не представляет 0.1 точно. Целые копейки (или `numeric` в БД + строки/BCMath в PHP) считают без потерь.',
        },
        {
          id: 'dp-2', type: 'choice',
          q: 'Какой тип выбрать для момента оплаты выплаты?',
          options: ['`timestamptz`', '`timestamp` без зоны', '`varchar(20)`', '`date`'],
          answer: 0,
          explain: '`timestamptz` хранит абсолютный момент (в UTC) и правильно переводит в зону сессии. `timestamp` без зоны — «настенные часы» неизвестно какого города.',
        },
        {
          id: 'dp-3', type: 'choice',
          q: 'Индекс `(partner_id, created_at)`. Какой запрос **не** сможет эффективно им воспользоваться?',
          options: [
            '`WHERE created_at > now() - interval \'1 day\'`',
            '`WHERE partner_id = 5`',
            '`WHERE partner_id = 5 AND created_at > ...`',
            '`WHERE partner_id = 5 ORDER BY created_at DESC`',
          ],
          answer: 0,
          explain: 'Составной индекс отсортирован сначала по partner_id. Без условия на первую колонку поиск по второй не сузить (правило левого префикса).',
        },
        {
          id: 'dp-4', type: 'blank',
          q: 'Миграция выплат: деньги в копейках, внешний ключ без каскадного удаления, ключ идемпотентности уникален.',
          code: `Schema::create('payouts', function (Blueprint $table) {
    $table->id();
    $table->foreignId('partner_id')->constrained()->___();
    $table->___('amount');
    $table->char('currency', 3);
    $table->string('idempotency_key')->___();
    $table->timestampsTz();
});`,
          answer: ['restrictOnDelete', 'bigInteger', 'unique'],
          extra: ['cascadeOnDelete', 'float', 'index'],
          explain: 'restrict: партнёра с выплатами удалить нельзя — история денег не должна пропадать. `bigInteger` для копеек. Уникальный индекс делает повтор запроса безопасным.',
        },
        {
          id: 'dp-5', type: 'choice',
          q: '`restrictOnDelete`, `cascadeOnDelete`, `nullOnDelete`: что выбрать для таблицы истории изменений?',
          options: [
            'restrict (или вовсе без FK, если запись должна пережить удаление): историю не стирают вместе с родителем',
            'cascade: удалили родителя — удалили историю',
            'null: обнулить ссылку',
            'Без разницы',
          ],
          answer: 0,
          explain: 'cascade удобен для «частей» сущности (строки заказа), но опасен для аудита и денег. Для истории иногда сознательно не ставят FK (например, ссылка на пользователя из другого сервиса).',
        },
        {
          id: 'dp-6', type: 'choice',
          q: 'Колонка `author_user_id` ссылается на пользователя, который живёт в сервисе Auth (другая БД). Можно ли поставить внешний ключ?',
          options: [
            'Нет: FK работает только внутри одной БД; целостность обеспечивает приложение',
            'Да, PostgreSQL умеет FK между базами',
            'Да, если указать имя сервиса',
            'Нужно скопировать таблицу users',
          ],
          answer: 0,
          explain: 'В микросервисах данные принадлежат разным сервисам (KPI: «каким сервисам принадлежат затронутые данные»). Связь — по id, проверка — запросом в API владельца.',
        },
        {
          id: 'dp-7', type: 'text',
          q: 'Как в PostgreSQL посмотреть реальный план и время выполнения запроса? (две команды перед SELECT)',
          accept: ['EXPLAIN ANALYZE', 'explain analyze', 'EXPLAIN (ANALYZE)', 'EXPLAIN ANALYZE SELECT'],
          placeholder: '… SELECT …',
          explain: '`EXPLAIN` показывает план, `ANALYZE` реально выполняет запрос и добавляет фактическое время и строки. Для INSERT/UPDATE оборачивай в транзакцию с ROLLBACK.',
        },
        {
          id: 'dp-8', type: 'multi',
          q: 'Что из этого — ограничения, которые защищают данные на уровне БД?',
          options: ['`UNIQUE (phone, offer)`', '`CHECK (amount >= 0)`', '`FOREIGN KEY (partner_id) REFERENCES partners`', 'Правило `required` в FormRequest'],
          answer: [0, 1, 2],
          explain: 'Валидация в приложении — для понятных ошибок пользователю. Ограничения БД — гарантия, которую не обойдёт ни баг, ни параллельный запрос, ни ручной SQL.',
        },
      ],
    },
    {
      id: 'db-tx',
      title: 'Транзакции, гонки и миграции',
      short: 'Гонки',
      intro: `
**Транзакция** — всё или ничего: \`DB::transaction(fn () => ...)\`. Исключение внутри → ROLLBACK.

**Гонка «проверил, потом записал»**: два запроса одновременно делают SELECT «есть ли дубль», оба видят «нет», оба вставляют. Обычный SELECT ничего не блокирует. Защита:
- **уникальный индекс** — если правило «никогда не повторять»;
- **\`lockForUpdate()\`** — \`SELECT ... FOR UPDATE\` блокирует найденные строки до конца транзакции (для «изменить баланс»);
- **advisory lock** (\`pg_advisory_xact_lock(hash)\`) — блокировка по произвольному ключу, когда строки ещё нет (правило «не чаще раза в сутки»);
- **\`Cache::lock('key', 10)\`** — распределённая блокировка через кэш.

**Границы транзакции**: внешний HTTP-вызов внутри транзакции не откатится вместе с ней, а держать транзакцию открытой, пока ждём партнёра, — плохо. События и задачи — **после коммита**.

**Миграции**:
- Новая колонка в большой таблице — \`nullable()\` или с \`default\`, иначе старые строки сломают NOT NULL.
- Миграцию, которая уже ушла на прод, **не правят** — пишут новую.
- Откатывать конкретную: \`migrate:rollback --path=...\` (а \`--step=1\` откатит последнюю **партию**, которая может быть чужой).`,
      links: [D('database#database-transactions', 'транзакции'), D('queries#pessimistic-locking', 'блокировки'), D('migrations', 'миграции'), PG('explicit-locking.html', 'явные блокировки')],
      tasks: [
        {
          id: 'dt-1', type: 'choice',
          q: 'Два одинаковых запроса на создание лида пришли одновременно. В коде: `if (!Lead::where(...)->exists()) Lead::create(...)`. Что будет?',
          options: [
            'Возможен дубль: оба SELECT увидят «нет», оба вставят',
            'Второй запрос подождёт первый',
            'PostgreSQL сам не даст создать дубль',
            'Laravel автоматически сериализует запросы',
          ],
          answer: 0,
          explain: 'Защита — заставить запросы столкнуться: уникальный индекс или блокировка (advisory lock по ключу «телефон + оффер») внутри транзакции.',
        },
        {
          id: 'dt-2', type: 'order',
          q: 'Собери безопасное списание с баланса.',
          lines: [
            'DB::transaction(function () use ($partnerId, $amount) {',
            '    $balance = Balance::query()->where(\'partner_id\', $partnerId)->lockForUpdate()->firstOrFail();',
            '    if ($balance->amount < $amount) {',
            '        throw new InsufficientFunds();',
            '    }',
            '    $balance->decrement(\'amount\', $amount);',
            '});',
          ],
          explain: '`lockForUpdate` держит строку баланса до конца транзакции: параллельное списание подождёт и увидит уже уменьшенную сумму.',
        },
        {
          id: 'dt-3', type: 'bug',
          q: 'Какая строка — проблема с границами транзакции?',
          code: `DB::transaction(function () use ($data) {
    $payout = Payout::query()->create($data->toArray());

    $response = Http::timeout(30)->post($partnerUrl, $payout->toArray());

    $payout->update(['external_id' => $response->json('id')]);
});`,
          answer: 3,
          explain: 'HTTP внутри транзакции: партнёр мог уже провести выплату, а у нас откат (и записи нет); транзакция и блокировки висят до 30 секунд. Правильно: сохранить → коммит → Job отправки с `afterCommit`, идемпотентный ключ.',
        },
        {
          id: 'dt-4', type: 'choice',
          q: 'Миграция `add_priority_to_leads` уже на проде, а в колонке нужен другой default. Что делать?',
          options: [
            'Написать новую миграцию, которая меняет default',
            'Поправить старую миграцию и выкатить',
            'Откатить на проде и запустить заново',
            'Поменять руками в базе',
          ],
          answer: 0,
          explain: 'Laravel помнит выполненные миграции в таблице `migrations`: правка старого файла на проде не применится, а у коллег локально базы разъедутся.',
        },
        {
          id: 'dt-5', type: 'choice',
          q: 'Добавляем NOT NULL колонку `source` в таблицу на миллион строк. Как безопасно?',
          options: [
            'Добавить nullable (или с default), заполнить, потом сделать NOT NULL отдельной миграцией',
            'Сразу `string(\'source\')` без default',
            'Удалить старые строки',
            'Создать новую таблицу и переложить',
          ],
          answer: 0,
          explain: 'Совместимость с существующими данными (пункт KPI). В PostgreSQL 11+ добавление колонки с константным default не переписывает таблицу — это быстро.',
        },
        {
          id: 'dt-6', type: 'choice',
          q: 'Правило: «одна заявка с тем же телефоном и оффером за сутки». Уникальный индекс не подходит (через сутки можно). Как защититься от гонки?',
          options: [
            'advisory lock по ключу (телефон + оффер) внутри транзакции, потом проверка и вставка',
            'Уникальный индекс по (phone, offer, created_at)',
            'sleep(1) перед проверкой',
            'Проверять только во фронте',
          ],
          answer: 0,
          explain: '`SELECT pg_advisory_xact_lock(hashtext(:key))` — второй запрос с тем же ключом ждёт коммита первого и потом видит его строку. Индекс с created_at не поможет: время у дублей разное.',
        },
        {
          id: 'dt-7', type: 'output', php: '8.4',
          q: 'Модель гонки на чистом PHP: два «запроса» сначала оба проверяют, потом оба пишут. Что выведет?',
          code: `<?php
$table = [];
$exists = fn ($k) => in_array($k, $table, true);

$checkA = $exists('+7900|card');   // запрос A: SELECT
$checkB = $exists('+7900|card');   // запрос B: SELECT (параллельно)
if (!$checkA) $table[] = '+7900|card';  // A: INSERT
if (!$checkB) $table[] = '+7900|card';  // B: INSERT

echo count($table);`,
          options: ['2', '1', '0', 'Error'],
          answer: 0,
          explain: 'Обе проверки прошли до записи. Заодно заметь: arrow fn захватила `$table` по значению в момент создания — тот же эффект «устаревшего снимка», что и у параллельных транзакций.',
        },
        {
          id: 'dt-8', type: 'choice',
          q: 'Почему откатывают миграцию через `--path`, а не `--step=1`?',
          options: [
            '`--step=1` откатит последнюю партию — в ней могут быть чужие миграции; `--path` — ровно указанный файл',
            '`--step` не существует',
            '`--path` быстрее',
            'Без разницы',
          ],
          answer: 0,
          explain: 'На общем стенде после `migrate` в одной партии могут оказаться миграции из разных веток.',
        },
      ],
    },
  ],
};
