export default {
  id: 'w0',
  title: 'Старт · разминка',
  levels: [
    {
      id: 'start-test',
      title: 'Входной тест',
      short: 'Тест',
      intro: `
15 вопросов от простого к сложному, по всем мирам карты. Не подглядывай и не переживай за ошибки: тест нужен, чтобы понять, **с чего начать**.

Если не знаешь ответ — выбирай вариант «не знаю». Это честнее, чем угадывать, и такие вопросы сразу придут в повтор.

После теста: **Ещё → Экспорт для Obsidian** и пришли файл в чат Claude. По нему задания подстроятся под твой уровень.`,
      tasks: [
        { id: 'st-1', type: 'output', php: '8.4', q: 'PHP-основа. Что выведет?', code: `<?php\n$a = [3 => 'x', 'y'];\necho count($a), ' ', array_key_last($a);`, options: ['2 4', '2 1', '1 3', 'не знаю'], answer: 0, explain: 'Следующий числовой ключ после 3 — 4.' },
        { id: 'st-2', type: 'output', php: '8.4', q: 'Строки. Что выведет?', code: `<?php\n$name = 'Мир';\necho "Привет, $name! " . 'Привет, $name!';`, options: ['Привет, Мир! Привет, $name!', 'Привет, Мир! Привет, Мир!', 'Привет, $name! Привет, $name!', 'не знаю'], answer: 0, explain: 'Переменные подставляются только в двойных кавычках.' },
        { id: 'st-3', type: 'choice', q: 'Что такое интерфейс в PHP?', options: ['Список методов, которые класс обязан реализовать', 'Класс с готовой реализацией, от которого наследуются', 'Синоним абстрактного класса', 'не знаю'], answer: 0, explain: 'Интерфейс — контракт без реализации. Класс может реализовать несколько интерфейсов, а унаследоваться только от одного класса.' },
        { id: 'st-4', type: 'output', php: '8.4', q: 'Что выведет?', code: `<?php\nfunction f(?int $x = null): string {\n    return $x === null ? 'пусто' : (string) ($x * 2);\n}\necho f(), ' ', f(4);`, options: ['пусто 8', ' 8', 'Error', 'не знаю'], answer: 0, explain: '`?int` — int или null, значение по умолчанию null.' },
        { id: 'st-5', type: 'choice', q: 'Что такое constructor promotion (PHP 8.0)?', options: ['Объявление свойств прямо в параметрах конструктора', 'Вызов конструктора родителя автоматически', 'Статический конструктор', 'не знаю'], answer: 0, explain: '`public function __construct(private int $x) {}` — свойство и присваивание одной строкой.' },
        { id: 'st-6', type: 'output', php: '8.4', q: 'enum (PHP 8.1). Что выведет?', code: `<?php\nenum S: string { case A = 'a'; case B = 'b'; }\necho S::from('b')->name;`, options: ['B', 'b', 'S::B', 'не знаю'], answer: 0, explain: '`name` — имя case, `value` — значение.' },
        { id: 'st-7', type: 'choice', q: 'Что делает `match` в отличие от `switch`?', options: ['Сравнивает строго, возвращает значение, без break, ошибка если нет ветки', 'То же самое, только короче', 'Работает только с enum', 'не знаю'], answer: 0, explain: 'Подробно — уровень «enum и match».' },
        { id: 'st-8', type: 'choice', q: 'Laravel: где описываются URL приложения и какой контроллер их обрабатывает?', options: ['В файлах routes/ (web.php, api.php)', 'В config/app.php', 'В .env', 'не знаю'], answer: 0, explain: 'Роуты — в `routes/`. Посмотреть все: `php artisan route:list`.' },
        { id: 'st-9', type: 'choice', q: 'Laravel: что такое миграция?', options: ['PHP-класс, который создаёт или меняет таблицы БД, с историей версий', 'Перенос сайта на другой сервер', 'Резервная копия БД', 'не знаю'], answer: 0, explain: '`php artisan migrate` применяет новые миграции, Laravel помнит выполненные в таблице `migrations`.' },
        { id: 'st-10', type: 'choice', q: 'Laravel: что такое FormRequest?', options: ['Класс с правилами валидации и проверкой прав для запроса', 'HTML-форма', 'HTTP-клиент для внешних API', 'не знаю'], answer: 0, explain: 'Уровень «FormRequest и валидация».' },
        { id: 'st-11', type: 'choice', q: 'Eloquent: что такое проблема N+1?', options: ['Один запрос за списком и ещё по запросу на каждую строку за связью', 'Ошибка при N+1 одинаковых записях', 'Лимит соединений с БД', 'не знаю'], answer: 0, explain: 'Лечится `with()` — уровень «Запросы, N+1 и коллекции».' },
        { id: 'st-12', type: 'choice', q: 'Как хранить деньги в БД?', options: ['Целые копейки (bigint) или numeric с точностью, но не float', 'float — он для дробных чисел', 'varchar', 'не знаю'], answer: 0, explain: 'float теряет точность: 0.1 + 0.2 ≠ 0.3.' },
        { id: 'st-13', type: 'choice', q: 'Зачем ставить Job в очередь «после коммита»?', options: ['Чтобы воркер не взял задачу раньше, чем данные станут видны, и не выполнил её для откатившейся транзакции', 'Чтобы очередь работала быстрее', 'Так требует синтаксис', 'не знаю'], answer: 0, explain: 'Уровень «Очереди и Job».' },
        { id: 'st-14', type: 'choice', q: 'Temporal: чем workflow отличается от activity?', options: ['Workflow — детерминированный сценарий шагов, activity — действие с внешним миром', 'Это синонимы', 'Activity управляет workflow', 'не знаю'], answer: 0, explain: 'Уровень «Temporal».' },
        { id: 'st-15', type: 'choice', q: 'Тесты Laravel: зачем `Http::fake()`?', options: ['Подменить ответы внешних HTTP-сервисов, чтобы тест не ходил в сеть', 'Ускорить роутинг', 'Отключить middleware', 'не знаю'], answer: 0, explain: 'Самый частый инструмент в тестах сервисов, которые общаются по HTTP.' },
      ],
    },
    {
      id: 'php-basics',
      title: 'Вспоминаем PHP: основа',
      short: 'Основа',
      intro: `
Короткая разминка до новых версий.

- **Массивы** — упорядоченные словари: \`['a' => 1, 'b' => 2]\` или списки \`[1, 2, 3]\` (ключи 0, 1, 2). Полезное: \`count\`, \`in_array($x, $arr, true)\`, \`array_key_exists\`, \`array_map\`, \`array_filter\`, \`array_keys\`, \`array_values\`.
- **Строки**: в \`"двойных"\` переменные подставляются, в \`'одинарных'\` — нет. Склейка — точка \`.\`.
- **Сравнение**: \`==\` с приведением типов (\`'1' == 1\` → true), \`===\` строгое (\`'1' === 1\` → false). В современном коде почти всегда \`===\`.
- **null-операторы**: \`$a ?? 'default'\` — если null или не существует; \`$a ?: 'x'\` — если «ложно» (0, '', '0', [], null).
- **Классы**: \`class\`, \`interface\` (контракт), \`abstract class\` (частичная реализация), \`trait\` (вставка методов), \`extends\` (один родитель), \`implements\` (много интерфейсов). \`static\` — принадлежит классу, а не объекту.
- **Исключения**: \`throw new DomainException('...')\`, \`try/catch/finally\`. Свои исключения наследуют от \`Exception\` или \`RuntimeException\`/\`DomainException\`.
- **namespace и use**: \`namespace App\\Actions;\` — «папка» класса, \`use App\\Models\\Lead;\` — короткое имя. Composer по PSR-4 находит файл по namespace.`,
      links: [{ title: 'php.net: массивы', url: 'https://www.php.net/manual/ru/language.types.array.php' }, { title: 'php.net: операторы сравнения', url: 'https://www.php.net/manual/ru/language.operators.comparison.php' }, { title: 'php.net: классы и объекты', url: 'https://www.php.net/manual/ru/language.oop5.php' }, { title: 'PHP: The Right Way (рус.)', url: 'https://getjump.github.io/ru-php-the-right-way/' }],
      tasks: [
        { id: 'pb-1', type: 'output', php: '8.4', q: 'Что выведет?', code: `<?php\nvar_dump('1' == 1, '1' === 1, 'abc' == 0);`, options: ['bool(true) bool(false) bool(false)', 'bool(true) bool(false) bool(true)', 'bool(true) bool(true) bool(false)', 'bool(false) bool(false) bool(false)'], answer: 0, explain: 'С PHP 8 сравнение нечисловой строки с числом идёт как строк: `\'abc\' == 0` → false (в PHP 7 было true!).' },
        { id: 'pb-2', type: 'output', php: '8.4', q: 'Что выведет?', code: `<?php\n$x = 0;\necho $x ?? 'A', ' ', $x ?: 'B';`, options: ['0 B', 'A B', '0 0', 'A 0'], answer: 0, explain: '`??` смотрит только на null. `?:` — на любое «ложное» значение, а 0 ложно.' },
        { id: 'pb-3', type: 'output', php: '8.4', q: 'Что выведет?', code: `<?php\n$prices = ['tea' => 100, 'coffee' => 250, 'water' => 50];\narsort($prices);\necho array_key_first($prices), ' ', array_sum($prices);`, options: ['coffee 400', 'tea 400', 'water 400', 'coffee 3'], answer: 0, explain: '`arsort` сортирует по значению по убыванию с сохранением ключей.' },
        { id: 'pb-4', type: 'choice', q: 'Чем `interface` отличается от `abstract class`?', options: ['Интерфейс — только сигнатуры, их можно реализовать несколько; абстрактный класс может содержать код, а наследоваться можно от одного', 'Ничем', 'Абстрактный класс нельзя наследовать', 'Интерфейс может иметь свойства с состоянием'], answer: 0, explain: 'В Laravel интерфейсы — основа подмены реализаций через контейнер.' },
        { id: 'pb-5', type: 'output', php: '8.4', q: 'Исключения и finally. Что выведет?', code: `<?php\nfunction run(): string {\n    try {\n        throw new RuntimeException('boom');\n    } catch (RuntimeException $e) {\n        return 'catch:' . $e->getMessage();\n    } finally {\n        echo 'finally ';\n    }\n}\necho run();`, options: ['finally catch:boom', 'catch:boom finally ', 'catch:boom', 'Fatal error'], answer: 0, explain: '`finally` выполняется перед выходом из функции, даже когда в catch есть return. Поэтому его echo напечатался раньше.' },
        { id: 'pb-6', type: 'output', php: '8.4', q: 'static против объекта. Что выведет?', code: `<?php\nclass Counter {\n    public static int $total = 0;\n    public int $mine = 0;\n    public function hit(): void { self::$total++; $this->mine++; }\n}\n$a = new Counter(); $b = new Counter();\n$a->hit(); $a->hit(); $b->hit();\necho Counter::$total, ' ', $a->mine, ' ', $b->mine;`, options: ['3 2 1', '1 2 1', '3 3 3', '2 2 1'], answer: 0, explain: 'Статическое свойство одно на класс, обычное — у каждого объекта своё.' },
        { id: 'pb-7', type: 'blank', q: 'Класс в файле `app/Actions/CreateLeadAction.php` по PSR-4.', code: `<?php\n\n___ App\\Actions;\n\n___ App\\Models\\Lead;\n\nfinal class CreateLeadAction\n{\n}`, answer: ['namespace', 'use'], extra: ['import', 'require', 'package'], explain: 'Composer связывает префикс `App\\` с папкой `app/` (см. `autoload.psr-4` в composer.json), поэтому `require` вручную не пишут.' },
        { id: 'pb-8', type: 'code', php: '8.4', q: 'Из массива лидов собери строку телефонов со статусом `new` через запятую. Ожидается: `+7901,+7903`', starter: `<?php\n$leads = [\n    ['phone' => '+7901', 'status' => 'new'],\n    ['phone' => '+7902', 'status' => 'sent'],\n    ['phone' => '+7903', 'status' => 'new'],\n];\n\n// array_filter + array_column или array_map + implode\n`, expect: '+7901,+7903', solution: `$new = array_filter($leads, fn ($l) => $l['status'] === 'new');\necho implode(',', array_column($new, 'phone'));`, explain: '`array_column($rows, \'phone\')` достаёт одну колонку из массива строк — аналог `pluck` в коллекциях Laravel.' },
      ],
    },
  ],
};
