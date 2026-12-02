export interface CodeLineExplanation {
  lineNumber: number;
  text: string;
}

export interface CodeExample {
  id: string;
  title: string;
  codeDefinition: string;
  code: string;
  howItWorks: string;
  sampleOutput?: string;
  lineExplanations: CodeLineExplanation[];
}

export interface ConceptDefinition {
  term: string;
  definition: string;
  analogy?: string;
}

export interface DataTable {
  headers: string[];
  rows: string[][];
}

export interface PamphletSection {
  id: string;
  heading: string;
  intro?: string;
  definitions: ConceptDefinition[];
  table?: DataTable;
  calloutNote?: {
    label: string;
    text: string;
  };
  steps?: string[];
  codeExamples?: CodeExample[];
}

export interface MasteryCheck {
  id: string;
  question: string;
  hint: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface PamphletPage {
  pageNumber: number;
  shortTitle: string;
  title: string;
  subtitle: string;
  topic: string;
  readTime: string;
  coreDefinition: ConceptDefinition;
  sections: PamphletSection[];
  masteryCheck: MasteryCheck;
}

export interface GlossaryItem {
  term: string;
  category: 'Core Concept' | 'Python Syntax' | 'Data & Logic' | 'Missed Essentials';
  pageRef: number;
  definition: string;
  codeExample?: string;
  codeDefinition?: string;
}

export const PAMPHLET_PAGES: PamphletPage[] = [
  {
    pageNumber: 1,
    shortTitle: 'Welcome to Code',
    title: '01. Welcome to the World of Code',
    subtitle: 'Understand what code is, how computers read binary, and how algorithms plan every app.',
    topic: 'Foundations',
    readTime: '3 min',
    coreDefinition: {
      term: 'Code',
      definition:
        'Code is a set of step-by-step instructions written in a special language that a computer can understand and follow to perform a task.',
      analogy:
        'Think of a computer like an ultra-fast chef with zero common sense. Tell a human "make a sandwich" and they know what to do. Tell a computer, and it needs exact steps: open the bag, take out two slices, unscrew the jar, spread the peanut butter.'
    },
    sections: [
      {
        id: 'p1-coding',
        heading: 'Coding vs. Machine Language',
        intro:
          'Computers do not naturally speak English. Deep inside their chips, they only process millions of tiny electrical switches turning ON and OFF.',
        definitions: [
          {
            term: 'Coding (Programming)',
            definition:
              'The act of writing, testing, and fixing instructions so a computer builds an app, runs a game, or solves a problem.'
          },
          {
            term: 'Machine Code (Binary)',
            definition:
              'The language of 1s and 0s that computer hardware understands directly, where 1 means switch ON and 0 means switch OFF.'
          },
          {
            term: 'High-Level Language',
            definition:
              'A human-friendly coding language (like Python, JavaScript, or Java) that uses readable English words. A behind-the-scenes translator called an interpreter turns Python into Binary automatically.'
          }
        ],
        codeExamples: [
          {
            id: 'p1-binary-vs-python',
            title: 'High-Level Python vs. Binary Machine Code',
            codeDefinition:
              'Definition of this code: A side-by-side comparison showing how one simple human-readable Python instruction translates into 8-bit binary switch signals for the computer processor.',
            code: `# High-level Python code (human-friendly)
print("A")

# What the letter "A" looks like in Binary (ASCII 65)
# 01000001`,
            howItWorks:
              'You write clean English-like Python commands, and Python’s interpreter converts each letter and command into 1s and 0s for your CPU.',
            sampleOutput: 'A',
            lineExplanations: [
              { lineNumber: 1, text: 'A comment explaining this line is written in Python.' },
              { lineNumber: 2, text: 'Tells Python to display the letter A on screen.' },
              { lineNumber: 4, text: 'A comment introducing the binary equivalent.' },
              { lineNumber: 5, text: 'Binary pattern 01000001 equals 65 in decimal, which represents uppercase "A".' }
            ]
          }
        ]
      },
      {
        id: 'p1-algorithm',
        heading: 'What is an Algorithm?',
        intro: 'Before writing a single line of code, programmers design a clear plan called an algorithm.',
        definitions: [
          {
            term: 'Algorithm',
            definition:
              'A step-by-step recipe or plan for solving a problem or completing a task in exact order.'
          }
        ],
        steps: [
          'Pick up your phone from the desk.',
          'Tap the screen to wake it up.',
          'IF Face ID recognizes you, unlock the home screen.',
          'ELSE, ask the user for the 6-digit passcode.'
        ]
      }
    ],
    masteryCheck: {
      id: 'mc-1',
      question: 'Why do programmers write in Python instead of raw Binary (1s and 0s)?',
      hint: 'Think about how readable 01000001 is compared to English words.',
      options: [
        'Computers cannot run Binary anymore.',
        'Python uses human-friendly words and automatically translates them into Binary for the hardware.',
        'Binary only works for math, not text or games.',
        'Python runs without needing electricity.'
      ],
      correctIndex: 1,
      explanation:
        'Python is a high-level language designed for humans to read and write easily, while an interpreter translates it into the Binary 1s and 0s the CPU understands.'
    }
  },
  {
    pageNumber: 2,
    shortTitle: 'Talking to Computers',
    title: '02. Syntax, Output, Input & Comments',
    subtitle: 'Learn how computers speak to you, listen to your typing, and ignore personal notes.',
    topic: 'I/O & Syntax',
    readTime: '4 min',
    coreDefinition: {
      term: 'Syntax',
      definition:
        'Syntax is the grammar and spelling rulebook of a coding language. Just like English requires periods and capital letters, Python requires exact lowercase keywords, quotes, and parentheses.',
      analogy:
        'If you spell "print" with a capital P, Python treats it like an unknown word and stops with a Syntax Error.'
    },
    sections: [
      {
        id: 'p2-output',
        heading: 'Output with print()',
        definitions: [
          {
            term: 'Output',
            definition:
              'Any information the computer displays or sends out to the user on the screen, speaker, or printer.'
          }
        ],
        codeExamples: [
          {
            id: 'p2-print',
            title: 'Displaying Text and Numbers',
            codeDefinition:
              'Definition of this code: The print() command instructs Python to output whatever value is placed inside the parentheses onto the user’s screen.',
            code: `print("Hello, 8th Grade!")
print(2026)`,
            howItWorks:
              'Text (called a String) must always be wrapped inside quotation marks (" "). Numbers can go straight inside parentheses without quotes.',
            sampleOutput: 'Hello, 8th Grade!\n2026',
            lineExplanations: [
              { lineNumber: 1, text: 'Prints the exact text message "Hello, 8th Grade!" to the screen.' },
              { lineNumber: 2, text: 'Prints the whole number 2026 without needing quotation marks.' }
            ]
          }
        ]
      },
      {
        id: 'p2-input-comments',
        heading: 'Input and Code Comments',
        definitions: [
          {
            term: 'Input',
            definition:
              'Information the user types or gives into the computer. The input() command pauses the program, asks a question, and waits for Enter.'
          },
          {
            term: 'Comment (#)',
            definition:
              'A note left inside the code for humans to read. Python completely ignores anything on a line after the # symbol.'
          }
        ],
        codeExamples: [
          {
            id: 'p2-input-comment',
            title: 'Asking the User & Writing Notes',
            codeDefinition:
              'Definition of this code: Uses # to write human-only notes and input() to pause the program and collect a text response from the keyboard.',
            code: `# This is a comment. The computer skips this line!
input("What is your favorite video game? ")
print("Nice choice!") # Inline comment explaining this line`,
            howItWorks:
              'Line 1 is skipped. Line 2 prints the prompt and waits for the user to type and press Enter. Line 3 runs right after.',
            sampleOutput: 'What is your favorite video game? Minecraft\nNice choice!',
            lineExplanations: [
              { lineNumber: 1, text: 'Starts with #, so Python skips the entire line.' },
              { lineNumber: 2, text: 'Displays the question and pauses until the user types an answer.' },
              { lineNumber: 3, text: 'Prints "Nice choice!" and ignores the note after #.' }
            ]
          }
        ]
      }
    ],
    masteryCheck: {
      id: 'mc-2',
      question: 'What happens if you run Print("Hi") with an uppercase P in Python?',
      hint: 'Check the definition of Syntax and Python’s rule about lowercase keywords.',
      options: [
        'It prints "HI" in all capital letters.',
        'It prints "Hi" normally.',
        'It causes an error because Python syntax is case-sensitive.',
        'It turns the line into a comment.'
      ],
      correctIndex: 2,
      explanation:
        'Python is case-sensitive: print must be all lowercase. Writing Print breaks Python syntax rules and causes a NameError / syntax issue.'
    }
  },
  {
    pageNumber: 3,
    shortTitle: 'Variables & Types',
    title: '03. Memory Boxes: Variables & Data Types',
    subtitle: 'Store information inside labeled memory lockers and master the 4 core data types.',
    topic: 'Memory & Types',
    readTime: '4 min',
    coreDefinition: {
      term: 'Variable',
      definition:
        'A labeled storage box in the computer’s memory where you can save a piece of information, look it up later, or update it while the program runs.',
      analogy:
        'Just like a school locker with your name on it, or a scoreboard that changes points throughout a basketball game.'
    },
    sections: [
      {
        id: 'p3-variables',
        heading: 'Creating & Updating Variables',
        definitions: [
          {
            term: 'Assignment Operator (=)',
            definition:
              'In coding, a single = sign does not mean "equals" like in math class—it means "store the value on the right inside the variable box on the left."'
          }
        ],
        codeExamples: [
          {
            id: 'p3-vars',
            title: 'Storing Player Data in Variables',
            codeDefinition:
              'Definition of this code: Creates two labeled memory variables (player_name and score), stores data inside them using =, and prints their stored contents.',
            code: `player_name = "Alex"
score = 100
print(player_name)
print(score)`,
            howItWorks:
              'Notice there are no quotes around player_name inside print(player_name). Without quotes, Python opens the box and prints what is inside ("Alex").',
            sampleOutput: 'Alex\n100',
            lineExplanations: [
              { lineNumber: 1, text: 'Creates a box named player_name and stores the text "Alex".' },
              { lineNumber: 2, text: 'Creates a box named score and stores the whole number 100.' },
              { lineNumber: 3, text: 'Opens player_name and displays "Alex".' },
              { lineNumber: 4, text: 'Opens score and displays 100.' }
            ]
          }
        ]
      },
      {
        id: 'p3-types',
        heading: 'The 4 Core Data Types & Type Casting',
        intro:
          'You cannot multiply a word by 2 or spell-check a decimal number. Python classifies every piece of data into a specific type.',
        definitions: [
          {
            term: 'Data Type',
            definition:
              'A category that tells the computer what kind of information is stored inside a variable and what actions are allowed on it.'
          },
          {
            term: 'Type Casting',
            definition:
              'Converting data from one type into another, such as turning text input ("14") into a whole number (14) with int() so you can do math.'
          }
        ],
        table: {
          headers: ['Data Type', 'Definition', 'Code Example'],
          rows: [
            ['String (str)', 'Any text, letters, or symbols wrapped in quotation marks.', 'pet = "Golden Retriever"'],
            ['Integer (int)', 'Whole numbers (positive, negative, or zero) with no decimals.', 'lives_left = 3'],
            ['Float (float)', 'Numbers that include a decimal point.', 'gpa = 3.85'],
            ['Boolean (bool)', 'A simple True or False switch (must start with capital T or F).', 'is_raining = False']
          ]
        },
        codeExamples: [
          {
            id: 'p3-casting',
            title: 'Converting Input Text into a Number',
            codeDefinition:
              'Definition of this code: Combines input() with int() type casting to turn a user’s typed text string into an integer so Python can add 1 to it.',
            code: `age = int(input("How old are you? "))
next_year = age + 1
print(next_year)`,
            howItWorks:
              'input() always returns a String. Wrapping it inside int(...) converts "13" into the number 13 so age + 1 works without crashing.',
            sampleOutput: 'How old are you? 13\n14',
            lineExplanations: [
              { lineNumber: 1, text: 'Collects typed input and immediately converts it to an Integer.' },
              { lineNumber: 2, text: 'Adds 1 to the integer age and stores the result in next_year.' },
              { lineNumber: 3, text: 'Displays the new integer value.' }
            ]
          }
        ]
      }
    ],
    masteryCheck: {
      id: 'mc-3',
      question: 'What data type is "42" (with quotation marks around it) in Python?',
      hint: 'Look closely at whether quotation marks are present.',
      options: [
        'Integer (int) because 42 is a whole number.',
        'Float (float) because it is numeric.',
        'String (str) because anything wrapped in quotation marks is treated as text.',
        'Boolean (bool) because it has two digits.'
      ],
      correctIndex: 2,
      explanation:
        'Anything wrapped in quotation marks—even digits like "42"—is a String (text). To use it in math, you must cast it with int("42").'
    }
  },
  {
    pageNumber: 4,
    shortTitle: 'Math & Operators',
    title: '04. Math & Logic: Operators',
    subtitle: 'Calculate scores, compare values with ==, and combine conditions with and, or, not.',
    topic: 'Operators',
    readTime: '4 min',
    coreDefinition: {
      term: 'Operator',
      definition:
        'A special symbol or keyword that tells the computer to perform a math calculation, compare two values, or check True/False logic.',
      analogy:
        'Operators are the verbs of coding math—they take two boxes of data and calculate, compare, or combine them.'
    },
    sections: [
      {
        id: 'p4-arithmetic',
        heading: '1. Arithmetic (Math) Operators',
        definitions: [
          {
            term: 'Arithmetic Operators',
            definition:
              'Symbols (+, -, *, /, **, %) used to perform math calculations on Integers and Floats.'
          },
          {
            term: 'Modulo (%)',
            definition:
              'Gives the remainder left over after dividing two numbers. Super useful for checking if a number is even (number % 2 == 0).'
          }
        ],
        codeExamples: [
          {
            id: 'p4-math',
            title: 'Python Math Calculations',
            codeDefinition:
              'Definition of this code: Demonstrates all six core Python arithmetic operators on two numeric variables (a = 10 and b = 3), including exponents (**) and remainders (%).',
            code: `a = 10
b = 3
print(a + b)   # Addition: 13
print(a - b)   # Subtraction: 7
print(a * b)   # Multiplication: 30
print(a / b)   # Division: 3.333...
print(a ** b)  # Exponents (10^3): 1000
print(a % b)   # Modulo (remainder): 1`,
            howItWorks:
              'Python uses * instead of x for multiplication, ** for exponents, and / for division (which always produces a Float).',
            sampleOutput: '13\n7\n30\n3.3333333333333335\n1000\n1',
            lineExplanations: [
              { lineNumber: 1, text: 'Stores 10 in variable a.' },
              { lineNumber: 2, text: 'Stores 3 in variable b.' },
              { lineNumber: 3, text: 'Adds 10 + 3 to output 13.' },
              { lineNumber: 4, text: 'Subtracts 3 from 10 to output 7.' },
              { lineNumber: 5, text: 'Multiplies 10 by 3 using *.' },
              { lineNumber: 6, text: 'Divides 10 by 3 to produce a decimal float.' },
              { lineNumber: 7, text: 'Raises 10 to the 3rd power (10 * 10 * 10 = 1000).' },
              { lineNumber: 8, text: 'Finds the remainder of 10 / 3, which is 1.' }
            ]
          }
        ]
      },
      {
        id: 'p4-compare-logic',
        heading: '2. Comparison & Logical Operators',
        definitions: [
          {
            term: 'Comparison Operators (==, !=, >, <, >=, <=)',
            definition:
              'Symbols that compare two values and always return a Boolean answer (True or False). Watch out: = stores a value, while == asks if two values are equal.'
          },
          {
            term: 'Logical Operators (and, or, not)',
            definition:
              'Words that combine True/False checks. "and" requires both sides to be True; "or" needs only one side True; "not" flips True to False.'
          }
        ],
        codeExamples: [
          {
            id: 'p4-logic',
            title: 'Checking Game Rules with Comparisons & Logic',
            codeDefinition:
              'Definition of this code: Compares numeric health against thresholds and uses the "and" logical operator to verify two requirements at once.',
            code: `health = 50
has_key = True
level = 5

print(health == 100)
print(health != 0)
print(has_key == True and level >= 5)`,
            howItWorks:
              'Line 5 asks "Is health equal to 100?" (False). Line 6 asks "Is health not equal to 0?" (True). Line 7 checks if BOTH conditions are True.',
            sampleOutput: 'False\nTrue\nTrue',
            lineExplanations: [
              { lineNumber: 1, text: 'Sets health to 50.' },
              { lineNumber: 2, text: 'Sets Boolean flag has_key to True.' },
              { lineNumber: 3, text: 'Sets level to 5.' },
              { lineNumber: 5, text: 'Compares 50 == 100, resulting in False.' },
              { lineNumber: 6, text: 'Checks 50 != 0 (not equal), resulting in True.' },
              { lineNumber: 7, text: 'Both has_key == True and level >= 5 are True, so output is True.' }
            ]
          }
        ]
      }
    ],
    masteryCheck: {
      id: 'mc-4',
      question: 'What is the difference between a single = and a double == in Python?',
      hint: 'One stores data; the other asks a True/False question.',
      options: [
        'They do the exact same thing.',
        '= is used for math, and == is used only for text.',
        '= stores a value in a variable; == compares two values to check if they are equal.',
        '== deletes a variable from memory.'
      ],
      correctIndex: 2,
      explanation:
        'A single = assigns/stores a value into a variable box, whereas == compares two values and returns True or False.'
    }
  },
  {
    pageNumber: 5,
    shortTitle: 'Making Decisions',
    title: '05. Making Decisions: Conditionals',
    subtitle: 'Give your programs a brain using if, elif, else, and Python indentation.',
    topic: 'Control Flow',
    readTime: '4 min',
    coreDefinition: {
      term: 'Conditional (Control Flow)',
      definition:
        'Code that tests whether a condition is True or False and chooses which branch of instructions the computer should run next.',
      analogy:
        'Like a fork in a hiking trail with signs: IF it is raining, take the covered path; ELSE, take the sunny trail.'
    },
    sections: [
      {
        id: 'p5-keywords',
        heading: 'The Rules of if, elif, else & Indentation',
        definitions: [
          {
            term: 'if',
            definition: 'Runs an indented block of code only if its test condition is True.'
          },
          {
            term: 'elif',
            definition:
              'Short for "else if." Checks a backup condition only if the conditions above it were False.'
          },
          {
            term: 'else',
            definition:
              'The catch-all backup plan. Runs only if every if and elif condition above it was False.'
          },
          {
            term: 'Indentation',
            definition:
              'The 4 empty spaces (or 1 Tab) at the start of a line of code. In Python, indentation tells the computer which lines belong inside an if, elif, else, loop, or function.'
          }
        ],
        codeExamples: [
          {
            id: 'p5-battery',
            title: 'Phone Battery Warning System',
            codeDefinition:
              'Definition of this code: Evaluates a battery percentage from top to bottom using if, elif, and else so only the first matching warning message runs.',
            code: `battery = 15

if battery >= 50:
    print("Battery is looking good!")
elif battery >= 20:
    print("Getting low. Find a charger soon.")
else:
    print("CRITICAL BATTERY! Plug in your phone NOW!")`,
            howItWorks:
              'Python checks battery >= 50 (False, skips), checks battery >= 20 (False, skips), and then runs the else block.',
            sampleOutput: 'CRITICAL BATTERY! Plug in your phone NOW!',
            lineExplanations: [
              { lineNumber: 1, text: 'Stores 15 inside battery.' },
              { lineNumber: 3, text: 'Tests if 15 >= 50 (False).' },
              { lineNumber: 4, text: 'Indented 4 spaces—skipped because line 3 was False.' },
              { lineNumber: 5, text: 'Tests backup question: is 15 >= 20? (False).' },
              { lineNumber: 6, text: 'Indented 4 spaces—skipped because line 5 was False.' },
              { lineNumber: 7, text: 'Fallback else triggers because all tests above were False.' },
              { lineNumber: 8, text: 'Prints the critical battery warning.' }
            ]
          }
        ]
      }
    ],
    masteryCheck: {
      id: 'mc-5',
      question: 'In the battery example, what prints if battery = 50?',
      hint: 'Check the >= (greater than or equal to) sign on the very first if test.',
      options: [
        'Getting low. Find a charger soon.',
        'Battery is looking good!',
        'CRITICAL BATTERY! Plug in your phone NOW!',
        'Both the if and elif lines print together.'
      ],
      correctIndex: 1,
      explanation:
        'Since 50 >= 50 is True, the first if block runs immediately and Python skips the elif and else branches.'
    }
  },
  {
    pageNumber: 6,
    shortTitle: 'Repeating with Loops',
    title: '06. Repeating Yourself: Loops',
    subtitle: 'Automate repetitive tasks with for loops, while loops, and avoid infinite loops.',
    topic: 'Loops',
    readTime: '4 min',
    coreDefinition: {
      term: 'Loop',
      definition:
        'Code that repeats a block of instructions automatically until a set count finishes or a condition becomes False.',
      analogy:
        'Instead of writing "Run 1 lap" five separate times, a coach says "Repeat running a lap 5 times."'
    },
    sections: [
      {
        id: 'p6-for-while',
        heading: 'Counting Loops (for) vs. Condition Loops (while)',
        definitions: [
          {
            term: 'Iteration',
            definition: 'One single trip or "lap" through a loop.'
          },
          {
            term: 'for Loop',
            definition:
              'Repeats a block of code a specific, known number of times (or once for each item in a list).'
          },
          {
            term: 'while Loop',
            definition:
              'Keeps repeating as long as a condition stays True—like dribbling a basketball while the game clock is above zero.'
          },
          {
            term: 'Infinite Loop',
            definition:
              'A bug where a while loop condition never becomes False, causing the program to freeze and repeat forever.'
          }
        ],
        codeExamples: [
          {
            id: 'p6-for',
            title: 'Counting Laps with a for Loop',
            codeDefinition:
              'Definition of this code: Uses a for loop and range(1, 6) to automatically repeat a print statement 5 times while updating the number variable each lap.',
            code: `for number in range(1, 6):
    print("Lap number:", number)`,
            howItWorks:
              'range(1, 6) starts at 1 and stops right before 6, producing 1, 2, 3, 4, 5.',
            sampleOutput: 'Lap number: 1\nLap number: 2\nLap number: 3\nLap number: 4\nLap number: 5',
            lineExplanations: [
              { lineNumber: 1, text: 'Starts a loop where "number" takes each value from 1 up to 5.' },
              { lineNumber: 2, text: 'Indented line runs once per lap, printing the current lap number.' }
            ]
          },
          {
            id: 'p6-while',
            title: 'Rocket Countdown with a while Loop',
            codeDefinition:
              'Definition of this code: Uses a while loop to print a countdown and subtract 1 each iteration until countdown hits 0, preventing an infinite loop.',
            code: `countdown = 3

while countdown > 0:
    print(countdown)
    countdown = countdown - 1

print("Blast off!")`,
            howItWorks:
              'Every loop subtracts 1 from countdown. When countdown reaches 0, countdown > 0 becomes False and Python exits the loop to print "Blast off!".',
            sampleOutput: '3\n2\n1\nBlast off!',
            lineExplanations: [
              { lineNumber: 1, text: 'Starts countdown at 3.' },
              { lineNumber: 3, text: 'Checks if countdown > 0 before each lap.' },
              { lineNumber: 4, text: 'Prints the current countdown number.' },
              { lineNumber: 5, text: 'Updates countdown by subtracting 1—critical to avoid an infinite loop!' },
              { lineNumber: 7, text: 'Not indented, so it runs only once after the loop ends.' }
            ]
          }
        ]
      }
    ],
    masteryCheck: {
      id: 'mc-6',
      question: 'What numbers does range(1, 6) produce in a Python for loop?',
      hint: 'In Python, range(start, stop) stops right BEFORE the stop number.',
      options: [
        '1, 2, 3, 4, 5, 6',
        '0, 1, 2, 3, 4, 5',
        '1, 2, 3, 4, 5',
        '1 and 6 only'
      ],
      correctIndex: 2,
      explanation:
        'range(1, 6) includes the starting number 1 and stops right before 6, giving 1, 2, 3, 4, 5 (5 iterations total).'
    }
  },
  {
    pageNumber: 7,
    shortTitle: 'Lists & Indexing',
    title: '07. Organizing Data: Lists & Indexing',
    subtitle: 'Store collections of items inside one variable and master zero-based counting.',
    topic: 'Lists',
    readTime: '4 min',
    coreDefinition: {
      term: 'List (Array)',
      definition:
        'A single variable that holds an ordered collection of multiple items inside square brackets [ ], separated by commas.',
      analogy:
        'Instead of carrying 5 separate pencils in 5 pockets, you keep all your school supplies organized inside one backpack.'
    },
    sections: [
      {
        id: 'p7-index',
        heading: 'Zero-Based Indexing & List Commands',
        definitions: [
          {
            term: 'Index',
            definition:
              'The numbered position of an item inside a list. The Golden Rule of Coding: computers start counting at 0, not 1!'
          },
          {
            term: '.append() & .remove()',
            definition:
              '.append(item) adds a new item to the very end of a list; .remove(item) deletes a matching item from the list.'
          },
          {
            term: 'len()',
            definition:
              'A built-in command that returns the total count of items currently inside a list.'
          }
        ],
        table: {
          headers: ['Index Number', '0', '1', '2', '3'],
          rows: [['Backpack Item', '"Notebook"', '"Chromebook"', '"Pencil"', '"Apple"']]
        },
        codeExamples: [
          {
            id: 'p7-list-ops',
            title: 'Reading and Modifying a List',
            codeDefinition:
              'Definition of this code: Creates a list inside square brackets, accesses items by index [0], appends a new item, removes an item, replaces index 0, and counts total length with len().',
            code: `backpack = ["Notebook", "Chromebook", "Pencil", "Apple"]
print(backpack[0])

backpack.append("Water Bottle")
backpack.remove("Apple")
backpack[0] = "Math Textbook"

print("Items in bag:", len(backpack))`,
            howItWorks:
              'Index 0 starts as "Notebook". Appending adds "Water Bottle" to the end, removing deletes "Apple", and assigning backpack[0] swaps the first item.',
            sampleOutput: 'Notebook\nItems in bag: 4',
            lineExplanations: [
              { lineNumber: 1, text: 'Creates a list with 4 strings at indexes 0, 1, 2, 3.' },
              { lineNumber: 2, text: 'Reads and prints index 0 ("Notebook").' },
              { lineNumber: 4, text: 'Adds "Water Bottle" to the end of the list.' },
              { lineNumber: 5, text: 'Removes "Apple" from the list.' },
              { lineNumber: 6, text: 'Replaces index 0 with "Math Textbook".' },
              { lineNumber: 8, text: 'Uses len(backpack) to print the total count (4).' }
            ]
          }
        ]
      }
    ],
    masteryCheck: {
      id: 'mc-7',
      question: 'If games = ["Minecraft", "Roblox", "Fortnite"], what does print(games[1]) display?',
      hint: 'Remember the Golden Rule: index counting starts at 0.',
      options: ['"Minecraft"', '"Roblox"', '"Fortnite"', 'An error because index 1 is empty'],
      correctIndex: 1,
      explanation:
        'Index 0 is "Minecraft", index 1 is "Roblox", and index 2 is "Fortnite". So games[1] prints "Roblox".'
    }
  },
  {
    pageNumber: 8,
    shortTitle: 'Functions',
    title: '08. Reusable Superpowers: Functions',
    subtitle: 'Package code into named commands using def, parameters, and return values.',
    topic: 'Functions',
    readTime: '4 min',
    coreDefinition: {
      term: 'Function',
      definition:
        'A named, reusable mini-program (block of code) that performs one specific task whenever you call its name.',
      analogy:
        'Think of a microwave button—you press "Popcorn" once, and it runs a whole preset sequence automatically.'
    },
    sections: [
      {
        id: 'p8-vocab',
        heading: 'Function Anatomy & The DRY Rule',
        definitions: [
          {
            term: 'def',
            definition: 'Short for "define." Tells Python you are creating a brand-new function.'
          },
          {
            term: 'Parameter (Argument)',
            definition:
              'An input ingredient you pass inside the parentheses () so the function can customize its work.'
          },
          {
            term: 'return',
            definition:
              'Sends the final calculated result back out from the function to wherever it was called.'
          },
          {
            term: 'DRY Rule ("Don’t Repeat Yourself")',
            definition:
              'Instead of copy-pasting the same 10 lines of code in five places, put them inside one function and call it whenever needed.'
          }
        ],
        codeExamples: [
          {
            id: 'p8-func',
            title: 'Defining and Calling a Greeting Function',
            codeDefinition:
              'Definition of this code: Uses def to build a reusable greet_student function accepting name and grade parameters, returns a formatted message, and calls it twice with different inputs.',
            code: `# 1. DEFINING the function
def greet_student(name, grade):
    message = "Welcome, " + name + "! Ready for grade " + str(grade) + "?"
    return message

# 2. CALLING the function
greeting1 = greet_student("Maya", 8)
greeting2 = greet_student("Jordan", 8)
print(greeting1)
print(greeting2)`,
            howItWorks:
              'Defining the function does not run it yet. Lines 7 and 8 actually call the function, pass in ("Maya", 8) and ("Jordan", 8), and capture the returned strings.',
            sampleOutput: 'Welcome, Maya! Ready for grade 8?\nWelcome, Jordan! Ready for grade 8?',
            lineExplanations: [
              { lineNumber: 1, text: 'Comment marking where we teach Python the new function.' },
              { lineNumber: 2, text: 'Defines greet_student with two parameter boxes: name and grade.' },
              { lineNumber: 3, text: 'Builds the greeting string, casting grade to text with str(grade).' },
              { lineNumber: 4, text: 'Hands the finished message back to the caller.' },
              { lineNumber: 7, text: 'Calls the function for Maya and saves the returned text in greeting1.' },
              { lineNumber: 8, text: 'Reuses the same function for Jordan!' },
              { lineNumber: 9, text: 'Prints greeting1.' },
              { lineNumber: 10, text: 'Prints greeting2.' }
            ]
          }
        ]
      }
    ],
    masteryCheck: {
      id: 'mc-8',
      question: 'What is the purpose of the return keyword inside a function?',
      hint: 'Think about how a function sends its finished answer back to the rest of your program.',
      options: [
        'It restarts the computer.',
        'It sends a final result back out from the function to the code that called it.',
        'It deletes the parameters after running.',
        'It turns a function into a while loop.'
      ],
      correctIndex: 1,
      explanation:
        'return outputs the function’s finished result back to the caller so it can be stored in a variable or printed.'
    }
  },
  {
    pageNumber: 9,
    shortTitle: 'Debugging & Habits',
    title: '09. Fixing Mistakes: Debugging & Pseudocode',
    subtitle: 'Spot Syntax, Runtime, and Logic errors like a pro and plan code in plain English.',
    topic: 'Debugging',
    readTime: '4 min',
    coreDefinition: {
      term: 'Debugging',
      definition:
        'The detective work of finding and fixing bugs (errors or flaws) in your code so the program works properly.',
      analogy:
        'In 1947, Grace Hopper’s team actually found a real moth trapped inside a giant computer causing an error—so they called fixing it "debugging"!'
    },
    sections: [
      {
        id: 'p9-errors',
        heading: 'The 3 Types of Coding Errors',
        definitions: [
          {
            term: 'Syntax Error',
            definition:
              'You broke a grammar rule (forgot a quote ", colon :, or parenthesis )). Python refuses to run and highlights the line.'
          },
          {
            term: 'Runtime Error',
            definition:
              'Your grammar is valid so the code starts running, then crashes mid-way—such as dividing by 0 or passing "hello" into int().'
          },
          {
            term: 'Logic Error',
            definition:
              'The sneakiest bug: the code runs with zero crashes, but produces the wrong answer (like using - instead of + when adding a score).'
          }
        ],
        codeExamples: [
          {
            id: 'p9-bugs',
            title: 'Spot the Bug: Logic Error Example',
            codeDefinition:
              'Definition of this code: Demonstrates a working program that contains a Logic Error—the syntax is valid and it does not crash, but using subtraction (-) instead of addition (+) gives the wrong total.',
            code: `points = 10
bonus = 5
# BUG: Used - instead of +
total_score = points - bonus
print("Total Score:", total_score)`,
            howItWorks:
              'Python outputs 5 instead of 15 without any error message. Catching Logic Errors requires checking whether the output matches what you expected.',
            sampleOutput: 'Total Score: 5  (Expected 15!)',
            lineExplanations: [
              { lineNumber: 1, text: 'Sets starting points to 10.' },
              { lineNumber: 2, text: 'Sets bonus to 5.' },
              { lineNumber: 3, text: 'Comment noting the bug.' },
              { lineNumber: 4, text: 'Logic error: subtracts bonus instead of adding (+).' },
              { lineNumber: 5, text: 'Prints 5 instead of 15.' }
            ]
          }
        ]
      },
      {
        id: 'p9-pseudo',
        heading: 'Pseudocode & Clean Naming Rules',
        definitions: [
          {
            term: 'Pseudocode',
            definition:
              'Writing out your program’s steps in plain, everyday English before translating them into Python ("pseudo" means fake).'
          },
          {
            term: 'snake_case',
            definition:
              'The standard Python style for naming variables and functions: all lowercase letters with underscores between words (e.g., player_score, total_cost). Spaces are never allowed!'
          }
        ],
        codeExamples: [
          {
            id: 'p9-pseudocode',
            title: 'Pseudocode Blueprint Example',
            codeDefinition:
              'Definition of this code: Plain-English pseudocode outlining the exact decision steps for a password check before writing real Python syntax.',
            code: `Ask user for the secret password
If password matches "Pizza123":
    Say "Access Granted"
Otherwise:
    Say "Intruder Alert!"`,
            howItWorks:
              'Writing pseudocode first lets your brain focus on logic before worrying about quotes, colons, or parentheses.',
            lineExplanations: [
              { lineNumber: 1, text: 'Plans the input() step.' },
              { lineNumber: 2, text: 'Plans the if condition check.' },
              { lineNumber: 3, text: 'Plans the success print() output.' },
              { lineNumber: 4, text: 'Plans the else branch.' },
              { lineNumber: 5, text: 'Plans the failure print() output.' }
            ]
          }
        ]
      }
    ],
    masteryCheck: {
      id: 'mc-9',
      question: 'Your program runs without crashing, but calculates a player’s score as 5 instead of 15. What kind of error is this?',
      hint: 'Python did not complain about grammar and did not crash mid-run.',
      options: ['Syntax Error', 'Runtime Error', 'Logic Error', 'Binary Error'],
      correctIndex: 2,
      explanation:
        'A Logic Error occurs when code runs cleanly with no error messages, yet produces the wrong result because of flawed instructions.'
    }
  },
  {
    pageNumber: 10,
    shortTitle: 'Mini-Project & Glossary',
    title: '10. Mini-Project & What Else You Missed',
    subtitle: 'Combine every skill into a real Number Guessing Game and master 6 bonus coding terms.',
    topic: 'Capstone & Extras',
    readTime: '5 min',
    coreDefinition: {
      term: 'Library / Module',
      definition:
        'A pre-written toolbox of useful code created by other programmers that you can load into your project using the import keyword.',
      analogy:
        'Instead of building a hammer from scratch, you open a toolbox (like Python’s random library) and borrow its tools.'
    },
    sections: [
      {
        id: 'p10-project',
        heading: 'Mini-Project: The Number Guessing Game',
        intro:
          'Every concept from Pages 1–9—variables, input, type casting, loops, conditionals, and libraries—comes together in this 18-line game.',
        definitions: [
          {
            term: 'import random',
            definition: 'Loads Python’s built-in random number generator module.'
          },
          {
            term: 'break',
            definition:
              'Immediately exits a loop early—perfect when the player wins before running out of guesses.'
          }
        ],
        codeExamples: [
          {
            id: 'p10-guessing-game',
            title: 'Complete Number Guessing Game',
            codeDefinition:
              'Definition of this code: Imports the random module to pick a secret number (1–10), gives the player 3 guesses inside a while loop, checks guesses with if/elif/else, and uses break to end early on a win.',
            code: `import random

secret_number = random.randint(1, 10)
guesses_left = 3

print("Welcome to Number Guesser! Pick 1 to 10.")

while guesses_left > 0:
    guess = int(input("Enter your guess: "))
    if guess == secret_number:
        print("BOOM! You guessed it! You win!")
        break
    elif guess < secret_number:
        print("Too low!")
    else:
        print("Too high!")
    guesses_left = guesses_left - 1

if guesses_left == 0:
    print("Game Over! The number was:", secret_number)`,
            howItWorks:
              'The while loop keeps asking until guesses_left hits 0 or the player hits break by guessing correctly.',
            sampleOutput: 'Welcome to Number Guesser! Pick 1 to 10.\nEnter your guess: 4\nToo low!\nEnter your guess: 7\nBOOM! You guessed it! You win!',
            lineExplanations: [
              { lineNumber: 1, text: 'Imports the random library.' },
              { lineNumber: 3, text: 'Picks a random whole number between 1 and 10.' },
              { lineNumber: 4, text: 'Gives the player 3 starting lives.' },
              { lineNumber: 8, text: 'Loops as long as guesses_left is greater than 0.' },
              { lineNumber: 9, text: 'Asks for a guess and casts it to an integer.' },
              { lineNumber: 10, text: 'Checks if the guess matches secret_number.' },
              { lineNumber: 12, text: 'Exits the loop immediately because the player won!' },
              { lineNumber: 13, text: 'Checks if guess is smaller than secret_number.' },
              { lineNumber: 15, text: 'Otherwise, the guess must be too high.' },
              { lineNumber: 17, text: 'Subtracts 1 remaining guess.' },
              { lineNumber: 19, text: 'Runs if the player used all 3 guesses without winning.' }
            ]
          }
        ]
      }
    ],
    masteryCheck: {
      id: 'mc-10',
      question: 'In the Number Guessing Game, what does the break keyword do when the player guesses correctly?',
      hint: 'Does the player still need to keep guessing after they already won?',
      options: [
        'It crashes the program with a Runtime Error.',
        'It exits the while loop immediately so the game stops asking for guesses.',
        'It subtracts 1 from guesses_left.',
        'It picks a brand new random number.'
      ],
      correctIndex: 1,
      explanation:
        'break immediately stops the loop early. Once you win, there is no reason to keep looping through remaining guesses.'
    }
  }
];

export const GLOSSARY_ITEMS: GlossaryItem[] = [
  {
    term: 'Code',
    category: 'Core Concept',
    pageRef: 1,
    definition:
      'Step-by-step instructions written in a programming language that a computer can follow to complete a task.'
  },
  {
    term: 'Algorithm',
    category: 'Core Concept',
    pageRef: 1,
    definition: 'A step-by-step recipe or plan for solving a problem before writing code.'
  },
  {
    term: 'Binary (Machine Code)',
    category: 'Core Concept',
    pageRef: 1,
    definition: 'The 1s and 0s language of electrical switches that computer processors understand directly.'
  },
  {
    term: 'Syntax',
    category: 'Python Syntax',
    pageRef: 2,
    definition: 'The exact spelling, punctuation, and grammar rules of a programming language.'
  },
  {
    term: 'Output / print()',
    category: 'Python Syntax',
    pageRef: 2,
    definition: 'Information the computer displays to the user on the screen.',
    codeExample: 'print("Hello!")',
    codeDefinition: 'Displays the string "Hello!" on screen.'
  },
  {
    term: 'Input / input()',
    category: 'Python Syntax',
    pageRef: 2,
    definition: 'Data the user types into the computer. Always saved as text (String) until cast.',
    codeExample: 'name = input("Name? ")',
    codeDefinition: 'Pauses for user typing and stores it in variable name.'
  },
  {
    term: 'Comment (#)',
    category: 'Python Syntax',
    pageRef: 2,
    definition: 'Human-readable notes inside code that the computer skips completely.'
  },
  {
    term: 'Variable',
    category: 'Data & Logic',
    pageRef: 3,
    definition: 'A labeled storage box in memory that holds data you can read or update.'
  },
  {
    term: 'Data Types (str, int, float, bool)',
    category: 'Data & Logic',
    pageRef: 3,
    definition:
      'Categories of data: Strings ("text"), Integers (whole numbers), Floats (decimals), and Booleans (True/False).'
  },
  {
    term: 'Type Casting',
    category: 'Data & Logic',
    pageRef: 3,
    definition: 'Converting one data type into another, such as int("14") or str(8).'
  },
  {
    term: 'Operators (+, -, *, /, **, %, ==, and, or)',
    category: 'Data & Logic',
    pageRef: 4,
    definition: 'Symbols and keywords that do math, compare values, or combine True/False checks.'
  },
  {
    term: 'Conditionals (if / elif / else)',
    category: 'Data & Logic',
    pageRef: 5,
    definition: 'Decision statements that choose which branch of code to run based on True/False tests.'
  },
  {
    term: 'Indentation',
    category: 'Python Syntax',
    pageRef: 5,
    definition: 'Leading spaces (usually 4) showing which lines belong inside an if block, loop, or function.'
  },
  {
    term: 'Loops (for / while)',
    category: 'Data & Logic',
    pageRef: 6,
    definition: 'Structures that repeat code either a fixed number of times (for) or while a test stays True (while).'
  },
  {
    term: 'List & Zero-Based Indexing',
    category: 'Data & Logic',
    pageRef: 7,
    definition: 'An ordered collection inside [ ] where item positions start counting at index 0.'
  },
  {
    term: 'Function (def & return)',
    category: 'Python Syntax',
    pageRef: 8,
    definition: 'A reusable mini-program defined with def that accepts parameters and returns a result.'
  },
  {
    term: 'Debugging (Syntax, Runtime, Logic Errors)',
    category: 'Core Concept',
    pageRef: 9,
    definition: 'Finding and fixing mistakes in grammar (Syntax), crashes (Runtime), or wrong math/answers (Logic).'
  },
  {
    term: 'Pseudocode & snake_case',
    category: 'Core Concept',
    pageRef: 9,
    definition:
      'Planning code in plain English (Pseudocode) and naming variables using lowercase_with_underscores (snake_case).'
  },
  {
    term: 'IDE (Integrated Development Environment)',
    category: 'Missed Essentials',
    pageRef: 10,
    definition:
      'The special app where programmers write and run code (such as VS Code, PyCharm, or Replit). It color-codes keywords and catches syntax typos.'
  },
  {
    term: 'Library / Module (import)',
    category: 'Missed Essentials',
    pageRef: 10,
    definition:
      'A pre-written toolbox of code created by other programmers that you add using import (like import random or import math).',
    codeExample: 'import math\nprint(math.sqrt(25))',
    codeDefinition: 'Loads the math module and calculates the square root of 25 (5.0).'
  },
  {
    term: 'Scope (Local vs. Global)',
    category: 'Missed Essentials',
    pageRef: 10,
    definition:
      'Where a variable is allowed to be used. Variables created inside a function are local (only work there); variables at the top of a file are global.'
  },
  {
    term: 'Dictionary (dict)',
    category: 'Missed Essentials',
    pageRef: 10,
    definition:
      'Like a List, except items are looked up using a named keyword ("key") instead of an index number.',
    codeExample: 'grades = {"Math": 95, "Science": 88}\nprint(grades["Math"])',
    codeDefinition: 'Creates a key-value dictionary and prints the score stored under "Math" (95).'
  },
  {
    term: 'HTML / CSS / JavaScript',
    category: 'Missed Essentials',
    pageRef: 10,
    definition:
      'The three core languages of the web: HTML builds the page skeleton, CSS adds colors and layout, and JavaScript makes websites interactive.'
  },
  {
    term: 'AI & Coding Responsibility',
    category: 'Missed Essentials',
    pageRef: 10,
    definition:
      'AI tools can help explain error messages, but never copy-paste code you cannot explain—you are the pilot, and AI is only the co-pilot.'
  }
];
