const D = (page, title) => ({ title: `Laravel 11: ${title}`, url: `https://laravel.com/docs/11.x/${page}` });

export default {
  id: 'w4',
  title: 'Мир 4 · Фон и интеграции',
  levels: [
    {
      id: 'bg-jobs',
      title: 'Очереди и Job',
      short: 'Очереди',
      intro: `
**Job** — задача, которую воркер выполнит в фоне (\`implements ShouldQueue\`). Ставится в очередь: \`SendLeadJob::dispatch($leadId)\`.

- \`public int $tries = 5;\` — сколько попыток. \`public array $backoff = [10, 60, 300];\` — паузы между попытками (сек).
- После последней неудачи вызывается \`failed(Throwable $e)\`, задача попадает в таблицу **failed_jobs**; перезапуск: \`queue:retry\`.
- \`$this->release(30)\` — вернуть в очередь вручную; \`$this->fail($e)\` — сразу провалить без повторов (например, 4xx от партнёра: повторять бессмысленно).
- \`ShouldBeUnique\` — не ставить вторую такую же задачу, пока первая не выполнена.
- **afterCommit**: \`->afterCommit()\` или \`$afterCommit = true\` — в очередь после коммита транзакции.
- Передавай в Job **id**, а не большие массивы; модели сериализуются как id (\`SerializesModels\`) и перечитываются воркером.
- Job может выполниться **больше одного раза** (повтор после таймаута, падение воркера) → он должен быть **идемпотентным**.

Воркер — долгоживущий процесс: после деплоя его перезапускают (\`queue:restart\`), иначе он выполняет старый код.`,
      links: [D('queues', 'очереди'), D('queues#dealing-with-failed-jobs', 'упавшие задачи'), D('queues#jobs-and-database-transactions', 'Job и транзакции')],
      tasks: [
        {
          id: 'bj-1', type: 'choice',
          q: 'Job поставили в очередь внутри `DB::transaction`, без afterCommit. Что может пойти не так?',
          options: [
            'Воркер возьмёт задачу раньше коммита и не найдёт строку; или транзакция откатится, а задача уже в очереди',
            'Ничего, очередь ждёт транзакцию автоматически',
            'Job выполнится дважды',
            'Транзакция заблокирует очередь',
          ],
          answer: 0,
          explain: 'Исключение — очередь `database` в той же БД: там вставка задачи сама является частью транзакции (это и есть простой outbox).',
        },
        {
          id: 'bj-2', type: 'blank',
          q: 'Job отправки лида партнёру: 5 попыток с нарастающей паузой.',
          code: `final class SendLeadToPartner implements ___
{
    use Dispatchable, InteractsWithQueue, Queueable, SerializesModels;

    public int $___ = 5;
    public array $___ = [10, 60, 300];

    public function __construct(public readonly int $leadId) {}
}`,
          answer: ['ShouldQueue', 'tries', 'backoff'],
          extra: ['Queueable', 'retries', 'delay'],
          explain: 'Если в `backoff` меньше значений, чем попыток, последнее значение повторяется для оставшихся.',
        },
        {
          id: 'bj-3', type: 'choice',
          q: 'Партнёр ответил 422 «невалидный телефон». Что сделать в Job?',
          options: [
            '`$this->fail($e)` — повторять бессмысленно, ответ не изменится',
            'Бросить исключение, чтобы сработал retry',
            '`$this->release(60)`',
            'Игнорировать и вернуть успех',
          ],
          answer: 0,
          explain: 'Правило: 5xx и таймауты — временные, повторяем; 4xx — ошибка в данных, повтор не поможет. Статус лида — failed с понятной причиной.',
        },
        {
          id: 'bj-4', type: 'choice',
          q: 'Куда попадает задача после исчерпания всех попыток?',
          options: ['В таблицу `failed_jobs`, вызывается метод `failed()`', 'Удаляется бесследно', 'Возвращается в начало очереди', 'В лог, и всё'],
          answer: 0,
          explain: 'Дальше: `php artisan queue:failed` — список, `queue:retry {id|all}` — повтор после исправления причины.',
        },
        {
          id: 'bj-5', type: 'output', php: '8.4',
          q: 'Идемпотентность: Job выполнился дважды. Модель на чистом PHP. Что выведет?',
          code: `<?php
$sent = [];                     // внешняя система
$processed = [];                // наша отметка "уже отправляли"

$job = function (int $leadId) use (&$sent, &$processed) {
    if (isset($processed[$leadId])) return;   // защита
    $sent[] = $leadId;
    $processed[$leadId] = true;
};

$job(42);
$job(42);   // повтор после таймаута воркера
echo count($sent);`,
          options: ['1', '2', '0', 'Error'],
          answer: 0,
          explain: 'Повтор неизбежен в фоновых системах. Защита — проверка состояния (статус лида, уникальный ключ идемпотентности у партнёра).',
        },
        {
          id: 'bj-6', type: 'choice',
          q: 'Почему в Job передают `$leadId`, а не массив всех полей лида?',
          options: [
            'Задача может ждать в очереди: воркер должен работать со свежими данными из БД, а payload — маленький',
            'Массивы нельзя сериализовать',
            'Так быстрее работает dispatch',
            'Laravel запрещает массивы в конструкторе Job',
          ],
          answer: 0,
          explain: 'За минуты в очереди лид могли изменить или удалить. Воркер перечитывает его и решает, что делать (например, выйти, если статус уже не new).',
        },
        {
          id: 'bj-7', type: 'text',
          q: 'Какой командой мягко перезапустить воркеры очередей после деплоя?',
          accept: ['php artisan queue:restart', 'artisan queue:restart', 'queue:restart'],
          placeholder: 'php artisan …',
          explain: 'Воркеры дорабатывают текущую задачу и выходят; супервизор (supervisor, docker restart policy) поднимает их уже с новым кодом.',
        },
      ],
    },
    {
      id: 'bg-tools',
      title: 'HTTP-клиент, кэш, блокировки, логи',
      short: 'HTTP и кэш',
      intro: `
KPI: «HTTP client, events/listeners, jobs, scheduler, cache, locks… Перед своим механизмом проверять возможности Laravel».

**HTTP-клиент**:
\`\`\`php
$response = Http::timeout(10)
    ->retry(3, 200, fn ($e) => $e instanceof ConnectionException)
    ->post($url, $payload);
$response->throw(); // исключение на 4xx/5xx
\`\`\`
\`->successful()\`, \`->clientError()\` (4xx), \`->serverError()\` (5xx), \`->json('data.id')\`.

**Кэш**: \`Cache::remember('key', 600, fn () => ...)\` — взять или посчитать и сохранить. **Атомарная блокировка**: \`Cache::lock('lead:42', 10)->get(fn () => ...)\` — выполнить, только если никто не держит замок.

**Планировщик**: в \`routes/console.php\` — \`Schedule::command('payouts:retry')->hourly()->withoutOverlapping();\` (на сервере cron раз в минуту вызывает \`schedule:run\`).

**Логи**: сообщение — **константа**, данные — **в контексте**: \`Log::warning('Partner rejected lead', ['lead_id' => $id, 'status' => $code]);\`. Так логи можно группировать и искать. Не логируем секреты, персональные данные и сырые ответы внешних систем (KPI, раздел 7).`,
      links: [D('http-client', 'HTTP client'), D('cache', 'кэш'), D('cache#atomic-locks', 'атомарные блокировки'), D('scheduling', 'планировщик'), D('logging', 'логирование')],
      tasks: [
        {
          id: 'bt-1', type: 'bug',
          q: 'Какая строка нарушает правило логирования?',
          code: `try {
    $response = $this->client->send($lead);
} catch (RequestException $e) {
    Log::error("Partner {$partner->name} failed for lead {$lead->id}: " . $e->response->body(), [
        'lead_id' => $lead->id,
    ]);
    throw $e;
}`,
          answer: 3,
          explain: 'Сообщение должно быть константой («Partner request failed»), переменные — в контексте. И сырое тело ответа внешней системы в лог не пишут: там могут быть персональные данные.',
        },
        {
          id: 'bt-2', type: 'choice',
          q: '`Http::retry(3, 200)->post(...)`: что будет при ответе 422?',
          options: [
            'По умолчанию retry повторяет и 4xx, а после последней попытки бросит RequestException — поэтому условие повтора задают явно',
            'Повторов не будет никогда',
            'Вернётся ответ без исключения',
            'Laravel сам отличает 4xx от 5xx',
          ],
          answer: 0,
          explain: 'Третьим аргументом `retry` передают замыкание `when`: повторять только `ConnectionException` и `serverError()`. Иначе повтор невалидного запроса — лишняя нагрузка.',
        },
        {
          id: 'bt-3', type: 'blank',
          q: 'Защита от двойной обработки лида разными воркерами.',
          code: `Cache::___("lead:{$id}", 30)->___(function () use ($id) {
    $this->process($id);
});`,
          answer: ['lock', 'get'],
          extra: ['remember', 'put', 'block'],
          explain: '`get()` выполнит замыкание, только если замок свободен, и сам освободит его. `block(5, fn...)` — подождать до 5 секунд. Нужен драйвер с атомарными операциями (redis, database).',
        },
        {
          id: 'bt-4', type: 'choice',
          q: 'Зачем `->withoutOverlapping()` у задачи планировщика?',
          options: [
            'Не запускать новый экземпляр, пока предыдущий не закончился',
            'Запускать на всех серверах одновременно',
            'Ускорить выполнение',
            'Отключить логирование',
          ],
          answer: 0,
          explain: 'Если команда иногда работает дольше интервала, без этого запуски наложатся. Для нескольких серверов ещё `->onOneServer()`.',
        },
        {
          id: 'bt-5', type: 'output', php: '8.4',
          q: '`remember`: посчитать один раз. Модель на чистом PHP. Что выведет?',
          code: `<?php
$cache = [];
$calls = 0;
$remember = function (string $key, Closure $fn) use (&$cache) {
    return $cache[$key] ??= $fn();
};
$load = function () use (&$calls) { $calls++; return ['RUB', 'USD']; };

$remember('currencies', $load);
$remember('currencies', $load);
echo $calls, ' ', count($remember('currencies', $load));`,
          options: ['1 2', '3 2', '2 2', '1 0'],
          answer: 0,
          explain: 'Повторные вызовы берут значение из кэша. Подвох в Laravel: если функция вернула null, `remember` его не закэширует и будет считать снова.',
        },
        {
          id: 'bt-6', type: 'choice',
          q: 'Нужно «ретраить только 5xx, при 4xx — сразу ошибка». Самый «ларавельный» способ?',
          options: [
            '`Http::retry(3, 100, fn ($e) => $e instanceof ConnectionException || $e->response?->serverError())`',
            'Свой цикл `for` с `sleep()` и curl',
            'Guzzle middleware, написанный с нуля',
            'try/catch в контроллере',
          ],
          answer: 0,
          explain: 'KPI: «перед разработкой собственного механизма проверять возможности Laravel». Встроенный retry уже умеет условие и паузы.',
        },
        {
          id: 'bt-7', type: 'choice',
          q: 'Как в тесте заставить `Http::` вернуть 500, потом 200?',
          options: [
            '`Http::fake([\'partner.test/*\' => Http::sequence()->push([], 500)->push([\'id\' => 1], 200)])`',
            'Поднять настоящий сервер партнёра',
            'Замокать curl',
            'Никак, HTTP в тестах не проверяют',
          ],
          answer: 0,
          explain: '`Http::sequence()` отдаёт ответы по очереди — идеально для проверки ретраев. В рабочих тестах `Http::fake` — самый частый инструмент.',
        },
      ],
    },
    {
      id: 'bg-nats',
      title: 'NATS и JetStream',
      short: 'NATS',
      intro: `
**NATS** — брокер сообщений. Образ: **почта**. Доставляет сообщение подписчикам и забывает, что было дальше.

- **Subject** — адрес: \`leads.created\`. Подписка по шаблону: \`leads.*\` (одно слово), \`leads.>\` (всё глубже).
- **Queue group** — несколько подписчиков в одной группе: сообщение получает **один** из них (балансировка).
- **JetStream** — слой хранения: **stream** хранит сообщения, **consumer** — «курсор» чтения. **Durable** consumer помнит позицию между перезапусками.
- **ack** — «обработал», **nak** — «повтори». Нет ack за \`ack_wait\` → сообщение придёт снова, до \`max_deliver\` раз. Значит, обработчик должен быть **идемпотентным**.
- **Контракт события** — формат сообщения. Его меняют совместимо: добавлять поля можно, удалять и переименовывать — сломает потребителей (KPI: «влияние изменений на потребителей»).

**Когда NATS:** о событии хотят знать несколько независимых сервисов. Публикуем \`leads.created\` и не знаем, кто слушает; новый подписчик добавляется без изменений у нас.`,
      links: [{ title: 'NATS: subjects', url: 'https://docs.nats.io/nats-concepts/subjects' }, { title: 'NATS: JetStream', url: 'https://docs.nats.io/nats-concepts/jetstream' }, { title: 'NATS: consumers', url: 'https://docs.nats.io/nats-concepts/jetstream/consumers' }],
      tasks: [
        {
          id: 'bn-1', type: 'choice',
          q: 'Подписка `leads.*`. Какие subjects она получит?',
          options: ['`leads.created` и `leads.updated`, но не `leads.created.v2`', 'Все, что начинаются с leads', 'Только `leads.*` буквально', '`leads` без суффикса'],
          answer: 0,
          explain: '`*` — ровно один токен. Для любого количества токенов — `leads.>`.',
        },
        {
          id: 'bn-2', type: 'choice',
          q: 'Три экземпляра консьюмера подписаны на `leads.created` в одной queue group. Сообщение одно. Сколько обработают?',
          options: ['Один', 'Три', 'Ни одного', 'Два'],
          answer: 0,
          explain: 'Queue group = балансировка нагрузки. Без группы каждый подписчик получил бы свою копию (fan-out).',
        },
        {
          id: 'bn-3', type: 'choice',
          q: 'Консьюмер JetStream упал после обработки, но до ack. Что будет?',
          options: [
            'Сообщение придёт повторно после ack_wait — обработка должна быть идемпотентной',
            'Сообщение потеряно',
            'NATS удалит stream',
            'Сообщение уйдёт другому stream',
          ],
          answer: 0,
          explain: 'Гарантия «at least once»: лучше повторить, чем потерять. Поэтому — уникальный ключ, проверка статуса или таблица обработанных id.',
        },
        {
          id: 'bn-4', type: 'multi',
          q: 'Какие изменения контракта события `leads.created` **безопасны** для существующих подписчиков?',
          options: ['Добавить новое необязательное поле', 'Переименовать `phone` в `msisdn`', 'Удалить поле `source`', 'Поменять тип `id` с int на строку'],
          answer: [0],
          explain: 'Всё, кроме добавления, ломает чужой код. Для несовместимых изменений — новая версия subject (`leads.created.v2`) и период, когда публикуются обе.',
        },
        {
          id: 'bn-5', type: 'choice',
          q: 'Зачем durable consumer?',
          options: [
            'Помнит, какие сообщения уже доставлены и подтверждены, даже после перезапуска консьюмера',
            'Ускоряет доставку',
            'Шифрует сообщения',
            'Позволяет публиковать без stream',
          ],
          answer: 0,
          explain: 'Эфемерный consumer исчезает вместе с подключением. Durable — с именем, состояние хранится на сервере.',
        },
        {
          id: 'bn-6', type: 'choice',
          q: 'Чем NATS отличается от Temporal (коротко, для собеса или ревью)?',
          options: [
            'NATS доставляет сообщения и не ведёт процесс; Temporal ведёт многошаговый процесс с журналом, таймерами и повторами',
            'Это одно и то же',
            'NATS хранит состояние процессов, Temporal — нет',
            'Temporal — брокер сообщений, NATS — база данных',
          ],
          answer: 0,
          explain: 'NATS — «сообщить всем, что случилось», Temporal — «довести процесс до конца, что бы ни упало». Они соседи: событие из NATS может запустить workflow.',
        },
      ],
    },
    {
      id: 'bg-temporal',
      title: 'Temporal',
      short: 'Temporal',
      intro: `
**Temporal** — движок долгих процессов. Образ: **прораб с журналом**. Ведёт журнал (event history) каждого процесса: какой шаг сделан, какой таймер идёт, сколько было попыток. Воркер упал → после перезапуска Temporal проигрывает журнал и продолжает с того же места (**durable execution**).

- **Workflow** — сценарий: порядок шагов, таймеры, ветвления. Должен быть **детерминированным**: при восстановлении он проигрывается заново и обязан принять те же решения. Нельзя: \`rand()\`, \`time()\`/\`now()\`, прямые запросы в БД и HTTP. Время — \`Workflow::now()\`, ожидание — \`Workflow::timer()\`.
- **Activity** — действие с внешним миром (БД, HTTP). Может выполниться повторно → идемпотентна.
- **Retry policy** activity: начальная пауза, множитель, максимум пауз и попыток; **non-retryable** ошибки — для бессмысленных повторов.
- **Таймауты**: StartToClose (одна попытка), ScheduleToClose (все попытки).
- **Worker** опрашивает **task queue** и выполняет workflow и activity. В PHP — через RoadRunner.
- **Signal** — сообщение в работающий workflow (например, «заявку удалили»), **query** — прочитать его состояние.

**Когда что:** синхронный запрос — ответ нужен сразу; Job — короткая одиночная задача; событие NATS — сообщить другим; Temporal — многошаговый процесс с ожиданиями и повторами, где важно видеть шаг каждого экземпляра.`,
      links: [{ title: 'Temporal: workflows', url: 'https://docs.temporal.io/workflows' }, { title: 'Temporal: activities', url: 'https://docs.temporal.io/activities' }, { title: 'Temporal: retry policies', url: 'https://docs.temporal.io/encyclopedia/retry-policies' }, { title: 'Temporal PHP SDK', url: 'https://docs.temporal.io/develop/php' }],
      tasks: [
        {
          id: 'tm-1', type: 'bug',
          q: 'Какая строка нарушает детерминизм workflow?',
          code: `#[WorkflowInterface]
final class LeadWorkflow
{
    #[WorkflowMethod]
    public function handle(int $leadId)
    {
        yield Workflow::timer(60);
        $checkedAt = date('Y-m-d H:i:s');
        $ok = yield $this->activities->check($leadId);
        if ($ok) {
            yield $this->activities->sendToPartner($leadId);
        }
    }
}`,
          answer: 7,
          explain: '`date()` при проигрывании журнала вернёт другое время → другое решение. Нужно `Workflow::now()`: оно берётся из журнала.',
        },
        {
          id: 'tm-2', type: 'choice',
          q: 'Workflow ждёт таймер 1 минуту, а воркер в это время упал. Что будет?',
          options: [
            'Ничего не потеряется: таймер хранится на сервере Temporal, новый воркер проиграет журнал и продолжит',
            'Процесс начнётся заново с первого шага с новыми side-effects',
            'Таймер потерян, процесс зависнет',
            'Temporal пометит workflow как failed',
          ],
          answer: 0,
          explain: 'Таймеры, результаты activity, сигналы — всё в event history на сервере. Воркер — лишь исполнитель.',
        },
        {
          id: 'tm-3', type: 'multi',
          q: 'Что должно быть в activity, а не в workflow?',
          options: ['HTTP-запрос к партнёру', 'Запрос в БД', 'Ожидание 1 минуты', 'Ветвление «если проверка прошла»'],
          answer: [0, 1],
          explain: 'Таймер и ветвления — логика сценария, они в workflow. Всё, что трогает внешний мир, — в activity.',
        },
        {
          id: 'tm-4', type: 'choice',
          q: 'Activity упала с ошибкой «невалидный телефон». Как не тратить повторы?',
          options: ['Пометить эту ошибку как non-retryable в retry policy (или бросить ApplicationFailure с nonRetryable)', 'Поставить maximumAttempts = 1000', 'Убрать activity', 'Перезапустить worker'],
          answer: 0,
          explain: 'По умолчанию Temporal повторяет activity бесконечно с растущей паузой. Ошибки в данных повторять бессмысленно.',
        },
        {
          id: 'tm-5', type: 'choice',
          q: 'Заявку удалили, а workflow ждёт таймер. Как остановить его сразу?',
          options: ['Отправить signal («удалена») или cancel из Action удаления', 'Удалить строку из таблицы Temporal', 'Подождать таймер, там проверка', 'Перезапустить сервер Temporal'],
          answer: 0,
          explain: 'Signal — сообщение в живой workflow; он может проверить флаг и завершиться. Cancel — штатная отмена с возможностью «прибраться».',
        },
        {
          id: 'tm-6', type: 'order',
          q: 'Путь заявки по Lead Flow: расставь по времени.',
          lines: [
            'Action: INSERT лида + Job в очередь (в одной транзакции)',
            'Job публикует событие leads.created в NATS',
            'Консьюмер получает событие и стартует workflow lead-42',
            'Workflow: таймер 1 минута',
            'Activity: проверка заявки',
            'Activity: отправка партнёру (500 → повтор → 200)',
            'Activity: статус sent в БД',
          ],
          explain: 'NATS доставил и забыл; Temporal ведёт процесс с журналом и повторами. id workflow `lead-{id}` защищает от двойного запуска.',
        },
        {
          id: 'tm-7', type: 'choice',
          q: 'Зачем workflow ID вида `lead-42`, а не случайный?',
          options: [
            'Temporal не запустит второй workflow с тем же ID, пока первый работает — защита от дублей при повторной доставке события',
            'Красиво в UI',
            'Так быстрее',
            'Случайный ID запрещён',
          ],
          answer: 0,
          explain: 'Повторное `leads.created` (at-least-once) приведёт к ошибке «уже запущен», а не ко второй отправке партнёру.',
        },
        {
          id: 'tm-8', type: 'choice',
          q: 'Задача: «напомнить партнёру через 3 дня, если не подтвердил; через 7 дней — отменить». Что выбрать?',
          options: ['Temporal workflow с таймерами и сигналом «подтвердил»', 'Laravel Job с delay 7 дней', 'Синхронный запрос', 'Событие NATS без подписчиков'],
          answer: 0,
          explain: 'Многошаговый процесс с долгими ожиданиями и внешним событием. На очередях пришлось бы собирать руками: таблица состояний, cron, счётчики.',
        },
      ],
    },
  ],
};
