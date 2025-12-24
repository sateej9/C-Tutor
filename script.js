// Progress Tracking System
class ProgressTracker {
    constructor() {
        this.storageKey = 'cppTutorProgress';
        this.completedTutorials = this.loadProgress();
    }

    loadProgress() {
        const saved = localStorage.getItem(this.storageKey);
        return saved ? JSON.parse(saved) : [];
    }

    saveProgress() {
        localStorage.setItem(this.storageKey, JSON.stringify(this.completedTutorials));
        this.updateProgressDisplay();
    }

    markComplete(index) {
        if (!this.completedTutorials.includes(index)) {
            this.completedTutorials.push(index);
            this.saveProgress();
        }
    }

    isComplete(index) {
        return this.completedTutorials.includes(index);
    }

    getProgress() {
        const total = 25;
        const completed = this.completedTutorials.length;
        return { completed, total, percentage: Math.round((completed / total) * 100) };
    }

    updateProgressDisplay() {
        const { completed, total, percentage } = this.getProgress();
        const remaining = total - completed;

        const completedCountEl = document.getElementById('completedCount');
        const progressPercentEl = document.getElementById('progressPercent');
        const remainingCountEl = document.getElementById('remainingCount');
        const progressBarFill = document.getElementById('progressBarFill');

        if (completedCountEl) completedCountEl.textContent = completed;
        if (progressPercentEl) progressPercentEl.textContent = percentage + '%';
        if (remainingCountEl) remainingCountEl.textContent = remaining;
        if (progressBarFill) progressBarFill.style.width = percentage + '%';

        this.updateTutorialList();

        // Check if 100% completed and show celebration
        if (percentage === 100) {
            showCelebration();
        }
    }

    updateTutorialList() {
        const list = document.getElementById('tutorialProgressList');
        if (!list) return;

        const tutorialNames = [
            'Getting Started', 'Variables & Data Types', 'Operators', 'Control Flow',
            'Functions', 'Arrays & Vectors', 'Pointers & References', 'Strings',
            'OOP', 'Inheritance', 'Polymorphism', 'File Handling', 'Exception Handling',
            'Templates', 'STL', 'Dynamic Memory', 'Operator Overloading', 'Namespaces',
            'Smart Pointers', 'Lambda Functions', 'Multithreading', 'Regular Expressions',
            'Move Semantics', 'Design Patterns', 'Advanced Tips'
        ];

        list.innerHTML = tutorialNames.map((name, idx) => `
            <div class="tutorial-item ${this.completedTutorials.includes(idx) ? 'completed' : ''}">
                <span class="tutorial-item-check">${this.completedTutorials.includes(idx) ? '✓' : '○'}</span>
                <span class="tutorial-item-name">${(idx + 1)}. ${name}</span>
                <button class="tutorial-item-btn ${this.completedTutorials.includes(idx) ? 'btn-checked' : ''}" onclick="progressTracker.toggleComplete(${idx})">
                    ${this.completedTutorials.includes(idx) ? 'Done' : 'Mark Done'}
                </button>
            </div>
        `).join('');
    }

    toggleComplete(index) {
        if (this.completedTutorials.includes(index)) {
            this.completedTutorials = this.completedTutorials.filter(i => i !== index);
        } else {
            this.completedTutorials.push(index);
        }
        this.saveProgress();
    }
}

let progressTracker;

// Function for new layout
function loadTutorial(index) {
    const tutorialBody = document.getElementById('tutorialBody');
    if (tutorialBody && tutorials[index]) {
        tutorialBody.innerHTML = tutorials[index].content;
        // Highlight code blocks
        document.querySelectorAll('pre code').forEach(block => {
            hljs.highlightElement(block);
        });
        // Scroll to top
        window.scrollTo(0, 0);
    }
}

function toggleDarkMode() {
    document.body.classList.toggle('dark-mode');
    localStorage.setItem('darkMode', document.body.classList.contains('dark-mode'));
}

// Load dark mode preference
window.addEventListener('DOMContentLoaded', function() {
    const darkMode = localStorage.getItem('darkMode') === 'true';
    if (darkMode) {
        document.body.classList.add('dark-mode');
    }
});

// Upgrade button functionality
document.addEventListener('DOMContentLoaded', function() {
    const upgradeBtn = document.querySelector('.btn-premium');
    if (upgradeBtn) {
        upgradeBtn.addEventListener('click', function() {
            alert('🚀 Premium Features Coming Soon!\n\nUpgrade your account to:\n✓ Remove ads\n✓ Access to premium exercises\n✓ Certificate of completion\n✓ Priority support');
        });
    }

    // Exercise checkbox functionality
    const checkboxes = document.querySelectorAll('.option .checkbox');
    checkboxes.forEach(checkbox => {
        checkbox.addEventListener('click', function() {
            const option = this.parentElement;
            const allOptions = option.parentElement.querySelectorAll('.option');
            allOptions.forEach(opt => opt.classList.remove('selected'));
            option.classList.add('selected');
            this.textContent = '☑';
            allOptions.forEach(opt => {
                if (opt !== option) {
                    opt.querySelector('.checkbox').textContent = '☐';
                }
            });
        });
    });

    // Submit answer button
    const submitBtn = document.querySelector('.exercises-section .btn-primary');
    if (submitBtn) {
        submitBtn.addEventListener('click', function() {
            const selected = document.querySelector('.exercise-options .option.selected');
            if (selected) {
                const answer = selected.querySelector('span:last-child').textContent;
                if (answer.includes('container')) {
                    alert('✓ Correct! A variable is a named container for storing values.');
                } else {
                    alert('✗ Incorrect. Try again! A variable is a named container for storing values.');
                }
            } else {
                alert('Please select an answer first!');
            }
        });
    }

    // See all exercises button
    const seeExercisesBtn = document.querySelector('.exercises-section .btn-secondary');
    if (seeExercisesBtn) {
        seeExercisesBtn.addEventListener('click', function() {
            alert('📚 Exercises Section\n\nAvailable exercises:\n1. Variables in C++\n2. Data types\n3. Operators\n4. Control Flow\n5. Functions\n\nMore coming soon!');
        });
    }

    // Start Quiz button
    const startQuizBtn = document.querySelector('.quiz-section .btn-primary');
    if (startQuizBtn) {
        startQuizBtn.addEventListener('click', function() {
            const quizWindow = window.open('', 'Quiz', 'width=600,height=700');
            quizWindow.document.write(`
                <!DOCTYPE html>
                <html>
                <head>
                    <title>C++ Quiz</title>
                    <style>
                        * { margin: 0; padding: 0; box-sizing: border-box; }
                        body { font-family: Arial; background: #fff5e6; padding: 2rem; }
                        .quiz-container { max-width: 600px; margin: 0 auto; background: white; padding: 2rem; border-radius: 8px; }
                        h1 { color: #ff8c00; margin-bottom: 1.5rem; }
                        .question { margin-bottom: 1.5rem; }
                        label { display: block; margin: 0.5rem 0; }
                        input[type="radio"] { margin-right: 0.5rem; }
                        button { background: #ff8c00; color: white; padding: 0.8rem 1.5rem; border: none; border-radius: 4px; cursor: pointer; font-weight: bold; }
                        button:hover { background: #ff7a00; }
                        .result { margin-top: 1rem; padding: 1rem; border-radius: 4px; text-align: center; }
                        .correct { background: #d4edda; color: #155724; }
                        .incorrect { background: #f8d7da; color: #721c24; }
                    </style>
                </head>
                <body>
                    <div class="quiz-container">
                        <h1>C++ Quiz - 5 Questions</h1>
                        <div id="quiz"></div>
                        <button onclick="submitQuiz()">Submit Quiz</button>
                        <div id="result"></div>
                    </div>
                    <script>
                        const questions = [
                            { q: 'What does C++ stand for?', opts: ['C Plus Plus', 'C Programming', 'Code Plus'], ans: 0 },
                            { q: 'Which is the correct header for input/output?', opts: ['<iostream>', '<stdio>', '<input>'], ans: 0 },
                            { q: 'What is the entry point of a C++ program?', opts: ['start()', 'main()', 'begin()'], ans: 1 },
                            { q: 'Which is NOT a data type in C++?', opts: ['int', 'string', 'script'], ans: 2 },
                            { q: 'What is the output operator in C++?', opts: ['<<', '>>', '||'], ans: 0 }
                        ];
                        
                        const quizDiv = document.getElementById('quiz');
                        questions.forEach((q, i) => {
                            let html = '<div class="question"><p><strong>' + (i+1) + '. ' + q.q + '</strong></p>';
                            q.opts.forEach((opt, j) => {
                                html += '<label><input type="radio" name="q' + i + '" value="' + j + '"> ' + opt + '</label>';
                            });
                            html += '</div>';
                            quizDiv.innerHTML += html;
                        });
                        
                        function submitQuiz() {
                            let score = 0;
                            questions.forEach((q, i) => {
                                const selected = document.querySelector('input[name="q' + i + '"]:checked');
                                if (selected && parseInt(selected.value) === q.ans) score++;
                            });
                            const resultDiv = document.getElementById('result');
                            const percentage = (score / questions.length) * 100;
                            resultDiv.innerHTML = '<div class="result ' + (percentage >= 60 ? 'correct' : 'incorrect') + '"><p>Your Score: ' + score + '/' + questions.length + ' (' + Math.round(percentage) + '%)</p><p>' + (percentage >= 60 ? '✓ Pass!' : '✗ Try Again!') + '</p></div>';
                        }
                    </script>
                </body>
                </html>
            `);
        });
    }

    // Get Certified button
    const getCertBtn = document.querySelector('.certification-section .btn-primary');
    if (getCertBtn) {
        getCertBtn.addEventListener('click', function() {
            const { completed, total } = progressTracker.getProgress();
            if (completed === total) {
                alert('🎓 Congratulations!\n\nYou have successfully completed all 25 C++ tutorials!\n\nYour certificate has been generated and can be downloaded from your account.');
            } else {
                alert('⏳ Almost There!\n\nComplete all ' + total + ' tutorials to earn your C++ certificate.\nCurrent progress: ' + completed + '/' + total);
            }
        });
    }

    // Video navigation buttons
    const videoBtns = document.querySelectorAll('.video-nav .btn-secondary');
    if (videoBtns.length >= 2) {
        videoBtns[0].addEventListener('click', function() {
            alert('← Previous Video\n\nThis would navigate to the previous video in the playlist.');
        });
        videoBtns[1].addEventListener('click', function() {
            alert('Next Video →\n\nThis would navigate to the next video in the playlist.');
        });
    }

    // Reference cards click functionality
    const referenceCards = document.querySelectorAll('.reference-card');
    referenceCards.forEach(card => {
        card.addEventListener('click', function() {
            const title = this.querySelector('h4').textContent;
            alert('📖 ' + title + '\n\nDetailed reference page for:\n' + title + '\n\nThis section contains comprehensive documentation and examples.');
        });
    });

    // Footer links
    const footerLinks = document.querySelectorAll('.footer a');
    footerLinks.forEach(link => {
        if (link.getAttribute('href') === '#') {
            link.addEventListener('click', function(e) {
                e.preventDefault();
                const text = this.textContent;
                alert('📚 ' + text + '\n\nNavigating to: ' + text);
            });
        }
    });
});

// Enhanced Sidebar Link Handlers with Accessibility
function initializeSidebarLinks() {
    const sidebarLinks = document.querySelectorAll('.sidebar-menu a');
    
    sidebarLinks.forEach(link => {
        // Add keyboard support (Enter and Space)
        link.addEventListener('keypress', function(e) {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                this.click();
            }
        });
        
        // Add visual feedback
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            // Remove previous active state
            sidebarLinks.forEach(l => l.parentElement.classList.remove('active'));
            
            // Add active state to clicked link
            this.parentElement.classList.add('active');
        });
    });
}

// Loading Animation
window.addEventListener('load', function() {
    // Initialize progress tracker
    progressTracker = new ProgressTracker();
    progressTracker.updateProgressDisplay();

    // Initialize sidebar links
    initializeSidebarLinks();

    const loadingSpinner = document.getElementById('loadingSpinner');
    if (loadingSpinner) {
        setTimeout(() => {
            loadingSpinner.classList.add('hidden');
        }, 1500);
    }
    
    // Load first tutorial on page load
    const tutorialBody = document.getElementById('tutorialBody');
    if (tutorialBody && tutorials[0]) {
        tutorialBody.innerHTML = tutorials[0].content;
        document.querySelectorAll('pre code').forEach(block => {
            hljs.highlightElement(block);
        });
        // Mark first link as active
        const firstLink = document.querySelector('.sidebar-menu li:first-child');
        if (firstLink) {
            firstLink.classList.add('active');
        }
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
    },
    {
        title: "Smart Pointers",
        content: `
            <div class="tutorial-content">
                <h2>19. Smart Pointers</h2>
                <p>Smart pointers automatically manage memory and prevent memory leaks.</p>
                
                <h3>Types of Smart Pointers</h3>
                <ul>
                    <li><code>unique_ptr</code> - Exclusive ownership of an object</li>
                    <li><code>shared_ptr</code> - Shared ownership of an object</li>
                    <li><code>weak_ptr</code> - Non-owning reference to shared_ptr</li>
                </ul>
                
                <h3>unique_ptr Example</h3>
                <p class="example-label">Example: unique_ptr</p>
                <pre><code class="language-cpp">#include &lt;iostream&gt;
#include &lt;memory&gt;
using namespace std;

class Person {
public:
    Person(string name) { cout << name << " created" << endl; }
    ~Person() { cout << "Destroyed" << endl; }
};

int main() {
    {
        unique_ptr&lt;Person&gt; p1(new Person("Alice"));
        // p1 automatically deleted when scope ends
    }
    return 0;
}</code></pre>
                
                <h3>shared_ptr Example</h3>
                <pre><code class="language-cpp">shared_ptr&lt;Person&gt; p1(new Person("Bob"));
shared_ptr&lt;Person&gt; p2 = p1;  // Both share ownership
cout << p1.use_count() << endl;  // Output: 2</code></pre>
                
                <h3>Benefits</h3>
                <ul>
                    <li>Automatic memory management</li>
                    <li>Prevents memory leaks</li>
                    <li>Exception-safe</li>
                    <li>Clear ownership semantics</li>
                </ul>
            </div>
        `
    },
    {
        title: "Lambda Functions",
        content: `
            <div class="tutorial-content">
                <h2>20. Lambda Functions</h2>
                <p>Lambda functions are inline anonymous functions useful for short, simple operations.</p>
                
                <h3>Lambda Syntax</h3>
                <pre><code class="language-cpp">[capture](parameters) -&gt; return_type {
    // function body
}</code></pre>
                
                <h3>Basic Example</h3>
                <p class="example-label">Example: Simple Lambda</p>
                <pre><code class="language-cpp">#include &lt;iostream&gt;
using namespace std;

int main() {
    // Lambda with no parameters
    auto greet = []() { cout << "Hello!" << endl; };
    greet();
    
    // Lambda with parameters
    auto add = [](int a, int b) { return a + b; };
    cout << add(5, 3) << endl;  // Output: 8
    
    return 0;
}</code></pre>
                
                <h3>Capture Clause</h3>
                <pre><code class="language-cpp">int x = 10;
auto add_x = [x](int a) { return a + x; };  // Capture by value
cout << add_x(5) << endl;  // Output: 15

auto multiply_x = [&x](int a) { return a * x; };  // Capture by reference
x = 20;
cout << multiply_x(5) << endl;  // Output: 100</code></pre>
                
                <h3>With STL</h3>
                <pre><code class="language-cpp">vector&lt;int&gt; nums = {1, 2, 3, 4, 5};
sort(nums.begin(), nums.end(), 
     [](int a, int b) { return a &gt; b; });  // Sort descending</code></pre>
            </div>
        `
    },
    {
        title: "Multithreading",
        content: `
            <div class="tutorial-content">
                <h2>21. Multithreading</h2>
                <p>Multithreading allows concurrent execution of code for better performance.</p>
                
                <h3>Creating Threads</h3>
                <p class="example-label">Example: Basic Threading</p>
                <pre><code class="language-cpp">#include &lt;iostream&gt;
#include &lt;thread&gt;
using namespace std;

void printNumbers() {
    for (int i = 0; i &lt; 5; i++) {
        cout << i << " ";
    }
}

int main() {
    thread t1(printNumbers);
    thread t2(printNumbers);
    
    t1.join();  // Wait for thread 1 to finish
    t2.join();  // Wait for thread 2 to finish
    
    return 0;
}</code></pre>
                
                <h3>Thread with Parameters</h3>
                <pre><code class="language-cpp">void printMessage(string msg) {
    cout << msg << endl;
}

thread t(printMessage, "Hello from thread!");
t.join();</code></pre>
                
                <h3>Mutex for Synchronization</h3>
                <pre><code class="language-cpp">#include &lt;mutex&gt;

mutex mtx;

void critical_section() {
    mtx.lock();
    cout << "Safe access" << endl;
    mtx.unlock();
}</code></pre>
                
                <h3>Key Concepts</h3>
                <ul>
                    <li>Create threads with std::thread</li>
                    <li>Use join() to wait for completion</li>
                    <li>Use mutex for thread synchronization</li>
                    <li>Avoid race conditions</li>
                </ul>
            </div>
        `
    },
    {
        title: "Regular Expressions",
        content: `
            <div class="tutorial-content">
                <h2>22. Regular Expressions</h2>
                <p>Regular expressions are patterns for matching and manipulating strings.</p>
                
                <h3>Basic Pattern Matching</h3>
                <p class="example-label">Example: Regex Basics</p>
                <pre><code class="language-cpp">#include &lt;iostream&gt;
#include &lt;regex&gt;
using namespace std;

int main() {
    string text = "Hello123World456";
    regex pattern("[0-9]+");  // Match digits
    
    smatch match;
    if (regex_search(text, match, pattern)) {
        cout << "Found: " << match[0] << endl;  // Output: 123
    }
    
    return 0;
}</code></pre>
                
                <h3>Common Patterns</h3>
                <pre><code class="language-cpp">regex email("[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\\.[a-zA-Z]{2,}");
regex phone("[0-9]{3}-[0-9]{3}-[0-9]{4}");
regex word("\\\\b[a-z]+\\\\b");  // Match words</code></pre>
                
                <h3>String Replacement</h3>
                <pre><code class="language-cpp">string text = "Hello 123 World";
string result = regex_replace(text, regex("[0-9]+"), "###");
// Output: Hello ### World</code></pre>
                
                <h3>Match All Occurrences</h3>
                <pre><code class="language-cpp">sregex_iterator it(text.begin(), text.end(), pattern);
sregex_iterator end;
for (; it != end; ++it) {
    cout << it-&gt;str() << endl;
}</code></pre>
            </div>
        `
    },
    {
        title: "Move Semantics",
        content: `
            <div class="tutorial-content">
                <h2>23. Move Semantics</h2>
                <p>Move semantics improve performance by avoiding unnecessary copies.</p>
                
                <h3>Rvalue References</h3>
                <p class="example-label">Example: Move Constructor</p>
                <pre><code class="language-cpp">#include &lt;iostream&gt;
using namespace std;

class MyClass {
private:
    int* data;
public:
    // Copy constructor
    MyClass(const MyClass& other) {
        data = new int(*other.data);
    }
    
    // Move constructor
    MyClass(MyClass&& other) noexcept {
        data = other.data;
        other.data = nullptr;
    }
};

int main() {
    MyClass obj1;
    MyClass obj2 = move(obj1);  // Uses move constructor
    return 0;
}</code></pre>
                
                <h3>Move Assignment Operator</h3>
                <pre><code class="language-cpp">MyClass& operator=(MyClass&& other) noexcept {
    if (this != &other) {
        delete data;
        data = other.data;
        other.data = nullptr;
    }
    return *this;
}</code></pre>
                
                <h3>Benefits</h3>
                <ul>
                    <li>Avoid expensive copies</li>
                    <li>Improve performance</li>
                    <li>Enable efficient resource management</li>
                    <li>Useful for temporary objects</li>
                </ul>
                
                <h3>std::move</h3>
                <pre><code class="language-cpp">vector&lt;string&gt; vec;
string str = "Hello";
vec.push_back(move(str));  // Move instead of copy</code></pre>
            </div>
        `
    },
    {
        title: "Design Patterns",
        content: `
            <div class="tutorial-content">
                <h2>24. Design Patterns</h2>
                <p>Design patterns are proven solutions to common programming problems.</p>
                
                <h3>Singleton Pattern</h3>
                <p class="example-label">Example: Singleton</p>
                <pre><code class="language-cpp">class Singleton {
private:
    static Singleton* instance;
    Singleton() {}
public:
    static Singleton* getInstance() {
        if (instance == nullptr) {
            instance = new Singleton();
        }
        return instance;
    }
};

Singleton* Singleton::instance = nullptr;</code></pre>
                
                <h3>Factory Pattern</h3>
                <pre><code class="language-cpp">class Shape {
public:
    virtual void draw() = 0;
};

class Circle : public Shape {
public:
    void draw() override { cout << "Circle" << endl; }
};

class ShapeFactory {
public:
    static Shape* createShape(string type) {
        if (type == "circle") return new Circle();
        return nullptr;
    }
};</code></pre>
                
                <h3>Observer Pattern</h3>
                <pre><code class="language-cpp">class Observer {
public:
    virtual void update() = 0;
};

class Subject {
private:
    vector&lt;Observer*&gt; observers;
public:
    void attach(Observer* obs) {
        observers.push_back(obs);
    }
    
    void notify() {
        for (auto obs : observers) {
            obs-&gt;update();
        }
    }
};</code></pre>
                
                <h3>Common Patterns</h3>
                <ul>
                    <li>Creational: Singleton, Factory, Builder</li>
                    <li>Structural: Adapter, Decorator, Facade</li>
                    <li>Behavioral: Observer, Strategy, Command</li>
                </ul>
            </div>
        `
    },
    {
        title: "Advanced Tips & Tricks",
        content: `
            <div class="tutorial-content">
                <h2>25. Advanced Tips & Tricks</h2>
                <p>Useful tips and techniques for professional C++ development.</p>
                
                <h3>RAII (Resource Acquisition Is Initialization)</h3>
                <p class="example-label">Example: RAII</p>
                <pre><code class="language-cpp">class File {
private:
    FILE* handle;
public:
    File(const char* name) {
        handle = fopen(name, "r");
    }
    ~File() {
        if (handle) fclose(handle);
    }
};

// File automatically closed when scope ends
{
    File f("data.txt");
}</code></pre>
                
                <h3>Type Traits</h3>
                <pre><code class="language-cpp">#include &lt;type_traits&gt;

template&lt;typename T&gt;
void process(T value) {
    if (is_integral_v&lt;T&gt;) {
        cout << "Integer type" << endl;
    } else if (is_floating_point_v&lt;T&gt;) {
        cout << "Floating point" << endl;
    }
}</code></pre>
                
                <h3>Variadic Templates</h3>
                <pre><code class="language-cpp">template&lt;typename... Args&gt;
void print(Args... args) {
    // Process variable number of arguments
}

print(1, 2.5, "hello");  // Works with any number of args</code></pre>
                
                <h3>Best Practices</h3>
                <ul>
                    <li>Use const correctness</li>
                    <li>Prefer references over pointers</li>
                    <li>Use auto for cleaner code</li>
                    <li>Write exception-safe code</li>
                    <li>Use smart pointers instead of raw pointers</li>
                    <li>Profile before optimizing</li>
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

// ============ CODE COMPILER FUNCTIONALITY ============

// Default code templates
const defaultCode = `#include <iostream>
using namespace std;

int main() {
    cout << "Hello World!" << endl;
    return 0;
}`;

// Judge0 API configuration
const JUDGE0_API = 'https://judge0-ce.p.rapidapi.com/submissions';
const JUDGE0_HOST = 'judge0-ce.p.rapidapi.com';

// Function to run code using Judge0 API
async function runCode() {
    const codeEditor = document.getElementById('codeEditor');
    const outputBox = document.getElementById('codeOutput');
    const statusEl = document.getElementById('executionStatus');
    const runBtn = document.querySelector('.btn-run');
    
    if (!codeEditor) return;

    const code = codeEditor.value;
    
    if (!code.trim()) {
        outputBox.textContent = 'Error: No code to run!';
        statusEl.textContent = 'Failed';
        statusEl.className = 'error';
        return;
    }

    // Disable run button and show loading state
    runBtn.disabled = true;
    runBtn.textContent = '⏳ Running...';
    statusEl.textContent = 'Compiling...';
    statusEl.className = 'running';
    outputBox.textContent = 'Compiling and running code...';

    try {
        // First, submit the code for compilation and execution
        const response = await fetch('https://judge0-ce.p.rapidapi.com/submissions?base64_encoded=false&wait=true', {
            method: 'POST',
            headers: {
                'x-rapidapi-key': 'e5e0d46d9amsh8fbef9f2fc50f7cp101cfajsn96e6a6f06d5b',
                'x-rapidapi-host': 'judge0-ce.p.rapidapi.com',
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                language_id: 54, // C++ (GCC 9.2.0)
                source_code: code,
                stdin: '',
                expected_output: ''
            })
        });

        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }

        const result = await response.json();

        // Display results
        if (result.status_id === 3) { // Accepted
            outputBox.textContent = result.stdout || '(No output)';
            statusEl.textContent = '✓ Success';
            statusEl.className = 'success';
        } else if (result.status_id === 5) { // Compilation Error
            outputBox.textContent = result.compile_output || 'Compilation error';
            statusEl.textContent = '✗ Compilation Error';
            statusEl.className = 'error';
        } else if (result.status_id === 6) { // Runtime Error
            outputBox.textContent = result.stderr || 'Runtime error';
            statusEl.textContent = '✗ Runtime Error';
            statusEl.className = 'error';
        } else if (result.status_id === 4) { // Time Limit Exceeded
            outputBox.textContent = 'Time limit exceeded';
            statusEl.textContent = '✗ TLE';
            statusEl.className = 'error';
        } else {
            // In progress - poll for results
            const statusId = result.token;
            let attempts = 0;
            const maxAttempts = 10;

            while (attempts < maxAttempts) {
                attempts++;
                await new Promise(resolve => setTimeout(resolve, 1000));

                const statusResponse = await fetch(`https://judge0-ce.p.rapidapi.com/submissions/${statusId}`, {
                    headers: {
                        'x-rapidapi-key': 'e5e0d46d9amsh8fbef9f2fc50f7cp101cfajsn96e6a6f06d5b',
                        'x-rapidapi-host': 'judge0-ce.p.rapidapi.com'
                    }
                });

                const statusResult = await statusResponse.json();

                if (statusResult.status_id >= 3) {
                    if (statusResult.status_id === 3) {
                        outputBox.textContent = statusResult.stdout || '(No output)';
                        statusEl.textContent = '✓ Success';
                        statusEl.className = 'success';
                    } else {
                        outputBox.textContent = statusResult.stderr || statusResult.compile_output || 'Error occurred';
                        statusEl.textContent = '✗ Error';
                        statusEl.className = 'error';
                    }
                    break;
                }
            }
        }
    } catch (error) {
        console.error('Error running code:', error);
        outputBox.textContent = `Error: ${error.message}\n\nMake sure your code is valid C++ and doesn't rely on file I/O or external libraries.`;
        statusEl.textContent = '✗ Error';
        statusEl.className = 'error';
    } finally {
        // Re-enable run button
        runBtn.disabled = false;
        runBtn.textContent = '▶ Run Code';
    }
}

// Function to reset code to default
function resetCode() {
    const codeEditor = document.getElementById('codeEditor');
    if (codeEditor) {
        codeEditor.value = defaultCode;
        codeEditor.focus();
    }
}

// Function to clear output
function clearOutput() {
    const outputBox = document.getElementById('codeOutput');
    const statusEl = document.getElementById('executionStatus');
    if (outputBox) {
        outputBox.textContent = 'Run code to see output here...';
    }
    if (statusEl) {
        statusEl.textContent = '';
        statusEl.className = '';
    }
}

// Initialize compiler on page load
window.addEventListener('load', function() {
    const codeEditor = document.getElementById('codeEditor');
    if (codeEditor) {
        // Set initial code
        if (codeEditor.value === '') {
            codeEditor.value = defaultCode;
        }

        // Add keyboard shortcut: Ctrl+Enter to run code
        codeEditor.addEventListener('keydown', function(e) {
            if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
                e.preventDefault();
                runCode();
            }
        });

        // Add support for Tab key in textarea
        codeEditor.addEventListener('keydown', function(e) {
            if (e.key === 'Tab') {
                e.preventDefault();
                const start = this.selectionStart;
                const end = this.selectionEnd;
                this.value = this.value.substring(0, start) + '\t' + this.value.substring(end);
                this.selectionStart = this.selectionEnd = start + 1;
            }
        });
    }
});

// ============ CELEBRATION SYSTEM ============

function showCelebration() {
    console.log('showCelebration called');
    
    const modal = document.getElementById('celebrationModal');
    if (!modal) {
        console.log('Modal not found');
        return;
    }

    // Show the modal with a slight delay to ensure rendering
    setTimeout(() => {
        modal.classList.add('show');
        console.log('Modal shown');
        
        // Start confetti animation
        startConfetti();
        
        // Play celebration sound
        playCelebrationSound();
    }, 100);
}

function closeCelebration() {
    const modal = document.getElementById('celebrationModal');
    if (modal) {
        modal.classList.remove('show');
    }
    stopConfetti();
}

// Confetti animation
function startConfetti() {
    const canvas = document.getElementById('confetti');
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const confettiPieces = [];
    const confettiCount = 150;
    const colors = ['#ff8c00', '#ff6b35', '#ffa500', '#ffb84d', '#ffd699', '#fff', '#000'];

    // Create confetti pieces
    for (let i = 0; i < confettiCount; i++) {
        confettiPieces.push({
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height - canvas.height,
            vx: (Math.random() - 0.5) * 8,
            vy: Math.random() * 5 + 5,
            size: Math.random() * 3 + 2,
            color: colors[Math.floor(Math.random() * colors.length)],
            rotation: Math.random() * Math.PI * 2,
            rotationVel: (Math.random() - 0.5) * 0.2
        });
    }

    function animate() {
        // Clear canvas
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        // Update and draw confetti
        for (let piece of confettiPieces) {
            piece.x += piece.vx;
            piece.y += piece.vy;
            piece.vy += 0.2; // Gravity
            piece.rotation += piece.rotationVel;

            // Draw confetti piece
            ctx.save();
            ctx.translate(piece.x, piece.y);
            ctx.rotate(piece.rotation);
            ctx.fillStyle = piece.color;
            ctx.fillRect(-piece.size / 2, -piece.size / 2, piece.size, piece.size);
            ctx.restore();
        }

        // Stop animation when confetti falls below screen
        const allBelow = confettiPieces.every(p => p.y > canvas.height);
        if (!allBelow) {
            requestAnimationFrame(animate);
        }
    }

    animate();
}

function stopConfetti() {
    const canvas = document.getElementById('confetti');
    if (canvas) {
        const ctx = canvas.getContext('2d');
        ctx.clearRect(0, 0, canvas.width, canvas.height);
    }
}

function playCelebrationSound() {
    // Create a simple beep sound using Web Audio API
    try {
        const audioContext = new (window.AudioContext || window.webkitAudioContext)();
        const notes = [523.25, 587.33, 659.25, 783.99]; // C5, D5, E5, G5

        let currentTime = audioContext.currentTime;
        notes.forEach((frequency, index) => {
            const osc = audioContext.createOscillator();
            const gain = audioContext.createGain();

            osc.frequency.value = frequency;
            osc.type = 'sine';
            
            gain.gain.setValueAtTime(0.3, currentTime);
            gain.gain.exponentialRampToValueAtTime(0.01, currentTime + 0.2);

            osc.connect(gain);
            gain.connect(audioContext.destination);

            osc.start(currentTime + index * 0.15);
            osc.stop(currentTime + index * 0.15 + 0.2);
        });
    } catch (e) {
        // Audio context not available, continue silently
    }
}

// Test celebration function (for debugging)
window.testCelebration = function() {
    console.log('Testing celebration...');
    showCelebration();
};

