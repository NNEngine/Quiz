

// --- Configuration: 20 Hardcoded Questions ---
const questions = [
    { question: "What is the primary function of the Global Interpreter Lock (GIL) in CPython?", options: ["To prevent race conditions on shared memory by ensuring only one thread executes Python bytecode at a time.", "To manage garbage collection across all running threads efficiently.", "To lock external libraries (C/C++) during execution for security.", "To ensure thread-safe I/O operations by blocking network access."], correct: 0 },
    { question: "Which of the following Python data types is considered 'mutable'?", options: ["Tuple", "String", "List", "Integer"], correct: 2 },
    { question: "What is a 'decorator' in Python primarily used for?", options: ["To define abstract base classes.", "To dynamically modify or enhance the functionality of a function or method.", "To create singletons in an object-oriented design.", "To set metadata on a class variable."], correct: 1 },
    { question: "Which module is commonly used for asynchronous programming in modern Python?", options: ["threading", "multiprocessing", "asyncio", "concurrent"], correct: 2 },
    { question: "What does Python's Garbage Collector primarily use to determine if an object can be deleted?", options: ["Object Size", "Reference Counting", "Stack Depth", "Execution Time"], correct: 1 },
    { question: "What is the purpose of the '__slots__' attribute in a Python class?", options: ["To define special methods like __init__.", "To list the valid class methods.", "To save memory by preventing the creation of instance dictionaries (__dict__).", "To enable static typing for all instance variables."], correct: 2 },
    { question: "What is a 'Generator' in Python?", options: ["A function that returns a list of values.", "An object that creates iterable results using the `yield` keyword.", "A built-in class for generating random numbers.", "A method used to generate boilerplate code."], correct: 1 },
    { question: "In Python, what is 'duck typing'?", options: ["A system where type checks are performed at compile time.", "A programming style that relies on the object's methods and properties, rather than its explicit class inheritance.", "The practice of naming variables after birds.", "A strict type checking mechanism used in enterprise applications."], correct: 1 },
    { question: "Which statement best describes the difference between `==` and `is` in Python?", options: ["`==` compares identity (memory address); `is` compares value.", "`==` compares value; `is` compares identity (memory address).", "They are functionally identical in all scenarios.", "`is` is only used for comparing integers, while `==` is for all other types."], correct: 1 },
    { question: "What is a 'Metaclass' in Python?", options: ["The superclass of all built-in types.", "A class whose instances are classes.", "A decorative class used for logging.", "A class that defines abstract methods."], correct: 1 },
    { question: "In Python, what is the significance of the `__call__` method?", options: ["It is called when an object is destroyed.", "It makes an instance of a class callable like a function.", "It is used for multi-threading operations.", "It defines how an object is represented as a string."], correct: 1 },
    { question: "What does the keyword `yield from` primarily do in a generator?", options: ["It immediately exits the generator.", "It delegates to a subgenerator or iterable.", "It forces the generator to reset its state.", "It imports a function from another module."], correct: 1 },
    { question: "Which method is responsible for object instantiation (creating the blank instance before `__init__`)?", options: ["__init__", "__new__", "__create__", "__build__"], correct: 1 },
    { question: "What is a closure in Python?", options: ["A function that is defined inside another function and remembers the state of its enclosing scope.", "A way to close a file handle securely.", "A type of lock used in multithreading.", "A function that must be called immediately after definition."], correct: 0 },
    { question: "What is PEP 8 primarily concerned with?", options: ["The process for proposing new Python features.", "Python's official style guide.", "Defining the Python 3 language specification.", "Managing package dependencies."], correct: 1 },
    { question: "The concept of Method Resolution Order (MRO) is most critical when dealing with...", options: ["Single inheritance.", "Dynamic method calls.", "Multiple inheritance.", "Abstract classes."], correct: 2 },
    { question: "Which of these is NOT a scope in Python's LEGB rule?", options: ["Local", "Global", "Enclosing", "Universal"], correct: 3 },
    { question: "What is the primary benefit of using Type Hinting (PEP 484)?", options: ["It forces Python to compile code faster.", "It enables static analysis tools and improves code readability.", "It replaces the need for docstrings in functions.", "It makes all Python variables strictly typed like Java."], correct: 1 },
    { question: "In the context of AsyncIO, what is an 'awaitable' object?", options: ["Any object that is a list.", "An object that can be used in an `await` expression, such as coroutines or tasks.", "A module that is currently loading.", "A deprecated class feature."], correct: 1 },
    { question: "What is a 'Descriptor' in Python?", options: ["A protocol that allows objects to customize attribute access (get, set, delete).", "A function used solely for documenting code.", "A data type representing file system paths.", "A special type of function used for debugging."], correct: 0 },
    { question: "Which built-in function returns the memory address of an object?", options: ["id()", "loc()", "addr()", "mem()"], correct: 0 },
    { question: "What is the time complexity of `list.append()` in Python?", options: ["O(n)", "O(1) amortized", "O(log n)", "O(n log n)"], correct: 1 },
    { question: "Which method is invoked when using `len(obj)`?", options: ["__size__", "__length__", "__len__", "__count__"], correct: 2 },
    { question: "What does `import this` output?", options: ["Python bytecode", "The Zen of Python", "Interpreter info", "Compilation options"], correct: 1 },
    { question: "Which module provides support for decimal floating-point arithmetic?", options: ["fractions", "math", "decimal", "numbers"], correct: 2 },
    { question: "Which attribute holds the dictionary of a module?", options: ["__data__", "__vars__", "__contents__", "__dict__"], correct: 3 },
    { question: "What does `globals()` return?", options: ["Local scope variables", "Global symbol table", "All imported modules", "All builtins"], correct: 1 },
    { question: "Which of the following is NOT a built-in data structure?", options: ["list", "set", "stack", "dict"], correct: 2 },
    { question: "What is the Python interpreter’s internal type for functions?", options: ["function", "callable", "builtin function", "method"], correct: 0 },
    { question: "What is the main purpose of `sys.getsizeof()`?", options: ["Return recursive object size", "Return only referenced variable count", "Return shallow memory size", "Return CPU time consumed"], correct: 2 },
    { question: "Which protocol allows an object to be used in loops?", options: ["Iterable protocol", "Context manager protocol", "Descriptor protocol", "Coroutine protocol"], correct: 0 },
    { question: "Which module provides thread synchronization primitives like Lock?", options: ["concurrency", "os", "synchron", "threading"], correct: 3 },
    { question: "What will `bool([])` evaluate to?", options: ["True", "False", "Error", "None"], correct: 1 },
    { question: "Which function creates an iterator that filters elements based on a function?", options: ["filter()", "select()", "match()", "reduce()"], correct: 0 },
    { question: "What is produced by `map()` in Python 3?", options: ["A list", "A set", "A map object (iterator)", "A dictionary"], correct: 2 },
    { question: "What is the output type of `range()` in Python 3?", options: ["list", "range object", "tuple", "iterator"], correct: 1 },
    { question: "Which Python decorator is used to create classes that automatically generate init and repr?", options: ["@class", "@auto", "@dataclass", "@meta"], correct: 2 },
    { question: "What does `*args` represent?", options: ["Keyword arguments", "Variable-length positional arguments", "Static arguments", "Typed arguments"], correct: 1 },
    { question: "What does `**kwargs` represent?", options: ["Fixed arguments", "Variable keyword arguments", "Type-annotated variables", "Method overloading parameters"], correct: 1 },
    { question: "Which of these is a valid way to create a lambda?", options: ["lambda x: x+1", "def lambda x: x+1", "lambda: x -> x+1", "lambda x -> x+1"], correct: 0 },
    { question: "Which operator invokes `__contains__`?", options: ["==", "in", "<-", "::"], correct: 1 },
    { question: "What is the output of `[1,2,3] * 2`?", options: ["Error", "[1,2,3,1,2,3]", "[2,4,6]", "None"], correct: 1 },
    { question: "Which file contains Python’s default encodings?", options: ["site.py", "codecs.py", "encodings.py", "default.py"], correct: 2 },
    { question: "Which module handles environment variables?", options: ["env", "os", "sys", "config"], correct: 1 },
    { question: "Which keyword ends a loop but executes final block?", options: ["exit", "return", "break", "break does not execute final block"], correct: 3 },
    { question: "What does the `pass` statement do?", options: ["Skips execution", "Ends loop", "Throws an exception", "Defines an empty block"], correct: 3 },
    { question: "Which operator does `__floordiv__` implement?", options: ["/", "//", "%", "**"], correct: 1 },
    { question: "Which operator does `__pow__` implement?", options: ["%", "**", "//", "&"], correct: 1 },
    { question: "Which module helps create temporary files and directories?", options: ["tempfile", "files", "storage", "cache"], correct: 0 },
    { question: "Which statement about Python slicing is true?", options: ["It copies by reference", "It creates a new list", "It returns iterators", "It is O(1)"], correct: 1 },
    { question: "Which structure is used to implement Python's dictionaries internally?", options: ["AVL Tree", "Hash table", "Binary tree", "Linked list"], correct: 1 },
    { question: "Which keyword is used to define an anonymous block?", options: ["anon", "lambda", "block", "yield"], correct: 1 },
    { question: "Which version introduced f-strings?", options: ["2.7", "3.4", "3.5", "3.6"], correct: 3 },
    { question: "What does `@staticmethod` do?", options: ["Creates a static variable", "Defines a method not needing self", "Makes class immutable", "Disables inheritance"], correct: 1 },
    { question: "What does `@classmethod` do?", options: ["Defines instance method", "Defines method receiving class as first arg", "Makes method private", "Optimizes execution"], correct: 1 },
    { question: "Which one is not a falsey value?", options: ["0", "None", "[]", "[0]"], correct: 3 },
    { question: "What does `open(..., 'b')` do?", options: ["Opens in binary mode", "Opens in buffered mode", "Breaks encoding", "Disables writing"], correct: 0 },
    { question: "Which method copies both object and nested objects?", options: ["copy.copy", "copy.clone", "copy.deepcopy", "clone.deepcopy"], correct: 2 },
    { question: "Which keyword catches all exceptions?", options: ["except:", "catch", "handle", "error"], correct: 0 },
    { question: "Which module provides hashing algorithms?", options: ["hashlib", "crypto", "digest", "hashing"], correct: 0 },
    { question: "What does `assert` do?", options: ["Adds debug checkpoints", "Raises AssertionError if condition false", "Checks types", "Optimizes code"], correct: 1 },
    { question: "Which function converts string to list of characters?", options: ["chars()", "split()", "list()", "strlist()"], correct: 2 },
    { question: "Which module works with CSV files?", options: ["csv", "files", "table", "reader"], correct: 0 },
    { question: "Which function returns the largest element?", options: ["max()", "largest()", "biggest()", "upper()"], correct: 0 },
    { question: "Which module supports date and time?", options: ["calendar", "timer", "datetime", "clock"], correct: 2 },
    { question: "What does `dir()` return?", options: ["Function docstring", "List of attributes", "List of modules", "List of imports"], correct: 1 },
    { question: "Which keyword creates a generator?", options: ["gen", "yield", "async", "lambda"], correct: 1 },
    { question: "Which module handles file path manipulation?", options: ["files", "os.path", "pathdir", "routes"], correct: 1 },
    { question: "Which data structure has O(1) average lookup time?", options: ["list", "set", "tuple", "str"], correct: 1 },
    { question: "What is the default encoding in Python 3?", options: ["UTF-8", "ASCII", "Latin-1", "Windows-1252"], correct: 0 },
    { question: "Which operator checks identity?", options: ["==", "is", "!=", "~="], correct: 1 },
    { question: "Which operator checks inequality?", options: ["<>", "!=", "><", "!"], correct: 1 },
    { question: "`enumerate()` returns:", options: ["List", "Iterator", "Dictionary", "Tuple"], correct: 1 },
    { question: "Which module compresses data using gzip?", options: ["zip", "compress", "gzip", "archive"], correct: 2 },
    { question: "What does `*` do in unpacking?", options: ["Multiply", "Repeat", "Expand iterables", "Create reference"], correct: 2 },
    { question: "Which module runs Python code dynamically?", options: ["eval", "exec", "runtime", "execmod"], correct: 1 },
    { question: "Which type is immutable?", options: ["list", "dict", "set", "tuple"], correct: 3 },
    { question: "Which type is ordered?", options: ["set", "dict (Python 3.7+)", "frozenset", "None"], correct: 1 },
    { question: "Which of the following is not a loop?", options: ["for", "foreach", "while", "comprehension"], correct: 1 },
    { question: "Which operator is used for exponentiation?", options: ["^", "**", "@@", "$"], correct: 1 },
    { question: "Which function sorts iterables?", options: ["order()", "sort()", "sorted()", "arrange()"], correct: 2 },
    { question: "What will `print(type(type))` output?", options: ["type", "class", "metaclass", "object"], correct: 2 },
    { question: "Which module implements LRU caching?", options: ["functools", "cachelib", "syscache", "memo"], correct: 0 },
    { question: "`locals()` returns:", options: ["Global vars", "Local vars", "Imported modules", "Static vars"], correct: 1 },
    { question: "What does `zip()` return?", options: ["List", "Tuple", "Iterator", "Dict"], correct: 2 },
    { question: "Which module provides regular expressions?", options: ["regex", "re", "match", "pattern"], correct: 1 },
    { question: "Which of the following is a frozen (immutable) set?", options: ["set()", "tuple()", "frozenset()", "fixedset()"], correct: 2 },
    { question: "Which function retrieves a Unicode code point?", options: ["ord()", "char()", "code()", "uni()"], correct: 0 },
    { question: "Which function converts code point to character?", options: ["ord()", "chr()", "text()", "char()"], correct: 1 },
    { question: "Which module handles binary serialization?", options: ["marshal", "pickle", "binary", "pack"], correct: 1 },
    { question: "Which error occurs on undefined variable?", options: ["NameError", "ValueError", "TypeError", "KeyError"], correct: 0 },
    { question: "Which keyword restarts the loop?", options: ["next", "retry", "continue", "restart"], correct: 2 },
    { question: "Which keyword exits the function?", options: ["quit", "stop", "exit", "return"], correct: 3 },
    { question: "Which method checks object equality?", options: ["__eq__", "__same__", "__cmp__", "__check__"], correct: 0 },
    { question: "Which method enables iteration?", options: ["__loop__", "__iter__", "__next__", "__sequence__"], correct: 1 },
    { question: "What does `__next__` do?", options: ["Start iteration", "Raise StopIteration at end", "Return next item", "Create generator"], correct: 2 },
    { question: "Which module implements abstract base classes?", options: ["abc", "abstract", "interfaces", "core"], correct: 0 },
    { question: "Which protocol does `next()` use?", options: ["Callable", "Iterator", "Iterable", "Generator"], correct: 1 },
    { question: "What does `isinstance(obj, cls)` check?", options: ["Identity", "Class membership", "Memory address", "Reference count"], correct: 1 },
    { question: "Which operator invokes `__getitem__`?", options: ["()", "[]", "<>", "@"], correct: 1 },
    { question: "Which module finds OS information?", options: ["sys", "platform", "device", "version"], correct: 1 },
    { question: "Which function returns reversed iterator?", options: ["invert()", "reverse()", "reversed()", "back()"], correct: 2 },
    { question: "Which module gives random numbers?", options: ["numbers", "rand", "random", "math"], correct: 2 },
    { question: "What does `is` compare?", options: ["Type", "Memory identity", "Value", "Hash"], correct: 1 },
    { question: "Which module provides process-based parallelism?", options: ["multiprocessing", "threading", "asyncio", "concurrency"], correct: 0 },
    { question: "Which of the following triggers `__del__`?", options: ["Object creation", "Memory allocation", "Object destruction", "Garbage collection only sometimes"], correct: 3 },
    { question: "Which module handles gzip compression?", options: ["gzip", "zlib", "zipfile", "tar"], correct: 0 },
    { question: "Which type is best for constant-time membership?", options: ["list", "tuple", "set", "string"], correct: 2 },
    { question: "Which function loads JSON?", options: ["json.parse()", "json.loads()", "json.load()", "json.read()"], correct: 1 },
    { question: "Which function writes JSON to file?", options: ["json.dump()", "json.write()", "json.save()", "json.store()"], correct: 0 },
    { question: "Which module handles command-line arguments?", options: ["cmd", "flags", "argparse", "parser"], correct: 2 },
    { question: "Which function returns absolute value?", options: ["abs()", "absolute()", "fabs()", "mag()"], correct: 0 },
    { question: "Which module supports high-precision fractions?", options: ["rational", "fractions", "decimal", "math"], correct: 1 },
    { question: "Which Python structure guarantees ordering (3.7+)?", options: ["set", "dict", "list", "frozenset"], correct: 1 },
    { question: "Which keyword is used for multiple inheritance?", options: ["extends", "inherits", "class A(B,C)", "multi"], correct: 2 },
    { question: "What does `super()` return?", options: ["Superclass object", "Parent type", "Callable proxy to base class", "Instance reference"], correct: 2 },
    { question: "Which keyword defines asynchronous functions?", options: ["async", "await", "future", "promise"], correct: 0 },
    { question: "Which keyword suspends async execution?", options: ["await", "pause", "yield", "sleep"], correct: 0 },
    { question: "What type does `input()` return?", options: ["string", "int", "bytes", "unicode"], correct: 0 },
    { question: "Which module supports parallel futures?", options: ["thread", "futures", "concurrent.futures", "parallel"], correct: 2 },
    { question: "Which module implements heaps?", options: ["heap", "heapq", "binaryheap", "tree"], correct: 1 },
    { question: "What is the time complexity of `heapq.heappush()`?", options: ["O(1)", "O(log n)", "O(n)", "O(n log n)"], correct: 1 },
    { question: "Which module parses HTML?", options: ["htmlparser", "bs4", "html", "html.parser"], correct: 3 },
    { question: "Which datatype does `collections.Counter` subclass?", options: ["dict", "set", "list", "tuple"], correct: 0 },
    { question: "Which module provides deque?", options: ["collections", "queue", "threading", "array"], correct: 0 },
    { question: "Which statement stops iteration?", options: ["continue", "stop", "exit", "break"], correct: 3 },
    { question: "Which loop has an optional else block?", options: ["for", "while", "both", "neither"], correct: 2 },
    { question: "Which function compiles Python code?", options: ["compile()", "exec()", "eval()", "run()"], correct: 0 },
    { question: "Which function runs dynamic code from string?", options: ["exec()", "eval()", "run()", "execute()"], correct: 1 },
    { question: "Which module implements LZMA compression?", options: ["lzma", "gzip", "zipfile", "bz2"], correct: 0 },
    { question: "Which structure does Python use for recursion tracking?", options: ["Stack", "Heap", "Registry", "Frame"], correct: 3 },
    { question: "Which exception is raised on division by zero?", options: ["ValueError", "ZeroDivisionError", "MathError", "StopIteration"], correct: 1 },
    { question: "Which module measures execution time?", options: ["clock", "timeout", "timeit", "timer"], correct: 2 },
    { question: "Which module works with URLs?", options: ["url", "urllib", "web", "http"], correct: 1 },
    { question: "Which operator overloads `__matmul__`?", options: ["@", "^", "**", "//"], correct: 0 },
    { question: "Which type is returned by slicing a string?", options: ["list", "str", "tuple", "bytes"], correct: 1 },
    { question: "Which method makes a deep clone?", options: ["copy()", "clone()", "deepcopy()", "duplicate()"], correct: 2 },
    { question: "Which module implements double-ended queue?", options: ["queue", "collections", "buffer", "pipes"], correct: 1 },
    { question: "What type is returned by `open('file','rb')`?", options: ["text file", "binary file", "buffer file", "string"], correct: 1 },
    { question: "Which class is base for all exceptions?", options: ["SystemError", "Exception", "BaseException", "Error"], correct: 2 },
    { question: "Which function sorts list in-place?", options: ["sort()", "sorted()", "order()", "arrange()"], correct: 0 },
    { question: "Which type of inheritance does Python support?", options: ["Single", "Multiple", "Multilevel", "All of the above"], correct: 3 },
    { question: "Which operator initializes decorators?", options: ["@", "#", "$", "&"], correct: 0 },
    { question: "Which module handles IP addresses?", options: ["ip", "netaddr", "ipaddress", "socket"], correct: 2 },
    { question: "Which Python numeric type supports fixed precision?", options: ["fraction", "decimal", "float", "double"], correct: 1 },
    { question: "Which method is called when attribute is missing?", options: ["__missing__", "__notfound__", "__getattr__", "__attr__"], correct: 2 },
    { question: "Which method intercepts access to all attributes?", options: ["__getattr__", "__getattribute__", "__lookup__", "__find__"], correct: 1 },
    { question: "What is a future in asyncio?", options: ["Thread", "Task placeholder", "Promise-like object", "Next event"], correct: 2 },
    { question: "Which method schedules a coroutine?", options: ["async", "await", "create_task()", "schedule()"], correct: 2 },
    { question: "Which type of objects can be awaited?", options: ["coroutines", "generators", "classes", "tuples"], correct: 0 },
    { question: "Which module provides event loop for asyncio?", options: ["event", "async", "asyncio", "loop"], correct: 2 },
    { question: "Which module helps to serialize Python objects?", options: ["serial", "pickle", "objectify", "store"], correct: 1 },
    { question: "What does `gc.collect()` do?", options: ["Runs garbage collector", "Deletes all objects", "Compacts memory", "Removes circular references only"], correct: 0 },
    { question: "Which module helps inspect stack frames?", options: ["inspect", "frame", "sys", "debug"], correct: 0 },
    { question: "What does `functools.partial` do?", options: ["Creates a new function with fixed arguments", "Caches function results", "Parallelizes function", "Optimizes function"], correct: 0 },
    { question: "Which module helps manipulate bytecode?", options: ["opcode", "byte", "dis", "compile"], correct: 2 },
    { question: "Which module provides a named tuple?", options: ["collections", "tuplelib", "named", "struct"], correct: 0 },
    { question: "Which module handles asynchronous generators?", options: ["asyncio", "agen", "agenio", "none"], correct: 0 },
    { question: "Which module is used for hashing passwords securely?", options: ["password", "crypto", "hashlib + bcrypt/scrypt", "random"], correct: 2 },
    { question: "Which Python version removed `print` statement and made it a function?", options: ["2.5", "2.6", "2.7", "3.0"], correct: 3 },
    { question: "Which loop construct supports else?", options: ["for", "while", "both", "neither"], correct: 2 },
    { question: "Which function retrieves class of object?", options: ["typeof()", "class()", "type()", "getclass()"], correct: 2 },
    { question: "Which module handles multiprocessing queues?", options: ["threading", "multiprocessing", "concurrent", "queue"], correct: 1 },
    { question: "Which module loads environment variables from `.env` file?", options: ["dotenv", "os", "config", "env"], correct: 0 },
    { question: "Which type is used for Python enums?", options: ["enum.Enum", "enum.Type", "enumeration", "types.Enum"], correct: 0 },
    { question: "Which operator invokes `__call__`?", options: ["[]", "()", "@", "{}"], correct: 1 },
    { question: "What is the base class for user-defined classes?", options: ["base", "object", "class", "meta"], correct: 1 },
    { question: "Which Python type uses reference counting?", options: ["CPython", "PyPy", "Jython", "IronPython"], correct: 0 },
    { question: "Which function returns hex representation?", options: ["hex()", "tohex()", "hexstr()", "encode()"], correct: 0 },
    { question: "Which method reverses list in-place?", options: ["reverse()", "reversed()", "invert()", "flip()"], correct: 0 },
    { question: "Which error type is raised on invalid index?", options: ["KeyError", "IndexError", "TypeError", "LookupError"], correct: 1 },
    { question: "Which module loads TOML files?", options: ["toml", "reader", "parser", "json"], correct: 0 },
    { question: "Which operator invokes `__add__`?", options: ["+", "-", "*", "/"], correct: 0 },
    { question: "What does the walrus operator `:=` do?", options: ["Comparison", "Assignment expression", "Type casting", "Lambda binding"], correct: 1 },
    { question: "Which Python version introduced the walrus operator?", options: ["3.6", "3.7", "3.8", "3.9"], correct: 2 },
    { question: "Which module handles signals?", options: ["sys", "signal", "os", "events"], correct: 1 },
    { question: "Which module interacts with low-level OS?", options: ["platform", "os", "sys", "fs"], correct: 1 },
    { question: "Which module handles HTTP?", options: ["http", "requests", "urllib.http", "web"], correct: 0 },
    { question: "What does `staticmethod` not have access to?", options: ["parameters", "class", "instance", "both instance and class"], correct: 3 },
    { question: "Which type of exception inherits directly from BaseException?", options: ["MemoryError", "KeyboardInterrupt", "IOError", "ValueError"], correct: 1 },
    { question: "Which method is used to hash custom objects?", options: ["__id__", "__key__", "__code__", "__hash__"], correct: 3 },
    { question: "Which method handles attribute assignment?", options: ["__setattr__", "__set__", "__assign__", "__attr__"], correct: 0 },
    { question: "Which module provides infinite iterators?", options: ["random", "sequence", "itertools", "collections"], correct: 2 },
    { question: "Which module implements cryptographic-safe random?", options: ["random", "secrets", "crypto", "hashlib"], correct: 1 }

];

let currentQuestionIndex = 0;
let questionCount = 0;
let score = 0;
let streak = 0;
let isAnswering = false;

// --- Timer Variables ---
const timerDuration = 15; // seconds
let timerInterval = null;
let timerStartTime = 0;

// --- DOM Elements ---
const startScreen = document.getElementById('start-screen');
const quizContainer = document.getElementById('quiz-container');
const endScreen = document.getElementById('end-screen');
const header = document.getElementById('header');

const questionNode = document.getElementById('question-node');
const questionText = document.getElementById('question-text');
const optionsGrid = document.getElementById('options-grid');
const countDisplay = document.getElementById('question-count');
const streakDisplay = document.getElementById('streak-count');
const timerBar = document.getElementById('timer-bar');
const svgElement = document.getElementById('connection-svg');
const visualizer = document.getElementById('tree-visualizer');

// Linear positions for left-to-right tree structure (Top-down on the right side)
const linearPositions = [
    { top: '15%', right: '5%', transform: 'translateY(-50%)' }, // 0: Top
    { top: '38%', right: '5%', transform: 'translateY(-50%)' }, // 1: Upper Middle
    { top: '62%', right: '5%', transform: 'translateY(-50%)' }, // 2: Lower Middle
    { top: '85%', right: '5%', transform: 'translateY(-50%)' }  // 3: Bottom
];

// --- Core Logic ---

function startTimer() {
    if (timerInterval) {
        clearInterval(timerInterval);
    }

    timerStartTime = Date.now();
    timerBar.style.backgroundColor = '#6366f1';
    timerBar.style.width = '100%';
    timerBar.style.transition = `width ${timerDuration}s linear`;

    setTimeout(() => {
        timerBar.style.width = '0%';
    }, 50);

    timerInterval = setInterval(() => {
        const elapsedTime = (Date.now() - timerStartTime) / 1000;
        let timeRemaining = timerDuration - elapsedTime;

        if (timeRemaining <= 10 && timeRemaining > 0) {
            timerBar.style.backgroundColor = '#f59e0b';
        } else if (timeRemaining <= 5 && timeRemaining > 0) {
            timerBar.style.backgroundColor = '#ef4444';
        }

        if (timeRemaining <= 0) {
            clearInterval(timerInterval);
            const dummyBtn = optionsGrid.children[0];
            if (dummyBtn) {
                 // Pass a -1 index to indicate timeout
                 checkAnswer(-1, dummyBtn);
            } else {
                loadNextQuestion();
            }
        }
    }, 100);
}

function startQuiz() {
    startScreen.classList.add('hidden');
    endScreen.classList.add('hidden');
    header.classList.remove('hidden');

    questions.sort(() => Math.random() - 0.5);
    currentQuestionIndex = 0;
    questionCount = 0;
    score = 0;
    streak = 0;
    updateStats();

    // Set initial dimensions for SVG
    const rect = visualizer.getBoundingClientRect();
    svgElement.setAttribute('width', rect.width);
    svgElement.setAttribute('height', rect.height);

    loadNextQuestion();
}

/**
 * Draws the connecting SVG paths (curved Bézier lines) between the center question node and the option nodes.
 */
function drawConnections() {
    svgElement.innerHTML = ''; // Clear previous paths
    const visualizerRect = visualizer.getBoundingClientRect();

    // 1. Calculate Question Node Connector Point (Right-Center Edge)
    const qRect = questionNode.getBoundingClientRect();
    // QX: Right edge of the question node, relative to visualizer left
    const qX = (qRect.left + qRect.width) - visualizerRect.left;
    // QY: Vertical center of the question node, relative to visualizer top
    const qY = (qRect.top + qRect.height / 2) - visualizerRect.top;

    // 2. Iterate through option nodes and draw CURVED paths
    Array.from(optionsGrid.children).forEach((optionNode, index) => {
        const oRect = optionNode.getBoundingClientRect();
        // OX: Left edge of the option node, relative to visualizer left
        const oX = oRect.left - visualizerRect.left;
        // OY: Vertical center of the option node, relative to visualizer top
        const oY = (oRect.top + oRect.height / 2) - visualizerRect.top;

        // --- Cubic Bézier Curve Control Points ---
        // We use two control points (CP1, CP2) to create a smooth, curved branch.
        // CP1: Pulls the curve horizontally out from the question node (Q)
        const cp1X = qX + 100; // Extend horizontally a good distance
        const cp1Y = qY;       // Keep the vertical position same as Q

        // CP2: Pulls the curve horizontally into the option node (O)
        const cp2X = oX - 100; // Pull back horizontally from the option node
        const cp2Y = oY;       // Keep the vertical position same as O

        // The D attribute defines the path:
        // M (Move to) QX, QY.
        // C (Cubic Bézier Curve) using CP1, CP2, ending at OX, OY.
        const pathData = `M ${qX},${qY} C ${cp1X},${cp1Y} ${cp2X},${cp2Y} ${oX},${oY}`;

        // Create SVG Path Element
        const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
        path.setAttribute('d', pathData);
        path.setAttribute('id', `branch-${index}`);
        path.setAttribute('class', 'branch-line opacity-0');

        svgElement.appendChild(path);

        // Animate path fade/draw after the nodes are in place
        setTimeout(() => {
            path.style.transition = 'stroke 0.5s ease-in-out, opacity 0.5s ease-in-out, stroke-width 0.5s ease';
            path.classList.remove('opacity-0');
        }, 800 + index * 100);
    });
}


function loadNextQuestion() {
    if (currentQuestionIndex >= questions.length) {
        questions.sort(() => Math.random() - 0.5);
        currentQuestionIndex = 0;
    }

    const currentQuestion = questions[currentQuestionIndex];
    questionCount++;
    updateStats();

    quizContainer.classList.remove('hidden');
    optionsGrid.innerHTML = '';
    svgElement.innerHTML = ''; // Clear SVG branches
    isAnswering = true;

    // Reset Question Node style
    questionNode.style.opacity = 0;
    // Updated initial transform to fit new left-rooted position
    questionNode.style.transform = 'translateY(-50%) scale(0.5)';
    questionNode.style.background = 'linear-gradient(135deg, #4f46e5 0%, #a78bfa 100%)';

    questionText.innerText = currentQuestion.question;

    // --- ANIMATION STEP 1: Question Node (Center) APPEARS ---
    setTimeout(() => {
        questionNode.style.opacity = 1;
        questionNode.style.transform = 'translateY(-50%) scale(1)';
    }, 100);

    // Array to hold the option nodes for placement later
    const optionNodes = [];

    // --- ANIMATION STEP 2: Option Nodes (Containers) APPEAR SEQUENTIALLY (Empty) ---
    currentQuestion.options.forEach((opt, index) => {
        const btn = document.createElement('button');
        btn.className = `option-node absolute text-slate-200 hover:text-white`;

        // Apply linear position
        Object.assign(btn.style, linearPositions[index]);

        // Content (Text is wrapped in span which is initially hidden by CSS)
        btn.innerHTML = `<span class="option-text">${opt}</span>`;

        btn.onclick = () => checkAnswer(index, btn);
        optionsGrid.appendChild(btn);
        optionNodes.push(btn);

        // Sequential fade/scale in of the CONTAINER node
        setTimeout(() => {
            btn.style.opacity = 1;
            btn.style.transform = 'translateY(-50%) scale(1)';
        }, 400 + index * 150);
    });

    // --- ANIMATION STEP 3: Draw Connections (after nodes are placed) ---
    setTimeout(drawConnections, 700);

    // --- ANIMATION STEP 4: Reveal Text (Answers) ---
    // After branches are drawn (~700ms + drawing time), reveal the text
    setTimeout(() => {
        Array.from(optionsGrid.querySelectorAll('.option-text')).forEach((span, index) => {
            setTimeout(() => {
                span.style.opacity = 1;
            }, index * 100); // Stagger the text reveal slightly
        });
    }, 1300); // Wait long enough for drawing/node animation to be visually complete

    // Start timer after all branches and lines are drawn and text is visible
    setTimeout(startTimer, 1500);

    currentQuestionIndex++;
}

function checkAnswer(selectedIndex, selectedBtn) {
    const isTimeout = selectedIndex === -1;

    if (!isAnswering && !isTimeout) return;
    isAnswering = false;

    // Clear timer immediately
    if (timerInterval) {
        clearInterval(timerInterval);
        timerBar.style.transition = 'none';
        timerBar.style.width = '100%';
        timerBar.style.backgroundColor = '#6366f1';
    }

    const currentQuestion = questions[currentQuestionIndex - 1];
    const isCorrect = selectedIndex === currentQuestion.correct;
    const buttons = optionsGrid.children;
    const correctBtn = buttons[currentQuestion.correct];

    // Disable all buttons immediately
    Array.from(buttons).forEach(b => b.onclick = null);
    // Ensure all option text is fully visible before feedback starts
     Array.from(optionsGrid.querySelectorAll('.option-text')).forEach(span => {
        span.style.opacity = 1;
        span.style.transition = 'none';
     });

    // --- UI Feedback ---

    const correctLine = document.getElementById(`branch-${currentQuestion.correct}`);

    // 1. Highlight Central Question Node & Lines
    if (isCorrect) {
        questionNode.style.background = 'linear-gradient(135deg, #10b981 0%, #34d399 100%)'; // Emerald Green
        // Highlight the correct connection line
        correctLine.style.stroke = '#10b981';
        correctLine.style.strokeWidth = 4;
        score++;
        streak++;
        triggerConfetti(selectedBtn);
    } else {
        questionNode.style.background = 'linear-gradient(135deg, #ef4444 0%, #f87171 100%)'; // Red
        // Highlight the selected (wrong) connection line if not timeout
        if (!isTimeout) {
            const wrongLine = document.getElementById(`branch-${selectedIndex}`);
            if (wrongLine) {
                wrongLine.style.stroke = '#ef4444';
                wrongLine.style.strokeWidth = 4;
            }
        }
        streak = 0;
    }

    // 2. Highlight selected/correct option node

    if (!isTimeout) {
        // Style user choice (Red for wrong, Green for correct)
        selectedBtn.style.border = isCorrect ? '2px solid #10b981' : '2px solid #ef4444';
        selectedBtn.style.backgroundColor = isCorrect ? 'rgba(16, 185, 129, 0.2)' : 'rgba(239, 68, 68, 0.2)';
        selectedBtn.style.color = isCorrect ? '#34d399' : '#f87171';
    } else {
         questionText.innerText += " (TIME OUT!)";
    }

    // Always reveal the correct answer
    correctBtn.style.border = '2px solid #10b981';
    correctBtn.style.backgroundColor = 'rgba(16, 185, 129, 0.5)';
    correctBtn.style.color = '#10b981';
    correctBtn.style.fontWeight = 'bold';


    updateStats();

    // Next Question Delay
    setTimeout(() => {
        loadNextQuestion();
    }, 1500);
}

function updateStats() {
    countDisplay.innerText = `#${questionCount}`;
    streakDisplay.innerText = `${streak} 🔥`;
}

function endQuiz() {
    if (timerInterval) {
        clearInterval(timerInterval);
    }

    header.classList.add('hidden');
    quizContainer.classList.add('hidden');
    endScreen.classList.remove('hidden');

    document.getElementById('final-total').innerText = questionCount;
    document.getElementById('final-score').innerText = score;
}

function restartQuiz() {
    endQuiz();
    startQuiz();
}

// Simple confetti effect for correct answers
function triggerConfetti(element) {
    const colors = ['#4f46e5', '#3b82f6', '#c026d3'];
    const rect = element.getBoundingClientRect();

    for(let i=0; i<15; i++) {
        const conf = document.createElement('div');
        conf.style.position = 'fixed';
        conf.style.left = (rect.left + rect.width/2) + 'px';
        conf.style.top = (rect.top + rect.height/2) + 'px';
        conf.style.width = '8px';
        conf.style.height = '8px';
        conf.style.backgroundColor = colors[Math.floor(Math.random()*colors.length)];
        conf.style.borderRadius = '50%';
        conf.style.pointerEvents = 'none';
        conf.style.zIndex = '9999';

        const angle = Math.random() * Math.PI * 2;
        const velocity = 2 + Math.random() * 4;
        const tx = Math.cos(angle) * 50 * velocity;
        const ty = Math.sin(angle) * 50 * velocity;

        conf.style.transition = 'transform 0.8s ease-out, opacity 0.8s ease-out';
        document.body.appendChild(conf);

        requestAnimationFrame(() => {
            conf.style.transform = `translate(${tx}px, ${ty}px)`;
            conf.style.opacity = '0';
        });

        setTimeout(() => conf.remove(), 800);
    }
}

window.addEventListener('resize', () => {
    const rect = visualizer.getBoundingClientRect();
    svgElement.setAttribute('width', rect.width);
    svgElement.setAttribute('height', rect.height);
    // Redraw connections on resize if quiz is active
    // Note: isAnswering === false ensures the resize doesn't disrupt an active question state
    if (!quizContainer.classList.contains('hidden') && isAnswering === false) {
         drawConnections();
    }
});
