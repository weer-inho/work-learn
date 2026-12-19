const PHP_REL = (v) => ({ title: `php.net: релиз PHP ${v}`, url: `https://www.php.net/releases/${v}/ru.php` });

export default {
  id: 'w1',
  title: 'Мир 1 · PHP 8.x',
  levels: [
    {
      id: 'php-types',
      title: 'Типы и strict_types',
      short: 'Типы',
      intro: `
Тип у параметра — это контракт, который PHP проверяет при вызове. В рабочем коде почти в каждом файле есть \`declare(strict_types=1);\`, а phpstan гоняется на уровне 8.

- **Без strict_types** PHP пытается привести значение: \`'5'\` превратится в \`int 5\`, а \`'5 apples'\` даст TypeError (в PHP 8 строки «с хвостом» уже не прощаются).
- **С strict_types** приведения нет: передал строку в \`int\` — получил TypeError. Исключение: \`int\` можно передать туда, где ждут \`float\`.
- **Union** \`int|string\`, **nullable** \`?int\` (= \`int|null\`), **mixed** — что угодно, **never** — функция никогда не возвращает (бросает или выходит), **void** — ничего не возвращает.
- \`static\` как тип возврата — «экземпляр того класса, у которого вызвали метод», удобно для fluent-цепочек и наследования.

strict_types действует на **вызовы из файла**, где он объявлен, а не на файл, где объявлена функция.`,
      links: [
        { title: 'php.net: объявления типов', url: 'https://www.php.net/manual/ru/language.types.declarations.php' },
        { title: 'php.net: strict_types', url: 'https://www.php.net/manual/ru/language.types.declarations.php#language.types.declarations.strict' },
      ],
      tasks: [
        {
          id: 'pt-1', type: 'output', php: '8.4',
          q: 'Файл без `declare(strict_types=1)`. Что выведет код?',
          code: `<?php
function double(int $x): int {
    return $x * 2;
}
echo double('21');`,
          options: ['42', 'TypeError', '2121', '0'],
          answer: 0,
          explain: 'Без strict_types PHP приводит числовую строку `\'21\'` к `int 21`. Это «слабый» режим (coercive typing).',
        },
        {
          id: 'pt-2', type: 'output', php: '8.4',
          q: 'А теперь со strict_types. Что будет?',
          code: `<?php
declare(strict_types=1);

function double(int $x): int {
    return $x * 2;
}
try {
    echo double('21');
} catch (TypeError $e) {
    echo 'TypeError';
}`,
          options: ['42', 'TypeError', '2121', 'Warning и 42'],
          answer: 1,
          explain: 'В строгом режиме строку в `int` не приводят — сразу `TypeError`. Поэтому в коде со strict_types значения из запроса сначала валидируют и приводят явно (FormRequest, Data-классы, casts).',
        },
        {
          id: 'pt-3', type: 'choice',
          q: 'Что означает тип возврата `?Lead`?',
          options: ['`Lead` или `null`', 'Только `Lead`, null запрещён', 'Любой объект', 'Массив объектов Lead'],
          answer: 0,
          explain: '`?T` — короткая запись `T|null`. Методы вида `find()` часто возвращают `?Model`: нашли — модель, нет — null.',
        },
        {
          id: 'pt-4', type: 'output', php: '8.4',
          q: 'strict_types включён. Что выведет?',
          code: `<?php
declare(strict_types=1);

function half(float $x): float {
    return $x / 2;
}
var_dump(half(5));`,
          options: ['float(2.5)', 'TypeError', 'int(2)', 'float(2)'],
          answer: 0,
          explain: 'Единственное послабление строгого режима: `int` разрешено передать туда, где ожидают `float`. Обратно (float → int) — TypeError.',
        },
        {
          id: 'pt-5', type: 'blank',
          q: 'Функция никогда не возвращает управление: она всегда бросает исключение. Какой тип возврата?',
          code: `function fail(string $msg): ___
{
    throw new DomainException($msg);
}`,
          answer: ['never'],
          extra: ['void', 'null', 'mixed'],
          explain: '`never` (PHP 8.1) говорит анализатору: после вызова код не продолжится. `void` значит «вернулась, но без значения».',
        },
        {
          id: 'pt-6', type: 'multi',
          q: 'Какие объявления допустимы в PHP 8.2+?',
          options: ['`int|string $id`', '`?int|string $id`', '`(Countable&Traversable)|null $items`', '`mixed $value = null`'],
          answer: [0, 2, 3],
          explain: '`?` нельзя смешивать с union: пишут `int|string|null`. DNF-типы `(A&B)|null` появились в 8.2. `mixed` уже включает null, поэтому `= null` разрешено.',
        },
        {
          id: 'pt-7', type: 'choice',
          q: 'В каком файле должен стоять `declare(strict_types=1)`, чтобы `double(\'21\')` упал с TypeError?',
          options: ['В файле, где функцию **вызывают**', 'В файле, где функцию **объявили**', 'В любом из двух', 'Только в bootstrap/app.php'],
          answer: 0,
          explain: 'Режим определяется по месту вызова. Поэтому строгий режим ставят в каждый файл, а не в один «главный».',
        },
        {
          id: 'pt-8', type: 'code', php: '8.4',
          q: 'Напиши функцию `sum(int ...$nums): int`, которая складывает любое число аргументов, и выведи `sum(1, 2, 3, 4)`.',
          starter: `<?php
declare(strict_types=1);

function sum(int ...$nums): int
{
    // твой код
}

echo sum(1, 2, 3, 4);
`,
          expect: '10',
          solution: `function sum(int ...$nums): int
{
    return array_sum($nums);
}`,
          explain: '`...$nums` — variadic-параметр, внутри это обычный массив. `array_sum` складывает его элементы.',
        },
      ],
    },
    {
      id: 'php-oop',
      title: 'ООП 8.0–8.2: promotion, readonly, named args',
      short: 'ООП 8.x',
      intro: `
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
- С 8.2 **динамические свойства** (не объявленные в классе) дают deprecation.`,
      links: [PHP_REL('8.0'), PHP_REL('8.1'), PHP_REL('8.2'), { title: 'php.net: readonly', url: 'https://www.php.net/manual/ru/language.oop5.properties.php#language.oop5.properties.readonly-properties' }],
      tasks: [
        {
          id: 'po-1', type: 'output', php: '8.4',
          q: 'Что выведет код?',
          code: `<?php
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
echo ' ', $m->amount;`,
          options: ['Error 500', ' 700', 'Error 700', ' 500'],
          answer: 0,
          explain: 'readonly-свойство инициализировано в конструкторе. Повторная запись снаружи бросает `Error` («Cannot modify readonly property»), значение остаётся 500.',
        },
        {
          id: 'po-2', type: 'output', php: '8.4',
          q: 'Named arguments. Что выведет?',
          code: `<?php
function make(string $name, int $age = 30, string $city = 'Баку'): string {
    return "$name, $age, $city";
}
echo make('Руслан', city: 'Москва');`,
          options: ['Руслан, 30, Москва', 'Руслан, Москва, Баку', 'Error', 'Руслан, 0, Москва'],
          answer: 0,
          explain: 'Именованный аргумент `city:` позволяет пропустить `$age` — подставится значение по умолчанию 30.',
        },
        {
          id: 'po-3', type: 'output', php: '8.4',
          q: 'Nullsafe-оператор. Что выведет?',
          code: `<?php
class Partner { public ?City $city = null; }
class City { public string $name = 'Баку'; }
class Lead { public ?Partner $partner = null; }

$lead = new Lead();
$lead->partner = new Partner();
var_dump($lead->partner?->city?->name);`,
          options: ['NULL', 'string(8) "Баку"', 'Error', 'bool(false)'],
          answer: 0,
          explain: '`$lead->partner` есть, а `city` — null. `?->` останавливает цепочку на null и возвращает NULL без ошибки.',
        },
        {
          id: 'po-4', type: 'blank',
          q: 'Допиши класс в стиле рабочего проекта: зависимость приходит через конструктор и не меняется.',
          code: `final class SendLeadAction
{
    public function __construct(
        ___ ___ PartnerClient $client,
    ) {}
}`,
          answer: ['private', 'readonly'],
          extra: ['public', 'static', 'const'],
          explain: '`private readonly` в конструкторе — стандарт для DI: зависимость видна только внутри класса и не может быть подменена после создания.',
        },
        {
          id: 'po-5', type: 'card',
          task: 'Класс `Lead` с полями name, phone, offer, source: объявить свойства и присвоить их в конструкторе.',
          before: `class Lead {
    private string $name;
    private string $phone;

    public function __construct(string $name, string $phone) {
        $this->name = $name;
        $this->phone = $phone;
    }
}`,
          after: `class Lead {
    public function __construct(
        private string $name,
        private string $phone,
    ) {}
}`,
          beforeVer: 'до 8.0', afterVer: '8.0',
          explain: 'Constructor promotion убирает дублирование: тип и имя пишутся один раз.',
        },
        {
          id: 'po-6', type: 'output', php: '8.4',
          q: 'PHP 8.2+. Что произойдёт?',
          code: `<?php
readonly class Point {
    public function __construct(public int $x, public int $y) {}
}
$p = new Point(1, 2);
try {
    $p->z = 3;
    echo 'ok';
} catch (Error $e) {
    echo 'Error';
}`,
          options: ['Error', 'ok', 'Deprecated и ok', 'Fatal error при объявлении класса'],
          answer: 0,
          explain: 'У readonly-класса нельзя создавать динамические свойства — это `Error`. У обычного класса в 8.2+ было бы предупреждение Deprecated, а свойство всё равно создалось бы.',
        },
        {
          id: 'po-7', type: 'choice',
          q: 'Зачем Action делают `final`?',
          options: [
            'Чтобы от него не наследовались: поведение меняют через композицию и интерфейсы',
            'final ускоряет выполнение в 2 раза',
            'Без final Laravel не сможет внедрить класс через контейнер',
            'final делает все свойства readonly',
          ],
          answer: 0,
          explain: 'final закрывает наследование: никто не переопределит метод в подклассе и не сломает инварианты. Контейнеру final не мешает.',
        },
        {
          id: 'po-8', type: 'code', php: '8.4',
          q: 'Сделай неизменяемый `Money` с `amount` (int, в копейках) и `currency` и методом `add(Money $other): Money`, который возвращает **новый** объект. Выведи сумму 150 + 250.',
          starter: `<?php
declare(strict_types=1);

final readonly class Money
{
    // конструктор и add()
}

$sum = (new Money(150, 'RUB'))->add(new Money(250, 'RUB'));
echo $sum->amount;
`,
          expect: '400',
          mustContain: ['readonly'],
          solution: `final readonly class Money
{
    public function __construct(
        public int $amount,
        public string $currency,
    ) {}

    public function add(Money $other): Money
    {
        return new Money($this->amount + $other->amount, $this->currency);
    }
}`,
          explain: 'Неизменяемый объект не меняет себя, а возвращает новый. Деньги храним в копейках (int), чтобы не ловить ошибки округления float.',
        },
      ],
    },
    {
      id: 'php-enum',
      title: 'enum и match',
      short: 'enum',
      intro: `
**enum** (8.1) — набор допустимых значений, проверяемый языком. В рабочем проекте десятки enum'ов: статусы, офферы, типы операций.

\`\`\`php
enum LeadStatus: string
{
    case New = 'new';
    case Sent = 'sent';

    public function isEditable(): bool
    {
        return $this === self::New;
    }
}
\`\`\`

- **Pure enum** — без значений, **backed** — с \`string\` или \`int\` значением (\`->value\`).
- \`LeadStatus::from('new')\` — получить case или **ValueError**; \`tryFrom('x')\` — case или **null**.
- \`LeadStatus::cases()\` — массив всех вариантов.
- В enum можно писать методы, константы, реализовывать интерфейсы. Нельзя: свойства и \`new\`.

**match** (8.0) — выражение, а не оператор: возвращает значение, сравнивает строго (\`===\`), не «проваливается» дальше, а если ни одна ветка не подошла — **UnhandledMatchError**.`,
      links: [{ title: 'php.net: перечисления', url: 'https://www.php.net/manual/ru/language.enumerations.php' }, { title: 'php.net: match', url: 'https://www.php.net/manual/ru/control-structures.match.php' }],
      tasks: [
        {
          id: 'pe-1', type: 'output', php: '8.4',
          code: `<?php
enum Status: string {
    case New = 'new';
    case Sent = 'sent';
}
echo Status::tryFrom('x')?->value ?? 'null';`,
          q: 'Что выведет?',
          options: ['null', 'new', 'ValueError', 'пустая строка'],
          answer: 0,
          explain: '`tryFrom` для неизвестного значения возвращает null, `?->` не падает на null, `??` подставляет `\'null\'`.',
        },
        {
          id: 'pe-2', type: 'output', php: '8.4',
          q: 'А с `from`?',
          code: `<?php
enum Status: string {
    case New = 'new';
}
try {
    echo Status::from('x')->value;
} catch (ValueError $e) {
    echo 'ValueError';
}`,
          options: ['ValueError', 'null', 'new', 'TypeError'],
          answer: 0,
          explain: '`from` бросает `ValueError`, если значения нет. Выбор: `from` — когда неизвестное значение означает баг, `tryFrom` — когда это нормальная ситуация (например, данные извне).',
        },
        {
          id: 'pe-3', type: 'output', php: '8.4',
          q: 'match сравнивает строго. Что выведет?',
          code: `<?php
$code = '200';
echo match ($code) {
    200 => 'int',
    '200' => 'string',
    default => 'other',
};`,
          options: ['string', 'int', 'other', 'UnhandledMatchError'],
          answer: 0,
          explain: 'match использует `===`. Строка `\'200\'` не равна int 200, поэтому срабатывает вторая ветка. У `switch` сравнение нестрогое (`==`), там сработала бы первая.',
        },
        {
          id: 'pe-4', type: 'output', php: '8.4',
          q: 'Нет подходящей ветки и нет default. Что будет?',
          code: `<?php
$s = 'archived';
try {
    echo match ($s) {
        'new' => 'Новая',
        'sent' => 'Отправлена',
    };
} catch (\\UnhandledMatchError $e) {
    echo 'UnhandledMatchError';
}`,
          options: ['UnhandledMatchError', 'пустая строка', 'null', 'Новая'],
          answer: 0,
          explain: 'match не молчит: неизвестное значение — исключение. Это плюс: новый статус не пройдёт незамеченным, как бывает со `switch` без default.',
        },
        {
          id: 'pe-5', type: 'blank',
          q: 'Допиши метод enum: подпись статуса на русском через match.',
          code: `enum LeadStatus: string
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
}`,
          answer: ['match', '$this'],
          extra: ['switch', 'self', 'static'],
          explain: 'Внутри метода enum `$this` — текущий case. `match ($this)` + `self::Case =>` — самый частый паттерн в enum.',
        },
        {
          id: 'pe-6', type: 'output', php: '8.4',
          q: 'Что выведет?',
          code: `<?php
enum Offer: string {
    case Card = 'card';
    case Loan = 'loan';
    case Insurance = 'insurance';
}
echo implode(',', array_map(fn (Offer $o) => $o->value, Offer::cases()));`,
          options: ['card,loan,insurance', 'Card,Loan,Insurance', '0,1,2', 'Error'],
          answer: 0,
          explain: '`cases()` возвращает массив case-объектов в порядке объявления, `->value` — строковое значение. Так удобно собирать правило валидации `in:card,loan,insurance`.',
        },
        {
          id: 'pe-7', type: 'choice',
          q: 'Что из этого **нельзя** в enum?',
          options: ['Свойство `public int $count`', 'Метод `label()`', 'Константа `const DEFAULT = self::New`', 'Реализовать интерфейс `HasLabel`'],
          answer: 0,
          explain: 'У enum нет состояния: свойства запрещены (есть только встроенные `name` и `value`). Методы, константы, интерфейсы и статические методы — можно.',
        },
        {
          id: 'pe-8', type: 'code', php: '8.4',
          q: 'Сделай статус-машину: `PayoutStatus` (pending, processing, paid, failed) с методом `canTransitionTo(self $to): bool`. Разрешены: pending→processing, processing→paid, processing→failed. Выведи результат для pending→paid и processing→paid как `01`.',
          starter: `<?php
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
`,
          expect: '01',
          mustContain: ['match'],
          solution: `public function canTransitionTo(self $to): bool
{
    return match ($this) {
        self::Pending => $to === self::Processing,
        self::Processing => in_array($to, [self::Paid, self::Failed], true),
        self::Paid, self::Failed => false,
    };
}`,
          explain: 'Правила переходов живут в самом enum: один источник правды, легко покрыть тестом.',
        },
      ],
    },
    {
      id: 'php-fn',
      title: 'Замыкания, fn, callable и атрибуты',
      short: 'fn и #[ ]',
      intro: `
- **Closure** \`function () use ($x) {...}\` захватывает переменные явно через \`use\` и **по значению**.
- **Arrow fn** \`fn ($x) => $x * $k\` (7.4) — одно выражение, внешние переменные захватываются автоматически (тоже по значению).
- **First-class callable** \`strlen(...)\`, \`$this->handle(...)\`, \`Str::upper(...)\` (8.1) — превращает функцию или метод в Closure. Замена строкам \`'strlen'\` и \`[$this, 'handle']\`.
- **static fn** — замыкание без \`$this\`; немного экономнее и защищает от случайного обращения к объекту.
- **Атрибуты** \`#[...]\` (8.0) — метаданные, которые читают через Reflection. В Laravel-коде: \`#[Test]\` в PHPUnit, \`#[MapInputName]\` в laravel-data, \`#[Override]\`, \`#[Fillable]\` в новых версиях.`,
      links: [{ title: 'php.net: стрелочные функции', url: 'https://www.php.net/manual/ru/functions.arrow.php' }, { title: 'php.net: first-class callable', url: 'https://www.php.net/manual/ru/functions.first_class_callable_syntax.php' }, { title: 'php.net: атрибуты', url: 'https://www.php.net/manual/ru/language.attributes.overview.php' }],
      tasks: [
        {
          id: 'pf-1', type: 'output', php: '8.4',
          q: 'Arrow fn захватывает по значению. Что выведет?',
          code: `<?php
$k = 2;
$f = fn ($x) => $x * $k;
$k = 10;
echo $f(5);`,
          options: ['10', '50', 'Warning: undefined $k', '0'],
          answer: 0,
          explain: 'Значение `$k` копируется в момент создания функции (2). Изменение `$k` после этого замыкание не видит.',
        },
        {
          id: 'pf-2', type: 'output', php: '8.4',
          q: 'Что выведет?',
          code: `<?php
$total = 0;
$add = function (int $x) use ($total) {
    $total += $x;
};
$add(5);
echo $total;`,
          options: ['0', '5', 'Error', 'null'],
          answer: 0,
          explain: '`use ($total)` копирует значение. Чтобы менять внешнюю переменную, нужно `use (&$total)`. Arrow fn по ссылке захватывать не умеет вообще.',
        },
        {
          id: 'pf-3', type: 'output', php: '8.4',
          q: 'First-class callable. Что выведет?',
          code: `<?php
$names = ['  anna ', 'BOB  '];
$clean = array_map(trim(...), $names);
echo implode('|', array_map(ucfirst(...), array_map(strtolower(...), $clean)));`,
          options: ['Anna|Bob', 'anna|bob', '  Anna |Bob  ', 'Error'],
          answer: 0,
          explain: '`trim(...)` — Closure над встроенной функцией. Цепочка: trim → strtolower → ucfirst.',
        },
        {
          id: 'pf-4', type: 'card',
          task: 'Передать метод объекта как callback в `array_map`.',
          before: `array_map([$this, 'normalize'], $phones);
// или
array_map(Closure::fromCallable([$this, 'normalize']), $phones);`,
          after: `array_map($this->normalize(...), $phones);`,
          beforeVer: 'до 8.1', afterVer: '8.1',
          explain: 'Синтаксис `(...)` проверяется IDE и phpstan: опечатка в имени метода видна сразу, в отличие от строки.',
        },
        {
          id: 'pf-5', type: 'choice',
          q: 'Как фреймворк узнаёт, что метод помечен `#[Test]`?',
          options: ['Читает атрибуты через Reflection API', 'Парсит комментарии PHPDoc', 'PHP сам вызывает такие методы', 'Через имя метода, атрибут ни на что не влияет'],
          answer: 0,
          explain: 'Атрибут сам ничего не делает. Код читает его: `(new ReflectionMethod($class, $m))->getAttributes(Test::class)`. Так работают PHPUnit 10+, laravel-data, роутинг в Symfony.',
        },
        {
          id: 'pf-6', type: 'output', php: '8.4',
          q: 'Свой атрибут и Reflection. Что выведет?',
          code: `<?php
#[Attribute]
final class Label {
    public function __construct(public string $text) {}
}

final class Lead {
    #[Label('Телефон')]
    public string $phone = '';
}

$prop = new ReflectionProperty(Lead::class, 'phone');
echo $prop->getAttributes(Label::class)[0]->newInstance()->text;`,
          options: ['Телефон', 'phone', 'Label', 'пустая строка'],
          answer: 0,
          explain: '`getAttributes()` возвращает описания атрибутов, `newInstance()` создаёт объект Label с аргументами из `#[Label(...)]`.',
        },
        {
          id: 'pf-7', type: 'order',
          q: 'Собери: отфильтровать лиды со статусом new и вернуть их телефоны (простой PHP).',
          lines: [
            '$phones = array_values(',
            '    array_map(',
            '        fn (array $l) => $l[\'phone\'],',
            '        array_filter($leads, fn (array $l) => $l[\'status\'] === \'new\'),',
            '    ),',
            ');',
          ],
          explain: 'Читается изнутри наружу: filter → map → values (переиндексация). В Laravel то же пишут коллекцией: `collect($leads)->where(\'status\', \'new\')->pluck(\'phone\')->values()`.',
        },
      ],
    },
    {
      id: 'php-new',
      title: 'Новое в 8.3, 8.4 и 8.5',
      short: '8.3–8.5',
      intro: `
На работе PHP **8.4**, поэтому фичи 8.4 стоит знать и узнавать в коде; фичи **8.5** — для понимания (в рабочем коде их пока нет).

**8.3:** типизированные константы классов \`const string PREFIX = 'lead_';\`, атрибут \`#[\\Override]\` (ошибка, если родительского метода нет — ловит опечатки), \`json_validate()\`.

**8.4:**
- **Property hooks** — логика чтения и записи прямо у свойства: \`public string $email { set => strtolower($value); }\`.
- **Asymmetric visibility** — \`public private(set) int $count\`: читать могут все, писать только сам класс.
- \`new\` без скобок в цепочке: \`new Foo()->bar()\`.
- \`array_find\`, \`array_find_key\`, \`array_any\`, \`array_all\`.

**8.5:**
- **Pipe** \`|>\` — передаёт значение слева в callable справа: \`$s |> trim(...) |> strtoupper(...)\`.
- **clone with** — \`clone($obj, ['amount' => 100])\`, удобно для readonly-классов.
- \`array_first()\`, \`array_last()\`, атрибут \`#[\\NoDiscard]\`.`,
      links: [PHP_REL('8.3'), PHP_REL('8.4'), PHP_REL('8.5'), { title: 'php.watch: изменения по версиям', url: 'https://php.watch/versions' }],
      tasks: [
        {
          id: 'pn-1', type: 'output', php: '8.4',
          q: 'Property hooks (8.4). Что выведет?',
          code: `<?php
class User {
    public string $email {
        set(string $value) {
            $this->email = strtolower(trim($value));
        }
    }
}
$u = new User();
$u->email = '  Me@Mail.RU ';
echo $u->email;`,
          options: ['me@mail.ru', '  Me@Mail.RU ', 'Me@Mail.RU', 'Error'],
          answer: 0,
          explain: 'Хук `set` срабатывает при каждой записи. Раньше для этого нужен был private + сеттер.',
        },
        {
          id: 'pn-2', type: 'output', php: '8.4',
          q: 'Asymmetric visibility (8.4). Что выведет?',
          code: `<?php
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
echo $c->count;`,
          options: ['Error 2', '100', 'Error 100', '2'],
          answer: 0,
          explain: 'Читать `count` можно снаружи, а писать только изнутри класса. Замена связке «private-свойство + геттер».',
        },
        {
          id: 'pn-3', type: 'output', php: '8.4',
          q: '`array_find` (8.4). Что выведет?',
          code: `<?php
$leads = [
    ['id' => 1, 'status' => 'sent'],
    ['id' => 2, 'status' => 'new'],
    ['id' => 3, 'status' => 'new'],
];
$first = array_find($leads, fn (array $l) => $l['status'] === 'new');
echo $first['id'], ' ', var_export(array_any($leads, fn ($l) => $l['status'] === 'failed'), true);`,
          options: ['2 false', '3 false', '2 true', '1 false'],
          answer: 0,
          explain: '`array_find` возвращает первый подходящий элемент (id 2). `array_any` — есть ли хоть один подходящий (failed нет → false).',
        },
        {
          id: 'pn-4', type: 'output', php: '8.5',
          q: 'Pipe-оператор (8.5). Что выведет?',
          code: `<?php
$slug = '  Hello World  '
    |> trim(...)
    |> strtolower(...)
    |> (fn (string $s) => str_replace(' ', '-', $s));
echo $slug;`,
          options: ['hello-world', 'Hello-World', '  hello world  ', 'Parse error'],
          answer: 0,
          explain: 'Значение течёт слева направо через каждую функцию. Та же логика без pipe: `str_replace(\' \', \'-\', strtolower(trim($s)))` — читать надо изнутри наружу.',
        },
        {
          id: 'pn-5', type: 'output', php: '8.5',
          q: '`clone with` (8.5) для readonly-класса. Что выведет?',
          code: `<?php
final readonly class Money {
    public function __construct(public int $amount, public string $currency) {}

    public function withAmount(int $amount): static {
        return clone($this, ['amount' => $amount]);
    }
}
$a = new Money(100, 'RUB');
$b = $a->withAmount(250);
echo $a->amount, ' ', $b->amount, ' ', $b->currency;`,
          options: ['100 250 RUB', '250 250 RUB', 'Error: readonly', '100 100 RUB'],
          answer: 0,
          explain: 'Клон получает новое значение при клонировании, оригинал не меняется. Важно: `clone with` вызываем **внутри** класса. Снаружи readonly-свойство менять нельзя даже так — будет Error (readonly подразумевает `protected(set)`). Раньше «wither» писали руками: `return new self($amount, $this->currency)`.',
        },
        {
          id: 'pn-6', type: 'choice',
          q: 'Зачем `#[\\Override]` (8.3) над методом?',
          options: [
            'PHP проверит, что такой метод есть у родителя или интерфейса; опечатка в имени станет ошибкой',
            'Метод станет final',
            'Метод вызовется вместо родительского автоматически',
            'Это только документация, PHP его игнорирует',
          ],
          answer: 0,
          explain: 'Если переименовали метод в родителе, а в наследнике остался старый — без атрибута это тихий баг, с атрибутом Fatal error.',
        },
        {
          id: 'pn-7', type: 'card',
          task: 'Метод на только что созданном объекте.',
          before: `$data = (new LeadMapper())->map($row);`,
          after: `$data = new LeadMapper()->map($row);`,
          beforeVer: 'до 8.4', afterVer: '8.4',
          explain: 'В 8.4 скобки вокруг `new` больше не нужны.',
        },
        {
          id: 'pn-8', type: 'code', php: '8.4',
          q: 'Используя `array_all` (8.4), проверь, что у всех лидов телефон начинается с `+7`. Выведи `yes` или `no`.',
          starter: `<?php
$phones = ['+79001112233', '+79004445566', '89007778899'];

// array_all + str_starts_with
`,
          expect: 'no',
          mustContain: ['array_all'],
          solution: `echo array_all($phones, fn (string $p) => str_starts_with($p, '+7')) ? 'yes' : 'no';`,
          explain: '`array_all` вернёт false на третьем телефоне. `str_starts_with` появился в 8.0, раньше писали `strpos($p, \'+7\') === 0`.',
        },
      ],
    },
    {
      id: 'php-cards',
      title: 'Было → стало: карточки',
      short: 'Карточки',
      intro: `Карточки из плана недели 1. Сначала вспомни **обе** версии кода (можно проговорить про себя), потом открой и честно отметь: «Не знал», «Примерно» или «Уверенно». Карточки с «Не знал» вернутся в повтор уже сегодня, «Уверенно» — через несколько дней.`,
      links: [{ title: 'php.watch: изменения по версиям', url: 'https://php.watch/versions' }, { title: '3v4l.org: запуск на всех версиях', url: 'https://3v4l.org/' }],
      tasks: [
        { id: 'pc-1', type: 'card', task: 'Фильтр массива с внешней переменной `$min`.', before: `array_filter($sums, function ($s) use ($min) {\n    return $s >= $min;\n});`, after: `array_filter($sums, fn ($s) => $s >= $min);`, beforeVer: 'до 7.4', afterVer: '7.4' },
        { id: 'pc-2', type: 'card', task: 'Статус → текст: `switch` против `match`. Что будет с неизвестным статусом?', before: `switch ($status) {\n    case 'new': $t = 'Новая'; break;\n    case 'sent': $t = 'Отправлена'; break;\n    default: $t = '?';\n}`, after: `$t = match ($status) {\n    'new' => 'Новая',\n    'sent' => 'Отправлена',\n}; // неизвестный → UnhandledMatchError`, beforeVer: 'до 8.0', afterVer: '8.0' },
        { id: 'pc-3', type: 'card', task: 'Бросить исключение, если значения нет.', before: `$user = $repo->find($id);\nif ($user === null) {\n    throw new NotFound();\n}`, after: `$user = $repo->find($id) ?? throw new NotFound();`, beforeVer: 'до 8.0', afterVer: '8.0' },
        { id: 'pc-4', type: 'card', task: 'Статус константами класса → backed enum с методом `label()`.', before: `final class Status {\n    public const NEW = 'new';\n    public const SENT = 'sent';\n}\n// функция принимает string $status — любую строку`, after: `enum Status: string {\n    case New = 'new';\n    case Sent = 'sent';\n    public function label(): string { /* match */ }\n}\n// функция принимает Status $status — только допустимые`, beforeVer: 'до 8.1', afterVer: '8.1' },
        { id: 'pc-5', type: 'card', task: '`Money`: private-свойства с геттерами → публичные неизменяемые свойства.', before: `final class Money {\n    private int $amount;\n    public function __construct(int $amount) { $this->amount = $amount; }\n    public function getAmount(): int { return $this->amount; }\n}`, after: `final class Money {\n    public function __construct(\n        public readonly int $amount,\n    ) {}\n}`, beforeVer: 'до 8.1', afterVer: '8.1' },
        { id: 'pc-6', type: 'card', task: 'Зависимость по умолчанию в конструкторе.', before: `public function __construct(?Logger $log = null) {\n    $this->log = $log ?? new NullLogger();\n}`, after: `public function __construct(\n    private Logger $log = new NullLogger(),\n) {}`, beforeVer: 'до 8.1', afterVer: '8.1' },
        { id: 'pc-7', type: 'card', task: 'Сеттер с валидацией → хук свойства.', before: `private string $phone;\npublic function setPhone(string $p): void {\n    $this->phone = preg_replace('/\\D/', '', $p);\n}\npublic function getPhone(): string { return $this->phone; }`, after: `public string $phone {\n    set => preg_replace('/\\D/', '', $value);\n}`, beforeVer: 'до 8.4', afterVer: '8.4' },
        { id: 'pc-8', type: 'card', task: 'Свойство: читать всем, писать только классу.', before: `private int $attempts = 0;\npublic function getAttempts(): int {\n    return $this->attempts;\n}`, after: `public private(set) int $attempts = 0;`, beforeVer: 'до 8.4', afterVer: '8.4' },
        { id: 'pc-9', type: 'card', task: 'Первый элемент массива, подходящий под условие.', before: `$found = null;\nforeach ($leads as $l) {\n    if ($l['status'] === 'new') { $found = $l; break; }\n}`, after: `$found = array_find($leads, fn ($l) => $l['status'] === 'new');`, beforeVer: 'до 8.4', afterVer: '8.4' },
        { id: 'pc-10', type: 'card', task: '«Wither» для readonly-класса.', before: `public function withAmount(int $amount): static {\n    return new static($amount, $this->currency);\n}`, after: `public function withAmount(int $amount): static {\n    return clone($this, ['amount' => $amount]);\n}`, beforeVer: 'до 8.5', afterVer: '8.5' },
        { id: 'pc-11', type: 'card', task: 'Цепочка функций над строкой.', before: `$slug = str_replace(' ', '-', strtolower(trim($title)));`, after: `$slug = $title\n    |> trim(...)\n    |> strtolower(...)\n    |> (fn ($s) => str_replace(' ', '-', $s));`, beforeVer: 'до 8.5', afterVer: '8.5' },
        { id: 'pc-12', type: 'card', task: 'Первый и последний элемент массива без сдвига указателя.', before: `$first = reset($arr);   // двигает внутренний указатель\n$last = end($arr);`, after: `$first = array_first($arr);\n$last = array_last($arr);`, beforeVer: 'до 8.5', afterVer: '8.5' },
      ],
    },
  ],
};
