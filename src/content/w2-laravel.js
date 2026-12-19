const D = (page, title) => ({ title: `Laravel 11: ${title}`, url: `https://laravel.com/docs/11.x/${page}` });

export default {
  id: 'w2',
  title: 'Мир 2 · Ядро Laravel',
  levels: [
    {
      id: 'lv-life',
      title: 'Путь запроса: роутинг и middleware',
      short: 'Запрос',
      intro: `
Пункт KPI первого месяца: «как пользовательское действие проходит через API, проверку прав, бизнес-логику и БД».

Путь запроса в Laravel 11:
- \`public/index.php\` → загружает \`bootstrap/app.php\`, там создаётся приложение и настраиваются роуты, middleware и исключения (\`withRouting\`, \`withMiddleware\`, \`withExceptions\`).
- **HTTP Kernel** прогоняет запрос через **глобальные middleware**, затем Router ищет маршрут.
- У маршрута свои middleware (\`auth\`, \`throttle\`, свои), потом **контроллер**. Если в параметрах FormRequest — валидация и \`authorize()\` до входа в метод.
- Контроллер вызывает Action/Service → модели → БД. Ответ (Resource/JSON) идёт **обратно через те же middleware** — они могут изменить ответ.

**Middleware** — «луковица»: код до \`$next($request)\` работает на входе, после — на выходе.

\`\`\`php
public function handle(Request $request, Closure $next): Response
{
    // до контроллера
    $response = $next($request);
    // после контроллера
    return $response;
}
\`\`\``,
      links: [D('lifecycle', 'жизненный цикл запроса'), D('routing', 'роутинг'), D('middleware', 'middleware')],
      tasks: [
        {
          id: 'll-1', type: 'order',
          q: 'Расставь по порядку путь API-запроса.',
          lines: [
            'public/index.php',
            'bootstrap/app.php создаёт приложение',
            'глобальные middleware',
            'Router находит маршрут',
            'middleware маршрута (auth, throttle)',
            'FormRequest: authorize() и rules()',
            'метод контроллера → Action',
            'ответ обратно через middleware',
          ],
          explain: 'Важно: FormRequest проверяется **до** входа в метод контроллера. Если валидация упала — контроллер вообще не вызывается, клиент получает 422.',
        },
        {
          id: 'll-2', type: 'choice',
          q: 'Где в Laravel 11 регистрируют middleware и обработку исключений?',
          options: ['`bootstrap/app.php`', '`app/Http/Kernel.php`', '`config/app.php`', '`routes/api.php`'],
          answer: 0,
          explain: 'С Laravel 11 `Kernel.php` убрали из скелета: всё настраивается в `bootstrap/app.php` через `->withMiddleware()` и `->withExceptions()`. В старых проектах Kernel ещё может встречаться.',
        },
        {
          id: 'll-3', type: 'blank',
          q: 'Допиши middleware, который добавляет заголовок `X-Request-Id` к **ответу**.',
          code: `public function handle(Request $request, Closure $next): Response
{
    $id = (string) Str::uuid();
    $response = ___($request);
    $response->headers->set('X-Request-Id', $id);
    return ___;
}`,
          answer: ['$next', '$response'],
          extra: ['$request', 'next', 'response()'],
          explain: 'Чтобы изменить ответ, сначала пропускаем запрос дальше (`$next($request)`), получаем ответ, меняем его и возвращаем.',
        },
        {
          id: 'll-4', type: 'choice',
          q: 'Что делает `Route::apiResource(\'leads\', LeadController::class)`?',
          options: [
            'Регистрирует index, store, show, update, destroy (без create и edit)',
            'Регистрирует все 7 методов ресурса',
            'Только index и show',
            'Создаёт контроллер LeadController',
          ],
          answer: 0,
          explain: '`apiResource` не регистрирует create и edit: это HTML-формы, в API они не нужны. Подмножество задают через `->only([...])` или `->except([...])`.',
        },
        {
          id: 'll-5', type: 'output', php: '8.4',
          q: 'Модель middleware на чистом PHP: каждый слой оборачивает следующий. Что выведет?',
          code: `<?php
$handler = fn (string $r) => "[$r]";
$mw = [
    fn ($r, $next) => 'A' . $next($r) . 'a',
    fn ($r, $next) => 'B' . $next($r) . 'b',
];
foreach (array_reverse($mw) as $layer) {
    $next = $handler;
    $handler = fn ($r) => $layer($r, $next);
}
echo $handler('req');`,
          options: ['AB[req]ba', 'BA[req]ab', 'A[req]aB[req]b', '[req]ABab'],
          answer: 0,
          explain: 'Первый middleware — внешний слой: его код «до» выполняется первым, код «после» — последним. Ровно так работает pipeline Laravel.',
        },
        {
          id: 'll-6', type: 'choice',
          q: 'Маршрут `Route::get(\'/leads/{lead}\', ...)`, в контроллере параметр `Lead $lead`. Что такое и что будет, если записи нет?',
          options: [
            'Route model binding: Laravel сам найдёт модель по id, если нет — 404',
            'В $lead придёт строка из URL',
            'Будет null, проверку нужно писать вручную',
            'Ошибка 500: модель нельзя типизировать в контроллере',
          ],
          answer: 0,
          explain: 'Неявная привязка моделей: имя параметра маршрута совпадает с именем аргумента, тип — модель. Не нашли — `ModelNotFoundException` → 404.',
        },
        {
          id: 'll-7', type: 'text',
          q: 'Какой artisan-командой посмотреть все зарегистрированные маршруты?',
          accept: ['php artisan route:list', 'artisan route:list', 'route:list'],
          placeholder: 'php artisan …',
          explain: 'Полезные флаги: `--path=api/leads`, `--method=POST`, `-v` (показать middleware).',
        },
      ],
    },
    {
      id: 'lv-di',
      title: 'Контейнер, DI и провайдеры',
      short: 'Контейнер',
      intro: `
**Service container** собирает объекты за тебя. Видит конструктор \`__construct(private readonly PartnerClient $client)\` — создаёт \`PartnerClient\`, а если у того тоже есть зависимости, создаёт и их (**autowiring** через Reflection).

Когда нужна настройка:
- **Интерфейс → реализация**: \`$this->app->bind(PartnerClient::class, HttpPartnerClient::class)\`. В коде зависим от интерфейса, в тестах подменяем.
- **bind** — новый объект при каждом запросе к контейнеру. **singleton** — один объект на всё приложение (в рамках процесса). **scoped** — один на запрос или задачу очереди.
- Регистрация — в **сервис-провайдере**: \`register()\` — только привязки (другие сервисы могут быть ещё не готовы), \`boot()\` — всё, что использует другие сервисы (вызывается после \`register()\` всех провайдеров).

**Фасады** (\`Cache::get()\`, \`Log::info()\`) — статический доступ к объекту из контейнера. Удобно, но зависимость спрятана; в сервисах предпочитают внедрение через конструктор.

В рабочих проектах сотни классов в \`app/Services\` и интерфейсы в \`Contracts\` — это всё про контейнер.`,
      links: [D('container', 'service container'), D('providers', 'service providers'), D('facades', 'фасады')],
      tasks: [
        {
          id: 'ld-1', type: 'choice',
          q: 'Чем `bind` отличается от `singleton`?',
          options: [
            '`bind` создаёт новый объект при каждом resolve, `singleton` — один раз и потом отдаёт тот же',
            '`singleton` работает только для интерфейсов',
            '`bind` медленнее, иначе одинаковые',
            '`singleton` хранит объект в базе данных',
          ],
          answer: 0,
          explain: 'Осторожно с singleton в долгоживущих процессах (воркеры очередей, Octane, Temporal-воркер): состояние объекта живёт между задачами.',
        },
        {
          id: 'ld-2', type: 'output', php: '8.4',
          q: 'Мини-контейнер на чистом PHP. Что выведет?',
          code: `<?php
final class Container {
    private array $bindings = [];
    private array $instances = [];
    public function bind(string $id, Closure $f): void { $this->bindings[$id] = [$f, false]; }
    public function singleton(string $id, Closure $f): void { $this->bindings[$id] = [$f, true]; }
    public function make(string $id): object {
        [$f, $shared] = $this->bindings[$id];
        if ($shared) return $this->instances[$id] ??= $f($this);
        return $f($this);
    }
}
$c = new Container();
$c->bind('a', fn () => new stdClass());
$c->singleton('b', fn () => new stdClass());
var_dump($c->make('a') === $c->make('a'), $c->make('b') === $c->make('b'));`,
          options: ['bool(false) bool(true)', 'bool(true) bool(true)', 'bool(false) bool(false)', 'bool(true) bool(false)'],
          answer: 0,
          explain: 'Ровно та же идея в Laravel: singleton кэширует экземпляр, bind каждый раз вызывает фабрику заново.',
        },
        {
          id: 'ld-3', type: 'blank',
          q: 'В провайдере привяжи интерфейс к реализации так, чтобы клиент создавался один раз.',
          code: `public function ___(): void
{
    $this->app->___(PartnerClient::class, HttpPartnerClient::class);
}`,
          answer: ['register', 'singleton'],
          extra: ['boot', 'bind', 'make'],
          explain: 'Привязки — в `register()`. В `boot()` — то, что использует уже зарегистрированные сервисы: события, макросы, observers, Gate.',
        },
        {
          id: 'ld-4', type: 'choice',
          q: 'Зачем зависеть от интерфейса `PartnerClient`, а не от класса `HttpPartnerClient`?',
          options: [
            'Реализацию можно подменить (тест, другой партнёр), не трогая код, который её использует',
            'Интерфейсы выполняются быстрее',
            'Без интерфейса контейнер не умеет создавать объекты',
            'Так требует PSR-12',
          ],
          answer: 0,
          explain: 'Это буква D из SOLID: зависеть от абстракций. Контейнер умеет создавать и конкретные классы без всяких привязок; интерфейс нужен ради заменяемости.',
        },
        {
          id: 'ld-5', type: 'choice',
          q: 'Что вернёт `app(LeadService::class)`, если для класса нет никаких привязок, а в конструкторе — `LeadRepository $repo`?',
          options: [
            'Объект LeadService: контейнер сам создаст LeadRepository через Reflection',
            'Ошибку: класс не зарегистрирован',
            'null',
            'Фасад LeadService',
          ],
          answer: 0,
          explain: 'Autowiring: конкретные классы (не интерфейсы) контейнер собирает без привязок. Ошибка будет, если в конструкторе интерфейс без привязки или скаляр без значения по умолчанию.',
        },
        {
          id: 'ld-6', type: 'bug',
          q: 'Сервис используется в воркере очереди. Какая строка опасна?',
          code: `final class RateLimiterService
{
    private array $counts = [];

    public function hit(string $key): int
    {
        return $this->counts[$key] = ($this->counts[$key] ?? 0) + 1;
    }
}

// AppServiceProvider::register()
$this->app->singleton(RateLimiterService::class);`,
          answer: [2, 11],
          explain: 'singleton + изменяемое состояние в долгоживущем воркере: `$counts` копится между задачами и никогда не очищается. Счётчики надо хранить в Cache/Redis, либо использовать `scoped`.',
        },
        {
          id: 'ld-7', type: 'choice',
          q: '`Cache::get(\'x\')` — что на самом деле происходит?',
          options: [
            'Фасад берёт из контейнера объект кэша (`cache`) и вызывает у него `get()`',
            'Вызывается статический метод класса Cache',
            'Читается файл config/cache.php',
            'Это глобальная функция',
          ],
          answer: 0,
          explain: 'Фасад — прокси через `__callStatic`. Поэтому в тестах можно `Cache::shouldReceive(...)` или `Cache::fake()` (для некоторых фасадов).',
        },
      ],
    },
    {
      id: 'lv-req',
      title: 'FormRequest и валидация',
      short: 'Валидация',
      intro: `
**FormRequest** — класс запроса с правилами. Контроллер получает его параметром, и Laravel **до** вызова метода:
1. вызывает \`authorize()\` — false → **403**;
2. валидирует по \`rules()\` — ошибка → **422** с JSON ошибок (для API) или редирект назад (для форм);
3. в контроллере \`$request->validated()\` — только проверенные поля.

Частые правила:
- \`required\` — поле есть и не пустое; \`nullable\` — может быть null; \`sometimes\` — проверять, только если поле пришло (для частичного обновления, PATCH).
- \`string\`, \`integer\`, \`numeric\`, \`between:0,100\`, \`max:255\`, \`in:a,b\` или \`Rule::enum(Status::class)\`.
- \`exists:partners,id\`, \`unique:leads,phone\` (при обновлении — \`Rule::unique(...)->ignore($id)\`).
- \`regex:/^\\+7\\d{10}$/\`.

\`prepareForValidation()\` — привести данные до проверки (например, нормализовать телефон).`,
      links: [D('validation', 'валидация'), D('validation#form-request-validation', 'Form Request'), D('validation#available-validation-rules', 'все правила')],
      tasks: [
        {
          id: 'lr-1', type: 'choice',
          q: 'В API-запросе не прошла валидация FormRequest. Что получит клиент?',
          options: ['422 и JSON с ошибками по полям', '400 Bad Request', '500 и стектрейс', '200 с `success: false`'],
          answer: 0,
          explain: 'Для запросов, ожидающих JSON, Laravel отвечает 422 Unprocessable Content: `{"message": ..., "errors": {"phone": [...]}}`.',
        },
        {
          id: 'lr-2', type: 'choice',
          q: 'PATCH-запрос меняет только присланные поля. Какое правило нужно для `comment`?',
          options: ['`sometimes|nullable|string|max:1000`', '`required|string`', '`nullable|string`', '`present|string`'],
          answer: 0,
          explain: '`sometimes` — проверять только если поле пришло. Без него `required` потребует поле всегда. `nullable` разрешает явно прислать null, чтобы очистить значение.',
        },
        {
          id: 'lr-3', type: 'multi',
          q: 'Тело запроса: `{"priority": null}`. Правила: `"priority" => "nullable|integer|between:0,100"`. Что верно?',
          options: ['Валидация пройдёт', '`validated()` вернёт `[\'priority\' => null]`', 'Будет ошибка integer', 'Поле выпадет из validated()'],
          answer: [0, 1],
          explain: '`nullable` пропускает null без проверки остальных правил. Поле присутствует, поэтому оно есть в `validated()` со значением null.',
        },
        {
          id: 'lr-4', type: 'blank',
          q: 'Правило: статус — одно из значений enum `LeadStatus`.',
          code: `public function rules(): array
{
    return [
        'status' => ['required', Rule::___(LeadStatus::class)],
        'partner_id' => ['required', 'integer', '___:partners,id'],
    ];
}`,
          answer: ['enum', 'exists'],
          extra: ['in', 'unique', 'from'],
          explain: '`Rule::enum()` проверяет, что значение — допустимый backed-value. `exists:partners,id` — что такой партнёр есть в таблице.',
        },
        {
          id: 'lr-5', type: 'bug',
          q: 'Где ошибка в FormRequest для обновления партнёра?',
          code: `final class UpdatePartnerRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        return [
            'email' => ['required', 'email', 'unique:partners,email'],
            'name' => ['sometimes', 'string', 'max:255'],
        ];
    }
}`,
          answer: 10,
          explain: 'При обновлении `unique` найдёт **ту же самую** запись и упадёт, если email не меняли. Нужно `Rule::unique(\'partners\', \'email\')->ignore($this->route(\'partner\'))`.',
        },
        {
          id: 'lr-6', type: 'choice',
          q: 'Зачем `prepareForValidation()`?',
          options: [
            'Изменить входные данные до проверки: нормализовать телефон, обрезать пробелы, привести формат',
            'Отключить валидацию для части полей',
            'Подготовить SQL-запрос',
            'Это метод контроллера, а не FormRequest',
          ],
          answer: 0,
          explain: 'Пример: `$this->merge([\'phone\' => preg_replace(\'/\\D/\', \'\', $this->phone)])`. Правила потом проверяют уже очищенное значение.',
        },
        {
          id: 'lr-7', type: 'output', php: '8.4',
          q: 'Почему пустую строку в null переводят через `=== \'\'`, а не через `?:`? Что выведет?',
          code: `<?php
$values = ['', '0', 'abc'];
foreach ($values as $v) {
    $a = $v ?: null;
    $b = $v === '' ? null : $v;
    echo var_export($a, true), '/', var_export($b, true), ' ';
}`,
          options: ["NULL/NULL NULL/'0' 'abc'/'abc' ", "NULL/NULL '0'/'0' 'abc'/'abc' ", "''/NULL '0'/'0' 'abc'/'abc' ", 'Error'],
          answer: 0,
          explain: '`\'0\'` в PHP ложно, и `?:` превратит его в null — тихий баг для поля «процент» или «приоритет». Строгое сравнение трогает только настоящую пустую строку.',
        },
        {
          id: 'lr-8', type: 'text',
          q: 'Какой метод FormRequest вернёт только проверенные поля?',
          accept: ['validated()', '$request->validated()', 'validated'],
          placeholder: '$request->…',
          explain: '`validated()` — только поля из rules. `all()` вернёт всё, что прислал клиент, включая лишнее: так в модель можно случайно записать чужие поля.',
        },
      ],
    },
    {
      id: 'lv-data',
      title: 'Data-классы и API Resource',
      short: 'Data и Resource',
      intro: `
**DTO** (data transfer object) — объект с типизированными полями вместо массива. Опечатка в ключе массива молча даёт null; у объекта IDE и phpstan её поймают.

**spatie/laravel-data** — главный DTO-инструмент в Laravel-проектах:
- \`class LeadData extends Data\` + конструктор с типами;
- \`LeadData::from($request)\`, \`::from($model)\`, \`::from($array)\` — создание из разных источников;
- \`#[MapInputName('distribution_percent')]\` — имя во входных данных отличается от имени свойства;
- \`Optional\` — «поле не пришло» отличается от «пришёл null»;
- \`->toArray()\` — обратно в массив.

**API Resource** (\`JsonResource\`) — формат ответа API. Зачем, если можно вернуть модель: модель отдаст **все** колонки (включая служебные), а формат ответа будет зависеть от структуры таблицы. Resource фиксирует контракт.
- \`$this->when($cond, fn () => ...)\` — поле только при условии;
- \`$this->whenLoaded('partner')\` — связь, только если её загрузили (не провоцирует N+1);
- \`LeadResource::collection($leads)\` — для списка, с пагинацией добавит \`meta\` и \`links\`.`,
      links: [{ title: 'spatie/laravel-data: документация', url: 'https://spatie.be/docs/laravel-data/v4/introduction' }, D('eloquent-resources', 'API Resources')],
      tasks: [
        {
          id: 'lt-1', type: 'choice',
          q: 'Зачем DTO, если есть массив `$request->validated()`?',
          options: [
            'Поля и типы объявлены: опечатка видна сразу, enum уже enum, и Action не зависит от HTTP',
            'DTO быстрее массива',
            'Массив нельзя передать в Action',
            'Без DTO не работает валидация',
          ],
          answer: 0,
          explain: 'Плюс: Action с параметром `LeadData` можно вызвать из теста, artisan-команды или консьюмера NATS — ему не нужен Request.',
        },
        {
          id: 'lt-2', type: 'blank',
          q: 'Во входных данных поле называется `distribution_percent`, а в классе — `percent`.',
          code: `final class DistributionData extends Data
{
    public function __construct(
        #[___('distribution_percent')]
        public int $percent,
        public string|___ $comment,
    ) {}
}`,
          answer: ['MapInputName', 'Optional'],
          extra: ['MapOutputName', 'null', 'Nullable'],
          explain: '`Optional` позволяет различить «поле не прислали» (Optional) и «прислали null». Отсюда правило «поле не пришло → в базе не трогаем».',
        },
        {
          id: 'lt-3', type: 'choice',
          q: 'Почему в Resource пишут `$this->whenLoaded(\'partner\')`, а не `$this->partner`?',
          options: [
            '`$this->partner` лениво загрузит связь для каждой строки — N+1. whenLoaded отдаст поле, только если связь загрузили заранее',
            'whenLoaded быстрее сериализует JSON',
            '`$this->partner` в Resource недоступен',
            'Это одно и то же',
          ],
          answer: 0,
          explain: 'Контроллер решает, что загрузить (`Lead::with(\'partner\')`), Resource лишь показывает загруженное.',
        },
        {
          id: 'lt-4', type: 'order',
          q: 'Собери Resource лида.',
          lines: [
            'final class LeadResource extends JsonResource',
            '{',
            '    public function toArray(Request $request): array',
            '    {',
            '        return [',
            "            'id' => $this->id,",
            "            'status' => $this->status->value,",
            "            'partner' => PartnerResource::make($this->whenLoaded('partner')),",
            '        ];',
            '    }',
            '}',
          ],
          explain: '`$this` внутри Resource проксирует обращения к модели. `status` — enum (через casts), в ответ отдаём `->value`.',
        },
        {
          id: 'lt-5', type: 'choice',
          q: 'Что вернёт контроллер при `return LeadResource::collection(Lead::paginate(20));`?',
          options: [
            'JSON с `data`, `links` и `meta` (страница, всего записей)',
            'Только массив `data`',
            '20 первых моделей без обёртки',
            'Ошибку: collection не принимает пагинатор',
          ],
          answer: 0,
          explain: 'Resource-коллекция понимает пагинатор и добавляет мета-данные пагинации.',
        },
        {
          id: 'lt-6', type: 'output', php: '8.4',
          q: 'Почему опасно возвращать из API массив модели целиком? Мини-модель на чистом PHP. Что выведет?',
          code: `<?php
$userRow = ['id' => 7, 'email' => 'a@b.c', 'password_hash' => 'x9f…', 'api_token' => 'secret'];

$resource = fn (array $u) => ['id' => $u['id'], 'email' => $u['email']];

echo count($userRow), ' ', count($resource($userRow));`,
          options: ['4 2', '2 2', '4 4', '2 4'],
          answer: 0,
          explain: 'Колонки таблицы ≠ контракт API. Новая колонка в таблице не должна сама попадать в ответ. Resource — белый список полей.',
        },
        {
          id: 'lt-7', type: 'choice',
          q: 'В рабочих проектах часто два поколения DTO: самописные классы и laravel-data. Как поступить в новой задаче?',
          options: [
            'Посмотреть, что используют соседние файлы этого модуля, и следовать принятому стилю',
            'Всегда переписывать старые DTO на laravel-data',
            'Всегда использовать массивы',
            'Писать новый вариант, который кажется лучше',
          ],
          answer: 0,
          explain: 'KPI: «соблюдает правила проекта» и «управляет объёмом изменений». Рефакторинг старого кода — отдельная задача, согласованная с наставником.',
        },
      ],
    },
    {
      id: 'lv-arch',
      title: 'Controller → Action → Service',
      short: 'Слои',
      intro: `
**Тонкий контроллер**: принимает FormRequest, собирает DTO, вызывает Action, возвращает Resource. Никакой бизнес-логики.

**Action** — одно бизнес-действие (\`CreateLeadAction\`, \`DistributeCapAction\`): один публичный метод (\`handle\`/\`execute\`/\`__invoke\`), транзакция, правила, события. Его можно вызвать из контроллера, команды, Job или теста.

**Service** — набор операций вокруг одной области или внешней системы (\`FinanceApiService\`, \`PartnerClient\`). В больших проектах сервисы обращаются к соседним микросервисам по HTTP.

**Repository** — опционально: инкапсулирует сложные запросы.

**Где бизнес-правило?** (вопрос из KPI второго месяца) — в Action/Service или в модели/enum, если это инвариант сущности (\`LeadStatus::isEditable()\`). Не в контроллере и не во FormRequest (там только форма данных).

\`\`\`php
public function store(StoreLeadRequest $request, CreateLeadAction $action): LeadResource
{
    $lead = $action->handle(LeadData::from($request->validated()));
    return LeadResource::make($lead);
}
\`\`\``,
      links: [D('controllers', 'контроллеры'), { title: 'Laravel Beyond CRUD (идея Actions)', url: 'https://laravel-beyond-crud.com/' }],
      tasks: [
        {
          id: 'la-1', type: 'walk',
          q: 'Разбери Action построчно (учебный пример, не рабочий код).',
          code: `final class CreateLeadAction
{
    public function __construct(
        private readonly LeadDuplicateChecker $duplicates,
    ) {}

    public function handle(LeadData $data): Lead
    {
        return DB::transaction(function () use ($data) {
            $this->duplicates->ensureUnique($data->phone, $data->offer);

            $lead = Lead::query()->create($data->toArray());

            PublishLeadCreated::dispatch($lead->id)->afterCommit();

            return $lead;
        });
    }
}`,
          notes: {
            1: '`final` — от Action не наследуются.',
            4: 'Зависимость через конструктор: контейнер подставит её сам.',
            7: 'Один публичный метод. Принимает DTO, а не Request: Action не знает про HTTP.',
            9: 'Проверка дубля и вставка — в одной транзакции, иначе между ними влезет параллельный запрос.',
            10: 'Бизнес-правило «нет дублей» живёт здесь, а не в контроллере.',
            12: '`Lead::query()->create()` — явный построитель запросов, так лучше видно IDE и phpstan.',
            14: '`afterCommit()` — задача уйдёт в очередь только после коммита. Иначе воркер может взять её раньше, чем строка станет видна, или транзакция откатится, а задача останется.',
          },
        },
        {
          id: 'la-2', type: 'bug',
          q: 'Какая строка контроллера нарушает принцип «тонкого контроллера»?',
          code: `public function update(UpdateLeadRequest $request, Lead $lead, UpdateLeadAction $action)
{
    if ($lead->status !== LeadStatus::New) {
        abort(409, 'Можно менять только новые заявки');
    }
    $lead = $action->handle($lead, LeadData::from($request->validated()));
    return LeadResource::make($lead);
}`,
          answer: [2, 3],
          explain: 'Правило «менять можно только new» — бизнес-логика. Ей место в Action (или `LeadStatus::isEditable()`), чтобы оно работало и при вызове Action из команды или Job.',
        },
        {
          id: 'la-3', type: 'choice',
          q: 'Где разместить правило «сумма выплаты не больше баланса партнёра»?',
          options: [
            'В Action выплаты (или доменном сервисе), рядом с транзакцией и блокировкой баланса',
            'В FormRequest через правило `max`',
            'В контроллере перед вызовом Action',
            'Во Vue-форме',
          ],
          answer: 0,
          explain: 'Правило зависит от состояния в БД и конкурентных изменений: проверять надо в той же транзакции, где списываем, с `lockForUpdate`. FormRequest проверяет только форму данных.',
        },
        {
          id: 'la-4', type: 'order',
          q: 'Собери тонкий метод контроллера.',
          lines: [
            'public function store(StoreLeadRequest $request, CreateLeadAction $action): LeadResource',
            '{',
            '    $lead = $action->handle(LeadData::from($request->validated()));',
            '',
            '    return LeadResource::make($lead);',
            '}',
          ],
          explain: 'Action внедряется прямо в метод: контейнер умеет method injection для контроллеров.',
        },
        {
          id: 'la-5', type: 'multi',
          q: 'KPI, месяц 2: что определить **до** реализации изменения?',
          options: [
            'Где должно находиться бизнес-правило',
            'Кто владеет данными и какие потребители затронуты',
            'Какие состояния, ошибки и повторы учесть',
            'Какой цвет кнопки во фронте',
          ],
          answer: [0, 1, 2],
          explain: 'Плюс: какие существующие компоненты переиспользовать и какие риски обсудить до начала работы.',
        },
        {
          id: 'la-6', type: 'choice',
          q: 'Задача: «при создании лида уведомить аналитику и антифрод». Аналитика и антифрод — другие сервисы. Как правильнее?',
          options: [
            'Опубликовать событие (например, в NATS) после коммита; подписчики решают сами',
            'Из Action синхронно вызвать HTTP оба сервиса до коммита',
            'Записать в их базы напрямую',
            'Сделать cron, который раз в час сравнивает таблицы',
          ],
          answer: 0,
          explain: 'Событие развязывает сервисы: мы не знаем, кто слушает. Публиковать — после коммита (outbox или Job с `afterCommit`), чтобы не отправить событие о строке, которой нет.',
        },
      ],
    },
  ],
};
