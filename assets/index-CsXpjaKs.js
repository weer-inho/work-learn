var e=Object.defineProperty,t=(t,n)=>{let r=Object.setPrototypeOf({},null);for(var i in t)e(r,i,{get:t[i],enumerable:!0});return n&1||e(r,Symbol.toStringTag,{value:`Module`}),n&2?r:Object.preventExtensions(r)};(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n)}})();var n={id:`w0`,title:`Старт · разминка`,levels:[{id:`start-test`,title:`Входной тест`,short:`Тест`,intro:`
15 вопросов от простого к сложному. Версия 2: варианты ответа похожи друг на друга, угадать по формулировке не получится. Нужно разобраться в коде или в ситуации.

Если не уверен — выбирай «не знаю». Это честнее, чем угадывать, и такой вопрос сразу придёт в повтор.

После теста: **Ещё → Экспорт для Obsidian**, пришли файл в чат Claude.`,tasks:[{id:`st2-1`,type:`output`,php:`8.4`,q:`Массивы. Что выведет?`,code:`<?php
$a = ['x' => 1, 'y' => 2];
$a[] = 3;
$a['x'] = 5;
echo implode(',', $a);`,options:[`5,2,3`,`1,2,3,5`,`2,3,5`,`не знаю`],answer:0,explain:"Присваивание по существующему ключу `x` меняет значение на месте, порядок не меняется. `$a[] = 3` добавляет элемент в конец с ключом 0."},{id:`st2-2`,type:`output`,php:`8.4`,q:"`??` и `?:`. Что выведет?",code:`<?php
$data = ['qty' => 0];
echo $data['qty'] ?? 10, '|', $data['qty'] ?: 10, '|', $data['missing'] ?? 'нет';`,options:[`0|10|нет`,`10|10|нет`,`0|0|нет`,`не знаю`],answer:0,explain:"`??` подставляет значение только для null или отсутствующего ключа, а 0 — не null. `?:` подставляет значение для любого «ложного», а 0 ложен."},{id:`st2-3`,type:`output`,php:`8.4`,q:`Нестрогое сравнение в PHP 8. Что выведет?`,code:`<?php
var_dump(0 == 'a', '1' == '01', 100 == '1e2');`,options:[`bool(false) bool(true) bool(true)`,`bool(true) bool(true) bool(true)`,`bool(false) bool(false) bool(true)`,`не знаю`],answer:0,explain:"В PHP 8 число сравнивается с нечисловой строкой как строка, поэтому `0 == 'a'` → false (в PHP 7 было true). Две числовые строки сравниваются как числа: `'01'` равно 1, `'1e2'` равно 100. Отсюда правило: всегда `===`."},{id:`st2-4`,type:`output`,php:`8.4`,q:`Constructor promotion. Что выведет?`,code:`<?php
class User {
    public function __construct(public string $name, string $email) {}
}
$u = new User('Анна', 'a@b.c');
echo $u->name, ' ', property_exists($u, 'email') ? 'есть' : 'нет';`,options:[`Анна нет`,`Анна есть`,`Error: email не используется`,`не знаю`],answer:0,explain:"Свойство создаётся только для параметра с модификатором видимости (`public`, `private`, `protected`). `$email` без модификатора — обычный аргумент конструктора, свойства `email` у объекта нет."},{id:`st2-5`,type:`output`,php:`8.4`,q:`readonly и объекты. Что выведет?`,code:`<?php
final class Money {
    public function __construct(public readonly int $amount) {}
}
$m = new Money(10);
$m2 = $m;
try {
    $m2->amount = 20;
} catch (Error) {
    echo 'E ';
}
echo $m->amount;`,options:[`E 10`,`E 20`,`20`,`не знаю`],answer:0,explain:"`$m2 = $m` не копирует объект: обе переменные указывают на один и тот же. Запись в readonly-свойство бросает Error, значение остаётся 10."},{id:`st2-6`,type:`output`,php:`8.4`,q:`enum. Что выведет?`,code:`<?php
enum Status: string {
    case New = 'new';
    case Sent = 'sent';
}
$s = Status::tryFrom('NEW');
echo $s === null ? 'null' : $s->name;`,options:[`null`,`New`,`ValueError`,`не знаю`],answer:0,explain:"Значения enum сравниваются с учётом регистра: `'NEW'` не равно `'new'`. `tryFrom` для неизвестного значения возвращает null, а `from` бросил бы ValueError."},{id:`st2-7`,type:`output`,php:`8.4`,q:`match. Что выведет?`,code:`<?php
$x = '5';
echo match (true) {
    $x > 10 => 'big',
    $x > 3 => 'mid',
    default => 'small',
};`,options:[`mid`,`small`,`UnhandledMatchError`,`не знаю`],answer:0,explain:"`match (true)` — приём «первая ветка, условие которой истинно». `'5' > 3` сравнивается как числа → true. match останавливается на первой подходящей ветке, break не нужен."},{id:`st2-8`,type:`output`,php:`8.4`,q:`Замыкание. Что выведет?`,code:`<?php
$count = 1;
$f = function () use ($count) {
    return $count + 1;
};
$count = 10;
echo $f(), ' ', $count;`,options:[`2 10`,`11 10`,`2 1`,`не знаю`],answer:0,explain:"`use ($count)` копирует значение в момент создания функции (1). Дальнейшие изменения `$count` замыкание не видит."},{id:`st2-9`,type:`choice`,q:"В FormRequest правило `'email' => 'required|email'`. Клиент шлёт JSON на API без поля email. Что произойдёт?",options:[`Метод контроллера не вызовется, клиент получит 422 с ошибкой по полю email`,"Метод контроллера вызовется, а `$request->email` будет равен null",`Метод контроллера не вызовется, клиент получит 500 с ValidationException`,`не знаю`],answer:0,explain:'FormRequest валидирует данные до входа в контроллер. Для JSON-запроса ошибка превращается в ответ 422 `{"errors": {"email": [...]}}`.'},{id:`st2-10`,type:`choice`,q:`Сколько SQL-запросов выполнит этот код, если партнёров 20?`,code:`$partners = Partner::all();
foreach ($partners as $p) {
    echo $p->leads->count();
}`,options:[`21`,`1`,`2`,`не знаю`],answer:0,explain:"Один запрос за партнёрами, и `$p->leads` для каждого партнёра незаметно делает ещё один запрос. Это и есть N+1: 1 + 20."},{id:`st2-11`,type:`choice`,q:`Как переписать код из прошлого вопроса, чтобы запросов было два, независимо от числа партнёров?`,options:["`Partner::with('leads')->get()` вместо `Partner::all()`","Заменить в цикле `$p->leads` на `$p->leads()->count()`","Обернуть цикл в `DB::transaction()`",`не знаю`],answer:0,explain:"`with()` заранее загружает лиды всех партнёров одним запросом `WHERE partner_id IN (...)`. `$p->leads()->count()` всё равно сделает отдельный запрос (COUNT) на каждого партнёра. Транзакция число запросов не меняет."},{id:`st2-12`,type:`choice`,q:"В модели `$fillable = ['name']`, у колонки `status` значение по умолчанию `new`. Что будет в базе после `Lead::create(['name' => 'A', 'status' => 'sent'])`?",options:[`status = new`,`status = sent`,`Исключение, строка не создастся`,`не знаю`],answer:0,explain:"Поля не из `$fillable` при массовом заполнении молча отбрасываются. `status` не передаётся в INSERT, и база ставит значение по умолчанию."},{id:`st2-13`,type:`choice`,q:`Очередь на Redis. Что произойдёт?`,code:`DB::transaction(function () {
    $lead = Lead::create([...]);
    SendLead::dispatch($lead->id);   // без afterCommit
    throw new RuntimeException('сбой');
});`,options:[`Лида в базе не будет, а воркер всё равно получит задачу с его id`,`Задача откатится вместе с транзакцией, ничего не случится`,`Лид сохранится: create выполнился до исключения`,`не знаю`],answer:0,explain:"Исключение откатывает транзакцию, и лида нет. Но Redis — не база, он о транзакции не знает: задача уже лежит в очереди. Поэтому `->afterCommit()`. Только очередь `database` в той же БД откатилась бы вместе с транзакцией."},{id:`st2-14`,type:`choice`,q:`Какая строка в Temporal workflow нарушает правило детерминизма?`,options:["`$now = time();`","`yield Workflow::timer(60);`","`yield $this->activities->send($leadId);`",`не знаю`],answer:0,explain:"При восстановлении workflow проигрывается заново, и `time()` вернёт другое время → другое решение. Нужно `Workflow::now()`. Таймер и вызов activity — разрешённые шаги, их результат записан в журнал."},{id:`st2-15`,type:`choice`,q:"Тест вызывает Action, который шлёт HTTP-запрос партнёру. В тесте нет `Http::fake()`. Что будет?",options:[`Запрос реально уйдёт на адрес партнёра из конфига`,`Laravel в тестах сам вернёт пустой ответ 200`,`Тест упадёт: в тестах сеть всегда отключена`,`не знаю`],answer:0,explain:"Laravel сам ничего не подменяет. Без fake тест пойдёт в сеть: медленно, нестабильно, а то и с реальными последствиями. `Http::preventStrayRequests()` превращает такой запрос в ошибку теста."}]},{id:`php-basics`,title:`Вспоминаем PHP: основа`,short:`Основа`,intro:"\nКороткая разминка до новых версий.\n\n- **Массивы** — упорядоченные словари: `['a' => 1, 'b' => 2]` или списки `[1, 2, 3]` (ключи 0, 1, 2). Полезное: `count`, `in_array($x, $arr, true)`, `array_key_exists`, `array_map`, `array_filter`, `array_keys`, `array_values`.\n- **Строки**: в `\"двойных\"` переменные подставляются, в `'одинарных'` — нет. Склейка — точка `.`.\n- **Сравнение**: `==` с приведением типов (`'1' == 1` → true), `===` строгое (`'1' === 1` → false). В современном коде почти всегда `===`.\n- **null-операторы**: `$a ?? 'default'` — если null или не существует; `$a ?: 'x'` — если «ложно» (0, '', '0', [], null).\n- **Классы**: `class`, `interface` (контракт), `abstract class` (частичная реализация), `trait` (вставка методов), `extends` (один родитель), `implements` (много интерфейсов). `static` — принадлежит классу, а не объекту.\n- **Исключения**: `throw new DomainException('...')`, `try/catch/finally`. Свои исключения наследуют от `Exception` или `RuntimeException`/`DomainException`.\n- **namespace и use**: `namespace App\\Actions;` — «папка» класса, `use App\\Models\\Lead;` — короткое имя. Composer по PSR-4 находит файл по namespace.",links:[{title:`php.net: массивы`,url:`https://www.php.net/manual/ru/language.types.array.php`},{title:`php.net: операторы сравнения`,url:`https://www.php.net/manual/ru/language.operators.comparison.php`},{title:`php.net: классы и объекты`,url:`https://www.php.net/manual/ru/language.oop5.php`},{title:`PHP: The Right Way (рус.)`,url:`https://getjump.github.io/ru-php-the-right-way/`}],tasks:[{id:`pb-1`,type:`output`,php:`8.4`,q:`Что выведет?`,code:`<?php
var_dump('1' == 1, '1' === 1, 'abc' == 0);`,options:[`bool(true) bool(false) bool(false)`,`bool(true) bool(false) bool(true)`,`bool(true) bool(true) bool(false)`,`bool(false) bool(false) bool(false)`],answer:0,explain:"С PHP 8 сравнение нечисловой строки с числом идёт как строк: `'abc' == 0` → false (в PHP 7 было true!)."},{id:`pb-2`,type:`output`,php:`8.4`,q:`Что выведет?`,code:`<?php
$x = 0;
echo $x ?? 'A', ' ', $x ?: 'B';`,options:[`0 B`,`A B`,`0 0`,`A 0`],answer:0,explain:"`??` смотрит только на null. `?:` — на любое «ложное» значение, а 0 ложно."},{id:`pb-3`,type:`output`,php:`8.4`,q:`Что выведет?`,code:`<?php
$prices = ['tea' => 100, 'coffee' => 250, 'water' => 50];
arsort($prices);
echo array_key_first($prices), ' ', array_sum($prices);`,options:[`coffee 400`,`tea 400`,`water 400`,`coffee 3`],answer:0,explain:"`arsort` сортирует по значению по убыванию с сохранением ключей."},{id:`pb-4`,type:`choice`,q:"Чем `interface` отличается от `abstract class`?",options:[`Интерфейс — только сигнатуры, их можно реализовать несколько; абстрактный класс может содержать код, а наследоваться можно от одного`,`Ничем`,`Абстрактный класс нельзя наследовать`,`Интерфейс может иметь свойства с состоянием`],answer:0,explain:`В Laravel интерфейсы — основа подмены реализаций через контейнер.`},{id:`pb-5`,type:`output`,php:`8.4`,q:`Исключения и finally. Что выведет?`,code:`<?php
function run(): string {
    try {
        throw new RuntimeException('boom');
    } catch (RuntimeException $e) {
        return 'catch:' . $e->getMessage();
    } finally {
        echo 'finally ';
    }
}
echo run();`,options:[`finally catch:boom`,`catch:boom finally `,`catch:boom`,`Fatal error`],answer:0,explain:"`finally` выполняется перед выходом из функции, даже когда в catch есть return. Поэтому его echo напечатался раньше."},{id:`pb-6`,type:`output`,php:`8.4`,q:`static против объекта. Что выведет?`,code:`<?php
class Counter {
    public static int $total = 0;
    public int $mine = 0;
    public function hit(): void { self::$total++; $this->mine++; }
}
$a = new Counter(); $b = new Counter();
$a->hit(); $a->hit(); $b->hit();
echo Counter::$total, ' ', $a->mine, ' ', $b->mine;`,options:[`3 2 1`,`1 2 1`,`3 3 3`,`2 2 1`],answer:0,explain:`Статическое свойство одно на класс, обычное — у каждого объекта своё.`},{id:`pb-7`,type:`blank`,q:"Класс в файле `app/Actions/CreateLeadAction.php` по PSR-4.",code:`<?php

___ App\\Actions;

___ App\\Models\\Lead;

final class CreateLeadAction
{
}`,answer:[`namespace`,`use`],extra:[`import`,`require`,`package`],explain:"Composer связывает префикс `App\\` с папкой `app/` (см. `autoload.psr-4` в composer.json), поэтому `require` вручную не пишут."},{id:`pb-8`,type:`code`,php:`8.4`,q:"Из массива лидов собери строку телефонов со статусом `new` через запятую. Ожидается: `+7901,+7903`",starter:`<?php
$leads = [
    ['phone' => '+7901', 'status' => 'new'],
    ['phone' => '+7902', 'status' => 'sent'],
    ['phone' => '+7903', 'status' => 'new'],
];

// array_filter + array_column или array_map + implode
`,expect:`+7901,+7903`,solution:`$new = array_filter($leads, fn ($l) => $l['status'] === 'new');
echo implode(',', array_column($new, 'phone'));`,explain:"`array_column($rows, 'phone')` достаёт одну колонку из массива строк — аналог `pluck` в коллекциях Laravel."}]}]},r=e=>({title:`php.net: релиз PHP ${e}`,url:`https://www.php.net/releases/${e}/ru.php`}),i={id:`w1`,title:`Мир 1 · PHP 8.x`,levels:[{id:`php-types`,title:`Типы и strict_types`,short:`Типы`,intro:"\nТип у параметра — это контракт, который PHP проверяет при вызове. В рабочем коде почти в каждом файле есть `declare(strict_types=1);`, а phpstan гоняется на уровне 8.\n\n- **Без strict_types** PHP пытается привести значение: `'5'` превратится в `int 5`, а `'5 apples'` даст TypeError (в PHP 8 строки «с хвостом» уже не прощаются).\n- **С strict_types** приведения нет: передал строку в `int` — получил TypeError. Исключение: `int` можно передать туда, где ждут `float`.\n- **Union** `int|string`, **nullable** `?int` (= `int|null`), **mixed** — что угодно, **never** — функция никогда не возвращает (бросает или выходит), **void** — ничего не возвращает.\n- `static` как тип возврата — «экземпляр того класса, у которого вызвали метод», удобно для fluent-цепочек и наследования.\n\nstrict_types действует на **вызовы из файла**, где он объявлен, а не на файл, где объявлена функция.",links:[{title:`php.net: объявления типов`,url:`https://www.php.net/manual/ru/language.types.declarations.php`},{title:`php.net: strict_types`,url:`https://www.php.net/manual/ru/language.types.declarations.php#language.types.declarations.strict`}],tasks:[{id:`pt-1`,type:`output`,php:`8.4`,q:"Файл без `declare(strict_types=1)`. Что выведет код?",code:`<?php
function double(int $x): int {
    return $x * 2;
}
echo double('21');`,options:[`42`,`TypeError`,`2121`,`0`],answer:0,explain:"Без strict_types PHP приводит числовую строку `'21'` к `int 21`. Это «слабый» режим (coercive typing)."},{id:`pt-2`,type:`output`,php:`8.4`,q:`А теперь со strict_types. Что будет?`,code:`<?php
declare(strict_types=1);

function double(int $x): int {
    return $x * 2;
}
try {
    echo double('21');
} catch (TypeError $e) {
    echo 'TypeError';
}`,options:[`42`,`TypeError`,`2121`,`Warning и 42`],answer:1,explain:"В строгом режиме строку в `int` не приводят — сразу `TypeError`. Поэтому в коде со strict_types значения из запроса сначала валидируют и приводят явно (FormRequest, Data-классы, casts)."},{id:`pt-3`,type:`choice`,q:"Что означает тип возврата `?Lead`?",options:["`Lead` или `null`","Только `Lead`, null запрещён",`Любой объект`,`Массив объектов Lead`],answer:0,explain:"`?T` — короткая запись `T|null`. Методы вида `find()` часто возвращают `?Model`: нашли — модель, нет — null."},{id:`pt-4`,type:`output`,php:`8.4`,q:`strict_types включён. Что выведет?`,code:`<?php
declare(strict_types=1);

function half(float $x): float {
    return $x / 2;
}
var_dump(half(5));`,options:[`float(2.5)`,`TypeError`,`int(2)`,`float(2)`],answer:0,explain:"Единственное послабление строгого режима: `int` разрешено передать туда, где ожидают `float`. Обратно (float → int) — TypeError."},{id:`pt-5`,type:`blank`,q:`Функция никогда не возвращает управление: она всегда бросает исключение. Какой тип возврата?`,code:`function fail(string $msg): ___
{
    throw new DomainException($msg);
}`,answer:[`never`],extra:[`void`,`null`,`mixed`],explain:"`never` (PHP 8.1) говорит анализатору: после вызова код не продолжится. `void` значит «вернулась, но без значения»."},{id:`pt-6`,type:`multi`,q:`Какие объявления допустимы в PHP 8.2+?`,options:["`int|string $id`","`?int|string $id`","`(Countable&Traversable)|null $items`","`mixed $value = null`"],answer:[0,2,3],explain:"`?` нельзя смешивать с union: пишут `int|string|null`. DNF-типы `(A&B)|null` появились в 8.2. `mixed` уже включает null, поэтому `= null` разрешено."},{id:`pt-7`,type:`choice`,q:"В каком файле должен стоять `declare(strict_types=1)`, чтобы `double('21')` упал с TypeError?",options:[`В файле, где функцию **вызывают**`,`В файле, где функцию **объявили**`,`В любом из двух`,`Только в bootstrap/app.php`],answer:0,explain:`Режим определяется по месту вызова. Поэтому строгий режим ставят в каждый файл, а не в один «главный».`},{id:`pt-8`,type:`code`,php:`8.4`,q:"Напиши функцию `sum(int ...$nums): int`, которая складывает любое число аргументов, и выведи `sum(1, 2, 3, 4)`.",starter:`<?php
declare(strict_types=1);

function sum(int ...$nums): int
{
    // твой код
}

echo sum(1, 2, 3, 4);
`,expect:`10`,solution:`function sum(int ...$nums): int
{
    return array_sum($nums);
}`,explain:"`...$nums` — variadic-параметр, внутри это обычный массив. `array_sum` складывает его элементы."}]},{id:`php-oop`,title:`ООП 8.0–8.2: promotion, readonly, named args`,short:`ООП 8.x`,intro:`
Почти каждый сервис в Laravel-проекте выглядит так:

\`\`\`php
final class CreateLeadAction
{
    public function __construct(
        private readonly LeadRepository $leads,
        private readonly PartnerClient $partner,
    ) {}
}
\`\`\`

- **Constructor promotion** (8.0): свойство объявляется прямо в параметрах конструктора, присваивание пишется само.
- **readonly** (8.1): записать можно один раз, только изнутри класса. Повторная запись — \`Error\`. **readonly class** (8.2) делает readonly все свойства.
- **Named arguments** (8.0): \`new Money(amount: 100, currency: 'RUB')\` — порядок не важен, можно пропустить параметры со значением по умолчанию.
- **Nullsafe** \`?->\` (8.0): если слева null, вся цепочка даёт null без ошибки.
- **new в инициализаторе** (8.1): \`public function __construct(private Logger $log = new NullLogger())\`.
- С 8.2 **динамические свойства** (не объявленные в классе) дают deprecation.`,links:[r(`8.0`),r(`8.1`),r(`8.2`),{title:`php.net: readonly`,url:`https://www.php.net/manual/ru/language.oop5.properties.php#language.oop5.properties.readonly-properties`}],tasks:[{id:`po-1`,type:`output`,php:`8.4`,q:`Что выведет код?`,code:`<?php
final class Money {
    public function __construct(
        public readonly int $amount,
        public readonly string $currency = 'RUB',
    ) {}
}

$m = new Money(500);
try {
    $m->amount = 700;
} catch (Error $e) {
    echo 'Error';
}
echo ' ', $m->amount;`,options:[`Error 500`,` 700`,`Error 700`,` 500`],answer:0,explain:"readonly-свойство инициализировано в конструкторе. Повторная запись снаружи бросает `Error` («Cannot modify readonly property»), значение остаётся 500."},{id:`po-2`,type:`output`,php:`8.4`,q:`Named arguments. Что выведет?`,code:`<?php
function make(string $name, int $age = 30, string $city = 'Баку'): string {
    return "$name, $age, $city";
}
echo make('Руслан', city: 'Москва');`,options:[`Руслан, 30, Москва`,`Руслан, Москва, Баку`,`Error`,`Руслан, 0, Москва`],answer:0,explain:"Именованный аргумент `city:` позволяет пропустить `$age` — подставится значение по умолчанию 30."},{id:`po-3`,type:`output`,php:`8.4`,q:`Nullsafe-оператор. Что выведет?`,code:`<?php
class Partner { public ?City $city = null; }
class City { public string $name = 'Баку'; }
class Lead { public ?Partner $partner = null; }

$lead = new Lead();
$lead->partner = new Partner();
var_dump($lead->partner?->city?->name);`,options:[`NULL`,`string(8) "Баку"`,`Error`,`bool(false)`],answer:0,explain:"`$lead->partner` есть, а `city` — null. `?->` останавливает цепочку на null и возвращает NULL без ошибки."},{id:`po-4`,type:`blank`,q:`Допиши класс в стиле рабочего проекта: зависимость приходит через конструктор и не меняется.`,code:`final class SendLeadAction
{
    public function __construct(
        ___ ___ PartnerClient $client,
    ) {}
}`,answer:[`private`,`readonly`],extra:[`public`,`static`,`const`],explain:"`private readonly` в конструкторе — стандарт для DI: зависимость видна только внутри класса и не может быть подменена после создания."},{id:`po-5`,type:`card`,task:"Класс `Lead` с полями name, phone, offer, source: объявить свойства и присвоить их в конструкторе.",before:`class Lead {
    private string $name;
    private string $phone;

    public function __construct(string $name, string $phone) {
        $this->name = $name;
        $this->phone = $phone;
    }
}`,after:`class Lead {
    public function __construct(
        private string $name,
        private string $phone,
    ) {}
}`,beforeVer:`до 8.0`,afterVer:`8.0`,explain:`Constructor promotion убирает дублирование: тип и имя пишутся один раз.`},{id:`po-6`,type:`output`,php:`8.4`,q:`PHP 8.2+. Что произойдёт?`,code:`<?php
readonly class Point {
    public function __construct(public int $x, public int $y) {}
}
$p = new Point(1, 2);
try {
    $p->z = 3;
    echo 'ok';
} catch (Error $e) {
    echo 'Error';
}`,options:[`Error`,`ok`,`Deprecated и ok`,`Fatal error при объявлении класса`],answer:0,explain:"У readonly-класса нельзя создавать динамические свойства — это `Error`. У обычного класса в 8.2+ было бы предупреждение Deprecated, а свойство всё равно создалось бы."},{id:`po-7`,type:`choice`,q:"Зачем Action делают `final`?",options:[`Чтобы от него не наследовались: поведение меняют через композицию и интерфейсы`,`final ускоряет выполнение в 2 раза`,`Без final Laravel не сможет внедрить класс через контейнер`,`final делает все свойства readonly`],answer:0,explain:`final закрывает наследование: никто не переопределит метод в подклассе и не сломает инварианты. Контейнеру final не мешает.`},{id:`po-8`,type:`code`,php:`8.4`,q:"Сделай неизменяемый `Money` с `amount` (int, в копейках) и `currency` и методом `add(Money $other): Money`, который возвращает **новый** объект. Выведи сумму 150 + 250.",starter:`<?php
declare(strict_types=1);

final readonly class Money
{
    // конструктор и add()
}

$sum = (new Money(150, 'RUB'))->add(new Money(250, 'RUB'));
echo $sum->amount;
`,expect:`400`,mustContain:[`readonly`],solution:`final readonly class Money
{
    public function __construct(
        public int $amount,
        public string $currency,
    ) {}

    public function add(Money $other): Money
    {
        return new Money($this->amount + $other->amount, $this->currency);
    }
}`,explain:`Неизменяемый объект не меняет себя, а возвращает новый. Деньги храним в копейках (int), чтобы не ловить ошибки округления float.`}]},{id:`php-enum`,title:`enum и match`,short:`enum`,intro:"\n**enum** (8.1) — набор допустимых значений, проверяемый языком. В рабочем проекте десятки enum'ов: статусы, офферы, типы операций.\n\n```php\nenum LeadStatus: string\n{\n    case New = 'new';\n    case Sent = 'sent';\n\n    public function isEditable(): bool\n    {\n        return $this === self::New;\n    }\n}\n```\n\n- **Pure enum** — без значений, **backed** — с `string` или `int` значением (`->value`).\n- `LeadStatus::from('new')` — получить case или **ValueError**; `tryFrom('x')` — case или **null**.\n- `LeadStatus::cases()` — массив всех вариантов.\n- В enum можно писать методы, константы, реализовывать интерфейсы. Нельзя: свойства и `new`.\n\n**match** (8.0) — выражение, а не оператор: возвращает значение, сравнивает строго (`===`), не «проваливается» дальше, а если ни одна ветка не подошла — **UnhandledMatchError**.",links:[{title:`php.net: перечисления`,url:`https://www.php.net/manual/ru/language.enumerations.php`},{title:`php.net: match`,url:`https://www.php.net/manual/ru/control-structures.match.php`}],tasks:[{id:`pe-1`,type:`output`,php:`8.4`,code:`<?php
enum Status: string {
    case New = 'new';
    case Sent = 'sent';
}
echo Status::tryFrom('x')?->value ?? 'null';`,q:`Что выведет?`,options:[`null`,`new`,`ValueError`,`пустая строка`],answer:0,explain:"`tryFrom` для неизвестного значения возвращает null, `?->` не падает на null, `??` подставляет `'null'`."},{id:`pe-2`,type:`output`,php:`8.4`,q:"А с `from`?",code:`<?php
enum Status: string {
    case New = 'new';
}
try {
    echo Status::from('x')->value;
} catch (ValueError $e) {
    echo 'ValueError';
}`,options:[`ValueError`,`null`,`new`,`TypeError`],answer:0,explain:"`from` бросает `ValueError`, если значения нет. Выбор: `from` — когда неизвестное значение означает баг, `tryFrom` — когда это нормальная ситуация (например, данные извне)."},{id:`pe-3`,type:`output`,php:`8.4`,q:`match сравнивает строго. Что выведет?`,code:`<?php
$code = '200';
echo match ($code) {
    200 => 'int',
    '200' => 'string',
    default => 'other',
};`,options:[`string`,`int`,`other`,`UnhandledMatchError`],answer:0,explain:"match использует `===`. Строка `'200'` не равна int 200, поэтому срабатывает вторая ветка. У `switch` сравнение нестрогое (`==`), там сработала бы первая."},{id:`pe-4`,type:`output`,php:`8.4`,q:`Нет подходящей ветки и нет default. Что будет?`,code:`<?php
$s = 'archived';
try {
    echo match ($s) {
        'new' => 'Новая',
        'sent' => 'Отправлена',
    };
} catch (\\UnhandledMatchError $e) {
    echo 'UnhandledMatchError';
}`,options:[`UnhandledMatchError`,`пустая строка`,`null`,`Новая`],answer:0,explain:"match не молчит: неизвестное значение — исключение. Это плюс: новый статус не пройдёт незамеченным, как бывает со `switch` без default."},{id:`pe-5`,type:`blank`,q:`Допиши метод enum: подпись статуса на русском через match.`,code:`enum LeadStatus: string
{
    case New = 'new';
    case Sent = 'sent';

    public function label(): string
    {
        return ___ (___) {
            self::New => 'Новая',
            self::Sent => 'Отправлена',
        };
    }
}`,answer:[`match`,`$this`],extra:[`switch`,`self`,`static`],explain:"Внутри метода enum `$this` — текущий case. `match ($this)` + `self::Case =>` — самый частый паттерн в enum."},{id:`pe-6`,type:`output`,php:`8.4`,q:`Что выведет?`,code:`<?php
enum Offer: string {
    case Card = 'card';
    case Loan = 'loan';
    case Insurance = 'insurance';
}
echo implode(',', array_map(fn (Offer $o) => $o->value, Offer::cases()));`,options:[`card,loan,insurance`,`Card,Loan,Insurance`,`0,1,2`,`Error`],answer:0,explain:"`cases()` возвращает массив case-объектов в порядке объявления, `->value` — строковое значение. Так удобно собирать правило валидации `in:card,loan,insurance`."},{id:`pe-7`,type:`choice`,q:`Что из этого **нельзя** в enum?`,options:["Свойство `public int $count`","Метод `label()`","Константа `const DEFAULT = self::New`","Реализовать интерфейс `HasLabel`"],answer:0,explain:"У enum нет состояния: свойства запрещены (есть только встроенные `name` и `value`). Методы, константы, интерфейсы и статические методы — можно."},{id:`pe-8`,type:`code`,php:`8.4`,q:"Сделай статус-машину: `PayoutStatus` (pending, processing, paid, failed) с методом `canTransitionTo(self $to): bool`. Разрешены: pending→processing, processing→paid, processing→failed. Выведи результат для pending→paid и processing→paid как `01`.",starter:`<?php
enum PayoutStatus: string
{
    case Pending = 'pending';
    case Processing = 'processing';
    case Paid = 'paid';
    case Failed = 'failed';

    public function canTransitionTo(self $to): bool
    {
        // match
    }
}

echo (int) PayoutStatus::Pending->canTransitionTo(PayoutStatus::Paid);
echo (int) PayoutStatus::Processing->canTransitionTo(PayoutStatus::Paid);
`,expect:`01`,mustContain:[`match`],solution:`public function canTransitionTo(self $to): bool
{
    return match ($this) {
        self::Pending => $to === self::Processing,
        self::Processing => in_array($to, [self::Paid, self::Failed], true),
        self::Paid, self::Failed => false,
    };
}`,explain:`Правила переходов живут в самом enum: один источник правды, легко покрыть тестом.`}]},{id:`php-fn`,title:`Замыкания, fn, callable и атрибуты`,short:`fn и #[ ]`,intro:"\n- **Closure** `function () use ($x) {...}` захватывает переменные явно через `use` и **по значению**.\n- **Arrow fn** `fn ($x) => $x * $k` (7.4) — одно выражение, внешние переменные захватываются автоматически (тоже по значению).\n- **First-class callable** `strlen(...)`, `$this->handle(...)`, `Str::upper(...)` (8.1) — превращает функцию или метод в Closure. Замена строкам `'strlen'` и `[$this, 'handle']`.\n- **static fn** — замыкание без `$this`; немного экономнее и защищает от случайного обращения к объекту.\n- **Атрибуты** `#[...]` (8.0) — метаданные, которые читают через Reflection. В Laravel-коде: `#[Test]` в PHPUnit, `#[MapInputName]` в laravel-data, `#[Override]`, `#[Fillable]` в новых версиях.",links:[{title:`php.net: стрелочные функции`,url:`https://www.php.net/manual/ru/functions.arrow.php`},{title:`php.net: first-class callable`,url:`https://www.php.net/manual/ru/functions.first_class_callable_syntax.php`},{title:`php.net: атрибуты`,url:`https://www.php.net/manual/ru/language.attributes.overview.php`}],tasks:[{id:`pf-1`,type:`output`,php:`8.4`,q:`Arrow fn захватывает по значению. Что выведет?`,code:`<?php
$k = 2;
$f = fn ($x) => $x * $k;
$k = 10;
echo $f(5);`,options:[`10`,`50`,`Warning: undefined $k`,`0`],answer:0,explain:"Значение `$k` копируется в момент создания функции (2). Изменение `$k` после этого замыкание не видит."},{id:`pf-2`,type:`output`,php:`8.4`,q:`Что выведет?`,code:`<?php
$total = 0;
$add = function (int $x) use ($total) {
    $total += $x;
};
$add(5);
echo $total;`,options:[`0`,`5`,`Error`,`null`],answer:0,explain:"`use ($total)` копирует значение. Чтобы менять внешнюю переменную, нужно `use (&$total)`. Arrow fn по ссылке захватывать не умеет вообще."},{id:`pf-3`,type:`output`,php:`8.4`,q:`First-class callable. Что выведет?`,code:`<?php
$names = ['  anna ', 'BOB  '];
$clean = array_map(trim(...), $names);
echo implode('|', array_map(ucfirst(...), array_map(strtolower(...), $clean)));`,options:[`Anna|Bob`,`anna|bob`,`  Anna |Bob  `,`Error`],answer:0,explain:"`trim(...)` — Closure над встроенной функцией. Цепочка: trim → strtolower → ucfirst."},{id:`pf-4`,type:`card`,task:"Передать метод объекта как callback в `array_map`.",before:`array_map([$this, 'normalize'], $phones);
// или
array_map(Closure::fromCallable([$this, 'normalize']), $phones);`,after:`array_map($this->normalize(...), $phones);`,beforeVer:`до 8.1`,afterVer:`8.1`,explain:"Синтаксис `(...)` проверяется IDE и phpstan: опечатка в имени метода видна сразу, в отличие от строки."},{id:`pf-5`,type:`choice`,q:"Как фреймворк узнаёт, что метод помечен `#[Test]`?",options:[`Читает атрибуты через Reflection API`,`Парсит комментарии PHPDoc`,`PHP сам вызывает такие методы`,`Через имя метода, атрибут ни на что не влияет`],answer:0,explain:"Атрибут сам ничего не делает. Код читает его: `(new ReflectionMethod($class, $m))->getAttributes(Test::class)`. Так работают PHPUnit 10+, laravel-data, роутинг в Symfony."},{id:`pf-6`,type:`output`,php:`8.4`,q:`Свой атрибут и Reflection. Что выведет?`,code:`<?php
#[Attribute]
final class Label {
    public function __construct(public string $text) {}
}

final class Lead {
    #[Label('Телефон')]
    public string $phone = '';
}

$prop = new ReflectionProperty(Lead::class, 'phone');
echo $prop->getAttributes(Label::class)[0]->newInstance()->text;`,options:[`Телефон`,`phone`,`Label`,`пустая строка`],answer:0,explain:"`getAttributes()` возвращает описания атрибутов, `newInstance()` создаёт объект Label с аргументами из `#[Label(...)]`."},{id:`pf-7`,type:`order`,q:`Собери: отфильтровать лиды со статусом new и вернуть их телефоны (простой PHP).`,lines:[`$phones = array_values(`,`    array_map(`,`        fn (array $l) => $l['phone'],`,`        array_filter($leads, fn (array $l) => $l['status'] === 'new'),`,`    ),`,`);`],explain:"Читается изнутри наружу: filter → map → values (переиндексация). В Laravel то же пишут коллекцией: `collect($leads)->where('status', 'new')->pluck('phone')->values()`."}]},{id:`php-new`,title:`Новое в 8.3, 8.4 и 8.5`,short:`8.3–8.5`,intro:"\nНа работе PHP **8.4**, поэтому фичи 8.4 стоит знать и узнавать в коде; фичи **8.5** — для понимания (в рабочем коде их пока нет).\n\n**8.3:** типизированные константы классов `const string PREFIX = 'lead_';`, атрибут `#[\\Override]` (ошибка, если родительского метода нет — ловит опечатки), `json_validate()`.\n\n**8.4:**\n- **Property hooks** — логика чтения и записи прямо у свойства: `public string $email { set => strtolower($value); }`.\n- **Asymmetric visibility** — `public private(set) int $count`: читать могут все, писать только сам класс.\n- `new` без скобок в цепочке: `new Foo()->bar()`.\n- `array_find`, `array_find_key`, `array_any`, `array_all`.\n\n**8.5:**\n- **Pipe** `|>` — передаёт значение слева в callable справа: `$s |> trim(...) |> strtoupper(...)`.\n- **clone with** — `clone($obj, ['amount' => 100])`, удобно для readonly-классов.\n- `array_first()`, `array_last()`, атрибут `#[\\NoDiscard]`.",links:[r(`8.3`),r(`8.4`),r(`8.5`),{title:`php.watch: изменения по версиям`,url:`https://php.watch/versions`}],tasks:[{id:`pn-1`,type:`output`,php:`8.4`,q:`Property hooks (8.4). Что выведет?`,code:`<?php
class User {
    public string $email {
        set(string $value) {
            $this->email = strtolower(trim($value));
        }
    }
}
$u = new User();
$u->email = '  Me@Mail.RU ';
echo $u->email;`,options:[`me@mail.ru`,`  Me@Mail.RU `,`Me@Mail.RU`,`Error`],answer:0,explain:"Хук `set` срабатывает при каждой записи. Раньше для этого нужен был private + сеттер."},{id:`pn-2`,type:`output`,php:`8.4`,q:`Asymmetric visibility (8.4). Что выведет?`,code:`<?php
class Counter {
    public private(set) int $count = 0;
    public function inc(): void { $this->count++; }
}
$c = new Counter();
$c->inc();
$c->inc();
try {
    $c->count = 100;
} catch (Error $e) {
    echo 'Error ';
}
echo $c->count;`,options:[`Error 2`,`100`,`Error 100`,`2`],answer:0,explain:"Читать `count` можно снаружи, а писать только изнутри класса. Замена связке «private-свойство + геттер»."},{id:`pn-3`,type:`output`,php:`8.4`,q:"`array_find` (8.4). Что выведет?",code:`<?php
$leads = [
    ['id' => 1, 'status' => 'sent'],
    ['id' => 2, 'status' => 'new'],
    ['id' => 3, 'status' => 'new'],
];
$first = array_find($leads, fn (array $l) => $l['status'] === 'new');
echo $first['id'], ' ', var_export(array_any($leads, fn ($l) => $l['status'] === 'failed'), true);`,options:[`2 false`,`3 false`,`2 true`,`1 false`],answer:0,explain:"`array_find` возвращает первый подходящий элемент (id 2). `array_any` — есть ли хоть один подходящий (failed нет → false)."},{id:`pn-4`,type:`output`,php:`8.5`,q:`Pipe-оператор (8.5). Что выведет?`,code:`<?php
$slug = '  Hello World  '
    |> trim(...)
    |> strtolower(...)
    |> (fn (string $s) => str_replace(' ', '-', $s));
echo $slug;`,options:[`hello-world`,`Hello-World`,`  hello world  `,`Parse error`],answer:0,explain:"Значение течёт слева направо через каждую функцию. Та же логика без pipe: `str_replace(' ', '-', strtolower(trim($s)))` — читать надо изнутри наружу."},{id:`pn-5`,type:`output`,php:`8.5`,q:"`clone with` (8.5) для readonly-класса. Что выведет?",code:`<?php
final readonly class Money {
    public function __construct(public int $amount, public string $currency) {}

    public function withAmount(int $amount): static {
        return clone($this, ['amount' => $amount]);
    }
}
$a = new Money(100, 'RUB');
$b = $a->withAmount(250);
echo $a->amount, ' ', $b->amount, ' ', $b->currency;`,options:[`100 250 RUB`,`250 250 RUB`,`Error: readonly`,`100 100 RUB`],answer:0,explain:"Клон получает новое значение при клонировании, оригинал не меняется. Важно: `clone with` вызываем **внутри** класса. Снаружи readonly-свойство менять нельзя даже так — будет Error (readonly подразумевает `protected(set)`). Раньше «wither» писали руками: `return new self($amount, $this->currency)`."},{id:`pn-6`,type:`choice`,q:"Зачем `#[\\Override]` (8.3) над методом?",options:[`PHP проверит, что такой метод есть у родителя или интерфейса; опечатка в имени станет ошибкой`,`Метод станет final`,`Метод вызовется вместо родительского автоматически`,`Это только документация, PHP его игнорирует`],answer:0,explain:`Если переименовали метод в родителе, а в наследнике остался старый — без атрибута это тихий баг, с атрибутом Fatal error.`},{id:`pn-7`,type:`card`,task:`Метод на только что созданном объекте.`,before:`$data = (new LeadMapper())->map($row);`,after:`$data = new LeadMapper()->map($row);`,beforeVer:`до 8.4`,afterVer:`8.4`,explain:"В 8.4 скобки вокруг `new` больше не нужны."},{id:`pn-8`,type:`code`,php:`8.4`,q:"Используя `array_all` (8.4), проверь, что у всех лидов телефон начинается с `+7`. Выведи `yes` или `no`.",starter:`<?php
$phones = ['+79001112233', '+79004445566', '89007778899'];

// array_all + str_starts_with
`,expect:`no`,mustContain:[`array_all`],solution:`echo array_all($phones, fn (string $p) => str_starts_with($p, '+7')) ? 'yes' : 'no';`,explain:"`array_all` вернёт false на третьем телефоне. `str_starts_with` появился в 8.0, раньше писали `strpos($p, '+7') === 0`."}]},{id:`php-cards`,title:`Было → стало: карточки`,short:`Карточки`,intro:`Карточки из плана недели 1. Сначала вспомни **обе** версии кода (можно проговорить про себя), потом открой и честно отметь: «Не знал», «Примерно» или «Уверенно». Карточки с «Не знал» вернутся в повтор уже сегодня, «Уверенно» — через несколько дней.`,links:[{title:`php.watch: изменения по версиям`,url:`https://php.watch/versions`},{title:`3v4l.org: запуск на всех версиях`,url:`https://3v4l.org/`}],tasks:[{id:`pc-1`,type:`card`,task:"Фильтр массива с внешней переменной `$min`.",before:`array_filter($sums, function ($s) use ($min) {
    return $s >= $min;
});`,after:`array_filter($sums, fn ($s) => $s >= $min);`,beforeVer:`до 7.4`,afterVer:`7.4`},{id:`pc-2`,type:`card`,task:"Статус → текст: `switch` против `match`. Что будет с неизвестным статусом?",before:`switch ($status) {
    case 'new': $t = 'Новая'; break;
    case 'sent': $t = 'Отправлена'; break;
    default: $t = '?';
}`,after:`$t = match ($status) {
    'new' => 'Новая',
    'sent' => 'Отправлена',
}; // неизвестный → UnhandledMatchError`,beforeVer:`до 8.0`,afterVer:`8.0`},{id:`pc-3`,type:`card`,task:`Бросить исключение, если значения нет.`,before:`$user = $repo->find($id);
if ($user === null) {
    throw new NotFound();
}`,after:`$user = $repo->find($id) ?? throw new NotFound();`,beforeVer:`до 8.0`,afterVer:`8.0`},{id:`pc-4`,type:`card`,task:"Статус константами класса → backed enum с методом `label()`.",before:`final class Status {
    public const NEW = 'new';
    public const SENT = 'sent';
}
// функция принимает string $status — любую строку`,after:`enum Status: string {
    case New = 'new';
    case Sent = 'sent';
    public function label(): string { /* match */ }
}
// функция принимает Status $status — только допустимые`,beforeVer:`до 8.1`,afterVer:`8.1`},{id:`pc-5`,type:`card`,task:"`Money`: private-свойства с геттерами → публичные неизменяемые свойства.",before:`final class Money {
    private int $amount;
    public function __construct(int $amount) { $this->amount = $amount; }
    public function getAmount(): int { return $this->amount; }
}`,after:`final class Money {
    public function __construct(
        public readonly int $amount,
    ) {}
}`,beforeVer:`до 8.1`,afterVer:`8.1`},{id:`pc-6`,type:`card`,task:`Зависимость по умолчанию в конструкторе.`,before:`public function __construct(?Logger $log = null) {
    $this->log = $log ?? new NullLogger();
}`,after:`public function __construct(
    private Logger $log = new NullLogger(),
) {}`,beforeVer:`до 8.1`,afterVer:`8.1`},{id:`pc-7`,type:`card`,task:`Сеттер с валидацией → хук свойства.`,before:`private string $phone;
public function setPhone(string $p): void {
    $this->phone = preg_replace('/\\D/', '', $p);
}
public function getPhone(): string { return $this->phone; }`,after:`public string $phone {
    set => preg_replace('/\\D/', '', $value);
}`,beforeVer:`до 8.4`,afterVer:`8.4`},{id:`pc-8`,type:`card`,task:`Свойство: читать всем, писать только классу.`,before:`private int $attempts = 0;
public function getAttempts(): int {
    return $this->attempts;
}`,after:`public private(set) int $attempts = 0;`,beforeVer:`до 8.4`,afterVer:`8.4`},{id:`pc-9`,type:`card`,task:`Первый элемент массива, подходящий под условие.`,before:`$found = null;
foreach ($leads as $l) {
    if ($l['status'] === 'new') { $found = $l; break; }
}`,after:`$found = array_find($leads, fn ($l) => $l['status'] === 'new');`,beforeVer:`до 8.4`,afterVer:`8.4`},{id:`pc-10`,type:`card`,task:`«Wither» для readonly-класса.`,before:`public function withAmount(int $amount): static {
    return new static($amount, $this->currency);
}`,after:`public function withAmount(int $amount): static {
    return clone($this, ['amount' => $amount]);
}`,beforeVer:`до 8.5`,afterVer:`8.5`},{id:`pc-11`,type:`card`,task:`Цепочка функций над строкой.`,before:`$slug = str_replace(' ', '-', strtolower(trim($title)));`,after:`$slug = $title
    |> trim(...)
    |> strtolower(...)
    |> (fn ($s) => str_replace(' ', '-', $s));`,beforeVer:`до 8.5`,afterVer:`8.5`},{id:`pc-12`,type:`card`,task:`Первый и последний элемент массива без сдвига указателя.`,before:`$first = reset($arr);   // двигает внутренний указатель
$last = end($arr);`,after:`$first = array_first($arr);
$last = array_last($arr);`,beforeVer:`до 8.5`,afterVer:`8.5`}]}]},a=(e,t)=>({title:`Laravel 11: ${t}`,url:`https://laravel.com/docs/11.x/${e}`}),o={id:`w2`,title:`Мир 2 · Ядро Laravel`,levels:[{id:`lv-life`,title:`Путь запроса: роутинг и middleware`,short:`Запрос`,intro:"\nПункт KPI первого месяца: «как пользовательское действие проходит через API, проверку прав, бизнес-логику и БД».\n\nПуть запроса в Laravel 11:\n- `public/index.php` → загружает `bootstrap/app.php`, там создаётся приложение и настраиваются роуты, middleware и исключения (`withRouting`, `withMiddleware`, `withExceptions`).\n- **HTTP Kernel** прогоняет запрос через **глобальные middleware**, затем Router ищет маршрут.\n- У маршрута свои middleware (`auth`, `throttle`, свои), потом **контроллер**. Если в параметрах FormRequest — валидация и `authorize()` до входа в метод.\n- Контроллер вызывает Action/Service → модели → БД. Ответ (Resource/JSON) идёт **обратно через те же middleware** — они могут изменить ответ.\n\n**Middleware** — «луковица»: код до `$next($request)` работает на входе, после — на выходе.\n\n```php\npublic function handle(Request $request, Closure $next): Response\n{\n    // до контроллера\n    $response = $next($request);\n    // после контроллера\n    return $response;\n}\n```",links:[a(`lifecycle`,`жизненный цикл запроса`),a(`routing`,`роутинг`),a(`middleware`,`middleware`)],tasks:[{id:`ll-1`,type:`order`,q:`Расставь по порядку путь API-запроса.`,lines:[`public/index.php`,`bootstrap/app.php создаёт приложение`,`глобальные middleware`,`Router находит маршрут`,`middleware маршрута (auth, throttle)`,`FormRequest: authorize() и rules()`,`метод контроллера → Action`,`ответ обратно через middleware`],explain:`Важно: FormRequest проверяется **до** входа в метод контроллера. Если валидация упала — контроллер вообще не вызывается, клиент получает 422.`},{id:`ll-2`,type:`choice`,q:`Где в Laravel 11 регистрируют middleware и обработку исключений?`,options:["`bootstrap/app.php`","`app/Http/Kernel.php`","`config/app.php`","`routes/api.php`"],answer:0,explain:"С Laravel 11 `Kernel.php` убрали из скелета: всё настраивается в `bootstrap/app.php` через `->withMiddleware()` и `->withExceptions()`. В старых проектах Kernel ещё может встречаться."},{id:`ll-3`,type:`blank`,q:"Допиши middleware, который добавляет заголовок `X-Request-Id` к **ответу**.",code:`public function handle(Request $request, Closure $next): Response
{
    $id = (string) Str::uuid();
    $response = ___($request);
    $response->headers->set('X-Request-Id', $id);
    return ___;
}`,answer:[`$next`,`$response`],extra:[`$request`,`next`,`response()`],explain:"Чтобы изменить ответ, сначала пропускаем запрос дальше (`$next($request)`), получаем ответ, меняем его и возвращаем."},{id:`ll-4`,type:`choice`,q:"Что делает `Route::apiResource('leads', LeadController::class)`?",options:[`Регистрирует index, store, show, update, destroy (без create и edit)`,`Регистрирует все 7 методов ресурса`,`Только index и show`,`Создаёт контроллер LeadController`],answer:0,explain:"`apiResource` не регистрирует create и edit: это HTML-формы, в API они не нужны. Подмножество задают через `->only([...])` или `->except([...])`."},{id:`ll-5`,type:`output`,php:`8.4`,q:`Модель middleware на чистом PHP: каждый слой оборачивает следующий. Что выведет?`,code:`<?php
$handler = fn (string $r) => "[$r]";
$mw = [
    fn ($r, $next) => 'A' . $next($r) . 'a',
    fn ($r, $next) => 'B' . $next($r) . 'b',
];
foreach (array_reverse($mw) as $layer) {
    $next = $handler;
    $handler = fn ($r) => $layer($r, $next);
}
echo $handler('req');`,options:[`AB[req]ba`,`BA[req]ab`,`A[req]aB[req]b`,`[req]ABab`],answer:0,explain:`Первый middleware — внешний слой: его код «до» выполняется первым, код «после» — последним. Ровно так работает pipeline Laravel.`},{id:`ll-6`,type:`choice`,q:"Маршрут `Route::get('/leads/{lead}', ...)`, в контроллере параметр `Lead $lead`. Что такое и что будет, если записи нет?",options:[`Route model binding: Laravel сам найдёт модель по id, если нет — 404`,`В $lead придёт строка из URL`,`Будет null, проверку нужно писать вручную`,`Ошибка 500: модель нельзя типизировать в контроллере`],answer:0,explain:"Неявная привязка моделей: имя параметра маршрута совпадает с именем аргумента, тип — модель. Не нашли — `ModelNotFoundException` → 404."},{id:`ll-7`,type:`text`,q:`Какой artisan-командой посмотреть все зарегистрированные маршруты?`,accept:[`php artisan route:list`,`artisan route:list`,`route:list`],placeholder:`php artisan …`,explain:"Полезные флаги: `--path=api/leads`, `--method=POST`, `-v` (показать middleware)."}]},{id:`lv-di`,title:`Контейнер, DI и провайдеры`,short:`Контейнер`,intro:"\n**Service container** собирает объекты за тебя. Видит конструктор `__construct(private readonly PartnerClient $client)` — создаёт `PartnerClient`, а если у того тоже есть зависимости, создаёт и их (**autowiring** через Reflection).\n\nКогда нужна настройка:\n- **Интерфейс → реализация**: `$this->app->bind(PartnerClient::class, HttpPartnerClient::class)`. В коде зависим от интерфейса, в тестах подменяем.\n- **bind** — новый объект при каждом запросе к контейнеру. **singleton** — один объект на всё приложение (в рамках процесса). **scoped** — один на запрос или задачу очереди.\n- Регистрация — в **сервис-провайдере**: `register()` — только привязки (другие сервисы могут быть ещё не готовы), `boot()` — всё, что использует другие сервисы (вызывается после `register()` всех провайдеров).\n\n**Фасады** (`Cache::get()`, `Log::info()`) — статический доступ к объекту из контейнера. Удобно, но зависимость спрятана; в сервисах предпочитают внедрение через конструктор.\n\nВ рабочих проектах сотни классов в `app/Services` и интерфейсы в `Contracts` — это всё про контейнер.",links:[a(`container`,`service container`),a(`providers`,`service providers`),a(`facades`,`фасады`)],tasks:[{id:`ld-1`,type:`choice`,q:"Чем `bind` отличается от `singleton`?",options:["`bind` создаёт новый объект при каждом resolve, `singleton` — один раз и потом отдаёт тот же","`singleton` работает только для интерфейсов","`bind` медленнее, иначе одинаковые","`singleton` хранит объект в базе данных"],answer:0,explain:`Осторожно с singleton в долгоживущих процессах (воркеры очередей, Octane, Temporal-воркер): состояние объекта живёт между задачами.`},{id:`ld-2`,type:`output`,php:`8.4`,q:`Мини-контейнер на чистом PHP. Что выведет?`,code:`<?php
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
var_dump($c->make('a') === $c->make('a'), $c->make('b') === $c->make('b'));`,options:[`bool(false) bool(true)`,`bool(true) bool(true)`,`bool(false) bool(false)`,`bool(true) bool(false)`],answer:0,explain:`Ровно та же идея в Laravel: singleton кэширует экземпляр, bind каждый раз вызывает фабрику заново.`},{id:`ld-3`,type:`blank`,q:`В провайдере привяжи интерфейс к реализации так, чтобы клиент создавался один раз.`,code:`public function ___(): void
{
    $this->app->___(PartnerClient::class, HttpPartnerClient::class);
}`,answer:[`register`,`singleton`],extra:[`boot`,`bind`,`make`],explain:"Привязки — в `register()`. В `boot()` — то, что использует уже зарегистрированные сервисы: события, макросы, observers, Gate."},{id:`ld-4`,type:`choice`,q:"Зачем зависеть от интерфейса `PartnerClient`, а не от класса `HttpPartnerClient`?",options:[`Реализацию можно подменить (тест, другой партнёр), не трогая код, который её использует`,`Интерфейсы выполняются быстрее`,`Без интерфейса контейнер не умеет создавать объекты`,`Так требует PSR-12`],answer:0,explain:`Это буква D из SOLID: зависеть от абстракций. Контейнер умеет создавать и конкретные классы без всяких привязок; интерфейс нужен ради заменяемости.`},{id:`ld-5`,type:`choice`,q:"Что вернёт `app(LeadService::class)`, если для класса нет никаких привязок, а в конструкторе — `LeadRepository $repo`?",options:[`Объект LeadService: контейнер сам создаст LeadRepository через Reflection`,`Ошибку: класс не зарегистрирован`,`null`,`Фасад LeadService`],answer:0,explain:`Autowiring: конкретные классы (не интерфейсы) контейнер собирает без привязок. Ошибка будет, если в конструкторе интерфейс без привязки или скаляр без значения по умолчанию.`},{id:`ld-6`,type:`bug`,q:`Сервис используется в воркере очереди. Какая строка опасна?`,code:`final class RateLimiterService
{
    private array $counts = [];

    public function hit(string $key): int
    {
        return $this->counts[$key] = ($this->counts[$key] ?? 0) + 1;
    }
}

// AppServiceProvider::register()
$this->app->singleton(RateLimiterService::class);`,answer:[2,11],explain:"singleton + изменяемое состояние в долгоживущем воркере: `$counts` копится между задачами и никогда не очищается. Счётчики надо хранить в Cache/Redis, либо использовать `scoped`."},{id:`ld-7`,type:`choice`,q:"`Cache::get('x')` — что на самом деле происходит?",options:["Фасад берёт из контейнера объект кэша (`cache`) и вызывает у него `get()`",`Вызывается статический метод класса Cache`,`Читается файл config/cache.php`,`Это глобальная функция`],answer:0,explain:"Фасад — прокси через `__callStatic`. Поэтому в тестах можно `Cache::shouldReceive(...)` или `Cache::fake()` (для некоторых фасадов)."}]},{id:`lv-req`,title:`FormRequest и валидация`,short:`Валидация`,intro:"\n**FormRequest** — класс запроса с правилами. Контроллер получает его параметром, и Laravel **до** вызова метода:\n1. вызывает `authorize()` — false → **403**;\n2. валидирует по `rules()` — ошибка → **422** с JSON ошибок (для API) или редирект назад (для форм);\n3. в контроллере `$request->validated()` — только проверенные поля.\n\nЧастые правила:\n- `required` — поле есть и не пустое; `nullable` — может быть null; `sometimes` — проверять, только если поле пришло (для частичного обновления, PATCH).\n- `string`, `integer`, `numeric`, `between:0,100`, `max:255`, `in:a,b` или `Rule::enum(Status::class)`.\n- `exists:partners,id`, `unique:leads,phone` (при обновлении — `Rule::unique(...)->ignore($id)`).\n- `regex:/^\\+7\\d{10}$/`.\n\n`prepareForValidation()` — привести данные до проверки (например, нормализовать телефон).",links:[a(`validation`,`валидация`),a(`validation#form-request-validation`,`Form Request`),a(`validation#available-validation-rules`,`все правила`)],tasks:[{id:`lr-1`,type:`choice`,q:`В API-запросе не прошла валидация FormRequest. Что получит клиент?`,options:[`422 и JSON с ошибками по полям`,`400 Bad Request`,`500 и стектрейс`,"200 с `success: false`"],answer:0,explain:'Для запросов, ожидающих JSON, Laravel отвечает 422 Unprocessable Content: `{"message": ..., "errors": {"phone": [...]}}`.'},{id:`lr-2`,type:`choice`,q:"PATCH-запрос меняет только присланные поля. Какое правило нужно для `comment`?",options:["`sometimes|nullable|string|max:1000`","`required|string`","`nullable|string`","`present|string`"],answer:0,explain:"`sometimes` — проверять только если поле пришло. Без него `required` потребует поле всегда. `nullable` разрешает явно прислать null, чтобы очистить значение."},{id:`lr-3`,type:`multi`,q:'Тело запроса: `{"priority": null}`. Правила: `"priority" => "nullable|integer|between:0,100"`. Что верно?',options:[`Валидация пройдёт`,"`validated()` вернёт `['priority' => null]`",`Будет ошибка integer`,`Поле выпадет из validated()`],answer:[0,1],explain:"`nullable` пропускает null без проверки остальных правил. Поле присутствует, поэтому оно есть в `validated()` со значением null."},{id:`lr-4`,type:`blank`,q:"Правило: статус — одно из значений enum `LeadStatus`.",code:`public function rules(): array
{
    return [
        'status' => ['required', Rule::___(LeadStatus::class)],
        'partner_id' => ['required', 'integer', '___:partners,id'],
    ];
}`,answer:[`enum`,`exists`],extra:[`in`,`unique`,`from`],explain:"`Rule::enum()` проверяет, что значение — допустимый backed-value. `exists:partners,id` — что такой партнёр есть в таблице."},{id:`lr-5`,type:`bug`,q:`Где ошибка в FormRequest для обновления партнёра?`,code:`final class UpdatePartnerRequest extends FormRequest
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
}`,answer:10,explain:"При обновлении `unique` найдёт **ту же самую** запись и упадёт, если email не меняли. Нужно `Rule::unique('partners', 'email')->ignore($this->route('partner'))`."},{id:`lr-6`,type:`choice`,q:"Зачем `prepareForValidation()`?",options:[`Изменить входные данные до проверки: нормализовать телефон, обрезать пробелы, привести формат`,`Отключить валидацию для части полей`,`Подготовить SQL-запрос`,`Это метод контроллера, а не FormRequest`],answer:0,explain:"Пример: `$this->merge(['phone' => preg_replace('/\\D/', '', $this->phone)])`. Правила потом проверяют уже очищенное значение."},{id:`lr-7`,type:`output`,php:`8.4`,q:"Почему пустую строку в null переводят через `=== ''`, а не через `?:`? Что выведет?",code:`<?php
$values = ['', '0', 'abc'];
foreach ($values as $v) {
    $a = $v ?: null;
    $b = $v === '' ? null : $v;
    echo var_export($a, true), '/', var_export($b, true), ' ';
}`,options:[`NULL/NULL NULL/'0' 'abc'/'abc' `,`NULL/NULL '0'/'0' 'abc'/'abc' `,`''/NULL '0'/'0' 'abc'/'abc' `,`Error`],answer:0,explain:"`'0'` в PHP ложно, и `?:` превратит его в null — тихий баг для поля «процент» или «приоритет». Строгое сравнение трогает только настоящую пустую строку."},{id:`lr-8`,type:`text`,q:`Какой метод FormRequest вернёт только проверенные поля?`,accept:[`validated()`,`$request->validated()`,`validated`],placeholder:`$request->…`,explain:"`validated()` — только поля из rules. `all()` вернёт всё, что прислал клиент, включая лишнее: так в модель можно случайно записать чужие поля."}]},{id:`lv-data`,title:`Data-классы и API Resource`,short:`Data и Resource`,intro:"\n**DTO** (data transfer object) — объект с типизированными полями вместо массива. Опечатка в ключе массива молча даёт null; у объекта IDE и phpstan её поймают.\n\n**spatie/laravel-data** — главный DTO-инструмент в Laravel-проектах:\n- `class LeadData extends Data` + конструктор с типами;\n- `LeadData::from($request)`, `::from($model)`, `::from($array)` — создание из разных источников;\n- `#[MapInputName('distribution_percent')]` — имя во входных данных отличается от имени свойства;\n- `Optional` — «поле не пришло» отличается от «пришёл null»;\n- `->toArray()` — обратно в массив.\n\n**API Resource** (`JsonResource`) — формат ответа API. Зачем, если можно вернуть модель: модель отдаст **все** колонки (включая служебные), а формат ответа будет зависеть от структуры таблицы. Resource фиксирует контракт.\n- `$this->when($cond, fn () => ...)` — поле только при условии;\n- `$this->whenLoaded('partner')` — связь, только если её загрузили (не провоцирует N+1);\n- `LeadResource::collection($leads)` — для списка, с пагинацией добавит `meta` и `links`.",links:[{title:`spatie/laravel-data: документация`,url:`https://spatie.be/docs/laravel-data/v4/introduction`},a(`eloquent-resources`,`API Resources`)],tasks:[{id:`lt-1`,type:`choice`,q:"Зачем DTO, если есть массив `$request->validated()`?",options:[`Поля и типы объявлены: опечатка видна сразу, enum уже enum, и Action не зависит от HTTP`,`DTO быстрее массива`,`Массив нельзя передать в Action`,`Без DTO не работает валидация`],answer:0,explain:"Плюс: Action с параметром `LeadData` можно вызвать из теста, artisan-команды или консьюмера NATS — ему не нужен Request."},{id:`lt-2`,type:`blank`,q:"Во входных данных поле называется `distribution_percent`, а в классе — `percent`.",code:`final class DistributionData extends Data
{
    public function __construct(
        #[___('distribution_percent')]
        public int $percent,
        public string|___ $comment,
    ) {}
}`,answer:[`MapInputName`,`Optional`],extra:[`MapOutputName`,`null`,`Nullable`],explain:"`Optional` позволяет различить «поле не прислали» (Optional) и «прислали null». Отсюда правило «поле не пришло → в базе не трогаем»."},{id:`lt-3`,type:`choice`,q:"Почему в Resource пишут `$this->whenLoaded('partner')`, а не `$this->partner`?",options:["`$this->partner` лениво загрузит связь для каждой строки — N+1. whenLoaded отдаст поле, только если связь загрузили заранее",`whenLoaded быстрее сериализует JSON`,"`$this->partner` в Resource недоступен",`Это одно и то же`],answer:0,explain:"Контроллер решает, что загрузить (`Lead::with('partner')`), Resource лишь показывает загруженное."},{id:`lt-4`,type:`order`,q:`Собери Resource лида.`,lines:[`final class LeadResource extends JsonResource`,`{`,`    public function toArray(Request $request): array`,`    {`,`        return [`,`            'id' => $this->id,`,`            'status' => $this->status->value,`,`            'partner' => PartnerResource::make($this->whenLoaded('partner')),`,`        ];`,`    }`,`}`],explain:"`$this` внутри Resource проксирует обращения к модели. `status` — enum (через casts), в ответ отдаём `->value`."},{id:`lt-5`,type:`choice`,q:"Что вернёт контроллер при `return LeadResource::collection(Lead::paginate(20));`?",options:["JSON с `data`, `links` и `meta` (страница, всего записей)","Только массив `data`",`20 первых моделей без обёртки`,`Ошибку: collection не принимает пагинатор`],answer:0,explain:`Resource-коллекция понимает пагинатор и добавляет мета-данные пагинации.`},{id:`lt-6`,type:`output`,php:`8.4`,q:`Почему опасно возвращать из API массив модели целиком? Мини-модель на чистом PHP. Что выведет?`,code:`<?php
$userRow = ['id' => 7, 'email' => 'a@b.c', 'password_hash' => 'x9f…', 'api_token' => 'secret'];

$resource = fn (array $u) => ['id' => $u['id'], 'email' => $u['email']];

echo count($userRow), ' ', count($resource($userRow));`,options:[`4 2`,`2 2`,`4 4`,`2 4`],answer:0,explain:`Колонки таблицы ≠ контракт API. Новая колонка в таблице не должна сама попадать в ответ. Resource — белый список полей.`},{id:`lt-7`,type:`choice`,q:`В рабочих проектах часто два поколения DTO: самописные классы и laravel-data. Как поступить в новой задаче?`,options:[`Посмотреть, что используют соседние файлы этого модуля, и следовать принятому стилю`,`Всегда переписывать старые DTO на laravel-data`,`Всегда использовать массивы`,`Писать новый вариант, который кажется лучше`],answer:0,explain:`KPI: «соблюдает правила проекта» и «управляет объёмом изменений». Рефакторинг старого кода — отдельная задача, согласованная с наставником.`}]},{id:`lv-arch`,title:`Controller → Action → Service`,short:`Слои`,intro:"\n**Тонкий контроллер**: принимает FormRequest, собирает DTO, вызывает Action, возвращает Resource. Никакой бизнес-логики.\n\n**Action** — одно бизнес-действие (`CreateLeadAction`, `DistributeCapAction`): один публичный метод (`handle`/`execute`/`__invoke`), транзакция, правила, события. Его можно вызвать из контроллера, команды, Job или теста.\n\n**Service** — набор операций вокруг одной области или внешней системы (`FinanceApiService`, `PartnerClient`). В больших проектах сервисы обращаются к соседним микросервисам по HTTP.\n\n**Repository** — опционально: инкапсулирует сложные запросы.\n\n**Где бизнес-правило?** (вопрос из KPI второго месяца) — в Action/Service или в модели/enum, если это инвариант сущности (`LeadStatus::isEditable()`). Не в контроллере и не во FormRequest (там только форма данных).\n\n```php\npublic function store(StoreLeadRequest $request, CreateLeadAction $action): LeadResource\n{\n    $lead = $action->handle(LeadData::from($request->validated()));\n    return LeadResource::make($lead);\n}\n```",links:[a(`controllers`,`контроллеры`),{title:`Laravel Beyond CRUD (идея Actions)`,url:`https://laravel-beyond-crud.com/`}],tasks:[{id:`la-1`,type:`walk`,q:`Разбери Action построчно (учебный пример, не рабочий код).`,code:`final class CreateLeadAction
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
}`,notes:{1:"`final` — от Action не наследуются.",4:`Зависимость через конструктор: контейнер подставит её сам.`,7:`Один публичный метод. Принимает DTO, а не Request: Action не знает про HTTP.`,9:`Проверка дубля и вставка — в одной транзакции, иначе между ними влезет параллельный запрос.`,10:`Бизнес-правило «нет дублей» живёт здесь, а не в контроллере.`,12:"`Lead::query()->create()` — явный построитель запросов, так лучше видно IDE и phpstan.",14:"`afterCommit()` — задача уйдёт в очередь только после коммита. Иначе воркер может взять её раньше, чем строка станет видна, или транзакция откатится, а задача останется."}},{id:`la-2`,type:`bug`,q:`Какая строка контроллера нарушает принцип «тонкого контроллера»?`,code:`public function update(UpdateLeadRequest $request, Lead $lead, UpdateLeadAction $action)
{
    if ($lead->status !== LeadStatus::New) {
        abort(409, 'Можно менять только новые заявки');
    }
    $lead = $action->handle($lead, LeadData::from($request->validated()));
    return LeadResource::make($lead);
}`,answer:[2,3],explain:"Правило «менять можно только new» — бизнес-логика. Ей место в Action (или `LeadStatus::isEditable()`), чтобы оно работало и при вызове Action из команды или Job."},{id:`la-3`,type:`choice`,q:`Где разместить правило «сумма выплаты не больше баланса партнёра»?`,options:[`В Action выплаты (или доменном сервисе), рядом с транзакцией и блокировкой баланса`,"В FormRequest через правило `max`",`В контроллере перед вызовом Action`,`Во Vue-форме`],answer:0,explain:"Правило зависит от состояния в БД и конкурентных изменений: проверять надо в той же транзакции, где списываем, с `lockForUpdate`. FormRequest проверяет только форму данных."},{id:`la-4`,type:`order`,q:`Собери тонкий метод контроллера.`,lines:[`public function store(StoreLeadRequest $request, CreateLeadAction $action): LeadResource`,`{`,`    $lead = $action->handle(LeadData::from($request->validated()));`,``,`    return LeadResource::make($lead);`,`}`],explain:`Action внедряется прямо в метод: контейнер умеет method injection для контроллеров.`},{id:`la-5`,type:`multi`,q:`KPI, месяц 2: что определить **до** реализации изменения?`,options:[`Где должно находиться бизнес-правило`,`Кто владеет данными и какие потребители затронуты`,`Какие состояния, ошибки и повторы учесть`,`Какой цвет кнопки во фронте`],answer:[0,1,2],explain:`Плюс: какие существующие компоненты переиспользовать и какие риски обсудить до начала работы.`},{id:`la-6`,type:`choice`,q:`Задача: «при создании лида уведомить аналитику и антифрод». Аналитика и антифрод — другие сервисы. Как правильнее?`,options:[`Опубликовать событие (например, в NATS) после коммита; подписчики решают сами`,`Из Action синхронно вызвать HTTP оба сервиса до коммита`,`Записать в их базы напрямую`,`Сделать cron, который раз в час сравнивает таблицы`],answer:0,explain:"Событие развязывает сервисы: мы не знаем, кто слушает. Публиковать — после коммита (outbox или Job с `afterCommit`), чтобы не отправить событие о строке, которой нет."}]}]},s=(e,t)=>({title:`Laravel 11: ${t}`,url:`https://laravel.com/docs/11.x/${e}`}),c=(e,t)=>({title:`PostgreSQL: ${t}`,url:`https://www.postgresql.org/docs/current/${e}`}),l={id:`w3`,title:`Мир 3 · Данные`,levels:[{id:`db-eloquent`,title:`Eloquent: модели, связи, casts`,short:`Eloquent`,intro:"\n**Eloquent** — Active Record: модель знает, как себя сохранить (`$lead->save()`). В Doctrine (Data Mapper) это делает отдельный EntityManager.\n\n- `$fillable` — белый список полей для массового заполнения (`create([...])`, `fill()`). Поле не в списке молча **игнорируется**. `$guarded` — наоборот, чёрный список.\n- **casts** — как превращать колонку в PHP-значение и обратно: `'status' => LeadStatus::class`, `'meta' => 'array'`, `'paid_at' => 'immutable_datetime'`, `'amount' => 'integer'`. В Laravel 11 их пишут методом `casts(): array`.\n- Связи: `hasMany` / `belongsTo` (внешний ключ у того, кто **belongsTo**), `hasOne`, `belongsToMany` (через pivot-таблицу).\n- `$partner->leads()` — построитель запроса (можно дописывать условия), `$partner->leads` — уже загруженная коллекция.\n- `$partner->leads()->create([...])` сам проставит `partner_id`.\n- `refresh()` — перечитать модель из БД; `updateOrCreate($find, $values)` — найти по условию и обновить, иначе создать.\n- **SoftDeletes**: `delete()` проставляет `deleted_at`, обычные запросы такие строки не видят; `withTrashed()`, `forceDelete()`.",links:[s(`eloquent`,`Eloquent`),s(`eloquent-relationships`,`связи`),s(`eloquent-mutators#attribute-casting`,`casts`)],tasks:[{id:`de-1`,type:`choice`,q:"В модели `$fillable = ['name', 'phone']`. Вызов `Lead::create(['name' => 'A', 'phone' => '1', 'status' => 'sent'])`. Что со `status`?",options:[`Молча проигнорирован: в БД будет значение по умолчанию`,`Сохранится sent`,`Будет MassAssignmentException всегда`,`Запрос упадёт с SQL-ошибкой`],answer:0,explain:"По умолчанию лишние поля тихо отбрасываются. `Model::preventSilentlyDiscardingAttributes()` в dev-окружении превращает это в исключение — полезно ловить такие баги."},{id:`de-2`,type:`choice`,q:"У лида поле `partner_id`. Какая связь в модели Lead?",options:["`belongsTo(Partner::class)`","`hasOne(Partner::class)`","`hasMany(Partner::class)`","`belongsToMany(Partner::class)`"],answer:0,explain:"Правило: у кого внешний ключ, тот `belongsTo`. У Partner обратная связь — `hasMany(Lead::class)`."},{id:`de-3`,type:`blank`,q:`Laravel 11: опиши casts модели выплаты.`,code:`protected function ___(): array
{
    return [
        'status' => PayoutStatus::class,
        'meta' => '___',
        'paid_at' => 'immutable_datetime',
    ];
}`,answer:[`casts`,`array`],extra:[`cast`,`json_decode`,`attributes`],explain:"Метод `casts()` (Laravel 11) вместо свойства `$casts`. `'array'` хранит JSON в колонке и отдаёт PHP-массив. `immutable_datetime` → CarbonImmutable."},{id:`de-4`,type:`choice`,q:"Чем `$partner->leads()->where('status', 'new')->get()` отличается от `$partner->leads->where('status', 'new')`?",options:[`Первое фильтрует в SQL, второе грузит все лиды партнёра и фильтрует коллекцию в PHP`,`Ничем`,`Второе не работает`,`Первое кэшируется, второе нет`],answer:0,explain:`Скобки = запрос. Без скобок = свойство, которое загружает всю связь (и запоминает её). На больших объёмах разница огромная.`},{id:`de-5`,type:`choice`,q:"Модель с SoftDeletes, вызвали `$lead->delete()`. Что произошло?",options:["В `deleted_at` записано текущее время; `Lead::query()` эту строку больше не видит",`Строка удалена из таблицы`,"Поле `status` стало deleted","Ничего, нужен `forceDelete()`"],answer:0,explain:"Найти удалённые: `withTrashed()` или `onlyTrashed()`, вернуть: `restore()`, удалить по-настоящему: `forceDelete()`. Помни про уникальные индексы: «удалённая» строка их всё ещё занимает."},{id:`de-6`,type:`choice`,q:"Что делает `Lead::updateOrCreate(['phone' => $p, 'offer' => $o], ['name' => $n])`?",options:[`Ищет по phone+offer: нашёл — обновляет name, нет — создаёт с phone, offer и name`,`Всегда создаёт новую строку`,`Обновляет все лиды с таким телефоном`,`Атомарно, без гонок, как upsert в SQL`],answer:0,explain:"Это SELECT + INSERT/UPDATE двумя запросами: при параллельных вызовах возможен дубль. Для атомарности нужен уникальный индекс (и `upsert()` или перехват ошибки)."},{id:`de-7`,type:`output`,php:`8.4`,q:`Как работает cast в enum — модель на чистом PHP. Что выведет?`,code:`<?php
enum LeadStatus: string { case New = 'new'; case Sent = 'sent'; }

$row = ['id' => 1, 'status' => 'sent'];          // как лежит в БД
$status = LeadStatus::from($row['status']);       // cast при чтении
$row['status'] = LeadStatus::New->value;          // cast при записи

echo $status->name, ' ', $row['status'];`,options:[`Sent new`,`sent New`,`Sent New`,`sent new`],answer:0,explain:"`name` — имя case (`Sent`), `value` — значение в БД (`new`). Cast делает это преобразование автоматически при чтении и записи атрибута."}]},{id:`db-queries`,title:`Запросы, N+1 и коллекции`,short:`N+1`,intro:"\n**N+1**: получили 50 лидов одним запросом, а потом в цикле `$lead->partner->name` — ещё 50 запросов. Лечится **eager loading**: `Lead::with('partner')->get()` — всего 2 запроса.\n\n- `with('partner:id,name')` — загрузить только нужные колонки (id обязателен).\n- `load('partner')` — догрузить связь для уже полученной коллекции.\n- `whereHas('leads', fn ($q) => ...)` — фильтр «есть связанные записи с условием» (подзапрос EXISTS).\n- `withCount('leads')` — посчитать связанные без загрузки.\n- `Model::preventLazyLoading()` в dev — исключение при ленивой загрузке, ловит N+1 на этапе разработки.\n\n**Коллекции** (`collect([...])`, результат `get()`): `map`, `filter`, `pluck`, `keyBy`, `groupBy`, `sortBy`, `sum`, `first`. После `filter` ключи сохраняются — `->values()` переиндексирует (важно для JSON: иначе вместо массива получится объект).\n\n**Хелперы**: `data_get($arr, '0.teams', [])` — безопасный доступ по «точечному» пути; `str($x)->trim()->length()` — fluent-строки.",links:[s(`eloquent-relationships#eager-loading`,`eager loading`),s(`collections`,`коллекции`),s(`helpers#method-data-get`,`data_get`)],tasks:[{id:`dq-1`,type:`bug`,q:`Где здесь N+1?`,code:`$leads = Lead::query()
    ->where('status', LeadStatus::New)
    ->latest()
    ->limit(50)
    ->get();

return $leads->map(fn (Lead $l) => [
    'id' => $l->id,
    'partner' => $l->partner->name,
]);`,answer:8,explain:"`$l->partner` грузит партнёра отдельным запросом для каждого лида: 1 + 50 запросов. Решение: `->with('partner:id,name')` в запросе."},{id:`dq-2`,type:`choice`,q:"Сколько SQL-запросов выполнит `Lead::with('partner', 'offer')->get()` для 1000 лидов?",options:[`3`,`1`,`1001`,`2001`],answer:0,explain:"Один запрос за лидами + по одному на каждую связь (`WHERE id IN (...)`). Количество не растёт с числом строк — это и проверяют в тестах на N+1."},{id:`dq-3`,type:`output`,php:`8.4`,q:"Почему нужен `values()` после filter: то же поведение в чистом PHP. Что выведет?",code:`<?php
$items = [10, 25, 3, 40];
$big = array_filter($items, fn ($x) => $x > 20);
echo json_encode($big), ' ', json_encode(array_values($big));`,options:[`{"1":25,"3":40} [25,40]`,`[25,40] [25,40]`,`{"0":25,"1":40} [25,40]`,`[25,40] {"1":25,"3":40}`],answer:0,explain:"filter сохраняет ключи 1 и 3 → в JSON это объект, фронт ждёт массив. Коллекции Laravel ведут себя так же: `->filter()->values()`."},{id:`dq-4`,type:`blank`,q:`Партнёры, у которых есть хотя бы один лид в статусе failed, плюс количество их лидов.`,code:`Partner::query()
    ->___('leads', fn ($q) => $q->where('status', 'failed'))
    ->___('leads')
    ->get();`,answer:[`whereHas`,`withCount`],extra:[`with`,`has`,`count`],explain:"`whereHas` фильтрует через EXISTS, `withCount` добавляет атрибут `leads_count` подзапросом, не загружая сами лиды."},{id:`dq-5`,type:`output`,php:`8.4`,q:"`data_get` против `??`. Аналог на чистом PHP. Что выведет?",code:`<?php
function dget(mixed $target, string $path, mixed $default = null): mixed {
    foreach (explode('.', $path) as $seg) {
        if (is_array($target) && array_key_exists($seg, $target)) $target = $target[$seg];
        else return $default;
    }
    return $target;
}
$payload = [['teams' => ['alpha']]];
echo json_encode(dget($payload, '0.teams', [])), ' ', json_encode(dget([], '0.teams', []));`,options:[`["alpha"] []`,`["alpha"] null`,`null []`,`Warning`],answer:0,explain:"`data_get` проходит путь по сегментам и возвращает значение по умолчанию на любом отсутствующем уровне. Плюс: умеет звёздочку `items.*.id` и объекты."},{id:`dq-6`,type:`order`,q:`Коллекция: сумма выплат по партнёрам, только где сумма > 0, отсортировано по убыванию.`,lines:[`collect($payouts)`,`    ->groupBy('partner_id')`,`    ->map(fn ($rows) => $rows->sum('amount'))`,`    ->filter(fn (int $sum) => $sum > 0)`,`    ->sortDesc()`],explain:`groupBy → коллекция коллекций по ключу, map сворачивает каждую группу в сумму. Ключи (partner_id) сохраняются — здесь это то, что нужно.`},{id:`dq-7`,type:`choice`,q:`Как в тесте доказать, что N+1 нет?`,options:["Посчитать запросы (`DB::enableQueryLog()` или слушатель) для 2 и для 20 строк: число не должно расти",`Проверить, что ответ пришёл за 100 мс`,`Проверить статус 200`,`Никак, только глазами в Telescope`],answer:0,explain:`Сравнение количества запросов при разном объёме данных — надёжный признак. Время ответа в тестах нестабильно.`}]},{id:`db-pg`,title:`PostgreSQL: типы, ограничения, индексы`,short:`PostgreSQL`,intro:"\nПункт KPI второго месяца: «выбор типов для идентификаторов, денежных значений и времени; ограничения unique, foreign key и check; индексы и планы запросов».\n\n- **Идентификаторы**: `bigint` (в миграции `id()` — `bigserial`/identity) или `uuid`. uuid удобен, когда id создаётся вне БД или его нельзя угадывать.\n- **Деньги**: никогда не `float`. Либо целые копейки в `bigint`, либо `numeric(15,2)` с явной точностью. Валюту храним рядом.\n- **Время**: `timestamptz` (`timestampTz()` в миграции) хранит момент времени в UTC и не путается при смене часового пояса. `date` — для «дня отчёта» без времени.\n- **Ограничения** — последняя линия защиты: `unique` (в т.ч. составной), `foreign key` (`constrained()->restrictOnDelete()`), `check` (`amount >= 0`). Приложение может ошибиться, БД — нет.\n- **Индексы**: B-tree по колонкам из WHERE/ORDER BY. Составной `(partner_id, created_at)` работает для запросов по `partner_id` и по `partner_id + created_at`, но не по одному `created_at` (правило левого префикса).\n- **EXPLAIN ANALYZE** показывает план: `Seq Scan` по большой таблице — повод подумать об индексе.",links:[c(`datatype-numeric.html`,`числовые типы`),c(`datatype-datetime.html`,`дата и время`),c(`ddl-constraints.html`,`ограничения`),c(`indexes-multicolumn.html`,`составные индексы`),c(`using-explain.html`,`EXPLAIN`)],tasks:[{id:`dp-1`,type:`output`,php:`8.4`,q:`Почему деньги не хранят во float? Что выведет?`,code:`<?php
$a = 0.1 + 0.2;
var_dump($a == 0.3);
echo 10 + 20 === 30 ? 'копейки ok' : 'копейки fail';`,options:[`bool(false) копейки ok`,`bool(true) копейки ok`,`bool(false) копейки fail`,`bool(true) копейки fail`],answer:0,explain:"Двоичная дробь не представляет 0.1 точно. Целые копейки (или `numeric` в БД + строки/BCMath в PHP) считают без потерь."},{id:`dp-2`,type:`choice`,q:`Какой тип выбрать для момента оплаты выплаты?`,options:["`timestamptz`","`timestamp` без зоны","`varchar(20)`","`date`"],answer:0,explain:"`timestamptz` хранит абсолютный момент (в UTC) и правильно переводит в зону сессии. `timestamp` без зоны — «настенные часы» неизвестно какого города."},{id:`dp-3`,type:`choice`,q:"Индекс `(partner_id, created_at)`. Какой запрос **не** сможет эффективно им воспользоваться?",options:["`WHERE created_at > now() - interval '1 day'`","`WHERE partner_id = 5`","`WHERE partner_id = 5 AND created_at > ...`","`WHERE partner_id = 5 ORDER BY created_at DESC`"],answer:0,explain:`Составной индекс отсортирован сначала по partner_id. Без условия на первую колонку поиск по второй не сузить (правило левого префикса).`},{id:`dp-4`,type:`blank`,q:`Миграция выплат: деньги в копейках, внешний ключ без каскадного удаления, ключ идемпотентности уникален.`,code:`Schema::create('payouts', function (Blueprint $table) {
    $table->id();
    $table->foreignId('partner_id')->constrained()->___();
    $table->___('amount');
    $table->char('currency', 3);
    $table->string('idempotency_key')->___();
    $table->timestampsTz();
});`,answer:[`restrictOnDelete`,`bigInteger`,`unique`],extra:[`cascadeOnDelete`,`float`,`index`],explain:"restrict: партнёра с выплатами удалить нельзя — история денег не должна пропадать. `bigInteger` для копеек. Уникальный индекс делает повтор запроса безопасным."},{id:`dp-5`,type:`choice`,q:"`restrictOnDelete`, `cascadeOnDelete`, `nullOnDelete`: что выбрать для таблицы истории изменений?",options:[`restrict (или вовсе без FK, если запись должна пережить удаление): историю не стирают вместе с родителем`,`cascade: удалили родителя — удалили историю`,`null: обнулить ссылку`,`Без разницы`],answer:0,explain:`cascade удобен для «частей» сущности (строки заказа), но опасен для аудита и денег. Для истории иногда сознательно не ставят FK (например, ссылка на пользователя из другого сервиса).`},{id:`dp-6`,type:`choice`,q:"Колонка `author_user_id` ссылается на пользователя, который живёт в сервисе Auth (другая БД). Можно ли поставить внешний ключ?",options:[`Нет: FK работает только внутри одной БД; целостность обеспечивает приложение`,`Да, PostgreSQL умеет FK между базами`,`Да, если указать имя сервиса`,`Нужно скопировать таблицу users`],answer:0,explain:`В микросервисах данные принадлежат разным сервисам (KPI: «каким сервисам принадлежат затронутые данные»). Связь — по id, проверка — запросом в API владельца.`},{id:`dp-7`,type:`text`,q:`Как в PostgreSQL посмотреть реальный план и время выполнения запроса? (две команды перед SELECT)`,accept:[`EXPLAIN ANALYZE`,`explain analyze`,`EXPLAIN (ANALYZE)`,`EXPLAIN ANALYZE SELECT`],placeholder:`… SELECT …`,explain:"`EXPLAIN` показывает план, `ANALYZE` реально выполняет запрос и добавляет фактическое время и строки. Для INSERT/UPDATE оборачивай в транзакцию с ROLLBACK."},{id:`dp-8`,type:`multi`,q:`Что из этого — ограничения, которые защищают данные на уровне БД?`,options:["`UNIQUE (phone, offer)`","`CHECK (amount >= 0)`","`FOREIGN KEY (partner_id) REFERENCES partners`","Правило `required` в FormRequest"],answer:[0,1,2],explain:`Валидация в приложении — для понятных ошибок пользователю. Ограничения БД — гарантия, которую не обойдёт ни баг, ни параллельный запрос, ни ручной SQL.`}]},{id:`db-tx`,title:`Транзакции, гонки и миграции`,short:`Гонки`,intro:"\n**Транзакция** — всё или ничего: `DB::transaction(fn () => ...)`. Исключение внутри → ROLLBACK.\n\n**Гонка «проверил, потом записал»**: два запроса одновременно делают SELECT «есть ли дубль», оба видят «нет», оба вставляют. Обычный SELECT ничего не блокирует. Защита:\n- **уникальный индекс** — если правило «никогда не повторять»;\n- **`lockForUpdate()`** — `SELECT ... FOR UPDATE` блокирует найденные строки до конца транзакции (для «изменить баланс»);\n- **advisory lock** (`pg_advisory_xact_lock(hash)`) — блокировка по произвольному ключу, когда строки ещё нет (правило «не чаще раза в сутки»);\n- **`Cache::lock('key', 10)`** — распределённая блокировка через кэш.\n\n**Границы транзакции**: внешний HTTP-вызов внутри транзакции не откатится вместе с ней, а держать транзакцию открытой, пока ждём партнёра, — плохо. События и задачи — **после коммита**.\n\n**Миграции**:\n- Новая колонка в большой таблице — `nullable()` или с `default`, иначе старые строки сломают NOT NULL.\n- Миграцию, которая уже ушла на прод, **не правят** — пишут новую.\n- Откатывать конкретную: `migrate:rollback --path=...` (а `--step=1` откатит последнюю **партию**, которая может быть чужой).",links:[s(`database#database-transactions`,`транзакции`),s(`queries#pessimistic-locking`,`блокировки`),s(`migrations`,`миграции`),c(`explicit-locking.html`,`явные блокировки`)],tasks:[{id:`dt-1`,type:`choice`,q:"Два одинаковых запроса на создание лида пришли одновременно. В коде: `if (!Lead::where(...)->exists()) Lead::create(...)`. Что будет?",options:[`Возможен дубль: оба SELECT увидят «нет», оба вставят`,`Второй запрос подождёт первый`,`PostgreSQL сам не даст создать дубль`,`Laravel автоматически сериализует запросы`],answer:0,explain:`Защита — заставить запросы столкнуться: уникальный индекс или блокировка (advisory lock по ключу «телефон + оффер») внутри транзакции.`},{id:`dt-2`,type:`order`,q:`Собери безопасное списание с баланса.`,lines:[`DB::transaction(function () use ($partnerId, $amount) {`,`    $balance = Balance::query()->where('partner_id', $partnerId)->lockForUpdate()->firstOrFail();`,`    if ($balance->amount < $amount) {`,`        throw new InsufficientFunds();`,`    }`,`    $balance->decrement('amount', $amount);`,`});`],explain:"`lockForUpdate` держит строку баланса до конца транзакции: параллельное списание подождёт и увидит уже уменьшенную сумму."},{id:`dt-3`,type:`bug`,q:`Какая строка — проблема с границами транзакции?`,code:`DB::transaction(function () use ($data) {
    $payout = Payout::query()->create($data->toArray());

    $response = Http::timeout(30)->post($partnerUrl, $payout->toArray());

    $payout->update(['external_id' => $response->json('id')]);
});`,answer:3,explain:"HTTP внутри транзакции: партнёр мог уже провести выплату, а у нас откат (и записи нет); транзакция и блокировки висят до 30 секунд. Правильно: сохранить → коммит → Job отправки с `afterCommit`, идемпотентный ключ."},{id:`dt-4`,type:`choice`,q:"Миграция `add_priority_to_leads` уже на проде, а в колонке нужен другой default. Что делать?",options:[`Написать новую миграцию, которая меняет default`,`Поправить старую миграцию и выкатить`,`Откатить на проде и запустить заново`,`Поменять руками в базе`],answer:0,explain:"Laravel помнит выполненные миграции в таблице `migrations`: правка старого файла на проде не применится, а у коллег локально базы разъедутся."},{id:`dt-5`,type:`choice`,q:"Добавляем NOT NULL колонку `source` в таблицу на миллион строк. Как безопасно?",options:[`Добавить nullable (или с default), заполнить, потом сделать NOT NULL отдельной миграцией`,"Сразу `string('source')` без default",`Удалить старые строки`,`Создать новую таблицу и переложить`],answer:0,explain:`Совместимость с существующими данными (пункт KPI). В PostgreSQL 11+ добавление колонки с константным default не переписывает таблицу — это быстро.`},{id:`dt-6`,type:`choice`,q:`Правило: «одна заявка с тем же телефоном и оффером за сутки». Уникальный индекс не подходит (через сутки можно). Как защититься от гонки?`,options:[`advisory lock по ключу (телефон + оффер) внутри транзакции, потом проверка и вставка`,`Уникальный индекс по (phone, offer, created_at)`,`sleep(1) перед проверкой`,`Проверять только во фронте`],answer:0,explain:"`SELECT pg_advisory_xact_lock(hashtext(:key))` — второй запрос с тем же ключом ждёт коммита первого и потом видит его строку. Индекс с created_at не поможет: время у дублей разное."},{id:`dt-7`,type:`output`,php:`8.4`,q:`Модель гонки на чистом PHP: два «запроса» сначала оба проверяют, потом оба пишут. Что выведет?`,code:`<?php
$table = [];
$exists = fn ($k) => in_array($k, $table, true);

$checkA = $exists('+7900|card');   // запрос A: SELECT
$checkB = $exists('+7900|card');   // запрос B: SELECT (параллельно)
if (!$checkA) $table[] = '+7900|card';  // A: INSERT
if (!$checkB) $table[] = '+7900|card';  // B: INSERT

echo count($table);`,options:[`2`,`1`,`0`,`Error`],answer:0,explain:"Обе проверки прошли до записи. Заодно заметь: arrow fn захватила `$table` по значению в момент создания — тот же эффект «устаревшего снимка», что и у параллельных транзакций."},{id:`dt-8`,type:`choice`,q:"Почему откатывают миграцию через `--path`, а не `--step=1`?",options:["`--step=1` откатит последнюю партию — в ней могут быть чужие миграции; `--path` — ровно указанный файл","`--step` не существует","`--path` быстрее",`Без разницы`],answer:0,explain:"На общем стенде после `migrate` в одной партии могут оказаться миграции из разных веток."}]}]},u=(e,t)=>({title:`Laravel 11: ${t}`,url:`https://laravel.com/docs/11.x/${e}`}),d={id:`w4`,title:`Мир 4 · Фон и интеграции`,levels:[{id:`bg-jobs`,title:`Очереди и Job`,short:`Очереди`,intro:"\n**Job** — задача, которую воркер выполнит в фоне (`implements ShouldQueue`). Ставится в очередь: `SendLeadJob::dispatch($leadId)`.\n\n- `public int $tries = 5;` — сколько попыток. `public array $backoff = [10, 60, 300];` — паузы между попытками (сек).\n- После последней неудачи вызывается `failed(Throwable $e)`, задача попадает в таблицу **failed_jobs**; перезапуск: `queue:retry`.\n- `$this->release(30)` — вернуть в очередь вручную; `$this->fail($e)` — сразу провалить без повторов (например, 4xx от партнёра: повторять бессмысленно).\n- `ShouldBeUnique` — не ставить вторую такую же задачу, пока первая не выполнена.\n- **afterCommit**: `->afterCommit()` или `$afterCommit = true` — в очередь после коммита транзакции.\n- Передавай в Job **id**, а не большие массивы; модели сериализуются как id (`SerializesModels`) и перечитываются воркером.\n- Job может выполниться **больше одного раза** (повтор после таймаута, падение воркера) → он должен быть **идемпотентным**.\n\nВоркер — долгоживущий процесс: после деплоя его перезапускают (`queue:restart`), иначе он выполняет старый код.",links:[u(`queues`,`очереди`),u(`queues#dealing-with-failed-jobs`,`упавшие задачи`),u(`queues#jobs-and-database-transactions`,`Job и транзакции`)],tasks:[{id:`bj-1`,type:`choice`,q:"Job поставили в очередь внутри `DB::transaction`, без afterCommit. Что может пойти не так?",options:[`Воркер возьмёт задачу раньше коммита и не найдёт строку; или транзакция откатится, а задача уже в очереди`,`Ничего, очередь ждёт транзакцию автоматически`,`Job выполнится дважды`,`Транзакция заблокирует очередь`],answer:0,explain:"Исключение — очередь `database` в той же БД: там вставка задачи сама является частью транзакции (это и есть простой outbox)."},{id:`bj-2`,type:`blank`,q:`Job отправки лида партнёру: 5 попыток с нарастающей паузой.`,code:`final class SendLeadToPartner implements ___
{
    use Dispatchable, InteractsWithQueue, Queueable, SerializesModels;

    public int $___ = 5;
    public array $___ = [10, 60, 300];

    public function __construct(public readonly int $leadId) {}
}`,answer:[`ShouldQueue`,`tries`,`backoff`],extra:[`Queueable`,`retries`,`delay`],explain:"Если в `backoff` меньше значений, чем попыток, последнее значение повторяется для оставшихся."},{id:`bj-3`,type:`choice`,q:`Партнёр ответил 422 «невалидный телефон». Что сделать в Job?`,options:["`$this->fail($e)` — повторять бессмысленно, ответ не изменится",`Бросить исключение, чтобы сработал retry`,"`$this->release(60)`",`Игнорировать и вернуть успех`],answer:0,explain:`Правило: 5xx и таймауты — временные, повторяем; 4xx — ошибка в данных, повтор не поможет. Статус лида — failed с понятной причиной.`},{id:`bj-4`,type:`choice`,q:`Куда попадает задача после исчерпания всех попыток?`,options:["В таблицу `failed_jobs`, вызывается метод `failed()`",`Удаляется бесследно`,`Возвращается в начало очереди`,`В лог, и всё`],answer:0,explain:"Дальше: `php artisan queue:failed` — список, `queue:retry {id|all}` — повтор после исправления причины."},{id:`bj-5`,type:`output`,php:`8.4`,q:`Идемпотентность: Job выполнился дважды. Модель на чистом PHP. Что выведет?`,code:`<?php
$sent = [];                     // внешняя система
$processed = [];                // наша отметка "уже отправляли"

$job = function (int $leadId) use (&$sent, &$processed) {
    if (isset($processed[$leadId])) return;   // защита
    $sent[] = $leadId;
    $processed[$leadId] = true;
};

$job(42);
$job(42);   // повтор после таймаута воркера
echo count($sent);`,options:[`1`,`2`,`0`,`Error`],answer:0,explain:`Повтор неизбежен в фоновых системах. Защита — проверка состояния (статус лида, уникальный ключ идемпотентности у партнёра).`},{id:`bj-6`,type:`choice`,q:"Почему в Job передают `$leadId`, а не массив всех полей лида?",options:[`Задача может ждать в очереди: воркер должен работать со свежими данными из БД, а payload — маленький`,`Массивы нельзя сериализовать`,`Так быстрее работает dispatch`,`Laravel запрещает массивы в конструкторе Job`],answer:0,explain:`За минуты в очереди лид могли изменить или удалить. Воркер перечитывает его и решает, что делать (например, выйти, если статус уже не new).`},{id:`bj-7`,type:`text`,q:`Какой командой мягко перезапустить воркеры очередей после деплоя?`,accept:[`php artisan queue:restart`,`artisan queue:restart`,`queue:restart`],placeholder:`php artisan …`,explain:`Воркеры дорабатывают текущую задачу и выходят; супервизор (supervisor, docker restart policy) поднимает их уже с новым кодом.`}]},{id:`bg-tools`,title:`HTTP-клиент, кэш, блокировки, логи`,short:`HTTP и кэш`,intro:"\nKPI: «HTTP client, events/listeners, jobs, scheduler, cache, locks… Перед своим механизмом проверять возможности Laravel».\n\n**HTTP-клиент**:\n```php\n$response = Http::timeout(10)\n    ->retry(3, 200, fn ($e) => $e instanceof ConnectionException)\n    ->post($url, $payload);\n$response->throw(); // исключение на 4xx/5xx\n```\n`->successful()`, `->clientError()` (4xx), `->serverError()` (5xx), `->json('data.id')`.\n\n**Кэш**: `Cache::remember('key', 600, fn () => ...)` — взять или посчитать и сохранить. **Атомарная блокировка**: `Cache::lock('lead:42', 10)->get(fn () => ...)` — выполнить, только если никто не держит замок.\n\n**Планировщик**: в `routes/console.php` — `Schedule::command('payouts:retry')->hourly()->withoutOverlapping();` (на сервере cron раз в минуту вызывает `schedule:run`).\n\n**Логи**: сообщение — **константа**, данные — **в контексте**: `Log::warning('Partner rejected lead', ['lead_id' => $id, 'status' => $code]);`. Так логи можно группировать и искать. Не логируем секреты, персональные данные и сырые ответы внешних систем (KPI, раздел 7).",links:[u(`http-client`,`HTTP client`),u(`cache`,`кэш`),u(`cache#atomic-locks`,`атомарные блокировки`),u(`scheduling`,`планировщик`),u(`logging`,`логирование`)],tasks:[{id:`bt-1`,type:`bug`,q:`Какая строка нарушает правило логирования?`,code:`try {
    $response = $this->client->send($lead);
} catch (RequestException $e) {
    Log::error("Partner {$partner->name} failed for lead {$lead->id}: " . $e->response->body(), [
        'lead_id' => $lead->id,
    ]);
    throw $e;
}`,answer:3,explain:`Сообщение должно быть константой («Partner request failed»), переменные — в контексте. И сырое тело ответа внешней системы в лог не пишут: там могут быть персональные данные.`},{id:`bt-2`,type:`choice`,q:"`Http::retry(3, 200)->post(...)`: что будет при ответе 422?",options:[`По умолчанию retry повторяет и 4xx, а после последней попытки бросит RequestException — поэтому условие повтора задают явно`,`Повторов не будет никогда`,`Вернётся ответ без исключения`,`Laravel сам отличает 4xx от 5xx`],answer:0,explain:"Третьим аргументом `retry` передают замыкание `when`: повторять только `ConnectionException` и `serverError()`. Иначе повтор невалидного запроса — лишняя нагрузка."},{id:`bt-3`,type:`blank`,q:`Защита от двойной обработки лида разными воркерами.`,code:`Cache::___("lead:{$id}", 30)->___(function () use ($id) {
    $this->process($id);
});`,answer:[`lock`,`get`],extra:[`remember`,`put`,`block`],explain:"`get()` выполнит замыкание, только если замок свободен, и сам освободит его. `block(5, fn...)` — подождать до 5 секунд. Нужен драйвер с атомарными операциями (redis, database)."},{id:`bt-4`,type:`choice`,q:"Зачем `->withoutOverlapping()` у задачи планировщика?",options:[`Не запускать новый экземпляр, пока предыдущий не закончился`,`Запускать на всех серверах одновременно`,`Ускорить выполнение`,`Отключить логирование`],answer:0,explain:"Если команда иногда работает дольше интервала, без этого запуски наложатся. Для нескольких серверов ещё `->onOneServer()`."},{id:`bt-5`,type:`output`,php:`8.4`,q:"`remember`: посчитать один раз. Модель на чистом PHP. Что выведет?",code:`<?php
$cache = [];
$calls = 0;
$remember = function (string $key, Closure $fn) use (&$cache) {
    return $cache[$key] ??= $fn();
};
$load = function () use (&$calls) { $calls++; return ['RUB', 'USD']; };

$remember('currencies', $load);
$remember('currencies', $load);
echo $calls, ' ', count($remember('currencies', $load));`,options:[`1 2`,`3 2`,`2 2`,`1 0`],answer:0,explain:"Повторные вызовы берут значение из кэша. Подвох в Laravel: если функция вернула null, `remember` его не закэширует и будет считать снова."},{id:`bt-6`,type:`choice`,q:`Нужно «ретраить только 5xx, при 4xx — сразу ошибка». Самый «ларавельный» способ?`,options:["`Http::retry(3, 100, fn ($e) => $e instanceof ConnectionException || $e->response?->serverError())`","Свой цикл `for` с `sleep()` и curl",`Guzzle middleware, написанный с нуля`,`try/catch в контроллере`],answer:0,explain:`KPI: «перед разработкой собственного механизма проверять возможности Laravel». Встроенный retry уже умеет условие и паузы.`},{id:`bt-7`,type:`choice`,q:"Как в тесте заставить `Http::` вернуть 500, потом 200?",options:["`Http::fake(['partner.test/*' => Http::sequence()->push([], 500)->push(['id' => 1], 200)])`",`Поднять настоящий сервер партнёра`,`Замокать curl`,`Никак, HTTP в тестах не проверяют`],answer:0,explain:"`Http::sequence()` отдаёт ответы по очереди — идеально для проверки ретраев. В рабочих тестах `Http::fake` — самый частый инструмент."}]},{id:`bg-nats`,title:`NATS и JetStream`,short:`NATS`,intro:"\n**NATS** — брокер сообщений. Образ: **почта**. Доставляет сообщение подписчикам и забывает, что было дальше.\n\n- **Subject** — адрес: `leads.created`. Подписка по шаблону: `leads.*` (одно слово), `leads.>` (всё глубже).\n- **Queue group** — несколько подписчиков в одной группе: сообщение получает **один** из них (балансировка).\n- **JetStream** — слой хранения: **stream** хранит сообщения, **consumer** — «курсор» чтения. **Durable** consumer помнит позицию между перезапусками.\n- **ack** — «обработал», **nak** — «повтори». Нет ack за `ack_wait` → сообщение придёт снова, до `max_deliver` раз. Значит, обработчик должен быть **идемпотентным**.\n- **Контракт события** — формат сообщения. Его меняют совместимо: добавлять поля можно, удалять и переименовывать — сломает потребителей (KPI: «влияние изменений на потребителей»).\n\n**Когда NATS:** о событии хотят знать несколько независимых сервисов. Публикуем `leads.created` и не знаем, кто слушает; новый подписчик добавляется без изменений у нас.",links:[{title:`NATS: subjects`,url:`https://docs.nats.io/nats-concepts/subjects`},{title:`NATS: JetStream`,url:`https://docs.nats.io/nats-concepts/jetstream`},{title:`NATS: consumers`,url:`https://docs.nats.io/nats-concepts/jetstream/consumers`}],tasks:[{id:`bn-1`,type:`choice`,q:"Подписка `leads.*`. Какие subjects она получит?",options:["`leads.created` и `leads.updated`, но не `leads.created.v2`",`Все, что начинаются с leads`,"Только `leads.*` буквально","`leads` без суффикса"],answer:0,explain:"`*` — ровно один токен. Для любого количества токенов — `leads.>`."},{id:`bn-2`,type:`choice`,q:"Три экземпляра консьюмера подписаны на `leads.created` в одной queue group. Сообщение одно. Сколько обработают?",options:[`Один`,`Три`,`Ни одного`,`Два`],answer:0,explain:`Queue group = балансировка нагрузки. Без группы каждый подписчик получил бы свою копию (fan-out).`},{id:`bn-3`,type:`choice`,q:`Консьюмер JetStream упал после обработки, но до ack. Что будет?`,options:[`Сообщение придёт повторно после ack_wait — обработка должна быть идемпотентной`,`Сообщение потеряно`,`NATS удалит stream`,`Сообщение уйдёт другому stream`],answer:0,explain:`Гарантия «at least once»: лучше повторить, чем потерять. Поэтому — уникальный ключ, проверка статуса или таблица обработанных id.`},{id:`bn-4`,type:`multi`,q:"Какие изменения контракта события `leads.created` **безопасны** для существующих подписчиков?",options:[`Добавить новое необязательное поле`,"Переименовать `phone` в `msisdn`","Удалить поле `source`","Поменять тип `id` с int на строку"],answer:[0],explain:"Всё, кроме добавления, ломает чужой код. Для несовместимых изменений — новая версия subject (`leads.created.v2`) и период, когда публикуются обе."},{id:`bn-5`,type:`choice`,q:`Зачем durable consumer?`,options:[`Помнит, какие сообщения уже доставлены и подтверждены, даже после перезапуска консьюмера`,`Ускоряет доставку`,`Шифрует сообщения`,`Позволяет публиковать без stream`],answer:0,explain:`Эфемерный consumer исчезает вместе с подключением. Durable — с именем, состояние хранится на сервере.`},{id:`bn-6`,type:`choice`,q:`Чем NATS отличается от Temporal (коротко, для собеса или ревью)?`,options:[`NATS доставляет сообщения и не ведёт процесс; Temporal ведёт многошаговый процесс с журналом, таймерами и повторами`,`Это одно и то же`,`NATS хранит состояние процессов, Temporal — нет`,`Temporal — брокер сообщений, NATS — база данных`],answer:0,explain:`NATS — «сообщить всем, что случилось», Temporal — «довести процесс до конца, что бы ни упало». Они соседи: событие из NATS может запустить workflow.`}]},{id:`bg-temporal`,title:`Temporal`,short:`Temporal`,intro:`
**Temporal** — движок долгих процессов. Образ: **прораб с журналом**. Ведёт журнал (event history) каждого процесса: какой шаг сделан, какой таймер идёт, сколько было попыток. Воркер упал → после перезапуска Temporal проигрывает журнал и продолжает с того же места (**durable execution**).

- **Workflow** — сценарий: порядок шагов, таймеры, ветвления. Должен быть **детерминированным**: при восстановлении он проигрывается заново и обязан принять те же решения. Нельзя: \`rand()\`, \`time()\`/\`now()\`, прямые запросы в БД и HTTP. Время — \`Workflow::now()\`, ожидание — \`Workflow::timer()\`.
- **Activity** — действие с внешним миром (БД, HTTP). Может выполниться повторно → идемпотентна.
- **Retry policy** activity: начальная пауза, множитель, максимум пауз и попыток; **non-retryable** ошибки — для бессмысленных повторов.
- **Таймауты**: StartToClose (одна попытка), ScheduleToClose (все попытки).
- **Worker** опрашивает **task queue** и выполняет workflow и activity. В PHP — через RoadRunner.
- **Signal** — сообщение в работающий workflow (например, «заявку удалили»), **query** — прочитать его состояние.

**Когда что:** синхронный запрос — ответ нужен сразу; Job — короткая одиночная задача; событие NATS — сообщить другим; Temporal — многошаговый процесс с ожиданиями и повторами, где важно видеть шаг каждого экземпляра.`,links:[{title:`Temporal: workflows`,url:`https://docs.temporal.io/workflows`},{title:`Temporal: activities`,url:`https://docs.temporal.io/activities`},{title:`Temporal: retry policies`,url:`https://docs.temporal.io/encyclopedia/retry-policies`},{title:`Temporal PHP SDK`,url:`https://docs.temporal.io/develop/php`}],tasks:[{id:`tm-1`,type:`bug`,q:`Какая строка нарушает детерминизм workflow?`,code:`#[WorkflowInterface]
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
}`,answer:7,explain:"`date()` при проигрывании журнала вернёт другое время → другое решение. Нужно `Workflow::now()`: оно берётся из журнала."},{id:`tm-2`,type:`choice`,q:`Workflow ждёт таймер 1 минуту, а воркер в это время упал. Что будет?`,options:[`Ничего не потеряется: таймер хранится на сервере Temporal, новый воркер проиграет журнал и продолжит`,`Процесс начнётся заново с первого шага с новыми side-effects`,`Таймер потерян, процесс зависнет`,`Temporal пометит workflow как failed`],answer:0,explain:`Таймеры, результаты activity, сигналы — всё в event history на сервере. Воркер — лишь исполнитель.`},{id:`tm-3`,type:`multi`,q:`Что должно быть в activity, а не в workflow?`,options:[`HTTP-запрос к партнёру`,`Запрос в БД`,`Ожидание 1 минуты`,`Ветвление «если проверка прошла»`],answer:[0,1],explain:`Таймер и ветвления — логика сценария, они в workflow. Всё, что трогает внешний мир, — в activity.`},{id:`tm-4`,type:`choice`,q:`Activity упала с ошибкой «невалидный телефон». Как не тратить повторы?`,options:[`Пометить эту ошибку как non-retryable в retry policy (или бросить ApplicationFailure с nonRetryable)`,`Поставить maximumAttempts = 1000`,`Убрать activity`,`Перезапустить worker`],answer:0,explain:`По умолчанию Temporal повторяет activity бесконечно с растущей паузой. Ошибки в данных повторять бессмысленно.`},{id:`tm-5`,type:`choice`,q:`Заявку удалили, а workflow ждёт таймер. Как остановить его сразу?`,options:[`Отправить signal («удалена») или cancel из Action удаления`,`Удалить строку из таблицы Temporal`,`Подождать таймер, там проверка`,`Перезапустить сервер Temporal`],answer:0,explain:`Signal — сообщение в живой workflow; он может проверить флаг и завершиться. Cancel — штатная отмена с возможностью «прибраться».`},{id:`tm-6`,type:`order`,q:`Путь заявки по Lead Flow: расставь по времени.`,lines:[`Action: INSERT лида + Job в очередь (в одной транзакции)`,`Job публикует событие leads.created в NATS`,`Консьюмер получает событие и стартует workflow lead-42`,`Workflow: таймер 1 минута`,`Activity: проверка заявки`,`Activity: отправка партнёру (500 → повтор → 200)`,`Activity: статус sent в БД`],explain:"NATS доставил и забыл; Temporal ведёт процесс с журналом и повторами. id workflow `lead-{id}` защищает от двойного запуска."},{id:`tm-7`,type:`choice`,q:"Зачем workflow ID вида `lead-42`, а не случайный?",options:[`Temporal не запустит второй workflow с тем же ID, пока первый работает — защита от дублей при повторной доставке события`,`Красиво в UI`,`Так быстрее`,`Случайный ID запрещён`],answer:0,explain:"Повторное `leads.created` (at-least-once) приведёт к ошибке «уже запущен», а не ко второй отправке партнёру."},{id:`tm-8`,type:`choice`,q:`Задача: «напомнить партнёру через 3 дня, если не подтвердил; через 7 дней — отменить». Что выбрать?`,options:[`Temporal workflow с таймерами и сигналом «подтвердил»`,`Laravel Job с delay 7 дней`,`Синхронный запрос`,`Событие NATS без подписчиков`],answer:0,explain:`Многошаговый процесс с долгими ожиданиями и внешним событием. На очередях пришлось бы собирать руками: таблица состояний, cron, счётчики.`}]}]},f=(e,t)=>({title:`Laravel 11: ${t}`,url:`https://laravel.com/docs/11.x/${e}`}),p=[n,i,o,l,d,{id:`w5`,title:`Мир 5 · Тесты и качество`,levels:[{id:`qa-tests`,title:`Тесты: PHPUnit и Feature`,short:`Тесты`,intro:"\nВ рабочих проектах тесты на **PHPUnit 11** с атрибутами: `#[Test]` над методом `test_snake_case` (Pest не используется).\n\n- **Unit** — один класс без фреймворка и БД (enum, value object, расчёт). **Feature** — через HTTP-запрос к приложению: роут → middleware → контроллер → БД.\n- **Arrange / Act / Assert**: подготовили данные → выполнили действие → проверили результат.\n- **RefreshDatabase** — накатывает миграции и оборачивает каждый тест в транзакцию; **DatabaseTransactions** — только транзакция (схема уже есть). Отдельная тестовая БД — чтобы не трогать рабочие данные.\n- `assertSame` (строго, с типом) лучше `assertEquals` (`'1' == 1`).\n- API: `$this->postJson('/api/leads', [...])->assertCreated()->assertJsonPath('data.status', 'new')`.\n- БД: `assertDatabaseHas`, `assertDatabaseMissing`, `assertDatabaseCount`.\n- Исключение: `$this->expectException(DomainException::class)` **до** действия.\n- **Граничные значения**: 0, 100, 101, пустая строка, null, ровно «сутки».\n\nЗапуск: `php artisan test --filter=LeadTest` (быстро, своё), полный прогон перед MR, `--stop-on-failure` для отладки.",links:[f(`testing`,`тестирование`),f(`http-tests`,`HTTP-тесты`),f(`database-testing`,`тесты с БД`),{title:`PHPUnit 11: атрибуты`,url:`https://docs.phpunit.de/en/11.5/attributes.html`}],tasks:[{id:`qt-1`,type:`order`,q:`Собери Feature-тест создания лида (Arrange / Act / Assert).`,lines:[`#[Test]`,`public function test_creates_lead_with_new_status(): void`,`{`,`    $payload = ['name' => 'Анна', 'phone' => '+79001112233', 'offer' => 'card'];`,`    $response = $this->postJson('/api/leads', $payload);`,`    $response->assertCreated()->assertJsonPath('data.status', 'new');`,`    $this->assertDatabaseHas('leads', ['phone' => '+79001112233']);`,`}`],explain:`Payload (arrange) → запрос (act) → проверки ответа и БД (assert).`},{id:`qt-2`,type:`output`,php:`8.4`,q:`Почему assertSame лучше assertEquals? Модель на чистом PHP. Что выведет?`,code:`<?php
$equals = fn ($a, $b) => $a == $b;
$same = fn ($a, $b) => $a === $b;
var_dump($equals('100', 100), $same('100', 100));`,options:[`bool(true) bool(false)`,`bool(true) bool(true)`,`bool(false) bool(false)`,`bool(false) bool(true)`],answer:0,explain:'API вернул `"100"` строкой вместо числа — assertEquals этого не заметит, assertSame поймает.'},{id:`qt-3`,type:`choice`,q:`Чем Unit-тест отличается от Feature-теста?`,options:[`Unit проверяет один класс изолированно; Feature — сценарий через приложение (HTTP, БД, контейнер)`,`Unit быстрее пишется, иначе одинаковые`,`Feature-тесты не используют БД`,`Unit-тесты запускаются только на CI`],answer:0,explain:`Правило переходов статуса enum — Unit. «POST /api/payouts создаёт выплату и ставит Job» — Feature.`},{id:`qt-4`,type:`multi`,q:`Правило: «процент от 0 до 100 включительно». Какие значения обязательно проверить?`,options:[`0`,`100`,`101`,`-1`,`50`],answer:[0,1,2,3],explain:`Граничные значения: обе границы и шаг за каждую. 50 — «середина», ошибки на нём редки.`},{id:`qt-5`,type:`bug`,q:`Тест никогда не упадёт, даже если код сломан. Почему?`,code:`#[Test]
public function test_rejects_negative_amount(): void
{
    try {
        $this->action->handle(new PayoutData(amount: -5));
    } catch (InvalidAmount $e) {
        $this->assertSame('amount', $e->field);
    }
}`,answer:[3,4,5,6,7],explain:"Если исключение не бросится, catch не выполнится и тест пройдёт без единой проверки. Правильно: `$this->expectException(InvalidAmount::class)` перед вызовом. Проверка «тест что-то защищает» — сломать код и увидеть красный тест."},{id:`qt-6`,type:`choice`,q:"`RefreshDatabase` или `DatabaseTransactions`?",options:[`RefreshDatabase сам приводит схему в актуальное состояние (миграции) и изолирует тесты транзакцией; DatabaseTransactions только откатывает транзакцию`,`Это одно и то же`,`DatabaseTransactions удаляет таблицы`,`RefreshDatabase нельзя использовать с PostgreSQL`],answer:0,explain:`В проекте используют то, что принято в соседних тестах — не меняй без причины.`},{id:`qt-7`,type:`text`,q:"Как запустить только тесты из класса `PayoutTest`?",accept:[`php artisan test --filter=PayoutTest`,`php artisan test --filter PayoutTest`,`artisan test --filter=PayoutTest`,`--filter=PayoutTest`],placeholder:`php artisan test …`,explain:`Перед MR — полный прогон затронутых модулей, но не «всё подряд» вслепую: на больших проектах это долго.`}]},{id:`qa-fakes`,title:`Fake и mock: Http, Queue, Bus`,short:`Fakes`,intro:"\nСервисы ERP общаются по HTTP, поэтому **`Http::fake` — главный навык в тестах**.\n\n```php\nHttp::fake([\n    'partner.test/*' => Http::response(['id' => 'p-1'], 200),\n]);\n\n$this->action->handle($data);\n\nHttp::assertSent(fn (Request $r) =>\n    $r->url() === 'https://partner.test/leads'\n    && $r['phone'] === '+79001112233'\n);\n```\n\n- `Http::sequence()` — разные ответы по очереди (500, потом 200 — проверка ретраев).\n- `Http::preventStrayRequests()` — любой незафейканный запрос = ошибка теста.\n- `Queue::fake()` + `Queue::assertPushed(SendLead::class, fn ($job) => $job->leadId === 42)`; `Bus::fake()` — то же для dispatch и батчей.\n- `Event::fake()`, `Storage::fake()`, `Notification::fake()`.\n- **Fake** — готовая подмена фасада с методами проверки. **Mock** (`$this->mock(PartnerClient::class, fn ($m) => $m->shouldReceive('send')->once())`) — подмена конкретного класса в контейнере с ожиданиями вызовов.\n- Время: `$this->travelTo(now()->addDay())` или `Carbon::setTestNow()` — для правил «за сутки».",links:[f(`http-client#testing`,`тесты HTTP client`),f(`mocking`,`mocking и fakes`),f(`queues#testing`,`тесты очередей`)],tasks:[{id:`qf-1`,type:`blank`,q:`Проверь, что Action отправил партнёру правильный телефон.`,code:`Http::___(['partner.test/*' => Http::response(['id' => 'p-1'])]);

$this->action->handle($data);

Http::___(fn (Request $r) => $r['phone'] === '+79001112233');`,answer:[`fake`,`assertSent`],extra:[`mock`,`assertCalled`,`spy`],explain:"`assertSent` принимает замыкание: оно получает каждый отправленный запрос; достаточно, чтобы один вернул true."},{id:`qf-2`,type:`choice`,q:`Как проверить, что Job повторяет при 500 и успешен на втором ответе 200?`,options:["`Http::fake(['partner.test/*' => Http::sequence()->push([], 500)->push(['id' => 1], 200)])`",`Два отдельных теста с разными fake`,`Отключить ретраи в тесте`,`Поставить sleep`],answer:0,explain:"sequence выдаёт ответы по порядку. Дальше: `Http::assertSentCount(2)` и проверка статуса в БД."},{id:`qf-3`,type:`choice`,q:"Чем `$this->mock(PartnerClient::class)` отличается от `Http::fake()`?",options:[`mock подменяет наш класс целиком в контейнере; Http::fake подменяет только сетевой слой — наш клиент работает по-настоящему`,`Ничем`,`Http::fake работает только в Unit-тестах`,`mock нельзя использовать в Laravel`],answer:0,explain:`Http::fake проверяет больше реального кода (формирование запроса, разбор ответа). Mock — когда клиент сложный или тестируем вызывающий код изолированно.`},{id:`qf-4`,type:`order`,q:`Собери тест «после создания лида в очередь ушла задача с его id».`,lines:[`Queue::fake();`,`$response = $this->postJson('/api/leads', $payload);`,`$id = $response->json('data.id');`,`Queue::assertPushed(PublishLeadCreated::class, fn ($job) => $job->leadId === $id);`],explain:"fake — до действия. После `Queue::fake()` задачи не выполняются, а только записываются для проверки."},{id:`qf-5`,type:`choice`,q:`Как протестировать правило «дубль за сутки запрещён, через сутки можно»?`,options:["Создать лид, `$this->travel(25)->hours()` (или travelTo), создать такой же снова — должен пройти; и без перемотки — 422/409",`Ждать сутки`,`Менять системное время сервера`,`Не тестировать`],answer:0,explain:"Хелперы времени Laravel двигают `now()` в тесте. Проверь и границу: ровно 24 часа."},{id:`qf-6`,type:`choice`,q:"Зачем `Http::preventStrayRequests()`?",options:[`Чтобы тест упал, если код делает запрос, для которого нет fake — тесты не ходят в реальную сеть`,`Чтобы ускорить запросы`,`Чтобы отключить retry`,`Чтобы логировать запросы`],answer:0,explain:`Без этого «лишний» запрос может уйти на настоящий стенд партнёра или тихо упасть по таймауту.`}]},{id:`qa-ai`,title:`Проектирование и работа с ИИ-агентами`,short:`ИИ и ревью`,intro:`
Из KPI (разделы 6, 7, 9): ИИ-агенты — часть работы с первого дня, но **за результат отвечает сотрудник**.

Навыки:
- **Контекст для агента**: требования, правила проекта (MCP с правилами), источники, ограничения, границы изменения.
- **Разделять этапы**: исследование → проектирование → реализация → проверка. Не просить «сделай всё».
- **Проверять агента** по коду, документации и фактическому поведению, а не верить на слово.
- **Управлять объёмом**: агент любит переписать лишнее и усложнить. Diff должен быть минимальным и понятным.
- **Читать diff** перед MR, выбирать проверки по рискам задачи.
- **Конфиденциальность**: рабочий код и данные — только в разрешённых инструментах.

Для выполненной задачи нужно уметь объяснить: **что изменилось для пользователя, почему такой подход, как проверено**. Отличать проверенное от предположений и называть ограничения проверки.`,links:[{title:`Claude Code: best practices`,url:`https://www.anthropic.com/engineering/claude-code-best-practices`},{title:`Laravel: стиль кода (Pint)`,url:`https://laravel.com/docs/11.x/pint`}],tasks:[{id:`qa-1`,type:`choice`,q:`Агент сделал задачу: тесты зелёные, diff на 40 файлов, хотя задача — одно правило в Action. Что делать?`,options:[`Разобраться, что из изменений нужно задаче, остальное откатить или вынести отдельно; объём — твоя ответственность`,`Отправить в MR как есть: тесты же зелёные`,`Попросить агента «проверь сам себя» и отправить`,`Удалить тесты, которые он поменял`],answer:0,explain:`KPI: «управление объёмом изменений и предотвращение необоснованного усложнения». Большой diff сложно ревьюить и в нём легко спрятать ошибку.`},{id:`qa-2`,type:`multi`,q:`Что должно быть в описании MR по KPI?`,options:[`Что изменилось для пользователя`,`Почему выбран такой подход`,`Как проверено (тесты, ручные шаги) и что не проверено`,`Сколько токенов потратил агент`],answer:[0,1,2],explain:`Плюс риски и вопросы, которые нужно решить ревьюеру или бизнесу.`},{id:`qa-3`,type:`order`,q:`Порядок работы над задачей (KPI, месяц 3).`,lines:[`Уточнить пользовательский результат и недостающие требования`,`Исследовать существующую реализацию и правила проекта`,`Предложить решение, оценить объём и риски`,`Разбить работу на части и реализовать`,`Проверить поведение, доступы, данные, ошибки`,`Подготовить MR и описание`,`Разобрать замечания ревью и довести до принятия`],explain:`Агент помогает на каждом шаге, но порядок и решения — твои.`},{id:`qa-4`,type:`choice`,q:`Агент уверенно пишет: «В Laravel 11 метод X делает Y». Ты не уверен. Что делать?`,options:[`Проверить по документации нужной версии и/или исходникам в vendor (Ctrl+B), а лучше — маленьким тестом или tinker`,`Поверить: агент читал всю документацию`,`Спросить другого агента и выбрать большинство`,`Пропустить этот вопрос`],answer:0,explain:`KPI: «проверка предположений агента по коду, документации и фактическому поведению».`},{id:`qa-5`,type:`choice`,q:`Задача непонятна: в ТЗ два правила противоречат друг другу. Что делать?`,options:[`Сформулировать конкретный вопрос с вариантами и рекомендацией и задать постановщику до реализации`,`Выбрать вариант самому и молча сделать`,`Сделать оба варианта под флагом`,`Ждать, пока кто-нибудь заметит`],answer:0,explain:`KPI: «формулирует конкретные вопросы и своевременно сообщает о затруднениях». Хороший вопрос: суть, варианты, твоя рекомендация, цена каждого.`},{id:`qa-6`,type:`choice`,q:`Можно ли вставить кусок рабочего кода в публичный онлайн-сервис, чтобы спросить про ошибку?`,options:[`Нет: рабочий код и данные — только в разрешённых командой инструментах; в другом месте — обезличенный пример своими словами`,`Да, если код небольшой`,`Да, если удалить комментарии`,`Да, если сервис бесплатный`],answer:0,explain:`KPI: «соблюдаются правила доступа и обращения с конфиденциальными данными».`}]}]}],m=`wl.v1`,ee=864e5,h=[0,1,3,7,14,30],g=()=>({version:1,pinHash:null,tasks:{},sessions:{},pc:[],settings:{font:1,php:`8.4`},stats:{minutes:0,days:{}},hero:null,updatedAt:Date.now()}),_=Object.assign(g(),function(){try{let e=localStorage.getItem(m);if(e)return JSON.parse(e)}catch{}return null}()||{});_.settings=Object.assign(g().settings,_.settings||{});function v(){_.updatedAt=Date.now();try{localStorage.setItem(m,JSON.stringify(_))}catch{}}function y(e,t,n){let r=_.tasks[e]||{box:0,n:0,ok:0};return r.n+=1,r.last=Date.now(),r.box=n===`g`||n===void 0&&t?Math.min(r.box+1,h.length-1):n===`y`?Math.max(r.box,1):0,t&&(r.ok+=1),r.conf=n||(t?`g`:`r`),r.due=Date.now()+(r.box===0?6e5:h[r.box]*ee),_.tasks[e]=r,v(),r}function b(e){let t=Date.now();return e.filter(e=>_.tasks[e]&&_.tasks[e].due<=t).sort((e,t)=>_.tasks[e].due-_.tasks[t].due)}async function x(e){let t=new TextEncoder().encode(`work-learn:`+e),n=await crypto.subtle.digest(`SHA-256`,t);return[...new Uint8Array(n)].map(e=>e.toString(16).padStart(2,`0`)).join(``)}function te(e){let t=JSON.parse(e);if(!t||t.version!==1||typeof t.tasks!=`object`)throw Error(`Это не файл прогресса`);let n=_.pinHash;Object.keys(_).forEach(e=>delete _[e]),Object.assign(_,g(),t,{pinHash:n}),v()}function S(e){return String(e??``).replace(/&/g,`&amp;`).replace(/</g,`&lt;`).replace(/>/g,`&gt;`).replace(/"/g,`&quot;`)}function C(e){return S(e).replace(/`([^`]+)`/g,`<code>$1</code>`).replace(/\*\*([^*]+)\*\*/g,`<b>$1</b>`).replace(/\[([^\]]+)\]\((https?:[^)]+)\)/g,`<a href="$2" target="_blank" rel="noopener">$1</a>`)}function w(e){if(!e)return``;let t=String(e).replace(/^\n+|\s+$/g,``).split(`
`),n=``,r=0;for(;r<t.length;){let e=t[r];if(e.startsWith("```")){let e=[];for(r++;r<t.length&&!t[r].startsWith("```");)e.push(t[r++]);r++,n+=`<pre class="code">${T(e.join(`
`))}</pre>`;continue}if(/^\s*[-•] /.test(e)){for(n+=`<ul>`;r<t.length&&/^\s*[-•] /.test(t[r]);)n+=`<li>${C(t[r].replace(/^\s*[-•] /,``))}</li>`,r++;n+=`</ul>`;continue}if(/^#{1,3} /.test(e)){n+=`<h3>${C(e.replace(/^#+ /,``))}</h3>`,r++;continue}if(e.trim()===``){r++;continue}let i=[e];for(r++;r<t.length&&t[r].trim()!==``&&!t[r].startsWith("```")&&!/^\s*[-•] /.test(t[r])&&!/^#{1,3} /.test(t[r]);)i.push(t[r++]);n+=`<p>${C(i.join(` `))}</p>`}return n}var ne=/\b(abstract|and|array|as|break|case|catch|class|clone|const|continue|declare|default|do|echo|else|elseif|enum|extends|final|finally|fn|for|foreach|function|global|if|implements|instanceof|interface|match|namespace|new|null|or|private|protected|public|readonly|return|static|switch|throw|trait|try|use|var|while|yield|true|false|self|parent|int|string|float|bool|void|never|mixed|iterable|object|callable)\b/g;function T(e){let t=[],n=/(\/\/[^\n]*|#(?!\[)[^\n]*|\/\*[\s\S]*?\*\/)|('(?:\\.|[^'\\])*'|"(?:\\.|[^"\\])*")|(\$[a-zA-Z_]\w*)|(#\[)/g,r=0,i;for(;i=n.exec(e);)t.push(E(S(e.slice(r,i.index)))),i[1]?t.push(`<span class="hl-c">${S(i[1])}</span>`):i[2]?t.push(`<span class="hl-s">${S(i[2])}</span>`):i[3]?t.push(`<span class="hl-v">${S(i[3])}</span>`):i[4]&&t.push(`<span class="hl-k">#[</span>`),r=n.lastIndex;return t.push(E(S(e.slice(r)))),t.join(``)}function E(e){return e.replace(ne,`<span class="hl-k">$1</span>`)}function D(e,t){let n=e.slice(),r=t||Math.floor(Math.random()*1e9);for(let e=n.length-1;e>0;e--){r=(r*0x41c64e6d+12345)%0x80000000;let t=r%(e+1);[n[e],n[t]]=[n[t],n[e]]}return n}function O(e){return String(e??``).trim().replace(/\s+/g,` `).replace(/\s*([;,(){}\[\]=>\-]+)\s*/g,`$1`).toLowerCase()}function k(e,t,n=`text/plain`){let r=new Blob([t],{type:n+`;charset=utf-8`}),i=document.createElement(`a`);i.href=URL.createObjectURL(r),i.download=e,document.body.appendChild(i),i.click(),setTimeout(()=>{URL.revokeObjectURL(i.href),i.remove()},1e3)}function A(e){let t=document.getElementById(`toast`);t||(t=document.createElement(`div`),t.id=`toast`,document.body.appendChild(t)),t.textContent=e,t.classList.add(`show`),clearTimeout(t._t),t._t=setTimeout(()=>t.classList.remove(`show`),2200)}var re=t({heroSvg:()=>oe}),ie=[`...HHHH...`,`..HHHHHH..`,`..HSSSSH..`,`..SESSES..`,`..SSSSSS..`,`...SMMS...`,`..TTTTTTB.`,`.TTTTTTTBB`,`.STTTTTTBB`,`.S.TTTT.B.`,`LLL.TTTT..`,`LLL.JJJJ..`,`....J..J..`,`...KK..KK.`],ae={H:`#3b2a20`,S:`#f1c27d`,E:`#1d1d1d`,M:`#c96a5a`,T:`#1d9e75`,B:`#8a5a2b`,L:`#9aa4ad`,J:`#2f4f8f`,K:`#222`};function oe(e=4){let t=``;return ie.forEach((n,r)=>{[...n].forEach((n,i)=>{ae[n]&&(t+=`<rect x="${i*e}" y="${r*e}" width="${e}" height="${e}" fill="${ae[n]}"/>`)})}),t}var j=360,se=96,ce=70,le=[70,180,290,180];function ue(e){let t=[],n=[],r=30,i=0;return e.forEach(e=>{n.push({world:e,y:r}),r+=ce,e.levels.forEach(n=>{t.push({level:n,world:e,x:le[i%le.length],y:r+20}),r+=se,i++}),r+=10}),{nodes:t,banners:n,height:r+30}}function de(e){let t=function(e){let t=e;return()=>(t=(t*0x41c64e6d+12345)%0x80000000)/0x80000000}(42),n=``;for(let r=0;r<e/22;r++){let r=Math.floor(t()*336)+4,i=Math.floor(t()*(e-20))+10,a=t();n+=a<.45?`<rect x="${r}" y="${i}" width="4" height="4" class="m-grass"/><rect x="${r+6}" y="${i+2}" width="4" height="4" class="m-grass"/>`:a<.7?`<rect x="${r+4}" y="${i}" width="12" height="12" class="m-tree"/><rect x="${r}" y="${i+4}" width="20" height="8" class="m-tree"/><rect x="${r+8}" y="${i+12}" width="4" height="6" class="m-trunk"/>`:a<.85?`<rect x="${r}" y="${i}" width="4" height="4" class="m-flower"/>`:`<rect x="${r}" y="${i}" width="16" height="6" class="m-rock"/><rect x="${r+4}" y="${i-4}" width="8" height="4" class="m-rock"/>`}return n}function et(e,t,n){let{nodes:r,banners:i,height:a}=ue(e),o=``;for(let e=1;e<r.length;e++){let t=r[e-1],n=r[e];o+=`<path d="M${t.x} ${t.y} L${t.x} ${(t.y+n.y)/2} L${n.x} ${(t.y+n.y)/2} L${n.x} ${n.y}" class="m-path"/>`}let s=``;i.forEach(({world:e,y:t})=>{s+=`<g><rect x="20" y="${t}" width="320" height="44" class="m-banner"/><rect x="20" y="${t+40}" width="320" height="4" class="m-banner-edge"/><text x="${j/2}" y="${t+22}" class="m-banner-t">${S(e.title)}</text></g>`});let c=``,l=null;r.forEach((e,r)=>{let i=t(e.level);e.level.id===n&&(l=e);let a=i.done?`done`:i.started?`started`:`new`;c+=`<g class="m-node ${a}${e.level.id===n?` target`:``}" data-level="${S(e.level.id)}" transform="translate(${e.x} ${e.y})">
      <rect x="-30" y="-30" width="60" height="60" fill="transparent"/>
      <rect x="-20" y="-14" width="40" height="28" class="m-tile"/>
      <rect x="-20" y="10" width="40" height="4" class="m-tile-edge"/>
      <text y="4" class="m-num">${r+1}</text>
      ${i.done?`<rect x="12" y="-30" width="3" height="18" class="m-pole"/><rect x="15" y="-30" width="11" height="8" class="m-flag"/>`:``}
      <text y="${e.x,32}" class="m-label">${S(e.level.short||e.level.title)}</text>
      ${i.total?`<text y="46" class="m-count">${i.doneCount}/${i.total}</text>`:``}
    </g>`});let u=l?l.x-20:-100,d=l?l.y-76:-100;return{svg:`<svg class="map" viewBox="0 0 ${j} ${a}" width="100%" shape-rendering="crispEdges" role="img" aria-label="Карта уровней">
      <rect width="${j}" height="${a}" class="m-bg"/>
      ${de(a)}
      ${o}
      ${s}
      ${c}
      <g id="hero" class="hero" style="transform: translate(${u}px, ${d}px)"><g class="hero-bob">${oe(4)}</g></g>
    </svg>`,target:l}}var M=null,tt=0,N=new Map;function P(e,t=`8.4`,n=6e4){M||(M=new Worker(new URL(new URL(`php-worker-DGnXonaY.js`,import.meta.url).href,``+import.meta.url),{type:`module`}),M.onmessage=e=>{let t=N.get(e.data.id);t&&(N.delete(e.data.id),clearTimeout(t.timer),t.resolve(e.data))});let r=++tt;return new Promise(i=>{let a=setTimeout(()=>{N.delete(r),M.terminate(),M=null,i({ok:!1,text:``,errors:`Время вышло: похоже на бесконечный цикл. PHP перезапущен.`})},n);N.set(r,{resolve:i,timer:a}),M.postMessage({id:r,code:e,version:t})})}var nt=[`$`,`->`,`=>`,`;`,`(`,`)`,`{`,`}`,`[`,`]`,`'`,`"`,`=`,`<`,`>`,`!`,`?`,`:`,`|`,`&`,`.`,`,`,`\\`,`#[`,`fn`,`echo `,`Tab`,`↵`];function F(e){return`<div class="editor">
    <textarea class="ed" autocapitalize="off" autocomplete="off" autocorrect="off" spellcheck="false" wrap="off">${S(e)}</textarea>
    <div class="keys">${nt.map(e=>`<button type="button" class="key" data-k="${S(e)}">${S(e===`Tab`?`⇥`:e)}</button>`).join(``)}</div>
  </div>`}function I(e,t){let n=e.querySelector(`.ed`),r=e=>{let r=n.selectionStart,i=n.selectionEnd;n.value=n.value.slice(0,r)+e+n.value.slice(i),n.selectionStart=n.selectionEnd=r+e.length,n.focus(),t&&t(n.value)};return e.querySelectorAll(`.key`).forEach(e=>{e.addEventListener(`pointerdown`,e=>e.preventDefault()),e.onclick=()=>{let t=e.dataset.k;if(t===`Tab`)return r(`    `);if(t===`↵`){let e=(n.value.slice(0,n.selectionStart).split(`
`).pop().match(/^\s*/)||[``])[0];return r(`
`+e)}r(t)}}),n.addEventListener(`input`,()=>t&&t(n.value)),n.addEventListener(`keydown`,e=>{e.key===`Tab`&&(e.preventDefault(),r(`    `))}),n}var rt={choice:`Вопрос`,output:`Что выведет код?`,multi:`Выбери все верные`,blank:`Заполни пропуски`,order:`Собери код по порядку`,bug:`Найди строку с ошибкой`,text:`Короткий ответ`,card:`Было → стало`,code:`Напиши код`,walk:`Читаем код`,read:`Конспект`};function it(e,t,n){let r={answered:!1,correct:null,seed:st(t.id)},i=_.pc.includes(t.id);e.innerHTML=`
    <div class="task">
      <div class="task-head">
        <span class="chip">${S(rt[t.type]||`Задание`)}</span>
        ${t.php?`<span class="chip ghost">PHP ${S(t.php)}</span>`:``}
        <button class="icon-btn pc-btn ${i?`on`:``}" aria-label="Отложить на ПК" title="Отложить на ПК">🖥</button>
      </div>
      ${t.q?`<div class="q">${w(t.q)}</div>`:``}
      <div class="body"></div>
      <div class="feedback"></div>
    </div>`;let a=e.querySelector(`.body`),o=e.querySelector(`.feedback`);e.querySelector(`.pc-btn`).onclick=e=>{let n=function(e){let t=_.pc.indexOf(e);return t>=0?_.pc.splice(t,1):_.pc.push(e),v(),t<0}(t.id);e.currentTarget.classList.toggle(`on`,n),A(n?`Отложено на ПК`:`Убрано из списка На ПК`)};let s=(e,i=``,a)=>{if(r.answered)return;r.answered=!0,r.correct=e,e!==null&&y(t.id,e,a),o.innerHTML=`${e===null?``:e?`<div class="verdict ok">Верно</div>`:`<div class="verdict bad">Не совсем</div>`}${i}${t.explain?`<div class="explain">${w(t.explain)}</div>`:``}
      ${t.run?`<button class="btn ghost run-real">▶ Запустить в PHP ${S(t.php||_.settings.php)}</button><pre class="out hidden"></pre>`:``}
      ${t.links?`<div class="links">${t.links.map(e=>`<a href="${S(e.url)}" target="_blank" rel="noopener">${S(e.title)} ↗</a>`).join(``)}</div>`:``}`;let s=o.querySelector(`.run-real`);s&&(s.onclick=()=>at(t.run===!0?t.code:t.run,o.querySelector(`.out`),t.php)),n.onAnswered(e),o.scrollIntoView({behavior:`smooth`,block:`nearest`})},c=ot[t.type];c?c(a,t,r,s,n):(a.innerHTML=`<p>Неизвестный тип задания</p>`,n.onAnswered(null))}async function at(e,t,n){t.classList.remove(`hidden`),t.textContent=`Запускаю PHP…`;let r=await P(e,n||_.settings.php);t.textContent=(r.text||``)+(r.errors?`
`+r.errors:``)||`(пустой вывод)`}function L(e){return`<pre class="code">${T(e)}</pre>`}function R(e,t,n,r,i=!1){let a=t.options.map((e,t)=>t),o=a.filter(e=>t.options[e]===`не знаю`),s=a.filter(e=>t.options[e]!==`не знаю`),c=(t.keepOrder?s:D(s,n.seed)).concat(o);e.innerHTML=`${t.code?L(t.code):``}
    <div class="opts">${c.map(e=>`<button class="opt" data-i="${e}">${t.mono?`<code>${S(t.options[e])}</code>`:C(t.options[e])}</button>`).join(``)}</div>
    ${i?`<button class="btn primary check">Проверить</button>`:``}`;let l=[...e.querySelectorAll(`.opt`)];i?(l.forEach(e=>e.onclick=()=>{n.answered||e.classList.toggle(`sel`)}),e.querySelector(`.check`).onclick=e=>{let n=l.filter(e=>e.classList.contains(`sel`)).map(e=>+e.dataset.i).sort();if(!n.length)return A(`Выбери хотя бы один вариант`);let i=[...t.answer].sort(),a=n.length===i.length&&n.every((e,t)=>e===i[t]);l.forEach(e=>{let t=+e.dataset.i;e.disabled=!0,i.includes(t)?e.classList.add(`ok`):e.classList.contains(`sel`)&&e.classList.add(`bad`)}),e.currentTarget.remove(),r(a)}):l.forEach(e=>e.onclick=()=>{if(n.answered)return;let i=+e.dataset.i===t.answer;e.classList.add(i?`ok`:`bad`),l.forEach(e=>{+e.dataset.i===t.answer&&e.classList.add(`ok`),e.disabled=!0}),r(i)})}var ot={choice:(e,t,n,r)=>R(e,t,n,r),output:(e,t,n,r)=>{t.mono=!0,t.run===void 0&&(t.run=!0),R(e,t,n,r)},multi:(e,t,n,r)=>R(e,t,n,r,!0),blank(e,t,n,r){let i=t.code.split(`___`),a=i.length-1,o=Array(a).fill(null),s=D([...t.answer,...t.extra||[]].map((e,t)=>({v:e,i:t})),n.seed),c=()=>{let l=``;i.forEach((e,t)=>{l+=T(e),t<a&&(l+=`<button class="slot ${o[t]?`full`:``}" data-s="${t}">${o[t]?S(o[t].v):`&nbsp;?&nbsp;`}</button>`)});let u=new Set(o.filter(Boolean).map(e=>e.i));e.innerHTML=`<pre class="code">${l}</pre>
        <div class="tokens">${s.map(e=>`<button class="tok" data-i="${e.i}" ${u.has(e.i)||n.answered?`disabled`:``}>${S(e.v)}</button>`).join(``)}</div>
        ${n.answered?``:`<button class="btn primary check">Проверить</button>`}`,e.querySelectorAll(`.slot`).forEach(e=>e.onclick=()=>{n.answered||(o[+e.dataset.s]=null,c())}),e.querySelectorAll(`.tok`).forEach(e=>e.onclick=()=>{let t=o.indexOf(null);t<0||(o[t]=s.find(t=>t.i===+e.dataset.i),c())});let d=e.querySelector(`.check`);d&&(d.onclick=()=>{if(o.includes(null))return A(`Заполни все пропуски`);let e=o.every((e,n)=>O(e.v)===O(t.answer[n]));n.answeredSlots=!0,r(e,e?``:`<div class="explain"><b>Правильно:</b> ${t.answer.map(e=>`<code>${S(e)}</code>`).join(` · `)}</div>`),c()})};c()},order(e,t,n,r){let i=[...t.lines,...t.extra||[]].map((e,t)=>({v:e,i:t})),a=D(i,n.seed),o=[],s=()=>{let c=new Set(o.map(e=>e.i));e.innerHTML=`
        <div class="order-answer">${o.length?o.map((e,t)=>`<button class="line chosen" data-k="${t}"><span class="ln-n">${t+1}</span><code>${T(e.v)}</code></button>`).join(``):`<div class="hint">Нажимай строки снизу по порядку. Нажатие на строку здесь вернёт её обратно.</div>`}</div>
        <div class="order-pool">${a.filter(e=>!c.has(e.i)).map(e=>`<button class="line" data-i="${e.i}"><code>${T(e.v)}</code></button>`).join(``)}</div>
        ${n.answered?``:`<button class="btn primary check">Проверить</button>`}`,e.querySelectorAll(`.order-pool .line`).forEach(e=>e.onclick=()=>{n.answered||(o.push(i[+e.dataset.i]),s())}),e.querySelectorAll(`.order-answer .line`).forEach(e=>e.onclick=()=>{n.answered||(o.splice(+e.dataset.k,1),s())});let l=e.querySelector(`.check`);l&&(l.onclick=()=>{if(o.length<t.lines.length)return A(`Нужно ${t.lines.length} строк`);let e=o.length===t.lines.length&&o.every((e,n)=>O(e.v)===O(t.lines[n]));r(e,e?``:`<div class="explain"><b>Правильный порядок:</b></div>${L(t.lines.join(`
`))}`),s()})};s()},bug(e,t,n,r){e.innerHTML=`<div class="code lines">${t.code.split(`
`).map((e,t)=>`<button class="cl" data-i="${t}"><span class="ln-n">${t+1}</span><span>${T(e)||`&nbsp;`}</span></button>`).join(``)}</div>`;let i=[...e.querySelectorAll(`.cl`)];i.forEach(e=>e.onclick=()=>{if(n.answered)return;let a=+e.dataset.i,o=Array.isArray(t.answer)?t.answer:[t.answer],s=o.includes(a);e.classList.add(s?`ok`:`bad`),o.forEach(e=>i[e].classList.add(`ok`)),r(s)})},text(e,t,n,r){e.innerHTML=`${t.code?L(t.code):``}
      <input class="inp" type="text" autocapitalize="off" autocomplete="off" autocorrect="off" spellcheck="false" placeholder="${S(t.placeholder||`Ответ`)}">
      <button class="btn primary check">Проверить</button>`;let i=e.querySelector(`.inp`),a=()=>{if(n.answered)return;let a=i.value;if(!a.trim())return A(`Введи ответ`);let o=t.accept.some(e=>O(e)===O(a));i.disabled=!0,e.querySelector(`.check`).remove(),r(o,o?``:`<div class="explain"><b>Ответ:</b> <code>${S(t.accept[0])}</code></div>`)};e.querySelector(`.check`).onclick=a,i.onkeydown=e=>{e.key===`Enter`&&a()}},card(e,t,n,r){e.innerHTML=`${t.task?`<div class="card-task">${w(t.task)}</div>`:``}
      <div class="hint">Вспомни обе версии кода, потом открой карточку.</div>
      <button class="btn primary reveal">Показать</button>`,e.querySelector(`.reveal`).onclick=()=>{e.innerHTML=`${t.task?`<div class="card-task">${w(t.task)}</div>`:``}
        <div class="ba"><div class="ba-l">Было${t.beforeVer?` (${S(t.beforeVer)})`:``}</div>${L(t.before)}</div>
        <div class="ba"><div class="ba-l">Стало${t.afterVer?` (${S(t.afterVer)})`:``}</div>${L(t.after)}</div>
        <div class="rate-q">Насколько уверенно вспомнил?</div>
        <div class="rate">
          <button class="btn rate-r" data-c="r">Не знал</button>
          <button class="btn rate-y" data-c="y">Примерно</button>
          <button class="btn rate-g" data-c="g">Уверенно</button>
        </div>`,e.querySelectorAll(`.rate .btn`).forEach(n=>n.onclick=()=>{let i=n.dataset.c;e.querySelector(`.rate`).innerHTML=`<div class="hint">Отмечено: ${n.textContent}</div>`,e.querySelector(`.rate-q`).remove(),r(null,``,i),y(t.id,i!==`r`,i)})}},code(e,t,n,r){e.innerHTML=`${F((_.drafts||{})[t.id]??t.starter??`<?php

`)}
      <div class="row">
        <button class="btn ghost run">▶ Запустить</button>
        <button class="btn primary check">Проверить</button>
      </div>
      <pre class="out hidden"></pre>
      <button class="btn ghost show-sol">Показать решение</button>`;let i=I(e,e=>{_.drafts=_.drafts||{},_.drafts[t.id]=e;try{localStorage.setItem(`wl.v1`,JSON.stringify(_))}catch{}}),a=e.querySelector(`.out`),o=async()=>{a.classList.remove(`hidden`),a.textContent=`Запускаю PHP…`;let e=await P(i.value,t.php||_.settings.php);return a.textContent=(e.text||``)+(e.errors?`
`+e.errors:``),a.textContent.trim()||(a.textContent=`(пустой вывод)`),e};e.querySelector(`.run`).onclick=o,e.querySelector(`.check`).onclick=async()=>{if(n.answered)return;let s=await o();(s.text||``).trim()!==String(t.expect).trim()||t.mustContain&&!t.mustContain.every(e=>i.value.includes(e))?(A((s.text||``).trim()===String(t.expect).trim()?`Вывод верный, но нужно использовать: ${t.mustContain.join(`, `)}`:`Вывод не совпал, попробуй ещё`),a.insertAdjacentHTML(`afterend`,`<div class="hint want">Ожидается вывод: <code>${S(t.expect)}</code></div>`)):(e.querySelector(`.check`).remove(),r(!0))},e.querySelector(`.show-sol`).onclick=e=>{e.currentTarget.insertAdjacentHTML(`afterend`,L(t.solution||``)),e.currentTarget.remove(),n.answered||r(!1)}},walk(e,t,n,r){let i=t.code.split(`
`),a=t.notes||{};e.innerHTML=`<div class="hint">Нажимай на строки с точкой, чтобы увидеть пояснение.</div>
      <div class="code lines">${i.map((e,t)=>`<button class="cl ${a[t+1]?`has-note`:``}" data-i="${t}"><span class="ln-n">${a[t+1]?`●`:t+1}</span><span>${T(e)||`&nbsp;`}</span></button><div class="note hidden" data-n="${t}">${a[t+1]?w(a[t+1]):``}</div>`).join(``)}</div>
      <button class="btn primary got">Понятно</button>`,e.querySelectorAll(`.cl.has-note`).forEach(t=>t.onclick=()=>{e.querySelector(`.note[data-n="${t.dataset.i}"]`).classList.toggle(`hidden`),t.classList.toggle(`open`)}),e.querySelector(`.got`).onclick=e=>{e.currentTarget.remove(),r(null,``,`g`),y(t.id,!0,`g`)}},read(e,t,n,r){e.innerHTML=`<div class="read">${w(t.body)}</div>`,y(t.id,!0,`g`),r(null)}};function st(e){let t=0x811c9dc5;for(let n=0;n<e.length;n++)t^=e.charCodeAt(n),t=Math.imul(t,16777619);return Math.abs(t)%0x7fffffff||1}var ct=`modulepreload`,lt=function(e,t){return new URL(e,t).href},ut={},z={},dt=function(e){return e.pathname.endsWith(`.css`)},en=function(e,t,n){if(t in e)return e[t];let r=n();if(!r){e[t]=void 0;return}let i=r.then(()=>{e[t]=void 0},n=>{throw delete e[t],n});return e[t]=i,i},B=function(e,t,n){let r=Promise.resolve();if(t&&t.length>0){let e,i=document.querySelector(`meta[property=csp-nonce]`),a=i?.nonce||i?.getAttribute(`nonce`);r=function(e){return Promise.all(e.map(e=>Promise.resolve(e).then(e=>({status:`fulfilled`,value:e}),e=>({status:`rejected`,reason:e}))))}(t.map(t=>{var r;t=lt(t,n);let i=(r=t,import.meta.resolve?new URL(import.meta.resolve(r)):new URL(r,import.meta.url)),o=dt(i);return en(ut,i.href,()=>{if(e===void 0){e={all:new Set,styles:new Set};let t=document.getElementsByTagName(`link`);for(let n=t.length-1;n>=0;n--){let r=t[n];e.all.add(r.href),r.rel===`stylesheet`&&e.styles.add(r.href)}}let t=o?e.styles:e.all,n=o?z[i.href]:void 0;if(!n&&t.has(i.href))return;let r=document.createElement(`link`);if(r.rel=o?`stylesheet`:ct,o||(r.as=`script`),r.crossOrigin=``,r.href=i.href,a&&r.setAttribute(`nonce`,a),n&&delete z[i.href],n?.isConnected?n.replaceWith(r):document.head.appendChild(r),o)return new Promise((e,t)=>{let n=a=>{r.removeEventListener(`load`,n),r.removeEventListener(`error`,n),a.type===`error`?(z[i.href]=r,t(Error(`Unable to preload CSS for ${i}`))):e(a)};r.addEventListener(`load`,n),r.addEventListener(`error`,n)})})}).filter(e=>e!==void 0))}function i(e){let t=new Event(`vite:preloadError`,{cancelable:!0});if(t.payload=e,window.dispatchEvent(t),!t.defaultPrevented)throw e}return r.then(t=>{for(let e of t||[])e.status===`rejected`&&i(e.reason);return e().catch(i)})},V=document.getElementById(`app`),H=p.flatMap(e=>e.levels.map(t=>Object.assign(t,{world:e}))),U=H.flatMap(e=>e.tasks.map(t=>Object.assign(t,{level:e}))),W=Object.fromEntries(U.map(e=>[e.id,e])),G=!1,tn=null;nn();function nn(){document.documentElement.style.setProperty(`--fs`,String([.9,1,1.12,1.25][_.settings.font]||1))}function K(e){let t=e.tasks.length,n=e.tasks.filter(e=>function(e){let t=_.tasks[e];return!!t&&t.n>0}(e.id)).length;return{total:t,doneCount:n,done:n===t,started:n>0||_.sessions[e.id]!==void 0}}function rn(){return H.find(e=>{let t=K(e);return t.started&&!t.done})||H.find(e=>!K(e).done)||H[H.length-1]}window.addEventListener(`hashchange`,q),document.addEventListener(`visibilitychange`,()=>{document.hidden?_.hiddenAt=Date.now():_.hiddenAt&&Date.now()-_.hiddenAt>9e5&&(G=!1,q())});function q(){if(clearInterval(tn),!_.pinHash)return on();if(!G)return an(`Учёба`,`Введи PIN`,async(e,t)=>{await x(e)===_.pinHash?(G=!0,q(),!localStorage.getItem(`wl.php84`)&&navigator.onLine&&setTimeout(()=>P(`<?php echo 1;`,`8.4`).then(e=>{e.ok&&localStorage.setItem(`wl.php84`,`1`)}),1500)):t()}),void 0;let[e,t,n]=location.hash.replace(/^#\/?/,``).split(`/`);switch(window.scrollTo(0,0),e){case`level`:return sn(t);case`play`:return cn(t,n===void 0?void 0:+n);case`review`:return ln();case`sandbox`:return dn();case`pc`:return er();case`settings`:return $();default:return Y()}}function J(e){return`<nav class="nav">${[[``,`🗺`,`Карта`],[`review`,`🔁`,`Повтор`],[`sandbox`,`▶`,`PHP`],[`pc`,`🖥`,`На ПК`],[`settings`,`⚙`,`Ещё`]].map(([t,n,r])=>`<a href="#/${t}" class="${e===t?`on`:``}"><span class="ni">${n}</span><span>${r}</span>${t===`review`&&b(U.map(e=>e.id)).length?`<span class="badge">${b(U.map(e=>e.id)).length}</span>`:``}${t===`pc`&&_.pc.length?`<span class="badge">${_.pc.length}</span>`:``}</a>`).join(``)}</nav>`}function an(e,t,n){let r=``;V.innerHTML=`<div class="pin">
    <div class="pin-hero"><svg viewBox="0 0 40 56" width="60" shape-rendering="crispEdges" id="pin-hero"></svg></div>
    <h1>${S(e)}</h1><p class="muted">${S(t)}</p>
    <div class="dots">${`<i></i>`.repeat(4)}</div>
    <div class="pad">${[1,2,3,4,5,6,7,8,9,``,0,`⌫`].map(e=>`<button ${e===``?`disabled class="empty"`:``} data-k="${e}">${e}</button>`).join(``)}</div>
  </div>`,B(()=>Promise.resolve().then(()=>re).then(e=>{document.getElementById(`pin-hero`).innerHTML=e.heroSvg(4)}),void 0,import.meta.url);let i=[...V.querySelectorAll(`.dots i`)],a=()=>i.forEach((e,t)=>e.classList.toggle(`on`,t<r.length));V.querySelectorAll(`.pad button`).forEach(e=>e.onclick=async()=>{let t=e.dataset.k;if(t===`⌫`?r=r.slice(0,-1):r.length<4&&(r+=t),a(),r.length===4){let e=r;r=``,setTimeout(a,150),await n(e,()=>{V.querySelector(`.dots`).classList.add(`shake`),setTimeout(()=>V.querySelector(`.dots`)?.classList.remove(`shake`),400)})}})}function on(){let e=null;an(`Придумай PIN`,`4 цифры. Он защищает прогресс на этом устройстве.`,async(t,n)=>{e?t===e?(_.pinHash=await x(t),v(),G=!0,q()):(e=null,n(),V.querySelector(`p`).textContent=`Не совпало. Придумай PIN заново`):(e=t,V.querySelector(`p`).textContent=`Повтори PIN`)})}function Y(){let e=rn(),t=K(e),n=b(U.map(e=>e.id)).length,{svg:r}=et(p,K,e.id);V.innerHTML=`<div class="screen home">
    <header class="top">
      <div class="next" data-go="#/level/${S(e.id)}">
        <div class="next-l">${t.started?`Продолжить`:`Следующий уровень`} · ${S(e.world.title)}</div>
        <div class="next-t">${S(e.title)}</div>
        <div class="bar"><i style="width:${Math.round(t.doneCount/t.total*100)}%"></i></div>
      </div>
      <div class="quick">
        <a class="qbtn" href="#/review">🔁 Повтор${n?` · ${n}`:``}</a>
        <a class="qbtn" href="#/play/${S(e.id)}">▶ Играть уровень</a>
      </div>
    </header>
    <div class="map-wrap">${r}</div>
  </div>${J(``)}`,V.querySelector(`.next`).onclick=()=>{location.hash=`#/level/${e.id}`},V.querySelectorAll(`.m-node`).forEach(e=>e.onclick=()=>{location.hash=`#/level/${e.dataset.level}`});let i=document.getElementById(`hero`);if(i){let e=_.hero,t=i.style.transform;e&&e!==t&&(i.style.transition=`none`,i.style.transform=e,requestAnimationFrame(()=>requestAnimationFrame(()=>{i.style.transition=``,i.style.transform=t}))),_.hero=t,v(),setTimeout(()=>{let n=i.getBoundingClientRect();window.scrollTo({top:window.scrollY+n.top-window.innerHeight/2.5,behavior:e&&e!==t?`smooth`:`auto`})},60)}}function sn(e){let t=H.find(t=>t.id===e);if(!t)return Y();let n=K(t),r=_.sessions[t.id];V.innerHTML=`<div class="screen level">
    <header class="bar-top"><a href="#/" class="back">←</a><div class="bt-t">${S(t.world.title)}</div></header>
    <h1>${S(t.title)}</h1>
    <div class="muted">${n.doneCount} из ${n.total} заданий · ~${Math.max(5,Math.round(t.tasks.length*1.3))} мин</div>
    <div class="actions">
      ${r!==void 0&&r>0&&r<t.tasks.length?`<a class="btn primary" href="#/play/${S(t.id)}/${r}">Продолжить с задания ${r+1}</a><a class="btn ghost" href="#/play/${S(t.id)}/0">Сначала</a>`:`<a class="btn primary" href="#/play/${S(t.id)}/0">${n.done?`Пройти ещё раз`:`Начать`}</a>`}
    </div>
    ${t.intro?`<section class="intro">${w(t.intro)}</section>`:``}
    ${t.links?`<div class="links">${t.links.map(e=>`<a href="${S(e.url)}" target="_blank" rel="noopener">${S(e.title)} ↗</a>`).join(``)}</div>`:``}
    <h3>Задания</h3>
    <ol class="tlist">${t.tasks.map((e,n)=>{let r=_.tasks[e.id];return`<li><a href="#/play/${S(t.id)}/${n}"><span class="dot ${r?r.conf:``}"></span>${S(X(e.q||e.title||e.task||`Задание`))}</a></li>`}).join(``)}</ol>
  </div>${J(``)}`}function X(e){return String(e).replace(/```[\s\S]*?```/g,``).replace(/[`*]/g,``).split(`
`)[0].slice(0,90)}function cn(e,t){let n=H.find(t=>t.id===e);if(!n)return Y();t===void 0&&(t=_.sessions[n.id]&&_.sessions[n.id]<n.tasks.length?_.sessions[n.id]:0),Z(n.tasks,t,{title:n.title,onIndex:e=>{_.sessions[n.id]=e,v()},onEnd:()=>{delete _.sessions[n.id],v(),un(n)},exit:`#/level/${n.id}`})}function ln(){let e=b(U.map(e=>e.id)).filter(e=>W[e]&&W[e].type!==`read`).slice(0,10);e.length?Z(e.map(e=>W[e]),0,{title:`Повтор`,onIndex(){},onEnd:()=>{A(`Повтор окончен`),location.hash=`#/`},exit:`#/`,showLevel:!0}):V.innerHTML=`<div class="screen"><header class="bar-top"><a href="#/" class="back">←</a><div class="bt-t">Повтор</div></header>
      <div class="empty-state"><div class="big">🔁</div><p>Сейчас нечего повторять. Задания возвращаются сюда сами: ошибки через 10 минут, остальное через 1, 3, 7, 14 и 30 дней.</p><a class="btn primary" href="#/play/${S(rn().id)}">Учить новое</a></div></div>${J(`review`)}`}function Z(e,t,n){V.innerHTML=`<div class="screen player">
    <header class="ptop"><a href="${n.exit}" class="back" aria-label="Выйти">✕</a><div class="pbar"><i></i></div><span class="pnum"></span></header>
    <div class="slot-task"></div>
    <div class="pnext hidden"><button class="btn primary next-btn">Дальше</button></div>
  </div>`;let r=V.querySelector(`.slot-task`),i=V.querySelector(`.pnext`);tn=setInterval(()=>{document.hidden||function(e){let t=new Date().toISOString().slice(0,10);_.stats.minutes+=e,_.stats.days[t]=(_.stats.days[t]||0)+e,v()}(1)},6e4);let a=t=>{if(t>=e.length)return n.onEnd();n.onIndex(t),V.querySelector(`.pbar i`).style.width=`${Math.round(t/e.length*100)}%`,V.querySelector(`.pnum`).textContent=`${t+1}/${e.length}`,i.classList.add(`hidden`);let o=e[t];r.innerHTML=``,it(r,o,{onAnswered(){i.classList.remove(`hidden`),V.querySelector(`.next-btn`).onclick=()=>{window.scrollTo(0,0),a(t+1)}}}),n.showLevel&&r.querySelector(`.task-head`).insertAdjacentHTML(`beforeend`,`<span class="from">${S(o.level.short||o.level.title)}</span>`)};a(t)}function un(e){let t=K(e),n=e.tasks.filter(e=>_.tasks[e.id]&&_.tasks[e.id].conf===`r`).length,r=H[H.indexOf(e)+1];V.innerHTML=`<div class="screen end">
    <div class="end-flag"><svg viewBox="0 0 40 56" width="72" shape-rendering="crispEdges" id="end-hero"></svg></div>
    <h1>Уровень пройден</h1>
    <p>${S(e.title)}: ${t.doneCount} из ${t.total}. ${n?`Ошибок и «не знал»: ${n}, они придут в повтор.`:`Без ошибок.`}</p>
    <div class="actions">
      ${r?`<a class="btn primary" href="#/level/${S(r.id)}">Дальше: ${S(r.title)}</a>`:``}
      <a class="btn ghost" href="#/">На карту</a>
    </div>
  </div>`,B(()=>Promise.resolve().then(()=>re).then(e=>{document.getElementById(`end-hero`).innerHTML=e.heroSvg(4)}),void 0,import.meta.url)}var Q={Пусто:`<?php

`,"enum + match":`<?php
enum Status: string {
    case New = 'new';
    case Sent = 'sent';

    public function label(): string {
        return match ($this) {
            self::New => 'Новая',
            self::Sent => 'Отправлена',
        };
    }
}

echo Status::from('sent')->label();
`,"readonly + clone with (8.5)":`<?php
final readonly class Money {
    public function __construct(
        public int $amount,
        public string $currency,
    ) {}

    public function withAmount(int $amount): static {
        return clone($this, ['amount' => $amount]);
    }
}

$a = new Money(100, 'RUB');
$b = $a->withAmount(250);
echo $b->amount, ' ', $b->currency;
`,"pipe |> (8.5)":`<?php
$result = '  Hello World  '
    |> trim(...)
    |> strtolower(...)
    |> (fn($s) => str_replace(' ', '-', $s));

echo $result;
`,"property hooks (8.4)":`<?php
class User {
    public string $email {
        set(string $value) {
            $this->email = strtolower(trim($value));
        }
    }
}

$u = new User();
$u->email = '  ME@Mail.RU ';
echo $u->email;
`};function dn(){let e=localStorage.getItem(`wl.sandbox`)||Q[`enum + match`];V.innerHTML=`<div class="screen sandbox">
    <header class="bar-top"><a href="#/" class="back">←</a><div class="bt-t">PHP-песочница</div>
      <select class="ver"><option ${_.settings.php===`8.4`?`selected`:``}>8.4</option><option ${_.settings.php===`8.5`?`selected`:``}>8.5</option></select></header>
    <select class="snip"><option value="">Примеры…</option>${Object.keys(Q).map(e=>`<option>${S(e)}</option>`).join(``)}</select>
    ${F(e)}
    <button class="btn primary run">▶ Запустить</button>
    <pre class="out">Здесь будет вывод. PHP работает прямо в телефоне, без интернета (после первой загрузки).</pre>
  </div>${J(`sandbox`)}`;let t=I(V,e=>localStorage.setItem(`wl.sandbox`,e)),n=V.querySelector(`.ver`);n.onchange=()=>{_.settings.php=n.value,v()},V.querySelector(`.snip`).onchange=e=>{e.target.value&&(t.value=Q[e.target.value],localStorage.setItem(`wl.sandbox`,t.value),e.target.value=``)},V.querySelector(`.run`).onclick=async()=>{let e=V.querySelector(`.out`);e.textContent=`Запускаю PHP ${n.value}… (первый раз грузится ~20 МБ)`;let r=performance.now(),i=await P(t.value,n.value);e.textContent=((i.text||``)+(i.errors?`
`+i.errors:``)).trim()||`(пустой вывод)`,e.dataset.ms=`${Math.round(performance.now()-r)} мс`}}function er(){let e=_.pc.map(e=>W[e]).filter(Boolean);V.innerHTML=`<div class="screen">
    <header class="bar-top"><a href="#/" class="back">←</a><div class="bt-t">Отложено на ПК</div></header>
    <p class="muted">Задания, которые удобнее сделать за компьютером. Чтобы этот список был на ПК, перенеси прогресс файлом: Ещё → Экспорт, на ПК → Импорт.</p>
    ${e.length?`<ol class="tlist">${e.map(e=>`<li><a href="#/play/${S(e.level.id)}/${e.level.tasks.indexOf(e)}">${S(X(e.q||e.task||`Задание`))}<small>${S(e.level.title)}</small></a><button class="icon-btn rm" data-id="${S(e.id)}" aria-label="Убрать">✕</button></li>`).join(``)}</ol>`:`<div class="empty-state"><div class="big">🖥</div><p>Пусто. В любом задании нажми 🖥, и оно появится здесь.</p></div>`}
  </div>${J(`pc`)}`,V.querySelectorAll(`.rm`).forEach(e=>e.onclick=()=>{_.pc=_.pc.filter(t=>t!==e.dataset.id),v(),er()})}function $(){let e=Object.keys(_.stats.days).length;V.innerHTML=`<div class="screen settings">
    <header class="bar-top"><a href="#/" class="back">←</a><div class="bt-t">Ещё</div></header>
    <h3>Размер шрифта</h3>
    <div class="seg">${[`S`,`M`,`L`,`XL`].map((e,t)=>`<button class="${_.settings.font===t?`on`:``}" data-f="${t}">${e}</button>`).join(``)}</div>
    <h3>Офлайн</h3>
    <p class="muted">Задания работают без сети после первого открытия. PHP весит ~20 МБ на версию: загрузи по wi-fi, и он будет работать в метро.</p>
    <div class="row"><button class="btn ghost dl" data-v="8.4">Скачать PHP 8.4${localStorage.getItem(`wl.php84`)?` ✓`:``}</button><button class="btn ghost dl" data-v="8.5">Скачать PHP 8.5${localStorage.getItem(`wl.php85`)?` ✓`:``}</button></div>
    <h3>Перенос прогресса</h3>
    <p class="muted">Телефон ↔ ПК: экспорт на одном устройстве, импорт на другом. Markdown — для Obsidian.</p>
    <div class="col">
      <button class="btn ghost exp">Экспорт прогресса (.json)</button>
      <label class="btn ghost imp">Импорт прогресса (.json)<input type="file" accept=".json,application/json" hidden></label>
      <button class="btn ghost mdexp">Экспорт для Obsidian (.md)</button>
    </div>
    <h3>Статистика</h3>
    <p class="muted">Учёбы с этого устройства: ${Math.round(_.stats.minutes/6)/10} ч за ${e} дн. Заданий пройдено: ${Object.keys(_.tasks).length} из ${U.length}.</p>
    <h3>Прочее</h3>
    <div class="col">
      <button class="btn ghost repin">Сменить PIN</button>
      <button class="btn ghost danger reset">Сбросить прогресс</button>
    </div>
    <p class="muted small">Версия 1 · задания по открытой документации PHP и Laravel, ссылки на источники внутри уровней.</p>
  </div>${J(`settings`)}`,V.querySelectorAll(`.seg button`).forEach(e=>e.onclick=()=>{_.settings.font=+e.dataset.f,v(),nn(),$()}),V.querySelectorAll(`.dl`).forEach(e=>e.onclick=async()=>{e.textContent=`Загружаю…`;let t=await P(`<?php echo PHP_VERSION;`,e.dataset.v);t.ok?(localStorage.setItem(`wl.php`+e.dataset.v.replace(`.`,``),`1`),e.textContent=`PHP ${t.text} готов ✓`):e.textContent=`Ошибка: `+t.errors}),V.querySelector(`.exp`).onclick=()=>k(`work-learn-progress-${new Date().toISOString().slice(0,10)}.json`,JSON.stringify(_,null,2),`application/json`),V.querySelector(`.imp input`).onchange=async e=>{let t=e.target.files[0];if(t)try{te(await t.text()),A(`Прогресс загружен`),$()}catch(e){A(`Ошибка: `+e.message)}},V.querySelector(`.mdexp`).onclick=()=>k(`learn-progress-${new Date().toISOString().slice(0,10)}.md`,tr(),`text/markdown`),V.querySelector(`.repin`).onclick=()=>{_.pinHash=null,v(),q()},V.querySelector(`.reset`).onclick=()=>{confirm(`Удалить весь прогресс на этом устройстве? Отменить нельзя.`)&&(function(){let e=_.pinHash;Object.keys(_).forEach(e=>delete _[e]),Object.assign(_,g(),{pinHash:e}),v()}(),A(`Прогресс сброшен`),$())}}function tr(){let e={g:`🟢`,y:`🟡`,r:`🔴`},t=`---
обновлено: ${new Date().toISOString().slice(0,16).replace(`T`,` `)}
---
# Прогресс учёбы с телефона

`;p.forEach(n=>{t+=`## ${n.title}

`,n.levels.forEach(n=>{let r=K(n);t+=`### ${n.title} (${r.doneCount}/${r.total})
`,n.tasks.forEach(n=>{let r=_.tasks[n.id];n.type!==`read`&&(t+=`- ${r&&e[r.conf]||`⚪`} ${X(n.q||n.task||``)}${_.pc.includes(n.id)?` #на-пк`:``}
`)}),t+=`
`})});let n=_.pc.map(e=>W[e]).filter(Boolean);return n.length&&(t+=`## На ПК

${n.map(e=>`- [ ] ${X(e.q||e.task||``)} (${e.level.title})`).join(`
`)}
`),t}q();