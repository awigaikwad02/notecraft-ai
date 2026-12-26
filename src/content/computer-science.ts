import type { Subject } from '../lib/types'

export const computerScience: Subject = {
  "id": "computer-science",
  "name": "Computer Science",
  "tagline": "How programs think: algorithms, efficiency and the structures that hold data.",
  "chapters": [
    {
      "id": "algorithms-big-o",
      "title": "Algorithms & Big-O Complexity",
      "subtitle": "Measuring how solutions scale",
      "origin": "demo",
      "readMinutes": 12,
      "overview": "An algorithm is a precise, finite sequence of steps that solves a problem. Two algorithms can produce the same answer yet differ enormously in how their running time and memory grow as the input gets larger. Big-O notation gives us a language for describing that growth, ignoring constant factors and machine details. This chapter builds intuition for the common complexity classes and applies them to classic searching and sorting algorithms.",
      "keyConcepts": [
        {
          "term": "Algorithm",
          "explanation": "A finite, unambiguous sequence of steps that transforms an input into a correct output."
        },
        {
          "term": "Time complexity",
          "explanation": "How the number of basic operations an algorithm performs grows as a function of input size n."
        },
        {
          "term": "Space complexity",
          "explanation": "How much extra memory an algorithm needs as a function of input size n."
        },
        {
          "term": "Big-O, Big-Ω, Big-Θ",
          "explanation": "Asymptotic upper bound, lower bound and tight bound on a function’s growth rate."
        },
        {
          "term": "Binary search",
          "explanation": "Searching a sorted collection by repeatedly halving the range; runs in O(log n) time."
        },
        {
          "term": "Divide and conquer",
          "explanation": "Splitting a problem into smaller subproblems, solving them recursively and combining the results (e.g. merge sort, quicksort)."
        }
      ],
      "sections": [
        {
          "id": "what-is-an-algorithm",
          "heading": "What Is an Algorithm?",
          "simple": "An algorithm is a recipe a computer can follow exactly. We judge recipes not just by whether they work, but by how much time and memory they need as the job gets bigger.",
          "blocks": [
            {
              "type": "definition",
              "term": "Algorithm",
              "text": "A finite sequence of well-defined instructions that takes some input and produces a correct output, terminating after a finite number of steps."
            },
            {
              "type": "p",
              "text": "A good algorithm is **correct** (gives the right answer for every valid input), **finite** (always stops) and **efficient** (uses reasonable time and memory). Efficiency is what separates a program that finishes in milliseconds from one that would run for years on the same data."
            },
            {
              "type": "list",
              "items": [
                "**Input size n**: the quantity we measure growth against (number of items, digits, nodes, etc.).",
                "**Basic operation**: the step we count, such as a comparison or an array access.",
                "**Time complexity**: how the count of basic operations grows with n.",
                "**Space complexity**: how much extra memory (beyond the input) grows with n."
              ]
            },
            {
              "type": "callout",
              "tone": "tip",
              "title": "Why not just time it with a stopwatch?",
              "text": "Wall-clock time depends on the CPU, the language and what else is running. Counting operations as a function of n gives a machine-independent measure that predicts how an algorithm will scale."
            }
          ]
        },
        {
          "id": "asymptotic-notation",
          "heading": "Big-O, Big-Ω and Big-Θ",
          "simple": "Big-O describes the worst the growth can be, Big-Ω the least it can be, and Big-Θ pins it down exactly. We drop constants and smaller terms because only the fastest-growing part matters for large inputs.",
          "blocks": [
            {
              "type": "definition",
              "term": "Big-O (upper bound)",
              "text": "f(n) = O(g(n)) if there exist constants c > 0 and n₀ such that f(n) ≤ c·g(n) for all n ≥ n₀. It says f grows no faster than g."
            },
            {
              "type": "definition",
              "term": "Big-Ω and Big-Θ",
              "text": "f(n) = Ω(g(n)) means f grows at least as fast as g (a lower bound). f(n) = Θ(g(n)) means both O and Ω hold, so g is a tight bound."
            },
            {
              "type": "p",
              "text": "To simplify an expression, **keep the dominant term and drop constant factors**. For example, 3n² + 50n + 7 is Θ(n²): for large n the n² term dwarfs the others, and the factor 3 does not change the shape of the growth."
            },
            {
              "type": "formula",
              "label": "Simplifying a running time",
              "expr": "3n² + 50n + 7 = Θ(n²)",
              "note": "Drop lower-order terms and constant coefficients."
            },
            {
              "type": "table",
              "title": "Common complexity classes (n = 1,000)",
              "headers": [
                "Class",
                "Name",
                "Approx. operations",
                "Typical example"
              ],
              "rows": [
                [
                  "O(1)",
                  "Constant",
                  "1",
                  "Accessing an array element by index"
                ],
                [
                  "O(log n)",
                  "Logarithmic",
                  "≈ 10",
                  "Binary search"
                ],
                [
                  "O(n)",
                  "Linear",
                  "1,000",
                  "Linear search, summing a list"
                ],
                [
                  "O(n log n)",
                  "Linearithmic",
                  "≈ 10,000",
                  "Merge sort, average quicksort"
                ],
                [
                  "O(n²)",
                  "Quadratic",
                  "1,000,000",
                  "Bubble sort, comparing all pairs"
                ],
                [
                  "O(2ⁿ)",
                  "Exponential",
                  "≈ 10³⁰¹",
                  "Enumerating all subsets"
                ]
              ]
            },
            {
              "type": "callout",
              "tone": "example",
              "title": "Doubling the input",
              "text": "If n doubles, an O(n) algorithm takes about twice as long, an O(n²) algorithm about four times as long, and an O(2ⁿ) algorithm squares its work: adding just one item to the input doubles it."
            }
          ]
        },
        {
          "id": "searching",
          "heading": "Linear Search vs Binary Search",
          "simple": "Linear search checks items one by one. Binary search only works on sorted data, but it throws away half of what is left at every step, so it is dramatically faster.",
          "blocks": [
            {
              "type": "definition",
              "term": "Linear search",
              "text": "Examine each element in turn until the target is found or the list ends. Works on unsorted data; O(n) time in the worst case, O(1) extra space."
            },
            {
              "type": "definition",
              "term": "Binary search",
              "text": "On a sorted array, compare the target with the middle element and discard the half that cannot contain it; repeat. O(log n) time in the worst case."
            },
            {
              "type": "list",
              "ordered": true,
              "items": [
                "Set low = 0 and high = n − 1.",
                "While low ≤ high, compute mid = ⌊(low + high) / 2⌋.",
                "If the element at mid equals the target, return mid.",
                "If it is smaller than the target, set low = mid + 1; otherwise set high = mid − 1.",
                "If the loop ends, the target is not present."
              ]
            },
            {
              "type": "formula",
              "label": "Binary search comparisons (worst case)",
              "expr": "⌈log₂(n + 1)⌉",
              "note": "For n = 1,000,000 this is 20."
            },
            {
              "type": "callout",
              "tone": "example",
              "title": "The phone book",
              "text": "To find a name in a 1,000,000-entry sorted phone book, linear search may need 1,000,000 comparisons. Binary search opens to the middle, discards half, and repeats, needing at most 20 comparisons."
            }
          ]
        },
        {
          "id": "sorting",
          "heading": "Sorting: Simple vs Divide-and-Conquer",
          "simple": "Simple sorts like bubble and insertion sort compare neighbors and are O(n²). Merge sort and quicksort split the problem in half and are O(n log n) on typical inputs, which is far faster for large lists.",
          "blocks": [
            {
              "type": "definition",
              "term": "Stable sort",
              "text": "A sorting algorithm is stable if elements with equal keys keep their original relative order in the output."
            },
            {
              "type": "list",
              "items": [
                "**Bubble sort** repeatedly swaps adjacent out-of-order pairs. O(n²) average and worst; O(n) best with an early-exit check on already-sorted data. Stable, in place.",
                "**Insertion sort** grows a sorted prefix by inserting each new element into position. O(n²) worst, O(n) best on nearly sorted data. Stable, in place, excellent for small inputs.",
                "**Merge sort** splits the array in half, sorts each half recursively and merges them. O(n log n) in every case. Stable, but needs O(n) extra space.",
                "**Quicksort** picks a pivot, partitions smaller elements left and larger right, then recurses. O(n log n) average, O(n²) worst (e.g. always picking the smallest element as pivot). Not stable; O(log n) average stack space."
              ]
            },
            {
              "type": "formula",
              "label": "Merge sort recurrence",
              "expr": "T(n) = 2T(n/2) + O(n) ⇒ O(n log n)",
              "note": "Two half-size subproblems plus linear-time merging; there are log₂ n levels, each doing O(n) work."
            },
            {
              "type": "callout",
              "tone": "example",
              "title": "How big is the gap?",
              "text": "Sorting 1,000,000 items: n² is 10¹² comparisons, while n log₂ n is about 2 × 10⁷. That is roughly 50,000 times less work for merge sort."
            },
            {
              "type": "callout",
              "tone": "tip",
              "title": "Avoiding quicksort’s worst case",
              "text": "Choosing the pivot randomly or with median-of-three makes the O(n²) worst case extremely unlikely in practice, which is why quicksort is often the fastest general-purpose sort."
            }
          ]
        },
        {
          "id": "best-average-worst",
          "heading": "Best, Average and Worst Case",
          "simple": "The same algorithm can be fast on some inputs and slow on others. We usually quote the worst case because it is a guarantee.",
          "blocks": [
            {
              "type": "definition",
              "term": "Worst-case complexity",
              "text": "The maximum number of operations over all inputs of size n. It gives a guarantee that the algorithm will never do worse."
            },
            {
              "type": "p",
              "text": "The **best case** is the minimum work over all inputs of size n; the **average case** is the expected work over some distribution of inputs (often assumed uniformly random). Note that best/worst case is about *which input* you get, while O/Ω/Θ are about *bounding a function*; you can give a Θ bound for the worst case, for instance."
            },
            {
              "type": "table",
              "title": "Cases for linear search on n items",
              "headers": [
                "Case",
                "When it happens",
                "Comparisons"
              ],
              "rows": [
                [
                  "Best",
                  "Target is the first element",
                  "1 → O(1)"
                ],
                [
                  "Average",
                  "Target equally likely anywhere",
                  "≈ n/2 → O(n)"
                ],
                [
                  "Worst",
                  "Target is last or absent",
                  "n → O(n)"
                ]
              ]
            },
            {
              "type": "callout",
              "tone": "tip",
              "title": "Read the fine print",
              "text": "When someone says “quicksort is O(n log n)”, they mean the average case. Its worst case is O(n²). Always ask which case a bound refers to."
            }
          ]
        }
      ],
      "comparison": {
        "title": "Sorting algorithms compared",
        "headers": [
          "Algorithm",
          "Best",
          "Average",
          "Worst",
          "Extra space",
          "Stable?"
        ],
        "rows": [
          [
            "Bubble sort",
            "O(n)",
            "O(n²)",
            "O(n²)",
            "O(1)",
            "Yes"
          ],
          [
            "Insertion sort",
            "O(n)",
            "O(n²)",
            "O(n²)",
            "O(1)",
            "Yes"
          ],
          [
            "Merge sort",
            "O(n log n)",
            "O(n log n)",
            "O(n log n)",
            "O(n)",
            "Yes"
          ],
          [
            "Quicksort",
            "O(n log n)",
            "O(n log n)",
            "O(n²)",
            "O(log n) avg",
            "No"
          ],
          [
            "Linear search (for contrast)",
            "O(1)",
            "O(n)",
            "O(n)",
            "O(1)",
            "-"
          ]
        ]
      },
      "takeaways": [
        "Big-O describes how cost grows with input size, ignoring constants and lower-order terms.",
        "O(log n) beats O(n), which beats O(n log n), which beats O(n²); O(2ⁿ) is impractical beyond small n.",
        "Binary search needs sorted data but finds an item among 1,000,000 in at most 20 comparisons.",
        "Merge sort is O(n log n) in every case and stable, at the cost of O(n) extra memory.",
        "Quicksort averages O(n log n) and is usually fastest in practice, but its worst case is O(n²).",
        "Always state which case (best, average, worst) a complexity bound describes."
      ],
      "revisionQuestions": [
        "Explain the difference between time complexity and space complexity, with an example of each.",
        "Why is 5n² + 100n + 3 described as O(n²)? What are we choosing to ignore?",
        "What precondition does binary search require, and why does it run in O(log n) time?",
        "Compare merge sort and quicksort in terms of worst case, extra space and stability.",
        "Give an input that triggers the best case of insertion sort, and state its complexity.",
        "Use the recurrence T(n) = 2T(n/2) + O(n) to explain why merge sort is O(n log n)."
      ],
      "flashcards": [
        {
          "front": "What is an algorithm?",
          "back": "A finite sequence of well-defined steps that turns an input into a correct output and always terminates."
        },
        {
          "front": "What does Big-O describe?",
          "back": "An asymptotic upper bound: f(n) = O(g(n)) means f grows no faster than g, up to a constant factor, for large n."
        },
        {
          "front": "Big-Θ vs Big-Ω",
          "back": "Ω is a lower bound (grows at least as fast). Θ is a tight bound: both O and Ω hold."
        },
        {
          "front": "Time complexity of binary search",
          "back": "O(log n). It halves the search range each step; requires sorted data."
        },
        {
          "front": "Max comparisons for binary search on 1,000,000 items",
          "back": "20, since ⌈log₂(1,000,001)⌉ = 20."
        },
        {
          "front": "Merge sort: time, space, stable?",
          "back": "O(n log n) in all cases, O(n) extra space, and stable."
        },
        {
          "front": "Quicksort: average vs worst case",
          "back": "Average O(n log n); worst O(n²), e.g. when the pivot is always the smallest or largest element. Not stable."
        },
        {
          "front": "Best case of insertion sort",
          "back": "O(n), on an already (or nearly) sorted array: each element needs only one comparison."
        },
        {
          "front": "What is a stable sort?",
          "back": "One that keeps elements with equal keys in their original relative order."
        },
        {
          "front": "Order these: O(n²), O(1), O(n log n), O(log n), O(2ⁿ), O(n)",
          "back": "O(1) < O(log n) < O(n) < O(n log n) < O(n²) < O(2ⁿ)."
        }
      ],
      "quiz": [
        {
          "q": "Which expression is the simplest Big-Θ form of 3n² + 50n + 7?",
          "options": [
            "Θ(3n²)",
            "Θ(n²)",
            "Θ(n² + n)",
            "Θ(n)"
          ],
          "answer": 1,
          "explanation": "Keep the dominant term and drop constant factors and lower-order terms, leaving Θ(n²)."
        },
        {
          "q": "What is the maximum number of comparisons binary search needs on a sorted list of 1,000,000 items?",
          "options": [
            "1,000",
            "500,000",
            "1,000,000",
            "20"
          ],
          "answer": 3,
          "explanation": "Binary search needs at most ⌈log₂(n + 1)⌉ comparisons, which is 20 for n = 1,000,000."
        },
        {
          "q": "What is the worst-case time complexity of quicksort?",
          "options": [
            "O(n²)",
            "O(n log n)",
            "O(log n)",
            "O(n)"
          ],
          "answer": 0,
          "explanation": "If the pivot is always the smallest or largest element, partitions are maximally unbalanced and quicksort takes O(n²)."
        },
        {
          "q": "Which sorting algorithm is O(n log n) in every case and stable, but needs O(n) extra space?",
          "options": [
            "Bubble sort",
            "Quicksort",
            "Merge sort",
            "Insertion sort"
          ],
          "answer": 2,
          "explanation": "Merge sort always splits in half and merges in linear time, giving O(n log n); merging needs an O(n) auxiliary array."
        },
        {
          "q": "What does f(n) = Ω(g(n)) mean?",
          "options": [
            "f grows no faster than g",
            "f grows at least as fast as g",
            "f and g are exactly equal",
            "f grows exponentially faster than g"
          ],
          "answer": 1,
          "explanation": "Big-Ω is an asymptotic lower bound; Big-O is the upper bound and Big-Θ the tight bound."
        },
        {
          "q": "On which input does insertion sort achieve its O(n) best case?",
          "options": [
            "A reverse-sorted array",
            "A randomly shuffled array",
            "An array of all distinct primes",
            "An already sorted array"
          ],
          "answer": 3,
          "explanation": "On sorted data each new element is already in place, so only one comparison per element is needed."
        }
      ],
      "sources": [
        "Cormen, T. H., Leiserson, C. E., Rivest, R. L. & Stein, C. Introduction to Algorithms (4th ed., MIT Press, 2022).",
        "Sedgewick, R. & Wayne, K. Algorithms (4th ed., Addison-Wesley, 2011).",
        "Knuth, D. E. The Art of Computer Programming, Vol. 3: Sorting and Searching (2nd ed., Addison-Wesley, 1998)."
      ]
    },
    {
      "id": "data-structures",
      "title": "Core Data Structures",
      "subtitle": "Choosing the right container for your data",
      "origin": "demo",
      "readMinutes": 13,
      "overview": "A data structure is a way of organizing data in memory so that certain operations are efficient. Arrays, linked lists, stacks, queues, hash tables and binary search trees each make different trade-offs between fast access, fast insertion and memory use. Knowing the cost of each operation lets you pick the structure that fits your problem. This chapter covers how each structure works, what its operations cost, and when to use it.",
      "keyConcepts": [
        {
          "term": "Array",
          "explanation": "A contiguous block of memory holding elements of the same type, accessed by index in O(1) time."
        },
        {
          "term": "Linked list",
          "explanation": "A chain of nodes, each storing a value and a pointer to the next node; cheap insertion, slow indexing."
        },
        {
          "term": "Stack and queue",
          "explanation": "Restricted lists: a stack is Last-In-First-Out (LIFO), a queue is First-In-First-Out (FIFO)."
        },
        {
          "term": "Hash table",
          "explanation": "Maps keys to array slots with a hash function, giving average O(1) insert, delete and lookup."
        },
        {
          "term": "Binary search tree (BST)",
          "explanation": "A binary tree where every left subtree holds smaller keys and every right subtree larger keys; operations cost O(h)."
        },
        {
          "term": "Amortised cost",
          "explanation": "The average cost per operation over a long sequence, e.g. appending to a dynamic array is amortised O(1)."
        }
      ],
      "sections": [
        {
          "id": "arrays-vs-linked-lists",
          "heading": "Arrays vs Linked Lists",
          "simple": "An array is a row of numbered boxes side by side, so you can jump straight to any box. A linked list is a treasure hunt where each item points to the next, so inserting is easy but finding the 500th item means walking there.",
          "blocks": [
            {
              "type": "definition",
              "term": "Array",
              "text": "Elements stored contiguously in memory. The address of element i is base + i × size, so access by index is O(1)."
            },
            {
              "type": "definition",
              "term": "Linked list",
              "text": "A sequence of nodes where each node holds a value and a reference to the next node (and, in a doubly linked list, the previous one)."
            },
            {
              "type": "formula",
              "label": "Array element address",
              "expr": "address(i) = base + i × elementSize",
              "note": "This arithmetic is why indexing an array takes constant time."
            },
            {
              "type": "list",
              "items": [
                "**Arrays**: O(1) access by index; O(n) to insert or delete in the middle because later elements must shift; excellent cache locality.",
                "**Dynamic arrays** (e.g. Python list, Java ArrayList) double their capacity when full, so appending is amortised O(1).",
                "**Linked lists**: O(n) access by position (you must walk from the head); O(1) to insert or delete at the head, or next to a node you already hold a reference to; extra memory for pointers."
              ]
            },
            {
              "type": "callout",
              "tone": "example",
              "title": "A music playlist",
              "text": "If you mostly jump to “track 37”, use an array. If you constantly insert and remove songs next to the one currently playing, a doubly linked list avoids shifting thousands of entries."
            }
          ]
        },
        {
          "id": "stacks-and-queues",
          "heading": "Stacks (LIFO) and Queues (FIFO)",
          "simple": "A stack is like a pile of plates: you add and remove from the top. A queue is like a line at a shop: the first person in is the first person served.",
          "blocks": [
            {
              "type": "definition",
              "term": "Stack (LIFO)",
              "text": "A collection supporting push (add to top) and pop (remove from top), both O(1). The last element pushed is the first popped."
            },
            {
              "type": "definition",
              "term": "Queue (FIFO)",
              "text": "A collection supporting enqueue (add at back) and dequeue (remove from front), both O(1) with a linked list or circular buffer. The first element added is the first removed."
            },
            {
              "type": "list",
              "items": [
                "**Stack uses**: function call stack, undo history, checking balanced brackets, depth-first search.",
                "**Queue uses**: print jobs, task scheduling, buffering network packets, breadth-first search.",
                "Both can be built on an array or a linked list; the restriction on access is what defines them."
              ]
            },
            {
              "type": "callout",
              "tone": "example",
              "title": "Balanced brackets",
              "text": "To check “( [ ] )”, push each opening bracket; on a closing bracket, pop and check it matches. The string is balanced if every pop matches and the stack is empty at the end."
            },
            {
              "type": "callout",
              "tone": "tip",
              "title": "Remember the order",
              "text": "Push 1, 2, 3 onto a stack and pop gives 3, 2, 1. Enqueue 1, 2, 3 into a queue and dequeue gives 1, 2, 3."
            }
          ]
        },
        {
          "id": "hash-tables",
          "heading": "Hash Tables and Collisions",
          "simple": "A hash table turns a key, like a name, into an array position using a hash function, so you can find it almost instantly. When two keys land in the same spot, it needs a plan to handle the collision.",
          "blocks": [
            {
              "type": "definition",
              "term": "Hash function",
              "text": "A function that maps a key to an integer index in the range 0 to m − 1, where m is the number of slots (buckets). A good one spreads keys uniformly."
            },
            {
              "type": "definition",
              "term": "Collision",
              "text": "When two different keys hash to the same slot. Collisions are unavoidable when there are more possible keys than slots."
            },
            {
              "type": "list",
              "items": [
                "**Separate chaining**: each slot holds a list of all entries that hashed there.",
                "**Open addressing**: on a collision, probe other slots (linear probing, quadratic probing, double hashing) until an empty one is found.",
                "**Resizing**: when the table gets too full, allocate a larger array and rehash every entry; amortised, this keeps operations O(1) on average."
              ]
            },
            {
              "type": "formula",
              "label": "Load factor",
              "expr": "α = n / m",
              "note": "n = stored entries, m = slots. With chaining and a good hash, expected search time is O(1 + α)."
            },
            {
              "type": "p",
              "text": "Insert, delete and lookup are **O(1) on average** but **O(n) in the worst case**: for example, if every key hashes to the same slot, the table degrades into a single long list. Hash tables also keep keys in no particular order."
            },
            {
              "type": "callout",
              "tone": "example",
              "title": "Word counting",
              "text": "To count word frequencies in a book, use a hash map from word to count. Each word costs an average O(1) update, so the whole book takes O(n) time for n words."
            }
          ]
        },
        {
          "id": "trees-and-bsts",
          "heading": "Binary Trees and Binary Search Trees",
          "simple": "A binary tree is a family tree where each person has at most two children. In a binary search tree, smaller values go left and larger values go right, so you can find things by making left/right decisions.",
          "blocks": [
            {
              "type": "definition",
              "term": "Binary tree",
              "text": "A hierarchical structure of nodes where each node has at most two children (left and right). The top node is the root; nodes with no children are leaves."
            },
            {
              "type": "definition",
              "term": "Binary search tree (BST)",
              "text": "A binary tree where, for every node, all keys in its left subtree are smaller and all keys in its right subtree are larger."
            },
            {
              "type": "p",
              "text": "Search, insert and delete in a BST cost **O(h)**, where h is the tree’s height. A **balanced** tree (e.g. AVL or red-black) keeps h = O(log n), so operations are O(log n). Inserting already-sorted keys into a plain BST creates a **degenerate** tree shaped like a linked list, with h = n − 1 and O(n) operations."
            },
            {
              "type": "formula",
              "label": "Maximum nodes in a binary tree of height h",
              "expr": "N_max = 2^(h+1) − 1",
              "note": "So a tree holding n nodes has height at least ⌊log₂ n⌋."
            },
            {
              "type": "list",
              "items": [
                "**In-order** traversal (left, node, right) of a BST visits keys in sorted order.",
                "**Pre-order** (node, left, right) and **post-order** (left, right, node) are used for copying and deleting trees.",
                "Finding the minimum means following left children from the root; the maximum, right children."
              ]
            },
            {
              "type": "callout",
              "tone": "example",
              "title": "Searching a balanced BST",
              "text": "A balanced BST of 1,000,000 keys has height about 20, so finding any key needs roughly 20 comparisons, the same scaling as binary search on a sorted array."
            }
          ]
        },
        {
          "id": "choosing-a-structure",
          "heading": "When to Use Which",
          "simple": "There is no single best data structure. Pick the one whose fast operations match what your program does most often.",
          "blocks": [
            {
              "type": "definition",
              "term": "Abstract data type (ADT)",
              "text": "A description of what operations a collection supports (e.g. a map: put, get, remove), independent of how it is implemented (hash table, BST, …)."
            },
            {
              "type": "table",
              "title": "Typical operation costs",
              "headers": [
                "Operation",
                "Array",
                "Linked list",
                "Hash table (avg)",
                "Balanced BST"
              ],
              "rows": [
                [
                  "Access by index",
                  "O(1)",
                  "O(n)",
                  "-",
                  "-"
                ],
                [
                  "Search by value / key",
                  "O(n) (O(log n) if sorted)",
                  "O(n)",
                  "O(1)",
                  "O(log n)"
                ],
                [
                  "Insert at front",
                  "O(n)",
                  "O(1)",
                  "-",
                  "-"
                ],
                [
                  "Insert / delete by key",
                  "O(n)",
                  "O(n) to find, O(1) to link",
                  "O(1)",
                  "O(log n)"
                ],
                [
                  "Iterate in sorted order",
                  "O(n log n) to sort first",
                  "O(n log n) to sort first",
                  "O(n log n) to sort first",
                  "O(n) in-order"
                ]
              ]
            },
            {
              "type": "list",
              "items": [
                "Need fast random access and mostly append? **Dynamic array.**",
                "Frequent insertions/removals at known positions? **Linked list.**",
                "Undo, backtracking, nested structure? **Stack.** Fair ordering, scheduling? **Queue.**",
                "Fast lookup by key with no ordering needed? **Hash table.**",
                "Lookup by key and sorted order or range queries? **Balanced BST.**"
              ]
            },
            {
              "type": "callout",
              "tone": "tip",
              "title": "Constant factors still matter",
              "text": "For small collections a simple array often beats a “faster” structure, because contiguous memory is cache-friendly and has no pointer overhead."
            }
          ]
        }
      ],
      "comparison": {
        "title": "Data structures at a glance",
        "headers": [
          "Structure",
          "Access",
          "Search",
          "Insert",
          "Delete",
          "Ordered?"
        ],
        "rows": [
          [
            "Array",
            "O(1)",
            "O(n)",
            "O(n)",
            "O(n)",
            "By index"
          ],
          [
            "Linked list",
            "O(n)",
            "O(n)",
            "O(1) at head",
            "O(1) given node",
            "By insertion"
          ],
          [
            "Stack",
            "Top only, O(1)",
            "O(n)",
            "Push O(1)",
            "Pop O(1)",
            "LIFO"
          ],
          [
            "Queue",
            "Front only, O(1)",
            "O(n)",
            "Enqueue O(1)",
            "Dequeue O(1)",
            "FIFO"
          ],
          [
            "Hash table",
            "-",
            "O(1) avg, O(n) worst",
            "O(1) avg",
            "O(1) avg",
            "No"
          ],
          [
            "BST",
            "-",
            "O(h): O(log n) balanced, O(n) worst",
            "O(h)",
            "O(h)",
            "Yes (in-order)"
          ]
        ]
      },
      "takeaways": [
        "Arrays give O(1) indexing but O(n) middle insertion; linked lists give O(1) insertion at a known node but O(n) indexing.",
        "Stacks are LIFO (push/pop at the top); queues are FIFO (enqueue at back, dequeue at front); all core operations are O(1).",
        "Hash tables offer average O(1) lookup, insert and delete, degrading to O(n) when many keys collide.",
        "Keep the load factor α = n / m low by resizing to preserve hash table performance.",
        "BST operations cost O(h): O(log n) when balanced, O(n) when the tree degenerates into a chain.",
        "Choose a structure by matching its cheap operations to the operations your program performs most."
      ],
      "revisionQuestions": [
        "Why is accessing the i-th element O(1) in an array but O(n) in a linked list?",
        "Give two real-world uses each for a stack and a queue, and explain why the access order matters.",
        "What is a hash collision? Describe separate chaining and open addressing.",
        "Explain why a hash table lookup is O(1) on average but O(n) in the worst case.",
        "What happens to a plain BST if keys are inserted in sorted order, and how do balanced trees prevent it?",
        "You need a phone directory that supports fast lookup by name and listing names alphabetically. Which structure would you choose and why?"
      ],
      "flashcards": [
        {
          "front": "Why is array indexing O(1)?",
          "back": "Elements are contiguous, so element i is at base + i × elementSize: one calculation, no traversal."
        },
        {
          "front": "Cost of accessing the k-th element of a linked list",
          "back": "O(n): you must follow pointers from the head node one at a time."
        },
        {
          "front": "Amortised cost of appending to a dynamic array",
          "back": "O(1). Occasional O(n) resizes (doubling capacity) are spread over many cheap appends."
        },
        {
          "front": "Stack vs queue order",
          "back": "Stack: Last-In-First-Out (LIFO). Queue: First-In-First-Out (FIFO)."
        },
        {
          "front": "What is a hash collision?",
          "back": "Two different keys mapping to the same slot. Handled by separate chaining or open addressing."
        },
        {
          "front": "Load factor of a hash table",
          "back": "α = n / m: stored entries divided by number of slots. High α means more collisions, so tables resize."
        },
        {
          "front": "Hash table lookup: average vs worst",
          "back": "Average O(1); worst O(n) when many keys collide into the same slot."
        },
        {
          "front": "BST property",
          "back": "For every node, keys in the left subtree are smaller and keys in the right subtree are larger."
        },
        {
          "front": "Cost of BST search",
          "back": "O(h), where h is height: O(log n) if balanced, O(n) if degenerate (e.g. sorted inserts)."
        },
        {
          "front": "Which traversal lists BST keys in sorted order?",
          "back": "In-order traversal: left subtree, node, right subtree."
        }
      ],
      "quiz": [
        {
          "q": "Which data structure follows Last-In-First-Out (LIFO) order?",
          "options": [
            "Queue",
            "Hash table",
            "Stack",
            "Binary search tree"
          ],
          "answer": 2,
          "explanation": "A stack pushes and pops at the top, so the most recently added element is removed first."
        },
        {
          "q": "What is the time complexity of accessing an element by index in an array?",
          "options": [
            "O(1)",
            "O(log n)",
            "O(n)",
            "O(n log n)"
          ],
          "answer": 0,
          "explanation": "Its address is computed directly as base + i × elementSize, so no traversal is needed."
        },
        {
          "q": "What is the worst-case time for a lookup in a hash table?",
          "options": [
            "O(1)",
            "O(log n)",
            "O(n log n)",
            "O(n)"
          ],
          "answer": 3,
          "explanation": "If many keys collide into the same slot, a lookup may have to scan them all, giving O(n), even though the average is O(1)."
        },
        {
          "q": "A hash table has 200 entries stored in 400 slots. What is its load factor α?",
          "options": [
            "2",
            "0.5",
            "200",
            "0.25"
          ],
          "answer": 1,
          "explanation": "Load factor α = n / m = 200 / 400 = 0.5."
        },
        {
          "q": "Keys 1, 2, 3, 4, 5 are inserted in that order into an empty, unbalanced BST. What is the cost of searching it?",
          "options": [
            "O(1)",
            "O(log n)",
            "O(n)",
            "O(n²)"
          ],
          "answer": 2,
          "explanation": "Sorted inserts create a degenerate, list-shaped tree with height n − 1, so search is O(h) = O(n)."
        },
        {
          "q": "Which operation is O(1) in a linked list but O(n) in an array?",
          "options": [
            "Inserting at the front",
            "Accessing the k-th element",
            "Searching for a value",
            "Updating the value at a given index"
          ],
          "answer": 0,
          "explanation": "A linked list just relinks the head pointer, while an array must shift every existing element one place."
        }
      ],
      "sources": [
        "Cormen, T. H., Leiserson, C. E., Rivest, R. L. & Stein, C. Introduction to Algorithms (4th ed., MIT Press, 2022), Part III (Data Structures).",
        "Sedgewick, R. & Wayne, K. Algorithms (4th ed., Addison-Wesley, 2011), Chapters 1.3 and 3.",
        "Goodrich, M. T., Tamassia, R. & Goldwasser, M. H. Data Structures and Algorithms in Python (Wiley, 2013)."
      ]
    }
  ]
}
