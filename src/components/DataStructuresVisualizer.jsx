import React, { useState } from 'react';
import { Plus, Minus, Eye, Code, RotateCcw, ArrowRight, Trash2 } from 'lucide-react';
import faviconSvg from '../../favicon.svg';

const DataStructuresVisualizer = () => {
  const [activeTab, setActiveTab] = useState('arrays');
  const [showCode, setShowCode] = useState(false);

  // Arrays state
  const [arrayElements, setArrayElements] = useState(['Dean', 'Kristina', 'Carl', 'Ulysses']);
  const [arrayInput, setArrayInput] = useState('');
  const [arrayHighlight, setArrayHighlight] = useState(-1);

  // LinkedList state
  const [linkedList, setLinkedList] = useState(['Bihon', 'Miki', 'Canton']);
  const [linkedInput, setLinkedInput] = useState('');
  const [linkedHighlight, setLinkedHighlight] = useState(-1);

  // Stack state
  const [stack, setStack] = useState(['Plate 1', 'Plate 2', 'Plate 3']);
  const [stackInput, setStackInput] = useState('');
  const [stackAnimation, setStackAnimation] = useState('');

  // Queue state
  const [queue, setQueue] = useState(['Person 1', 'Person 2', 'Person 3']);
  const [queueInput, setQueueInput] = useState('');
  const [queueAnimation, setQueueAnimation] = useState('');

  // Array operations
  const addToArray = () => {
    if (arrayInput.trim() && arrayElements.length < 8) {
      setArrayElements([...arrayElements, arrayInput.trim()]);
      setArrayInput('');
      setArrayHighlight(arrayElements.length);
      setTimeout(() => setArrayHighlight(-1), 1000);
    }
  };

  const removeFromArray = (index) => {
    setArrayHighlight(index);
    setTimeout(() => {
      setArrayElements(arrayElements.filter((_, i) => i !== index));
      setArrayHighlight(-1);
    }, 500);
  };

  const accessArrayElement = (index) => {
    setArrayHighlight(index);
    setTimeout(() => setArrayHighlight(-1), 1500);
  };

  // LinkedList operations
  const addToLinkedList = () => {
    if (linkedInput.trim()) {
      setLinkedList([...linkedList, linkedInput.trim()]);
      setLinkedInput('');
      setLinkedHighlight(linkedList.length);
      setTimeout(() => setLinkedHighlight(-1), 1000);
    }
  };

  const removeFromLinkedList = (index) => {
    setLinkedHighlight(index);
    setTimeout(() => {
      setLinkedList(linkedList.filter((_, i) => i !== index));
      setLinkedHighlight(-1);
    }, 500);
  };

  // Stack operations
  const pushToStack = () => {
    if (stackInput.trim()) {
      setStackAnimation('push');
      setTimeout(() => {
        setStack([...stack, stackInput.trim()]);
        setStackInput('');
        setStackAnimation('');
      }, 500);
    }
  };

  const popFromStack = () => {
    if (stack.length > 0) {
      setStackAnimation('pop');
      setTimeout(() => {
        setStack(stack.slice(0, -1));
        setStackAnimation('');
      }, 500);
    }
  };

  const peekStack = () => {
    setStackAnimation('peek');
    setTimeout(() => setStackAnimation(''), 1000);
  };

  // Queue operations
  const enqueue = () => {
    if (queueInput.trim()) {
      setQueueAnimation('enqueue');
      setTimeout(() => {
        setQueue([...queue, queueInput.trim()]);
        setQueueInput('');
        setQueueAnimation('');
      }, 500);
    }
  };

  const dequeue = () => {
    if (queue.length > 0) {
      setQueueAnimation('dequeue');
      setTimeout(() => {
        setQueue(queue.slice(1));
        setQueueAnimation('');
      }, 500);
    }
  };

  const peekQueue = () => {
    setQueueAnimation('peek');
    setTimeout(() => setQueueAnimation(''), 1000);
  };

  const codeExamples = {
    arrays: `// Declaring and initializing an array
String[] names = new String[10];
names[0] = "Dean";
names[1] = "Kristina";

// Or initialize with values
String[] names = {"Dean", "Kristina", "Carl", "Ulysses"};

// Accessing elements
System.out.println(names[0]); // Output: Dean

// Array length
int size = names.length; // Fixed size`,
    linkedlist: `import java.util.LinkedList;

// Create a LinkedList
LinkedList<String> pancit = new LinkedList<>();

// Add elements
pancit.add("Bihon");
pancit.add("Miki");
pancit.add("Canton");

// Remove element
pancit.remove(1); // Removes "Miki"

// Access element
String first = pancit.get(0);`,
    stack: `import java.util.Stack;

// Create a Stack
Stack<String> plates = new Stack<>();

// Push (add to top)
plates.push("Plate 1");
plates.push("Plate 2");
plates.push("Plate 3");

// Pop (remove from top)
String top = plates.pop(); // Returns "Plate 3"

// Peek (view top without removing)
String viewTop = plates.peek();

// Check if empty
boolean isEmpty = plates.isEmpty();`,
    queue: `import java.util.Queue;
import java.util.LinkedList;

// Create a Queue
Queue<String> line = new LinkedList<>();

// Enqueue (add to rear)
line.add("Person 1");
line.add("Person 2");
line.add("Person 3");

// Dequeue (remove from front)
String first = line.poll(); // Returns "Person 1"

// Peek (view front)
String front = line.peek();

// Check size
int size = line.size();`
  };

  return (
    <div className="w-full max-w-6xl mx-auto p-6 bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl shadow-lg">
      <div className="flex items-center justify-center gap-3 mb-6">
        <img src={faviconSvg} alt="DSA Visualizer Logo" className="w-12 h-12" />
        <h1 className="text-3xl font-bold text-indigo-900">
          Interactive Data Structures Visualizer
        </h1>
      </div>

      {/* Tabs */}
      <div className="flex gap-2 mb-6 flex-wrap">
        {[
          { id: 'arrays', label: 'Arrays', icon: '📊' },
          { id: 'linkedlist', label: 'Linked Lists', icon: '🔗' },
          { id: 'stack', label: 'Stacks', icon: '📚' },
          { id: 'queue', label: 'Queues', icon: '👥' }
        ].map(tab => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`px-6 py-3 rounded-lg font-semibold transition-all ${
              activeTab === tab.id
                ? 'bg-indigo-600 text-white shadow-md'
                : 'bg-white text-indigo-600 hover:bg-indigo-100'
            }`}
          >
            <span className="mr-2">{tab.icon}</span>
            {tab.label}
          </button>
        ))}
      </div>

      {/* Code Toggle */}
      <button
        onClick={() => setShowCode(!showCode)}
        className="mb-4 px-4 py-2 bg-gray-700 text-white rounded-lg hover:bg-gray-800 transition-all flex items-center gap-2"
      >
        <Code size={18} />
        {showCode ? 'Hide' : 'Show'} Java Code
      </button>

      {/* Code Display */}
      {showCode && (
        <div className="mb-6 bg-gray-900 text-green-400 p-4 rounded-lg overflow-x-auto">
          <pre className="text-sm font-mono">{codeExamples[activeTab]}</pre>
        </div>
      )}

      {/* Arrays Tab */}
      {activeTab === 'arrays' && (
        <div className="bg-white p-6 rounded-lg shadow-md">
          <h2 className="text-2xl font-bold mb-4 text-indigo-800">Arrays - Contiguous Memory</h2>
          <p className="mb-4 text-gray-700">Fixed size, index-based access. Elements stored in contiguous memory locations.</p>
          
          <div className="mb-6">
            <div className="flex gap-2 mb-4">
              <input
                type="text"
                value={arrayInput}
                onChange={(e) => setArrayInput(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && addToArray()}
                placeholder="Enter element"
                className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
              <button
                onClick={addToArray}
                disabled={arrayElements.length >= 8}
                className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 disabled:bg-gray-400 transition-all flex items-center gap-2"
              >
                <Plus size={18} /> Add
              </button>
            </div>

            <div className="flex gap-2 flex-wrap mb-4">
              {arrayElements.map((element, index) => (
                <div key={index} className="flex flex-col items-center">
                  <div
                    className={`w-24 h-20 border-4 flex flex-col items-center justify-center rounded-lg cursor-pointer transition-all ${
                      arrayHighlight === index
                        ? 'border-yellow-500 bg-yellow-100 scale-110 shadow-lg'
                        : 'border-indigo-500 bg-indigo-50 hover:bg-indigo-100'
                    }`}
                    onClick={() => accessArrayElement(index)}
                  >
                    <div className="font-semibold text-indigo-900">{element}</div>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        removeFromArray(index);
                      }}
                      className="mt-1 text-red-600 hover:text-red-800"
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                  <div className="mt-1 text-xs font-mono text-gray-600">index: {index}</div>
                </div>
              ))}
            </div>
            <p className="text-sm text-gray-600">💡 Click on elements to access them. Arrays allow O(1) random access!</p>
          </div>
        </div>
      )}

      {/* LinkedList Tab */}
      {activeTab === 'linkedlist' && (
        <div className="bg-white p-6 rounded-lg shadow-md">
          <h2 className="text-2xl font-bold mb-4 text-indigo-800">Linked Lists - Chain of Nodes</h2>
          <p className="mb-4 text-gray-700">🚂 Like a train: nodes connected by pointers. Dynamic sizing, efficient insertion/deletion.</p>
          
          <div className="mb-6">
            <div className="flex gap-2 mb-4">
              <input
                type="text"
                value={linkedInput}
                onChange={(e) => setLinkedInput(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && addToLinkedList()}
                placeholder="Enter node value"
                className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
              <button
                onClick={addToLinkedList}
                className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-all flex items-center gap-2"
              >
                <Plus size={18} /> Add Node
              </button>
            </div>

            <div className="flex items-center gap-2 overflow-x-auto pb-4">
              <div className="text-sm font-semibold text-gray-600">HEAD →</div>
              {linkedList.map((element, index) => (
                <React.Fragment key={index}>
                  <div
                    className={`flex-shrink-0 transition-all ${
                      linkedHighlight === index ? 'scale-110' : ''
                    }`}
                  >
                    <div
                      className={`w-32 h-24 border-4 rounded-lg flex flex-col items-center justify-center ${
                        linkedHighlight === index
                          ? 'border-yellow-500 bg-yellow-100 shadow-lg'
                          : 'border-purple-500 bg-purple-50'
                      }`}
                    >
                      <div className="font-semibold text-purple-900">{element}</div>
                      <div className="text-xs text-gray-600 mt-1">Node {index}</div>
                      <button
                        onClick={() => removeFromLinkedList(index)}
                        className="mt-1 text-red-600 hover:text-red-800"
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>
                  </div>
                  {index < linkedList.length - 1 && (
                    <ArrowRight className="text-purple-600 flex-shrink-0" size={24} />
                  )}
                </React.Fragment>
              ))}
              <div className="text-sm font-semibold text-gray-600 flex-shrink-0">→ NULL</div>
            </div>
            <p className="text-sm text-gray-600 mt-4">💡 Each node points to the next. Easy to insert/delete in the middle!</p>
          </div>
        </div>
      )}

      {/* Stack Tab */}
      {activeTab === 'stack' && (
        <div className="bg-white p-6 rounded-lg shadow-md">
          <h2 className="text-2xl font-bold mb-4 text-indigo-800">Stacks - Last In, First Out (LIFO)</h2>
          <p className="mb-4 text-gray-700">🍽️ Like a stack of plates: the last plate added is the first one removed.</p>
          
          <div className="mb-6">
            <div className="flex gap-2 mb-4">
              <input
                type="text"
                value={stackInput}
                onChange={(e) => setStackInput(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && pushToStack()}
                placeholder="Enter element to push"
                className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
              <button
                onClick={pushToStack}
                className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-all flex items-center gap-2"
              >
                <Plus size={18} /> Push
              </button>
              <button
                onClick={popFromStack}
                disabled={stack.length === 0}
                className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 disabled:bg-gray-400 transition-all flex items-center gap-2"
              >
                <Minus size={18} /> Pop
              </button>
              <button
                onClick={peekStack}
                disabled={stack.length === 0}
                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:bg-gray-400 transition-all flex items-center gap-2"
              >
                <Eye size={18} /> Peek
              </button>
            </div>

            <div className="flex flex-col-reverse items-center gap-2 min-h-[300px] justify-end">
              <div className="w-48 h-8 bg-gray-800 rounded text-white text-center leading-8 font-semibold">
                BOTTOM
              </div>
              {stack.map((element, index) => (
                <div
                  key={index}
                  className={`w-48 h-16 border-4 border-orange-500 bg-orange-100 rounded-lg flex items-center justify-center font-semibold text-orange-900 transition-all ${
                    index === stack.length - 1 && stackAnimation === 'peek'
                      ? 'scale-110 border-yellow-500 bg-yellow-100 shadow-lg'
                      : ''
                  } ${
                    index === stack.length - 1 && stackAnimation === 'push'
                      ? 'animate-bounce'
                      : ''
                  } ${
                    index === stack.length - 1 && stackAnimation === 'pop'
                      ? 'opacity-0 scale-150'
                      : ''
                  }`}
                  style={{
                    transition: 'all 0.5s ease'
                  }}
                >
                  {element}
                  {index === stack.length - 1 && (
                    <span className="ml-2 text-xs bg-orange-600 text-white px-2 py-1 rounded">TOP</span>
                  )}
                </div>
              ))}
            </div>
            <p className="text-sm text-gray-600 mt-4">💡 Push adds to top, Pop removes from top. LIFO principle!</p>
          </div>
        </div>
      )}

      {/* Queue Tab */}
      {activeTab === 'queue' && (
        <div className="bg-white p-6 rounded-lg shadow-md">
          <h2 className="text-2xl font-bold mb-4 text-indigo-800">Queues - First In, First Out (FIFO)</h2>
          <p className="mb-4 text-gray-700">🛒 Like a checkout line: first person in line is served first.</p>
          
          <div className="mb-6">
            <div className="flex gap-2 mb-4">
              <input
                type="text"
                value={queueInput}
                onChange={(e) => setQueueInput(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && enqueue()}
                placeholder="Enter element to enqueue"
                className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
              <button
                onClick={enqueue}
                className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-all flex items-center gap-2"
              >
                <Plus size={18} /> Enqueue
              </button>
              <button
                onClick={dequeue}
                disabled={queue.length === 0}
                className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 disabled:bg-gray-400 transition-all flex items-center gap-2"
              >
                <Minus size={18} /> Dequeue
              </button>
              <button
                onClick={peekQueue}
                disabled={queue.length === 0}
                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:bg-gray-400 transition-all flex items-center gap-2"
              >
                <Eye size={18} /> Peek
              </button>
            </div>

            <div className="flex items-center gap-4 overflow-x-auto pb-4">
              <div className="flex flex-col items-center">
                <div className="text-sm font-semibold text-gray-600 mb-2">FRONT</div>
                <div className="text-xl">👇</div>
              </div>
              {queue.map((element, index) => (
                <div
                  key={index}
                  className={`w-32 h-20 border-4 border-teal-500 bg-teal-50 rounded-lg flex items-center justify-center font-semibold text-teal-900 transition-all ${
                    index === 0 && queueAnimation === 'peek'
                      ? 'scale-110 border-yellow-500 bg-yellow-100 shadow-lg'
                      : ''
                  } ${
                    index === queue.length - 1 && queueAnimation === 'enqueue'
                      ? 'animate-bounce'
                      : ''
                  } ${
                    index === 0 && queueAnimation === 'dequeue'
                      ? 'opacity-0 -translate-x-10'
                      : ''
                  }`}
                  style={{
                    transition: 'all 0.5s ease'
                  }}
                >
                  {element}
                </div>
              ))}
              <div className="flex flex-col items-center">
                <div className="text-sm font-semibold text-gray-600 mb-2">REAR</div>
                <div className="text-xl">👆</div>
              </div>
            </div>
            <p className="text-sm text-gray-600 mt-4">💡 Enqueue adds to rear, Dequeue removes from front. FIFO principle!</p>
          </div>
        </div>
      )}

      {/* Time & Space Complexity Section */}
      <div className="mt-6 bg-white p-6 rounded-lg shadow-md">
        <h3 className="text-xl font-bold mb-4 text-indigo-800">⚡ Time & Space Complexity</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-indigo-100">
                <th className="p-3 text-left font-bold text-indigo-900">Data Structure</th>
                <th className="p-3 text-center font-bold text-indigo-900">Access</th>
                <th className="p-3 text-center font-bold text-indigo-900">Search</th>
                <th className="p-3 text-center font-bold text-indigo-900">Insert</th>
                <th className="p-3 text-center font-bold text-indigo-900">Delete</th>
                <th className="p-3 text-center font-bold text-indigo-900">Space</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-indigo-100 hover:bg-indigo-50">
                <td className="p-3 font-semibold text-indigo-900">Array</td>
                <td className="p-3 text-center">
                  <span className="px-2 py-1 bg-green-100 text-green-800 rounded font-mono text-xs">O(1)</span>
                </td>
                <td className="p-3 text-center">
                  <span className="px-2 py-1 bg-yellow-100 text-yellow-800 rounded font-mono text-xs">O(n)</span>
                </td>
                <td className="p-3 text-center">
                  <span className="px-2 py-1 bg-yellow-100 text-yellow-800 rounded font-mono text-xs">O(n)</span>
                </td>
                <td className="p-3 text-center">
                  <span className="px-2 py-1 bg-yellow-100 text-yellow-800 rounded font-mono text-xs">O(n)</span>
                </td>
                <td className="p-3 text-center">
                  <span className="px-2 py-1 bg-blue-100 text-blue-800 rounded font-mono text-xs">O(n)</span>
                </td>
              </tr>
              <tr className="border-b border-purple-100 hover:bg-purple-50">
                <td className="p-3 font-semibold text-purple-900">Linked List</td>
                <td className="p-3 text-center">
                  <span className="px-2 py-1 bg-yellow-100 text-yellow-800 rounded font-mono text-xs">O(n)</span>
                </td>
                <td className="p-3 text-center">
                  <span className="px-2 py-1 bg-yellow-100 text-yellow-800 rounded font-mono text-xs">O(n)</span>
                </td>
                <td className="p-3 text-center">
                  <span className="px-2 py-1 bg-green-100 text-green-800 rounded font-mono text-xs">O(1)</span>
                  <div className="text-xs text-gray-500">at head</div>
                </td>
                <td className="p-3 text-center">
                  <span className="px-2 py-1 bg-green-100 text-green-800 rounded font-mono text-xs">O(1)</span>
                  <div className="text-xs text-gray-500">at head</div>
                </td>
                <td className="p-3 text-center">
                  <span className="px-2 py-1 bg-blue-100 text-blue-800 rounded font-mono text-xs">O(n)</span>
                </td>
              </tr>
              <tr className="border-b border-orange-100 hover:bg-orange-50">
                <td className="p-3 font-semibold text-orange-900">Stack</td>
                <td className="p-3 text-center">
                  <span className="px-2 py-1 bg-yellow-100 text-yellow-800 rounded font-mono text-xs">O(n)</span>
                </td>
                <td className="p-3 text-center">
                  <span className="px-2 py-1 bg-yellow-100 text-yellow-800 rounded font-mono text-xs">O(n)</span>
                </td>
                <td className="p-3 text-center">
                  <span className="px-2 py-1 bg-green-100 text-green-800 rounded font-mono text-xs">O(1)</span>
                  <div className="text-xs text-gray-500">push</div>
                </td>
                <td className="p-3 text-center">
                  <span className="px-2 py-1 bg-green-100 text-green-800 rounded font-mono text-xs">O(1)</span>
                  <div className="text-xs text-gray-500">pop</div>
                </td>
                <td className="p-3 text-center">
                  <span className="px-2 py-1 bg-blue-100 text-blue-800 rounded font-mono text-xs">O(n)</span>
                </td>
              </tr>
              <tr className="hover:bg-teal-50">
                <td className="p-3 font-semibold text-teal-900">Queue</td>
                <td className="p-3 text-center">
                  <span className="px-2 py-1 bg-yellow-100 text-yellow-800 rounded font-mono text-xs">O(n)</span>
                </td>
                <td className="p-3 text-center">
                  <span className="px-2 py-1 bg-yellow-100 text-yellow-800 rounded font-mono text-xs">O(n)</span>
                </td>
                <td className="p-3 text-center">
                  <span className="px-2 py-1 bg-green-100 text-green-800 rounded font-mono text-xs">O(1)</span>
                  <div className="text-xs text-gray-500">enqueue</div>
                </td>
                <td className="p-3 text-center">
                  <span className="px-2 py-1 bg-green-100 text-green-800 rounded font-mono text-xs">O(1)</span>
                  <div className="text-xs text-gray-500">dequeue</div>
                </td>
                <td className="p-3 text-center">
                  <span className="px-2 py-1 bg-blue-100 text-blue-800 rounded font-mono text-xs">O(n)</span>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
        
        <div className="mt-4 grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
          <div className="p-3 bg-green-50 rounded border-l-4 border-green-500">
            <span className="font-bold text-green-800">O(1) - Constant:</span>
            <div className="text-gray-700">Best! Same time regardless of size</div>
          </div>
          <div className="p-3 bg-yellow-50 rounded border-l-4 border-yellow-500">
            <span className="font-bold text-yellow-800">O(n) - Linear:</span>
            <div className="text-gray-700">Time grows with input size</div>
          </div>
          <div className="p-3 bg-blue-50 rounded border-l-4 border-blue-500">
            <span className="font-bold text-blue-800">Space O(n):</span>
            <div className="text-gray-700">Memory needed grows with elements</div>
          </div>
        </div>
      </div>

      {/* Key Differences Summary */}
      <div className="mt-6 bg-white p-6 rounded-lg shadow-md">
        <h3 className="text-xl font-bold mb-3 text-indigo-800">📋 Quick Comparison</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 text-sm">
          <div className="p-3 bg-indigo-50 rounded border-l-4 border-indigo-500">
            <div className="font-bold text-indigo-900">Arrays</div>
            <div className="text-gray-700">✅ Fast access O(1)</div>
            <div className="text-gray-700">❌ Slow insert/delete O(n)</div>
            <div className="text-gray-700">❌ Fixed size</div>
          </div>
          <div className="p-3 bg-purple-50 rounded border-l-4 border-purple-500">
            <div className="font-bold text-purple-900">Linked Lists</div>
            <div className="text-gray-700">✅ Fast insert/delete O(1)</div>
            <div className="text-gray-700">✅ Dynamic size</div>
            <div className="text-gray-700">❌ Slow access O(n)</div>
          </div>
          <div className="p-3 bg-orange-50 rounded border-l-4 border-orange-500">
            <div className="font-bold text-orange-900">Stacks</div>
            <div className="text-gray-700">✅ Fast push/pop O(1)</div>
            <div className="text-gray-700">✅ LIFO ordering</div>
            <div className="text-gray-700">Use: Undo, backtracking</div>
          </div>
          <div className="p-3 bg-teal-50 rounded border-l-4 border-teal-500">
            <div className="font-bold text-teal-900">Queues</div>
            <div className="text-gray-700">✅ Fast enqueue/dequeue O(1)</div>
            <div className="text-gray-700">✅ FIFO ordering</div>
            <div className="text-gray-700">Use: Task scheduling</div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="mt-8 text-center text-sm text-gray-600 border-t border-gray-200 pt-6">
        <p>Made with ❤️ by Radh Kamal • January 9, 2026</p>
      </div>
    </div>
  );
};

export default DataStructuresVisualizer;
