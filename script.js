// Loading Animation
window.addEventListener('load', function() {
    const loadingSpinner = document.getElementById('loadingSpinner');
    if (loadingSpinner) {
        setTimeout(() => {
            loadingSpinner.classList.add('hidden');
        }, 1500);
    }
});

// Tutorial Content
const tutorials = [
    {
        title: "Getting Started with C++",
        content: `
            <div class="tutorial-content">
                <h2>1. Getting Started with C++</h2>
                <p>C++ is a powerful, general-purpose programming language created by Bjarne Stroustrup. It combines low-level memory manipulation with high-level abstractions.</p>
                
                <h3>What is C++?</h3>
                <p>C++ is an extension of the C programming language with object-oriented features. It allows you to write efficient, fast code while providing modern programming paradigms.</p>
                
                <h3>Installation</h3>
                <p><strong>Windows:</strong> Install MinGW or Visual Studio</p>
                <p><strong>Linux:</strong> Use your package manager (apt, yum, pacman)</p>
                <p><strong>macOS:</strong> Install Xcode Command Line Tools</p>
                
                <h3>Your First Program</h3>
                <p class="example-label">Example: Hello World</p>
                <pre><code class="language-cpp">#include &lt;iostream&gt;
using namespace std;

int main() {
    cout << "Hello, C++!" << endl;
    return 0;
}</code></pre>
                
                <h3>How It Works</h3>
                <ul>
                    <li><code>#include &lt;iostream&gt;</code> - Includes the input/output library</li>
                    <li><code>using namespace std;</code> - Uses the standard namespace</li>
                    <li><code>int main()</code> - The main function where execution starts</li>
                    <li><code>cout</code> - Outputs text to the console</li>
                    <li><code>return 0;</code> - Returns 0 to indicate successful execution</li>
                </ul>
            </div>
        `
    },
    {
        title: "Variables & Data Types",
        content: `
            <div class="tutorial-content">
                <h2>2. Variables & Data Types</h2>
                <p>Variables are containers for storing data values. Every variable has a data type that determines what kind of data it can hold.</p>
                
                <h3>Basic Data Types</h3>
                <ul>
                    <li><code>int</code> - Integer numbers (-2147483648 to 2147483647)</li>
                    <li><code>float</code> - Decimal numbers (single precision)</li>
                    <li><code>double</code> - Decimal numbers (double precision)</li>
                    <li><code>char</code> - Single character ('a', 'Z', '5')</li>
                    <li><code>bool</code> - Boolean value (true or false)</li>
                    <li><code>string</code> - Text (requires &lt;string&gt;)</li>
                </ul>
                
                <h3>Declaring Variables</h3>
                <p class="example-label">Example: Variable Declaration</p>
                <pre><code class="language-cpp">#include &lt;iostream&gt;
#include &lt;string&gt;
using namespace std;

int main() {
    int age = 25;
    double height = 5.9;
    char grade = 'A';
    string name = "Alice";
    bool isStudent = true;
    
    cout << "Name: " << name << endl;
    cout << "Age: " << age << endl;
    
    return 0;
}</code></pre>
                
                <h3>Variable Naming Rules</h3>
                <ul>
                    <li>Must start with a letter or underscore</li>
                    <li>Can contain letters, digits, and underscores</li>
                    <li>Are case-sensitive (myVar ≠ myvar)</li>
                    <li>Should be descriptive</li>
                </ul>
            </div>
        `
    },
    {
        title: "Operators in C++",
        content: `
            <div class="tutorial-content">
                <h2>3. Operators in C++</h2>
                <p>Operators are symbols used to perform operations on variables and values.</p>
                
                <h3>Arithmetic Operators</h3>
                <ul>
                    <li><code>+</code> - Addition</li>
                    <li><code>-</code> - Subtraction</li>
                    <li><code>*</code> - Multiplication</li>
                    <li><code>/</code> - Division</li>
                    <li><code>%</code> - Modulus (remainder)</li>
                </ul>
                
                <h3>Comparison Operators</h3>
                <ul>
                    <li><code>==</code> - Equal to</li>
                    <li><code>!=</code> - Not equal to</li>
                    <li><code>&lt;</code> - Less than</li>
                    <li><code>&gt;</code> - Greater than</li>
                    <li><code>&lt;=</code> - Less than or equal to</li>
                    <li><code>&gt;=</code> - Greater than or equal to</li>
                </ul>
                
                <h3>Logical Operators</h3>
                <ul>
                    <li><code>&&</code> - AND (both must be true)</li>
                    <li><code>||</code> - OR (at least one must be true)</li>
                    <li><code>!</code> - NOT (reverses the boolean value)</li>
                </ul>
                
                <h3>Example</h3>
                <p class="example-label">Example: Using Operators</p>
                <pre><code class="language-cpp">#include &lt;iostream&gt;
using namespace std;

int main() {
    int a = 10, b = 5;
    
    cout << "a + b = " << (a + b) << endl;
    cout << "a - b = " << (a - b) << endl;
    cout << "a * b = " << (a * b) << endl;
    cout << "a / b = " << (a / b) << endl;
    cout << "a % b = " << (a % b) << endl;
    
    return 0;
}</code></pre>
            </div>
        `
    },
    {
        title: "Control Flow Statements",
        content: `
            <div class="tutorial-content">
                <h2>4. Control Flow Statements</h2>
                <p>Control flow statements allow you to execute different code based on different conditions.</p>
                
                <h3>If-Else Statement</h3>
                <p class="example-label">Example: If-Else</p>
                <pre><code class="language-cpp">#include &lt;iostream&gt;
using namespace std;

int main() {
    int age = 18;
    
    if (age >= 18) {
        cout << "You are an adult" << endl;
    } else {
        cout << "You are a minor" << endl;
    }
    
    return 0;
}</code></pre>
                
                <h3>Loops</h3>
                <p><strong>For Loop:</strong> Executes a block a specific number of times</p>
                <pre><code class="language-cpp">for (int i = 1; i <= 5; i++) {
    cout << i << " ";  // Output: 1 2 3 4 5
}</code></pre>
                
                <p><strong>While Loop:</strong> Executes while a condition is true</p>
                <pre><code class="language-cpp">int i = 1;
while (i <= 5) {
    cout << i << " ";
    i++;
}</code></pre>
                
                <p><strong>Do-While Loop:</strong> Executes at least once</p>
                <pre><code class="language-cpp">int i = 1;
do {
    cout << i << " ";
    i++;
} while (i <= 5);</code></pre>
                
                <h3>Switch Statement</h3>
                <p class="example-label">Example: Switch</p>
                <pre><code class="language-cpp">int day = 3;
switch (day) {
    case 1:
        cout << "Monday" << endl;
        break;
    case 2:
        cout << "Tuesday" << endl;
        break;
    case 3:
        cout << "Wednesday" << endl;
        break;
    default:
        cout << "Unknown day" << endl;
}</code></pre>
            </div>
        `
    },
    {
        title: "Functions",
        content: `
            <div class="tutorial-content">
                <h2>5. Functions</h2>
                <p>A function is a reusable block of code that performs a specific task.</p>
                
                <h3>Function Syntax</h3>
                <pre><code class="language-cpp">returnType functionName(parameters) {
    // Function body
    return value;  // if returnType is not void
}</code></pre>
                
                <h3>Simple Function Example</h3>
                <p class="example-label">Example: Creating and Calling Functions</p>
                <pre><code class="language-cpp">#include &lt;iostream&gt;
using namespace std;

// Function declaration
int add(int a, int b);

// Function definition
int add(int a, int b) {
    return a + b;
}

int main() {
    int result = add(5, 3);
    cout << "Sum: " << result << endl;  // Output: Sum: 8
    return 0;
}</code></pre>
                
                <h3>Function with No Return Value</h3>
                <pre><code class="language-cpp">void greet(string name) {
    cout << "Hello, " << name << "!" << endl;
}

// Call the function
greet("Alice");  // Output: Hello, Alice!</code></pre>
                
                <h3>Default Parameters</h3>
                <pre><code class="language-cpp">void printNumber(int num = 10) {
    cout << "Number: " << num << endl;
}

printNumber();   // Uses default value 10
printNumber(20); // Uses 20</code></pre>
            </div>
        `
    },
    {
        title: "Arrays & Vectors",
        content: `
            <div class="tutorial-content">
                <h2>6. Arrays & Vectors</h2>
                <p>Arrays and vectors are used to store multiple values in a single variable.</p>
                
                <h3>Arrays</h3>
                <p>Fixed-size collection of elements</p>
                <p class="example-label">Example: Arrays</p>
                <pre><code class="language-cpp">#include &lt;iostream&gt;
using namespace std;

int main() {
    // Declare an array
    int numbers[5] = {1, 2, 3, 4, 5};
    
    // Access elements
    cout << numbers[0] << endl;  // Output: 1
    
    // Modify elements
    numbers[2] = 10;
    
    // Loop through array
    for (int i = 0; i < 5; i++) {
        cout << numbers[i] << " ";
    }
    
    return 0;
}</code></pre>
                
                <h3>Vectors (Dynamic Arrays)</h3>
                <p>Better than arrays because they can grow dynamically</p>
                <p class="example-label">Example: Vectors</p>
                <pre><code class="language-cpp">#include &lt;iostream&gt;
#include &lt;vector&gt;
using namespace std;

int main() {
    // Create a vector
    vector&lt;int&gt; numbers;
    
    // Add elements
    numbers.push_back(1);
    numbers.push_back(2);
    numbers.push_back(3);
    
    // Access elements
    cout << numbers[0] << endl;
    
    // Get size
    cout << "Size: " << numbers.size() << endl;
    
    // Loop through vector
    for (int num : numbers) {
        cout << num << " ";
    }
    
    return 0;
}</code></pre>
                
                <h3>Vector Methods</h3>
                <ul>
                    <li><code>push_back()</code> - Add element at end</li>
                    <li><code>pop_back()</code> - Remove last element</li>
                    <li><code>size()</code> - Get number of elements</li>
                    <li><code>clear()</code> - Remove all elements</li>
                    <li><code>at(index)</code> - Access element safely</li>
                </ul>
            </div>
        `
    },
    {
        title: "Pointers & References",
        content: `
            <div class="tutorial-content">
                <h2>7. Pointers & References</h2>
                <p>Pointers and references are ways to work with memory addresses in C++.</p>
                
                <h3>Pointers</h3>
                <p>A pointer is a variable that stores a memory address. Use & to get address and * to dereference.</p>
                <p class="example-label">Example: Pointers</p>
                <pre><code class="language-cpp">#include &lt;iostream&gt;
using namespace std;

int main() {
    int x = 10;
    int* ptr = &x;  // ptr holds address of x
    
    cout << "Value of x: " << x << endl;           // 10
    cout << "Address of x: " << &x << endl;        // Memory address
    cout << "Pointer ptr: " << ptr << endl;        // Same address
    cout << "Dereference ptr: " << *ptr << endl;   // 10
    
    // Modify through pointer
    *ptr = 20;
    cout << "x now: " << x << endl;  // 20
    
    return 0;
}</code></pre>
                
                <h3>References</h3>
                <p>A reference is an alias for a variable. It must be initialized and cannot be changed.</p>
                <p class="example-label">Example: References</p>
                <pre><code class="language-cpp">int x = 10;
int& ref = x;  // ref is a reference to x

cout << ref << endl;  // 10
ref = 20;
cout << x << endl;    // 20 (both refer to same value)</code></pre>
                
                <h3>Pointers vs References</h3>
                <ul>
                    <li>Pointers can be null and reassigned; references cannot</li>
                    <li>Pointers use * to dereference; references are automatic</li>
                    <li>Use references for function parameters usually</li>
                    <li>Use pointers for dynamic memory allocation</li>
                </ul>
            </div>
        `
    },
    {
        title: "Strings",
        content: `
            <div class="tutorial-content">
                <h2>8. Strings in C++</h2>
                <p>Strings are sequences of characters. C++ provides the string class for easy manipulation.</p>
                
                <h3>String Basics</h3>
                <p class="example-label">Example: String Operations</p>
                <pre><code class="language-cpp">#include &lt;iostream&gt;
#include &lt;string&gt;
using namespace std;

int main() {
    string name = "Alice";
    string greeting = "Hello";
    
    // Concatenation
    string message = greeting + ", " + name + "!";
    cout << message << endl;  // Hello, Alice!
    
    // Length
    cout << "Length: " << name.length() << endl;  // 5
    
    // Access characters
    cout << name[0] << endl;  // A
    
    return 0;
}</code></pre>
                
                <h3>String Methods</h3>
                <ul>
                    <li><code>length()</code> - Get string length</li>
                    <li><code>substr(pos, len)</code> - Extract substring</li>
                    <li><code>find(str)</code> - Find substring position</li>
                    <li><code>replace(pos, len, str)</code> - Replace part of string</li>
                    <li><code>append(str)</code> - Add string to end</li>
                    <li><code>empty()</code> - Check if string is empty</li>
                    <li><code>clear()</code> - Remove all characters</li>
                </ul>
                
                <h3>Input and Output</h3>
                <pre><code class="language-cpp">string name;
cout << "Enter your name: ";
getline(cin, name);  // Read entire line including spaces
cout << "Hello, " << name << endl;</code></pre>
            </div>
        `
    },
    {
        title: "Object-Oriented Programming",
        content: `
            <div class="tutorial-content">
                <h2>9. Object-Oriented Programming</h2>
                <p>OOP is a programming paradigm that uses objects and classes to structure code.</p>
                
                <h3>Classes and Objects</h3>
                <p class="example-label">Example: Basic Class</p>
                <pre><code class="language-cpp">#include &lt;iostream&gt;
using namespace std;

class Car {
public:  // Public members
    string brand;
    string color;
    
    // Constructor
    Car(string b, string c) {
        brand = b;
        color = c;
    }
    
    // Method
    void display() {
        cout << color << " " << brand << endl;
    }
};

int main() {
    Car car1("Toyota", "Red");
    car1.display();  // Red Toyota
    return 0;
}</code></pre>
                
                <h3>Access Modifiers</h3>
                <ul>
                    <li><code>public</code> - Accessible everywhere</li>
                    <li><code>private</code> - Only accessible within the class</li>
                    <li><code>protected</code> - Accessible in derived classes</li>
                </ul>
                
                <h3>Constructors and Destructors</h3>
                <ul>
                    <li>Constructor: Called when object is created</li>
                    <li>Destructor: Called when object is destroyed</li>
                    <li>Default constructor has no parameters</li>
                </ul>
            </div>
        `
    },
    {
        title: "Inheritance",
        content: `
            <div class="tutorial-content">
                <h2>10. Inheritance</h2>
                <p>Inheritance allows a class to inherit properties from another class.</p>
                
                <h3>Basic Inheritance</h3>
                <p class="example-label">Example: Inheritance</p>
                <pre><code class="language-cpp">#include &lt;iostream&gt;
using namespace std;

// Base class (Parent)
class Animal {
public:
    void eat() {
        cout << "Animal is eating..." << endl;
    }
};

// Derived class (Child)
class Dog : public Animal {
public:
    void bark() {
        cout << "Dog is barking..." << endl;
    }
};

int main() {
    Dog dog;
    dog.eat();   // Inherited from Animal
    dog.bark();  // Own method
    return 0;
}</code></pre>
                
                <h3>Types of Inheritance</h3>
                <ul>
                    <li><code>public</code> - Public members remain public</li>
                    <li><code>private</code> - All members become private</li>
                    <li><code>protected</code> - All members become protected</li>
                </ul>
                
                <h3>Constructor in Inheritance</h3>
                <pre><code class="language-cpp">class Animal {
public:
    Animal(string name) {
        cout << "Animal created: " << name << endl;
    }
};

class Dog : public Animal {
public:
    Dog(string name) : Animal(name) {
        cout << "Dog created" << endl;
    }
};</code></pre>
            </div>
        `
    },
    {
        title: "Polymorphism",
        content: `
            <div class="tutorial-content">
                <h2>11. Polymorphism</h2>
                <p>Polymorphism means "many forms". It allows objects to be treated as their parent type.</p>
                
                <h3>Virtual Functions</h3>
                <p class="example-label">Example: Virtual Functions</p>
                <pre><code class="language-cpp">#include &lt;iostream&gt;
using namespace std;

class Animal {
public:
    virtual void sound() {
        cout << "Animal sound" << endl;
    }
};

class Dog : public Animal {
public:
    void sound() override {
        cout << "Woof!" << endl;
    }
};

class Cat : public Animal {
public:
    void sound() override {
        cout << "Meow!" << endl;
    }
};

int main() {
    Animal* animal1 = new Dog();
    Animal* animal2 = new Cat();
    
    animal1->sound();  // Woof!
    animal2->sound();  // Meow!
    
    delete animal1;
    delete animal2;
    return 0;
}</code></pre>
                
                <h3>Function Overloading</h3>
                <p>Multiple functions with same name but different parameters</p>
                <pre><code class="language-cpp">void print(int x) {
    cout << "Integer: " << x << endl;
}

void print(double x) {
    cout << "Double: " << x << endl;
}

print(5);      // Calls print(int)
print(5.5);    // Calls print(double)</code></pre>
            </div>
        `
    },
    {
        title: "File Handling",
        content: `
            <div class="tutorial-content">
                <h2>12. File Handling</h2>
                <p>File handling allows you to read from and write to files.</p>
                
                <h3>Writing to Files</h3>
                <p class="example-label">Example: Write to File</p>
                <pre><code class="language-cpp">#include &lt;iostream&gt;
#include &lt;fstream&gt;
using namespace std;

int main() {
    // Create output file
    ofstream outFile("output.txt");
    
    if (outFile.is_open()) {
        outFile << "Hello, File!" << endl;
        outFile << "This is line 2" << endl;
        outFile.close();
        cout << "File written successfully" << endl;
    } else {
        cout << "Error opening file" << endl;
    }
    
    return 0;
}</code></pre>
                
                <h3>Reading from Files</h3>
                <p class="example-label">Example: Read from File</p>
                <pre><code class="language-cpp">#include &lt;iostream&gt;
#include &lt;fstream&gt;
using namespace std;

int main() {
    ifstream inFile("output.txt");
    string line;
    
    if (inFile.is_open()) {
        while (getline(inFile, line)) {
            cout << line << endl;
        }
        inFile.close();
    }
    
    return 0;
}</code></pre>
                
                <h3>File Classes</h3>
                <ul>
                    <li><code>ifstream</code> - Input file stream (read)</li>
                    <li><code>ofstream</code> - Output file stream (write)</li>
                    <li><code>fstream</code> - Both input and output</li>
                </ul>
            </div>
        `
    },
    {
        title: "Exception Handling",
        content: `
            <div class="tutorial-content">
                <h2>13. Exception Handling</h2>
                <p>Exception handling is used to handle runtime errors gracefully.</p>
                
                <h3>Try-Catch Blocks</h3>
                <p class="example-label">Example: Exception Handling</p>
                <pre><code class="language-cpp">#include &lt;iostream&gt;
using namespace std;

int main() {
    try {
        int x = 10, y = 0;
        if (y == 0) {
            throw invalid_argument("Division by zero!");
        }
        cout << x / y << endl;
    }
    catch (invalid_argument &e) {
        cout << "Error: " << e.what() << endl;
    }
    catch (...) {  // Catch-all
        cout << "Unknown error" << endl;
    }
    
    return 0;
}</code></pre>
                
                <h3>Standard Exceptions</h3>
                <ul>
                    <li><code>invalid_argument</code> - Invalid argument provided</li>
                    <li><code>out_of_range</code> - Out of range access</li>
                    <li><code>runtime_error</code> - Runtime error occurred</li>
                    <li><code>logic_error</code> - Logic error in program</li>
                </ul>
                
                <h3>Creating Custom Exceptions</h3>
                <pre><code class="language-cpp">class MyException : public exception {
public:
    const char* what() const noexcept override {
        return "Custom Exception!";
    }
};

try {
    throw MyException();
}
catch (MyException &e) {
    cout << e.what() << endl;
}</code></pre>
            </div>
        `
    },
    {
        title: "Templates",
        content: `
            <div class="tutorial-content">
                <h2>14. Templates</h2>
                <p>Templates enable you to write generic code that works with different data types.</p>
                
                <h3>Function Templates</h3>
                <p class="example-label">Example: Function Template</p>
                <pre><code class="language-cpp">#include &lt;iostream&gt;
using namespace std;

template &lt;typename T&gt;
T add(T a, T b) {
    return a + b;
}

int main() {
    cout << add(5, 3) << endl;           // 8 (int)
    cout << add(5.5, 2.3) << endl;       // 7.8 (double)
    cout << add("Hello", "World") << endl; // Can concatenate strings
    
    return 0;
}</code></pre>
                
                <h3>Class Templates</h3>
                <p class="example-label">Example: Template Class</p>
                <pre><code class="language-cpp">template &lt;typename T&gt;
class Box {
private:
    T content;
public:
    void set(T item) {
        content = item;
    }
    T get() {
        return content;
    }
};

int main() {
    Box&lt;int&gt; intBox;
    intBox.set(42);
    cout << intBox.get() << endl;  // 42
    
    Box&lt;string&gt; strBox;
    strBox.set("Hello");
    cout << strBox.get() << endl;  // Hello
    
    return 0;
}</code></pre>
            </div>
        `
    },
    {
        title: "Standard Template Library (STL)",
        content: `
            <div class="tutorial-content">
                <h2>15. Standard Template Library (STL)</h2>
                <p>STL provides ready-to-use containers, iterators, and algorithms.</p>
                
                <h3>Containers</h3>
                <ul>
                    <li><code>vector</code> - Dynamic array</li>
                    <li><code>list</code> - Doubly linked list</li>
                    <li><code>map</code> - Key-value pairs</li>
                    <li><code>set</code> - Unique elements</li>
                    <li><code>queue</code> - FIFO structure</li>
                    <li><code>stack</code> - LIFO structure</li>
                </ul>
                
                <h3>Example: Using Map</h3>
                <p class="example-label">Example: Map Container</p>
                <pre><code class="language-cpp">#include &lt;iostream&gt;
#include &lt;map&gt;
using namespace std;

int main() {
    map&lt;string, int&gt; ages;
    
    ages["Alice"] = 25;
    ages["Bob"] = 30;
    ages["Charlie"] = 35;
    
    // Access values
    cout << "Alice's age: " << ages["Alice"] << endl;
    
    // Iterate through map
    for (auto &person : ages) {
        cout << person.first << ": " << person.second << endl;
    }
    
    return 0;
}</code></pre>
                
                <h3>Algorithms</h3>
                <ul>
                    <li><code>sort()</code> - Sort container</li>
                    <li><code>find()</code> - Find element</li>
                    <li><code>reverse()</code> - Reverse container</li>
                    <li><code>count()</code> - Count elements</li>
                </ul>
            </div>
        `
    },
    {
        title: "Dynamic Memory",
        content: `
            <div class="tutorial-content">
                <h2>16. Dynamic Memory Allocation</h2>
                <p>Dynamic memory allocation allows you to allocate memory at runtime.</p>
                
                <h3>New and Delete</h3>
                <p class="example-label">Example: Dynamic Memory</p>
                <pre><code class="language-cpp">#include &lt;iostream&gt;
using namespace std;

int main() {
    // Allocate memory for single variable
    int* ptr = new int;
    *ptr = 42;
    cout << "Value: " << *ptr << endl;
    delete ptr;  // Free memory
    ptr = nullptr;  // Good practice
    
    // Allocate array
    int* arr = new int[5];
    arr[0] = 10;
    delete[] arr;  // Use delete[] for arrays
    
    return 0;
}</code></pre>
                
                <h3>Pointers for Objects</h3>
                <pre><code class="language-cpp">class Person {
public:
    string name;
    Person(string n) : name(n) {}
};

int main() {
    // Create object on heap
    Person* person = new Person("Alice");
    cout << person->name << endl;
    delete person;  // Must delete to free memory
    
    return 0;
}</code></pre>
                
                <h3>Memory Leaks</h3>
                <ul>
                    <li>Always delete memory you allocate with new</li>
                    <li>Consider using smart pointers (unique_ptr, shared_ptr)</li>
                    <li>Use RAII principle for automatic cleanup</li>
                </ul>
            </div>
        `
    },
    {
        title: "Operator Overloading",
        content: `
            <div class="tutorial-content">
                <h2>17. Operator Overloading</h2>
                <p>Operator overloading allows you to define custom behavior for operators.</p>
                
                <h3>Overloading Arithmetic Operators</h3>
                <p class="example-label">Example: Operator Overloading</p>
                <pre><code class="language-cpp">#include &lt;iostream&gt;
using namespace std;

class Complex {
public:
    int real, imag;
    
    Complex(int r = 0, int i = 0) : real(r), imag(i) {}
    
    // Overload + operator
    Complex operator+(const Complex &other) {
        return Complex(real + other.real, imag + other.imag);
    }
    
    // Overload - operator
    Complex operator-(const Complex &other) {
        return Complex(real - other.real, imag - other.imag);
    }
    
    void display() {
        cout << real << " + " << imag << "i" << endl;
    }
};

int main() {
    Complex c1(3, 4);
    Complex c2(1, 2);
    
    Complex c3 = c1 + c2;  // Uses overloaded +
    c3.display();  // 4 + 6i
    
    return 0;
}</code></pre>
                
                <h3>Common Overloadable Operators</h3>
                <ul>
                    <li>Arithmetic: +, -, *, /, %</li>
                    <li>Comparison: ==, !=, <, >, <=, >=</li>
                    <li>Assignment: =</li>
                    <li>Subscript: []</li>
                    <li>Function call: ()</li>
                </ul>
            </div>
        `
    },
    {
        title: "Namespaces",
        content: `
            <div class="tutorial-content">
                <h2>18. Namespaces</h2>
                <p>Namespaces organize code into logical groups and prevent naming conflicts.</p>
                
                <h3>Creating and Using Namespaces</h3>
                <p class="example-label">Example: Namespaces</p>
                <pre><code class="language-cpp">#include &lt;iostream&gt;
using namespace std;

// Define namespace
namespace MyNamespace {
    void greet() {
        cout << "Hello from MyNamespace!" << endl;
    }
    
    class Person {
    public:
        string name = "Alice";
    };
}

int main() {
    // Call function in namespace
    MyNamespace::greet();
    
    // Create object from class in namespace
    MyNamespace::Person person;
    cout << person.name << endl;
    
    return 0;
}</code></pre>
                
                <h3>Nested Namespaces</h3>
                <pre><code class="language-cpp">namespace Company {
    namespace Department {
        void work() {
            cout << "Working..." << endl;
        }
    }
}

// Call nested namespace
Company::Department::work();</code></pre>
                
                <h3>Using Declarations</h3>
                <pre><code class="language-cpp">using namespace MyNamespace;  // Use all in namespace
using MyNamespace::greet;     // Use specific item

greet();  // No need for MyNamespace::</code></pre>
                
                <h3>Benefits</h3>
                <ul>
                    <li>Organize large projects</li>
                    <li>Avoid naming conflicts</li>
                    <li>Group related functionality</li>
                    <li>Improve code readability</li>
                </ul>
            </div>
        `
    }
];

// Solutions for exercises
const solutions = {
    1: `
        <div class="tutorial-content">
            <h2>Exercise 1: Hello World - Solution</h2>
            <p class="example-label">Solution</p>
            <pre><code class="language-cpp">#include &lt;iostream&gt;
using namespace std;

int main() {
    cout << "Hello, C++!" << endl;
    return 0;
}</code></pre>
            <h3>Explanation</h3>
            <p>This simple program:</p>
            <ul>
                <li>Includes the iostream library for input/output</li>
                <li>Uses the standard namespace</li>
                <li>Declares the main function (program entry point)</li>
                <li>Uses cout to print "Hello, C++" to the console</li>
                <li>Returns 0 to indicate successful execution</li>
            </ul>
        </div>
    `,
    2: `
        <div class="tutorial-content">
            <h2>Exercise 2: Sum of Two Numbers - Solution</h2>
            <p class="example-label">Solution 1: Simple Version</p>
            <pre><code class="language-cpp">#include &lt;iostream&gt;
using namespace std;

int add(int a, int b) {
    return a + b;
}

int main() {
    int num1 = 10;
    int num2 = 20;
    cout << "Sum: " << add(num1, num2) << endl;
    return 0;
}</code></pre>
            <p class="example-label">Solution 2: With User Input</p>
            <pre><code class="language-cpp">#include &lt;iostream&gt;
using namespace std;

int add(int a, int b) {
    return a + b;
}

int main() {
    int num1, num2;
    cout << "Enter first number: ";
    cin >> num1;
    cout << "Enter second number: ";
    cin >> num2;
    cout << "Sum: " << add(num1, num2) << endl;
    return 0;
}</code></pre>
        </div>
    `,
    3: `
        <div class="tutorial-content">
            <h2>Exercise 3: Even or Odd - Solution</h2>
            <p class="example-label">Solution</p>
            <pre><code class="language-cpp">#include &lt;iostream&gt;
using namespace std;

void checkEvenOdd(int number) {
    if (number % 2 == 0) {
        cout << number << " is even" << endl;
    } else {
        cout << number << " is odd" << endl;
    }
}

int main() {
    int num;
    cout << "Enter a number: ";
    cin >> num;
    checkEvenOdd(num);
    return 0;
}</code></pre>
            <h3>How It Works</h3>
            <ul>
                <li>We use the modulus operator (%) to find the remainder</li>
                <li>If number % 2 == 0, the number is even</li>
                <li>If number % 2 == 1, the number is odd</li>
            </ul>
        </div>
    `
};

// Load Tutorial
function loadTutorial(index) {
    const modal = document.getElementById("tutorialModal");
    const body = document.getElementById("tutorialBody");
    body.innerHTML = tutorials[index].content;
    modal.style.display = "block";
    
    // Highlight code blocks
    document.querySelectorAll('code').forEach((block) => {
        hljs.highlightElement(block);
    });
    
    // Add copy buttons to code blocks
    addCopyButtons();
}

// Add copy buttons to all code blocks
function addCopyButtons() {
    document.querySelectorAll('pre').forEach((pre) => {
        // Skip if already has copy button
        if (pre.parentElement.classList.contains('code-container')) {
            return;
        }
        
        // Wrap pre in code-container
        const container = document.createElement('div');
        container.className = 'code-container';
        pre.parentNode.insertBefore(container, pre);
        container.appendChild(pre);
        
        // Create copy button
        const copyBtn = document.createElement('button');
        copyBtn.className = 'copy-btn';
        copyBtn.textContent = 'Copy';
        copyBtn.onclick = function(e) {
            e.stopPropagation();
            copyCode(copyBtn, pre);
        };
        
        container.appendChild(copyBtn);
    });
}

// Copy code to clipboard
function copyCode(button, pre) {
    const code = pre.textContent;
    navigator.clipboard.writeText(code).then(() => {
        // Change button appearance
        button.textContent = 'Copied!';
        button.classList.add('copied');
        
        // Reset after 2 seconds
        setTimeout(() => {
            button.textContent = 'Copy';
            button.classList.remove('copied');
        }, 2000);
    }).catch(() => {
        // Fallback for older browsers
        const textarea = document.createElement('textarea');
        textarea.value = code;
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand('copy');
        document.body.removeChild(textarea);
        
        button.textContent = 'Copied!';
        button.classList.add('copied');
        setTimeout(() => {
            button.textContent = 'Copy';
            button.classList.remove('copied');
        }, 2000);
    });
}

// Close Tutorial Modal
function closeTutorial() {
    document.getElementById("tutorialModal").style.display = "none";
}

// Show Exercise Solution
function showExercise(exerciseNum) {
    const modal = document.getElementById("solutionModal");
    const body = document.getElementById("solutionBody");
    body.innerHTML = solutions[exerciseNum];
    modal.style.display = "block";
    
    // Highlight code blocks
    document.querySelectorAll('code').forEach((block) => {
        hljs.highlightElement(block);
    });
    
    // Add copy buttons to code blocks
    addCopyButtons();
}

// Close Solution Modal
function closeSolution() {
    document.getElementById("solutionModal").style.display = "none";
}

// Close modals when clicking outside
window.onclick = function(event) {
    const tutorialModal = document.getElementById("tutorialModal");
    const solutionModal = document.getElementById("solutionModal");
    
    if (event.target === tutorialModal) {
        tutorialModal.style.display = "none";
    }
    if (event.target === solutionModal) {
        solutionModal.style.display = "none";
    }
}

// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// ========== TEST SYSTEM ==========

// Test Questions Database
const tests = {
    1: {
        title: "Beginner Test",
        questions: [
            {
                question: "What is the correct syntax for printing output in C++?",
                options: [
                    "print('Hello');",
                    "cout << 'Hello' << endl;",
                    "printf('Hello');",
                    "System.out.println('Hello');"
                ],
                correct: 1
            },
            {
                question: "Which keyword is used to declare a variable in C++?",
                options: [
                    "var",
                    "variable",
                    "No keyword needed, just type",
                    "All of the above"
                ],
                correct: 2
            },
            {
                question: "What is the output of 10 % 3 in C++?",
                options: [
                    "3",
                    "1",
                    "3.33",
                    "10"
                ],
                correct: 1
            },
            {
                question: "Which operator is used for comparison in C++?",
                options: [
                    "=",
                    "==",
                    "===",
                    ":="
                ],
                correct: 1
            },
            {
                question: "What is the correct way to start a for loop in C++?",
                options: [
                    "for (int i = 0; i < 10; i++)",
                    "for i in range(10):",
                    "for (i=0; i<10; i=i+1)",
                    "for i = 0 to 10"
                ],
                correct: 0
            },
            {
                question: "How do you declare a function in C++?",
                options: [
                    "function add(a, b) {}",
                    "int add(int a, int b);",
                    "define add(a, b) {}",
                    "void add(a, b);"
                ],
                correct: 1
            },
            {
                question: "What is the return type of main() function?",
                options: [
                    "void",
                    "int",
                    "string",
                    "bool"
                ],
                correct: 1
            },
            {
                question: "Which data type stores only true or false values?",
                options: [
                    "int",
                    "char",
                    "bool",
                    "string"
                ],
                correct: 2
            },
            {
                question: "What is the purpose of #include <iostream>?",
                options: [
                    "To include loop functionality",
                    "To include input/output operations",
                    "To include string operations",
                    "To define variables"
                ],
                correct: 1
            },
            {
                question: "Which operator is used to access a pointer variable's value?",
                options: [
                    "&",
                    "*",
                    "->",
                    "."
                ],
                correct: 1
            }
        ]
    },
    2: {
        title: "Intermediate Test",
        questions: [
            {
                question: "What is a function parameter?",
                options: [
                    "The value a function returns",
                    "A variable passed to a function",
                    "The name of the function",
                    "The type of the function"
                ],
                correct: 1
            },
            {
                question: "How do you pass variables by reference in C++?",
                options: [
                    "Using &",
                    "Using *",
                    "Using ->",
                    "Using ."
                ],
                correct: 0
            },
            {
                question: "What is the size of a vector in C++?",
                options: [
                    "Always fixed at 10",
                    "Can change dynamically",
                    "Always 100",
                    "Must be declared at compile time"
                ],
                correct: 1
            },
            {
                question: "Which method adds an element to the end of a vector?",
                options: [
                    "append()",
                    "add()",
                    "push_back()",
                    "insert()"
                ],
                correct: 2
            },
            {
                question: "What does a pointer store?",
                options: [
                    "A value",
                    "A memory address",
                    "A function",
                    "A string"
                ],
                correct: 1
            },
            {
                question: "What is getline() used for?",
                options: [
                    "Getting a single character",
                    "Getting an entire line of input",
                    "Getting a number",
                    "Getting array length"
                ],
                correct: 1
            },
            {
                question: "Which string method returns the length of a string?",
                options: [
                    "size()",
                    "length()",
                    "Both size() and length()",
                    "getLength()"
                ],
                correct: 2
            },
            {
                question: "What is the difference between arrays and vectors?",
                options: [
                    "Arrays are fixed size, vectors are dynamic",
                    "Vectors are fixed size, arrays are dynamic",
                    "No difference",
                    "Arrays are for strings, vectors are for numbers"
                ],
                correct: 0
            },
            {
                question: "How do you declare a 2D array in C++?",
                options: [
                    "int arr[5][5];",
                    "int arr(5, 5);",
                    "int arr<5, 5>;",
                    "int arr[5, 5];"
                ],
                correct: 0
            },
            {
                question: "What is the & operator called?",
                options: [
                    "AND operator",
                    "Address-of operator",
                    "Reference operator",
                    "Pointer operator"
                ],
                correct: 1
            }
        ]
    },
    3: {
        title: "Advanced Test",
        questions: [
            {
                question: "What is encapsulation in OOP?",
                options: [
                    "Combining related data and methods",
                    "Hiding internal details",
                    "Both hiding and combining",
                    "Creating multiple classes"
                ],
                correct: 2
            },
            {
                question: "What is the purpose of a constructor?",
                options: [
                    "To destroy an object",
                    "To initialize an object",
                    "To return a value",
                    "To inherit from another class"
                ],
                correct: 1
            },
            {
                question: "What is inheritance used for?",
                options: [
                    "To create multiple objects",
                    "To reuse code from parent classes",
                    "To declare variables",
                    "To create loops"
                ],
                correct: 1
            },
            {
                question: "What is polymorphism?",
                options: [
                    "Having multiple classes",
                    "Having multiple objects",
                    "One interface, multiple implementations",
                    "Creating global variables"
                ],
                correct: 2
            },
            {
                question: "What is a virtual function used for?",
                options: [
                    "To declare a variable",
                    "To enable polymorphic behavior",
                    "To create a loop",
                    "To store data"
                ],
                correct: 1
            },
            {
                question: "What is the STL?",
                options: [
                    "String Template Language",
                    "Standard Template Library",
                    "Standard Text Library",
                    "String Testing Language"
                ],
                correct: 1
            },
            {
                question: "What does 'new' keyword do in C++?",
                options: [
                    "Declares a variable",
                    "Allocates memory dynamically",
                    "Deletes memory",
                    "Creates a copy"
                ],
                correct: 1
            },
            {
                question: "What is operator overloading?",
                options: [
                    "Defining custom behavior for operators",
                    "Using multiple operators",
                    "Deleting an operator",
                    "Creating new operators"
                ],
                correct: 0
            },
            {
                question: "Which keyword declares a namespace?",
                options: [
                    "namespace",
                    "using",
                    "scope",
                    "module"
                ],
                correct: 0
            },
            {
                question: "What is exception handling used for?",
                options: [
                    "Creating loops",
                    "Handling runtime errors",
                    "Declaring variables",
                    "Printing output"
                ],
                correct: 1
            }
        ]
    }
};

let currentTest = null;
let userAnswers = {};
let currentQuestion = 0;

// Start a test
function startTest(testNumber) {
    currentTest = testNumber;
    currentQuestion = 0;
    userAnswers = {};
    
    displayQuestion();
    document.getElementById("testModal").style.display = "block";
}

// Display current question
function displayQuestion() {
    const test = tests[currentTest];
    const question = test.questions[currentQuestion];
    const totalQuestions = test.questions.length;
    
    let html = `
        <div class="test-container">
            <div class="test-header">
                <h2>${test.title}</h2>
                <span style="font-size: 1rem; color: #666;">Question ${currentQuestion + 1} of ${totalQuestions}</span>
            </div>
            
            <div class="test-progress">
                <div class="test-progress-bar" style="width: ${((currentQuestion + 1) / totalQuestions) * 100}%">
                    ${Math.round(((currentQuestion + 1) / totalQuestions) * 100)}%
                </div>
            </div>
            
            <div class="question-box">
                <div class="question-number">Question ${currentQuestion + 1}</div>
                <div class="question-text">${question.question}</div>
                <div class="options">
    `;
    
    question.options.forEach((option, index) => {
        const isSelected = userAnswers[currentQuestion] === index;
        const selectedClass = isSelected ? 'selected' : '';
        html += `
            <div class="option ${selectedClass}" onclick="selectOption(${index})">
                <input type="radio" name="answer" value="${index}" ${isSelected ? 'checked' : ''}>
                <label>${option}</label>
            </div>
        `;
    });
    
    html += `
                </div>
            </div>
            
            <div class="test-buttons">
    `;
    
    if (currentQuestion > 0) {
        html += `<button class="btn btn-secondary" onclick="previousQuestion()">Previous</button>`;
    }
    
    if (currentQuestion < totalQuestions - 1) {
        html += `<button class="btn btn-primary" onclick="nextQuestion()">Next</button>`;
    } else {
        html += `<button class="btn-submit" onclick="submitTest()">Submit Test</button>`;
    }
    
    html += `
            </div>
        </div>
    `;
    
    document.getElementById("testContent").innerHTML = html;
}

// Select an option
function selectOption(optionIndex) {
    userAnswers[currentQuestion] = optionIndex;
    displayQuestion();
}

// Next question
function nextQuestion() {
    const totalQuestions = tests[currentTest].questions.length;
    if (currentQuestion < totalQuestions - 1) {
        currentQuestion++;
        displayQuestion();
    }
}

// Previous question
function previousQuestion() {
    if (currentQuestion > 0) {
        currentQuestion--;
        displayQuestion();
    }
}

// Submit test and show results
function submitTest() {
    const test = tests[currentTest];
    let score = 0;
    
    // Calculate score
    test.questions.forEach((question, index) => {
        if (userAnswers[index] === question.correct) {
            score++;
        }
    });
    
    displayResults(score, test);
    document.getElementById("testModal").style.display = "none";
    document.getElementById("resultsModal").style.display = "block";
}

// Display test results
function displayResults(score, test) {
    const totalQuestions = test.questions.length;
    const percentage = (score / totalQuestions) * 100;
    
    let scoreMessage = "";
    let scoreClass = "";
    
    if (percentage >= 80) {
        scoreMessage = "Excellent! You have mastered this topic!";
        scoreClass = "excellent";
    } else if (percentage >= 60) {
        scoreMessage = "Good! You understand the topic well!";
        scoreClass = "good";
    } else {
        scoreMessage = "Keep practicing! Review the topics and try again.";
        scoreClass = "needs-improvement";
    }
    
    let html = `
        <div class="results-container">
            <h2>Test Results</h2>
            <div class="score-display">${score}/${totalQuestions}</div>
            <div class="score-message ${scoreClass}">${scoreMessage}</div>
            <div style="font-size: 1.3rem; color: var(--primary-color); margin: 1rem 0;">
                Score: ${percentage.toFixed(1)}%
            </div>
            
            <div class="results-details">
                <h3>Answer Review</h3>
    `;
    
    // Show detailed answer review
    test.questions.forEach((question, index) => {
        const userAnswer = userAnswers[index];
        const correctAnswer = question.correct;
        const isCorrect = userAnswer === correctAnswer;
        
        html += `
            <div class="result-answer ${isCorrect ? 'correct' : 'incorrect'}">
                <div class="result-question">Q${index + 1}: ${question.question}</div>
                <div>Your answer: <strong>${question.options[userAnswer] || 'Not answered'}</strong></div>
        `;
        
        if (!isCorrect) {
            html += `<div class="result-correct-answer">Correct answer: <strong>${question.options[correctAnswer]}</strong></div>`;
        }
        
        html += `</div>`;
    });
    
    html += `
            </div>
            <button class="btn btn-primary" onclick="closeResults()" style="margin-top: 1.5rem;">Close</button>
        </div>
    `;
    
    document.getElementById("resultsContent").innerHTML = html;
}

// Close test modal
function closeTest() {
    document.getElementById("testModal").style.display = "none";
    currentTest = null;
    currentQuestion = 0;
    userAnswers = {};
}

// Close results modal
function closeResults() {
    document.getElementById("resultsModal").style.display = "none";
    currentTest = null;
    currentQuestion = 0;
    userAnswers = {};
}

// ========== 4D HERO SECTION ANIMATION ==========

// Detect if device is mobile
function isMobileOrTablet() {
    return window.matchMedia("(max-width: 768px)").matches;
}

// Only initialize 4D animations on desktop/non-mobile devices
if (!isMobileOrTablet()) {
    // Interactive 4D mouse tracking for hero section
    document.addEventListener('DOMContentLoaded', function() {
        const hero = document.querySelector('.hero');
        const heroBackground = document.querySelector('.hero-background');
        const cubes = document.querySelectorAll('.animated-cube');
        const spheres = document.querySelectorAll('.animated-sphere');
        const torus = document.querySelector('.animated-torus');
        
        if (!hero) return;
        
        hero.addEventListener('mousemove', (e) => {
            const rect = hero.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            // Normalize coordinates to -1 to 1 range
            const normalizedX = (x / rect.width) * 2 - 1;
            const normalizedY = (y / rect.height) * 2 - 1;
            
            // Apply depth rotation to background
            if (heroBackground) {
                heroBackground.style.transform = `perspective(1500px) rotateX(${normalizedY * 5}deg) rotateY(${normalizedX * 5}deg)`;
            }
            
            // Apply individual 4D effects to each element
            cubes.forEach((cube, index) => {
                const intensity = (index + 1) * 2;
                cube.style.transform = `
                    perspective(1500px) 
                    rotateX(${normalizedY * intensity}deg) 
                    rotateY(${normalizedX * intensity}deg) 
                    rotateZ(${(normalizedX + normalizedY) * intensity * 0.5}deg)
                    translateZ(${normalizedY * 50}px)
                `;
            });
            
            spheres.forEach((sphere, index) => {
                const intensity = (index + 1) * 1.5;
                sphere.style.transform = `
                    perspective(1500px) 
                    rotateX(${normalizedY * intensity}deg) 
                    rotateY(${normalizedX * intensity}deg) 
                    scale(${1 + normalizedY * 0.1})
                    translateZ(${normalizedX * 40}px)
                `;
            });
            
            if (torus) {
                torus.style.transform = `
                    perspective(1500px) 
                    rotateX(${normalizedY * 3}deg) 
                    rotateY(${normalizedX * 3}deg) 
                    rotateZ(${normalizedX * 5}deg)
                `;
            }
        });
        
        // Reset on mouse leave
        hero.addEventListener('mouseleave', () => {
            if (heroBackground) {
                heroBackground.style.transform = 'perspective(1500px) rotateX(0deg) rotateY(0deg)';
            }
            
            cubes.forEach(cube => {
                cube.style.transform = '';
            });
            
            spheres.forEach(sphere => {
                sphere.style.transform = '';
            });
            
            if (torus) {
                torus.style.transform = '';
            }
        });
        
        // Scroll-based 4D depth effect
        window.addEventListener('scroll', () => {
            if (heroBackground) {
                const scrollProgress = window.scrollY / (document.documentElement.scrollHeight - window.innerHeight);
                const heroBottom = hero.offsetTop + hero.offsetHeight;
                
                if (window.scrollY < heroBottom) {
                    const heroProgress = window.scrollY / hero.offsetHeight;
                    heroBackground.style.transform = `
                        perspective(1500px) 
                        rotateX(${heroProgress * 10}deg) 
                        scaleZ(${1 - heroProgress * 0.3})
                    `;
                }
            }
        });
    });
}

// ========== 3D MOUSE TRACKING EFFECTS ==========

// Enable 3D tilt effect on cards based on mouse position
document.addEventListener('DOMContentLoaded', function() {
    const cards = document.querySelectorAll('.tutorial-card, .exercise-card, .test-card, .about-card, .terms-card');
    
    cards.forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            // Calculate rotation based on mouse position
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            
            const rotateY = ((x - centerX) / centerX) * 8;
            const rotateX = ((centerY - y) / centerY) * 8;
            
            card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateZ(30px)`;
        });
        
        card.addEventListener('mouseleave', () => {
            card.style.transform = `perspective(1000px) rotateX(0deg) rotateY(0deg) translateZ(0px)`;
        });
    });
});

// Parallax effect for hero section
window.addEventListener('scroll', () => {
    const hero = document.querySelector('.hero');
    if (hero) {
        const scrollPosition = window.scrollY;
        hero.style.transform = `perspective(1200px) rotateX(${scrollPosition * 0.03}deg) translateZ(${scrollPosition * 0.1}px)`;
    }
});

// Add floating animation to section titles
document.addEventListener('DOMContentLoaded', function() {
    const sectionTitles = document.querySelectorAll('.tutorials h2, .exercises h2, .tests h2, .about h2, .terms h2');
    sectionTitles.forEach((title, index) => {
        title.style.animationDelay = `${index * 0.1}s`;
    });
});

// Ripple effect on button clicks
document.addEventListener('click', (e) => {
    if (e.target.classList.contains('btn') || e.target.classList.contains('btn-primary') || e.target.classList.contains('btn-secondary')) {
        const button = e.target;
        const rect = button.getBoundingClientRect();
        const ripple = document.createElement('span');
        ripple.style.position = 'absolute';
        ripple.style.borderRadius = '50%';
        ripple.style.background = 'rgba(255, 255, 255, 0.6)';
        ripple.style.transform = 'scale(0)';
        ripple.style.animation = 'ripple 0.6s ease-out';
        ripple.style.pointerEvents = 'none';
        
        const size = Math.max(rect.width, rect.height);
        const x = e.clientX - rect.left - size / 2;
        const y = e.clientY - rect.top - size / 2;
        
        ripple.style.width = ripple.style.height = size + 'px';
        ripple.style.left = x + 'px';
        ripple.style.top = y + 'px';
        
        if (!button.style.position) button.style.position = 'relative';
        button.appendChild(ripple);
        
        setTimeout(() => ripple.remove(), 600);
    }
});

// Add keyframe animation for ripple
const style = document.createElement('style');
style.textContent = `
    @keyframes ripple {
        to {
            transform: scale(4);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// ========== RESPONSIVE DESIGN ENHANCEMENTS ==========

// Detect screen size and disable 3D effects on mobile for better performance
function isMobileDevice() {
    return window.matchMedia("(max-width: 768px)").matches;
}

function isSmallMobile() {
    return window.matchMedia("(max-width: 480px)").matches;
}

// Disable intensive 3D mouse tracking on mobile
if (!isMobileDevice()) {
    // Mouse tracking is already enabled in the code above
} else {
    // On mobile, simplify the mouse tracking or disable it
    document.addEventListener('DOMContentLoaded', function() {
        const hero = document.querySelector('.hero');
        if (hero) {
            hero.addEventListener('mousemove', null);  // Remove mousemove listener
        }
    });
}

// Responsive modal sizing
function adjustModalSize() {
    const modal = document.querySelector('.modal-content');
    if (!modal) return;
    
    if (isSmallMobile()) {
        modal.style.maxWidth = '100%';
        modal.style.width = '95vw';
        modal.style.maxHeight = '90vh';
    } else if (isMobileDevice()) {
        modal.style.maxWidth = '100%';
        modal.style.width = '90vw';
        modal.style.maxHeight = '85vh';
    } else {
        modal.style.maxWidth = '800px';
        modal.style.width = 'auto';
        modal.style.maxHeight = '80vh';
    }
}

// Adjust on load and window resize
window.addEventListener('load', adjustModalSize);
window.addEventListener('resize', adjustModalSize);

// Touch-friendly card interactions
document.addEventListener('DOMContentLoaded', function() {
    const cards = document.querySelectorAll('.tutorial-card, .exercise-card, .test-card, .about-card, .terms-card');
    
    cards.forEach(card => {
        // For mobile: tap to select instead of hover
        if (isMobileDevice()) {
            card.addEventListener('touchstart', function() {
                this.style.transform = 'scale(0.98)';
            });
            
            card.addEventListener('touchend', function() {
                this.style.transform = 'scale(1)';
            });
        }
    });
});

// Responsive navbar adjustments
function adjustNavbar() {
    const navbar = document.querySelector('.navbar');
    const navLinks = document.querySelector('.nav-links');
    
    if (!navbar || !navLinks) return;
    
    if (isSmallMobile()) {
        navbar.style.padding = '0.8rem 0';
    } else if (isMobileDevice()) {
        navbar.style.padding = '1rem 0';
    } else {
        navbar.style.padding = '1.2rem 0';
    }
}

window.addEventListener('load', adjustNavbar);
window.addEventListener('resize', adjustNavbar);

// Reduce animation complexity on mobile for better performance
if (isMobileDevice()) {
    // Reduce keyframe animation durations
    const animatedElements = document.querySelectorAll('[class*="animated"]');
    animatedElements.forEach(el => {
        el.style.animationDuration = (parseFloat(el.style.animationDuration) * 1.5) + 's';
    });
}

// Touch feedback for buttons
document.addEventListener('DOMContentLoaded', function() {
    const buttons = document.querySelectorAll('.btn, .btn-primary, .btn-secondary, .btn-submit');
    
    buttons.forEach(button => {
        button.addEventListener('touchstart', function() {
            this.style.opacity = '0.8';
        });
        
        button.addEventListener('touchend', function() {
            this.style.opacity = '1';
        });
    });
});

// Handle viewport orientation changes
window.addEventListener('orientationchange', function() {
    // Re-adjust modal sizes when orientation changes
    adjustModalSize();
    adjustNavbar();
    
    // Re-position floating elements in hero
    if (window.innerWidth < 768) {
        const animatedShapes = document.querySelectorAll('[class*="animated-"]');
        animatedShapes.forEach(shape => {
            // Reduce or hide on very small screens
            if (window.innerWidth < 480) {
                shape.style.opacity = '0.3';
            }
        });
    }
});

// Optimize 3D transforms on mobile
function optimizeFor3D() {
    if (isMobileDevice()) {
        // Use will-change for better mobile performance
        const elements = document.querySelectorAll('[style*="transform"]');
        elements.forEach(el => {
            el.style.willChange = 'transform';
        });
    }
}

window.addEventListener('load', optimizeFor3D);

// Improve scrolling performance on mobile
if (isMobileDevice()) {
    document.addEventListener('DOMContentLoaded', function() {
        // Passive event listeners for better scroll performance
        document.addEventListener('scroll', () => {
            // Scroll animations already handle this
        }, { passive: true });
    });
}

// Responsive test interface
function adjustTestInterface() {
    const testHeader = document.querySelector('.test-header');
    const testButtons = document.querySelector('.test-buttons');
    
    if (isMobileDevice()) {
        if (testHeader) {
            testHeader.style.flexDirection = 'column';
            testHeader.style.alignItems = 'flex-start';
        }
        
        if (testButtons) {
            testButtons.style.flexDirection = 'column';
            testButtons.style.gap = '0.5rem';
            
            // Make buttons full width on mobile
            const btns = testButtons.querySelectorAll('button, .btn');
            btns.forEach(btn => {
                btn.style.width = '100%';
            });
        }
    }
}

// Call after test loads
window.addEventListener('load', adjustTestInterface);

// Listen for modal display and adjust
const originalDisplayQuestion = window.displayQuestion;
window.displayQuestion = function() {
    originalDisplayQuestion.apply(this, arguments);
    adjustTestInterface();
};

// Ensure proper touch scrolling in modals
document.addEventListener('DOMContentLoaded', function() {
    const modals = document.querySelectorAll('.modal-content');
    modals.forEach(modal => {
        modal.style.webkitOverflowScrolling = 'touch';
        modal.style.overscrollBehavior = 'contain';
    });
});
