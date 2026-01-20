/***********************
 * Complete Sorting Visualizer - app.js
 * Copy this entire file as app.js
 ***********************/

const CODE_TEMPLATES = {
  merge: `<span data-line="ln1">public class MergeSort {</span>
<span data-line="ln2">    public void mergeSort(int[] arr, int l, int r) {</span>
<span data-line="ln3">        if (l < r) {</span>
<span data-line="ln4">            int m = (l + r) / 2;</span>
<span data-line="ln5">            mergeSort(arr, l, m);</span>
<span data-line="ln6">            mergeSort(arr, m + 1, r);</span>
<span data-line="ln7">            merge(arr, l, m, r);</span>
<span data-line="ln8">        }</span>
<span data-line="ln9">    }</span>
<span data-line="ln10">}</span>`,
  
  quick: `<span data-line="ln1">public class QuickSort {</span>
<span data-line="ln2">    public void quickSort(int[] arr, int low, int high) {</span>
<span data-line="ln3">        if (low < high) {</span>
<span data-line="ln4">            int pi = partition(arr, low, high);</span>
<span data-line="ln5">            quickSort(arr, low, pi - 1);</span>
<span data-line="ln6">            quickSort(arr, pi + 1, high);</span>
<span data-line="ln7">        }</span>
<span data-line="ln8">    }</span>
<span data-line="ln9">}</span>`,
  
  heap: `<span data-line="ln1">public class HeapSort {</span>
<span data-line="ln2">    public void heapSort(int[] arr) {</span>
<span data-line="ln3">        int n = arr.length;</span>
<span data-line="ln4">        for (int i = n / 2 - 1; i >= 0; i--)</span>
<span data-line="ln5">            heapify(arr, n, i);</span>
<span data-line="ln6">        for (int i = n - 1; i > 0; i--) {</span>
<span data-line="ln7">            swap(arr, 0, i);</span>
<span data-line="ln8">            heapify(arr, i, 0);</span>
<span data-line="ln9">        }</span>
<span data-line="ln10">    }</span>
<span data-line="ln11">}</span>`,
  
  selection: `<span data-line="ln1">public class SelectionSort {</span>
<span data-line="ln2">    public void selectionSort(int[] arr) {</span>
<span data-line="ln3">        for (int i = 0; i < arr.length - 1; i++) {</span>
<span data-line="ln4">            int minIdx = i;</span>
<span data-line="ln5">            for (int j = i + 1; j < arr.length; j++)</span>
<span data-line="ln6">                if (arr[j] < arr[minIdx]) minIdx = j;</span>
<span data-line="ln7">            swap(arr, minIdx, i);</span>
<span data-line="ln8">        }</span>
<span data-line="ln9">    }</span>
<span data-line="ln10">}</span>`,
  
  bubble: `<span data-line="ln1">public class BubbleSort {</span>
<span data-line="ln2">    public void bubbleSort(int[] arr) {</span>
<span data-line="ln3">        for (int i = 0; i < arr.length - 1; i++) {</span>
<span data-line="ln4">            for (int j = 0; j < arr.length - i - 1; j++) {</span>
<span data-line="ln5">                if (arr[j] > arr[j + 1]) {</span>
<span data-line="ln6">                    swap(arr, j, j + 1);</span>
<span data-line="ln7">                }</span>
<span data-line="ln8">            }</span>
<span data-line="ln9">        }</span>
<span data-line="ln10">    }</span>
<span data-line="ln11">}</span>`,
  
  insertion: `<span data-line="ln1">public class InsertionSort {</span>
<span data-line="ln2">    public void insertionSort(int[] arr) {</span>
<span data-line="ln3">        for (int i = 1; i < arr.length; i++) {</span>
<span data-line="ln4">            int key = arr[i];</span>
<span data-line="ln5">            int j = i - 1;</span>
<span data-line="ln6">            while (j >= 0 && arr[j] > key) {</span>
<span data-line="ln7">                arr[j + 1] = arr[j];</span>
<span data-line="ln8">                j--;</span>
<span data-line="ln9">            }</span>
<span data-line="ln10">            arr[j + 1] = key;</span>
<span data-line="ln11">        }</span>
<span data-line="ln12">    }</span>
<span data-line="ln13">}</span>`
};

// Complete Code Templates for Modal
const COMPLETE_CODE_TEMPLATES = {
  merge: `public class MergeSort {
    public void mergeSort(int[] arr, int l, int r) {
        if (l < r) {
            int m = (l + r) / 2;
            mergeSort(arr, l, m);
            mergeSort(arr, m + 1, r);
            merge(arr, l, m, r);
        }
    }
    
    private void merge(int[] arr, int l, int m, int r) {
        int n1 = m - l + 1;
        int n2 = r - m;
        int[] L = new int[n1];
        int[] R = new int[n2];
        
        for (int i = 0; i < n1; i++)
            L[i] = arr[l + i];
        for (int j = 0; j < n2; j++)
            R[j] = arr[m + 1 + j];
        
        int i = 0, j = 0, k = l;
        while (i < n1 && j < n2) {
            if (L[i] <= R[j]) {
                arr[k] = L[i];
                i++;
            } else {
                arr[k] = R[j];
                j++;
            }
            k++;
        }
        
        while (i < n1) {
            arr[k] = L[i];
            i++;
            k++;
        }
        
        while (j < n2) {
            arr[k] = R[j];
            j++;
            k++;
        }
    }
    
    private void swap(int[] arr, int i, int j) {
        int temp = arr[i];
        arr[i] = arr[j];
        arr[j] = temp;
    }
}`,

  quick: `public class QuickSort {
    public void quickSort(int[] arr, int low, int high) {
        if (low < high) {
            int pi = partition(arr, low, high);
            quickSort(arr, low, pi - 1);
            quickSort(arr, pi + 1, high);
        }
    }
    
    private int partition(int[] arr, int low, int high) {
        int pivot = arr[high];
        int i = low - 1;
        
        for (int j = low; j < high; j++) {
            if (arr[j] < pivot) {
                i++;
                swap(arr, i, j);
            }
        }
        
        swap(arr, i + 1, high);
        return i + 1;
    }
    
    private void swap(int[] arr, int i, int j) {
        int temp = arr[i];
        arr[i] = arr[j];
        arr[j] = temp;
    }
}`,

  heap: `public class HeapSort {
    public void heapSort(int[] arr) {
        int n = arr.length;
        
        // Build max heap
        for (int i = n / 2 - 1; i >= 0; i--)
            heapify(arr, n, i);
        
        // Extract elements from heap
        for (int i = n - 1; i > 0; i--) {
            swap(arr, 0, i);
            heapify(arr, i, 0);
        }
    }
    
    private void heapify(int[] arr, int n, int i) {
        int largest = i;
        int left = 2 * i + 1;
        int right = 2 * i + 2;
        
        if (left < n && arr[left] > arr[largest])
            largest = left;
        
        if (right < n && arr[right] > arr[largest])
            largest = right;
        
        if (largest != i) {
            swap(arr, i, largest);
            heapify(arr, n, largest);
        }
    }
    
    private void swap(int[] arr, int i, int j) {
        int temp = arr[i];
        arr[i] = arr[j];
        arr[j] = temp;
    }
}`,

  selection: `public class SelectionSort {
    public void selectionSort(int[] arr) {
        int n = arr.length;
        
        for (int i = 0; i < n - 1; i++) {
            int minIdx = i;
            
            for (int j = i + 1; j < n; j++) {
                if (arr[j] < arr[minIdx]) {
                    minIdx = j;
                }
            }
            
            if (minIdx != i) {
                swap(arr, i, minIdx);
            }
        }
    }
    
    private void swap(int[] arr, int i, int j) {
        int temp = arr[i];
        arr[i] = arr[j];
        arr[j] = temp;
    }
}`,

  bubble: `public class BubbleSort {
    public void bubbleSort(int[] arr) {
        int n = arr.length;
        
        for (int i = 0; i < n - 1; i++) {
            boolean swapped = false;
            
            for (int j = 0; j < n - i - 1; j++) {
                if (arr[j] > arr[j + 1]) {
                    swap(arr, j, j + 1);
                    swapped = true;
                }
            }
            
            // If no swapping occurred, array is sorted
            if (!swapped) break;
        }
    }
    
    private void swap(int[] arr, int i, int j) {
        int temp = arr[i];
        arr[i] = arr[j];
        arr[j] = temp;
    }
}`,

  insertion: `public class InsertionSort {
    public void insertionSort(int[] arr) {
        int n = arr.length;
        
        for (int i = 1; i < n; i++) {
            int key = arr[i];
            int j = i - 1;
            
            while (j >= 0 && arr[j] > key) {
                arr[j + 1] = arr[j];
                j = j - 1;
            }
            
            arr[j + 1] = key;
        }
    }
}`
};

class SoundManager {
  constructor() {
    this.enabled = false;
    this.audioContext = new (window.AudioContext || window.webkitAudioContext)();
  }
  playSound(frequency) {
    if (!this.enabled || !this.audioContext) return;
    try {
      const osc = this.audioContext.createOscillator();
      const gain = this.audioContext.createGain();
      osc.connect(gain);
      gain.connect(this.audioContext.destination);
      osc.frequency.setValueAtTime(frequency, this.audioContext.currentTime);
      osc.type = 'sine';
      gain.gain.setValueAtTime(0.1, this.audioContext.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.01, this.audioContext.currentTime + 0.1);
      osc.start(this.audioContext.currentTime);
      osc.stop(this.audioContext.currentTime + 0.1);
    } catch (e) {}
  }
  toggle() {
    this.enabled = !this.enabled;
    if (this.enabled && this.audioContext.state === 'suspended') this.audioContext.resume();
    return this.enabled;
  }
}

const soundManager = new SoundManager();
let array = [], currentAlgorithm = '', currentAlgorithmType = '';
let isAnimating = false, isPaused = false, animationSpeed = 300;
let stats = { comparisons: 0, swaps: 0 }; 
let lastActiveLine = null, heapSize = 0;

const homeContainer = document.getElementById('homeContainer');
const visualizerContainer = document.getElementById('visualizerContainer');
const arrayContainer = document.getElementById('arrayContainer');
const heapTreeContainer = document.getElementById('heapTreeContainer');
const heapTree = document.getElementById('heapTree');
const logView = document.getElementById('logView');
const backBtn = document.getElementById('backBtn');
const soundToggle = document.getElementById('soundToggle');
const soundIcon = document.getElementById('soundIcon');
const algorithmName = document.getElementById('algorithmName');
const arraySize = document.getElementById('arraySize');
const generateBtn = document.getElementById('generateBtn');
const customArrayBtn = document.getElementById('customArrayBtn');
const customArraySection = document.getElementById('customArraySection');
const customArrayInput = document.getElementById('customArrayInput');
const setCustomArrayBtn = document.getElementById('setCustomArrayBtn');
const sortBtn = document.getElementById('sortBtn');
const pauseBtn = document.getElementById('pauseBtn');
const resetBtn = document.getElementById('resetBtn');
const speedSlider = document.getElementById('speedSlider');
const speedValue = document.getElementById('speedValue');
const codePane = document.getElementById('codeContent');
const codeTitle = document.getElementById('codeTitle');
const codeModal = document.getElementById('codeModal');
const modalCodeTitle = document.getElementById('modalCodeTitle');
const modalCodeContent = document.getElementById('modalCodeContent');
const viewCodeBtn = document.getElementById('viewCodeBtn');
const closeModalBtn = document.getElementById('closeModalBtn');

function sleep(ms) {
  return new Promise(res => {
    const check = () => !isPaused ? res() : setTimeout(check, 50);
    setTimeout(check, ms);
  });
}

function addLog(msg) {
  const entry = document.createElement('div');
  entry.className = 'log-entry';
  entry.textContent = `[${new Date().toLocaleTimeString()}] ${msg}`;
  logView.prepend(entry);
  while (logView.children.length > 50) logView.removeChild(logView.lastChild);
}

function clearLog() { logView.innerHTML = ''; }

function updateStats(type) {
  if (type === 'comparison') stats.comparisons++;
  if (type === 'swap') stats.swaps++;
  
  document.getElementById('comparisons').textContent = stats.comparisons;
  document.getElementById('swaps').textContent = stats.swaps;
}

function resetStats() {
  stats = { comparisons: 0, swaps: 0 }; 
  document.getElementById('comparisons').textContent = '0';
  document.getElementById('swaps').textContent = '0';
}

function generateArray() {
  const size = parseInt(arraySize.value);
  // Ensure size is between 5 and 10
  const clampedSize = Math.max(5, Math.min(10, size));
  if (size !== clampedSize) {
    arraySize.value = clampedSize;
  }
  array = Array.from({ length: clampedSize }, () => Math.floor(Math.random() * 100) + 10);
  renderArray();
  resetStats();
  clearLog();
  addLog(`✨ New array: ${clampedSize} elements`);
  if (currentAlgorithmType === 'heap') {
    heapSize = array.length;
    renderHeapTree();
  }
}

function renderArray(highlights = {}) {
  arrayContainer.innerHTML = '';
  const maxH = 350, maxVal = Math.max(...array);
  if (array.length === 0) {
    arrayContainer.innerHTML = '<div class="empty-state"><i class="fas fa-chart-bar"></i><p>Generate array</p></div>';
    return;
  }
  array.forEach((val, i) => {
    const bar = document.createElement('div');
    bar.className = 'array-bar';
    bar.style.height = `${(val / maxVal) * maxH}px`;
    bar.dataset.value = val;
    if (highlights.comparing?.includes(i)) bar.classList.add('comparing');
    if (highlights.swapping?.includes(i)) bar.classList.add('swapping');
    if (highlights.sorted?.includes(i)) bar.classList.add('sorted');
    if (highlights.pivot === i) bar.classList.add('pivot');
    arrayContainer.appendChild(bar);
  });
}

function renderHeapTree(highlights = {}) {
  heapTree.innerHTML = '';
  if (!array.length) return;
  const levels = [];
  let levelSize = 1, idx = 0;
  while (idx < array.length) {
    const level = [];
    for (let i = 0; i < levelSize && idx < array.length; i++) level.push(idx++);
    levels.push(level);
    levelSize *= 2;
  }
  levels.forEach((level, lIdx) => {
    const levelDiv = document.createElement('div');
    levelDiv.className = 'heap-level';
    levelDiv.style.gap = `${Math.max(1, 4 - lIdx)}rem`;
    level.forEach(i => {
      const node = document.createElement('div');
      node.className = 'heap-node';
      node.textContent = array[i];
      node.dataset.index = `[${i}]`;
      if (i >= heapSize) node.classList.add('sorted');
      if (highlights.comparing?.includes(i)) node.classList.add('comparing');
      if (highlights.swapping?.includes(i)) node.classList.add('swapping');
      if (highlights.root === i) node.classList.add('root');
      levelDiv.appendChild(node);
    });
    heapTree.appendChild(levelDiv);
  });
}

function highlightLine(lineId) {
  if (lastActiveLine) {
    const prev = document.querySelector(`[data-line="${lastActiveLine}"]`);
    if (prev) prev.classList.remove('active');
  }
  const el = document.querySelector(`[data-line="${lineId}"]`);
  if (el) {
    el.classList.add('active');
    lastActiveLine = lineId;
    el.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
  } else lastActiveLine = null;
}

function loadCode(algo) {
  codePane.innerHTML = CODE_TEMPLATES[algo];
  const titles = { merge: 'MergeSort.java', quick: 'QuickSort.java', heap: 'HeapSort.java', selection: 'SelectionSort.java', bubble: 'BubbleSort.java', insertion: 'InsertionSort.java' };
  codeTitle.textContent = titles[algo];
}

async function mergeSort(arr = array, start = 0, end = arr.length - 1) {
  highlightLine('ln3');
  if (start >= end) return;
  highlightLine('ln4');
  const mid = Math.floor((start + end) / 2);
  highlightLine('ln5');
  await mergeSort(arr, start, mid);
  highlightLine('ln6');
  await mergeSort(arr, mid + 1, end);
  highlightLine('ln7');
  await merge(arr, start, mid, end);
}

async function merge(arr, start, mid, end) {
  const left = arr.slice(start, mid + 1), right = arr.slice(mid + 1, end + 1);
  let i = 0, j = 0, k = start;
  while (i < left.length && j < right.length) {
    updateStats('comparison');
    renderArray({ comparing: [start + i, mid + 1 + j] });
    soundManager.playSound(200 + left[i] * 5);
    await sleep(animationSpeed);
    if (left[i] <= right[j]) arr[k] = left[i++];
    else arr[k] = right[j++];
    updateStats('swap');
    renderArray({ swapping: [k] });
    await sleep(animationSpeed);
    k++;
  }
  while (i < left.length) { arr[k++] = left[i++]; renderArray({ swapping: [k - 1] }); await sleep(animationSpeed); }
  while (j < right.length) { arr[k++] = right[j++]; renderArray({ swapping: [k - 1] }); await sleep(animationSpeed); }
}

async function quickSort(arr = array, low = 0, high = arr.length - 1) {
  highlightLine('ln3');
  if (low < high) {
    highlightLine('ln4');
    const pi = await partition(arr, low, high);
    highlightLine('ln5');
    await quickSort(arr, low, pi - 1);
    highlightLine('ln6');
    await quickSort(arr, pi + 1, high);
  }
}

async function partition(arr, low, high) {
  const pivot = arr[high];
  let i = low - 1;
  for (let j = low; j < high; j++) {
    updateStats('comparison');
    renderArray({ comparing: [j, high], pivot: high });
    soundManager.playSound(200 + arr[j] * 5);
    await sleep(animationSpeed);
    if (arr[j] < pivot) {
      i++;
      if (i !== j) {
        updateStats('swap');
        [arr[i], arr[j]] = [arr[j], arr[i]];
        renderArray({ swapping: [i, j], pivot: high });
        await sleep(animationSpeed);
      }
    }
  }
  updateStats('swap');
  [arr[i + 1], arr[high]] = [arr[high], arr[i + 1]];
  renderArray({ swapping: [i + 1, high] });
  await sleep(animationSpeed);
  return i + 1;
}

async function heapSort(arr = array) {
  const n = arr.length;
  heapSize = n;
  highlightLine('ln4');
  addLog('🔨 Building heap...');
  renderHeapTree();
  await sleep(animationSpeed * 2);
  for (let i = Math.floor(n / 2) - 1; i >= 0; i--) {
    highlightLine('ln5');
    await heapify(arr, n, i);
  }
  addLog('✅ Heap built!');
  await sleep(animationSpeed);
  highlightLine('ln6');
  for (let i = n - 1; i > 0; i--) {
    highlightLine('ln7');
    updateStats('swap');
    [arr[0], arr[i]] = [arr[i], arr[0]];
    heapSize = i;
    renderArray({ swapping: [0, i], sorted: Array.from({ length: n - i }, (_, idx) => n - 1 - idx) });
    renderHeapTree({ swapping: [0, i], root: 0 });
    soundManager.playSound(300 + arr[i] * 5);
    await sleep(animationSpeed);
    highlightLine('ln8');
    await heapify(arr, i, 0);
  }
  heapSize = 0;
}

async function heapify(arr, n, i) {
  let largest = i, left = 2 * i + 1, right = 2 * i + 2;
  renderHeapTree({ root: i });
  await sleep(animationSpeed / 2);
  if (left < n) {
    updateStats('comparison');
    renderArray({ comparing: [left, largest] });
    renderHeapTree({ comparing: [left, largest], root: i });
    soundManager.playSound(200 + arr[left] * 5);
    await sleep(animationSpeed);
    if (arr[left] > arr[largest]) largest = left;
  }
  if (right < n) {
    updateStats('comparison');
    renderArray({ comparing: [right, largest] });
    renderHeapTree({ comparing: [right, largest], root: i });
    soundManager.playSound(200 + arr[right] * 5);
    await sleep(animationSpeed);
    if (arr[right] > arr[largest]) largest = right;
  }
  if (largest !== i) {
    updateStats('swap');
    [arr[i], arr[largest]] = [arr[largest], arr[i]];
    renderArray({ swapping: [i, largest] });
    renderHeapTree({ swapping: [i, largest] });
    soundManager.playSound(400 + arr[i] * 5);
    await sleep(animationSpeed);
    await heapify(arr, n, largest);
  }
}

async function selectionSort() {
  highlightLine('ln3');
  for (let i = 0; i < array.length - 1; i++) {
    highlightLine('ln4');
    let minIdx = i;
    highlightLine('ln5');
    for (let j = i + 1; j < array.length; j++) {
      highlightLine('ln6');
      updateStats('comparison');
      renderArray({ comparing: [j, minIdx], sorted: Array.from({ length: i }, (_, k) => k) });
      soundManager.playSound(200 + array[j] * 5);
      await sleep(animationSpeed);
      if (array[j] < array[minIdx]) minIdx = j;
    }
    highlightLine('ln7');
    if (minIdx !== i) {
      updateStats('swap');
      [array[i], array[minIdx]] = [array[minIdx], array[i]];
      renderArray({ swapping: [i, minIdx], sorted: Array.from({ length: i }, (_, k) => k) });
      await sleep(animationSpeed);
    }
  }
}

async function bubbleSort() {
  highlightLine('ln3');
  for (let i = 0; i < array.length - 1; i++) {
    highlightLine('ln4');
    for (let j = 0; j < array.length - i - 1; j++) {
      highlightLine('ln5');
      updateStats('comparison');
      renderArray({ comparing: [j, j + 1], sorted: Array.from({ length: i }, (_, k) => array.length - 1 - k) });
      soundManager.playSound(200 + array[j] * 5);
      await sleep(animationSpeed);
      if (array[j] > array[j + 1]) {
        highlightLine('ln6');
        updateStats('swap');
        [array[j], array[j + 1]] = [array[j + 1], array[j]];
        renderArray({ swapping: [j, j + 1], sorted: Array.from({ length: i }, (_, k) => array.length - 1 - k) });
        await sleep(animationSpeed);
      }
    }
  }
}

async function insertionSort() {
  highlightLine('ln3');
  for (let i = 1; i < array.length; i++) {
    highlightLine('ln4');
    const key = array[i];
    highlightLine('ln5');
    let j = i - 1;
    highlightLine('ln6');
    while (j >= 0 && array[j] > key) {
      updateStats('comparison');
      renderArray({ comparing: [j, i] });
      await sleep(animationSpeed);
      highlightLine('ln7');
      array[j + 1] = array[j];
      renderArray({ swapping: [j, j + 1] });
      await sleep(animationSpeed);
      highlightLine('ln8');
      j--;
    }
    highlightLine('ln10');
    array[j + 1] = key;
    renderArray({ swapping: [j + 1], sorted: Array.from({ length: i + 1 }, (_, k) => k) });
    await sleep(animationSpeed);
  }
}

async function startSorting() {
  if (!array.length) { alert('⚠️ Generate array first!'); return; }
  if (isAnimating) return;
  isAnimating = true;
  isPaused = false;
  sortBtn.disabled = true;
  pauseBtn.disabled = false;
  generateBtn.disabled = true;
  addLog(`🚀 Starting ${currentAlgorithm}...`);
  const start = Date.now();
  try {
    if (currentAlgorithmType === 'merge') await mergeSort();
    else if (currentAlgorithmType === 'quick') await quickSort();
    else if (currentAlgorithmType === 'heap') await heapSort();
    else if (currentAlgorithmType === 'selection') await selectionSort();
    else if (currentAlgorithmType === 'bubble') await bubbleSort();
    else if (currentAlgorithmType === 'insertion') await insertionSort();
    renderArray({ sorted: Array.from({ length: array.length }, (_, i) => i) });
    if (currentAlgorithmType === 'heap') { heapSize = 0; renderHeapTree(); }
    const dur = ((Date.now() - start) / 1000).toFixed(2);
    addLog(`✅ Done in ${dur}s! Comparisons: ${stats.comparisons}, Swaps: ${stats.swaps}`);
  } catch (e) { addLog(`❌ Error: ${e.message}`); }
  isAnimating = false;
  sortBtn.disabled = false;
  pauseBtn.disabled = true;
  generateBtn.disabled = false;
}

document.querySelectorAll('.algorithm-card').forEach(card => {
  card.addEventListener('click', () => {
    const algo = card.dataset.algorithm;
    currentAlgorithmType = algo;
    const titles = { merge: 'Merge Sort', quick: 'Quick Sort', heap: 'Heap Sort', selection: 'Selection Sort', bubble: 'Bubble Sort', insertion: 'Insertion Sort' };
    currentAlgorithm = titles[algo];
    algorithmName.textContent = currentAlgorithm;
    homeContainer.style.display = 'none';
    visualizerContainer.classList.add('active');
    backBtn.classList.add('show');
    heapTreeContainer.style.display = algo === 'heap' ? 'block' : 'none';
    loadCode(algo);
    generateArray();
    addLog(`📌 ${currentAlgorithm} selected`);
  });
});

backBtn.addEventListener('click', () => {
  homeContainer.style.display = 'block';
  visualizerContainer.classList.remove('active');
  backBtn.classList.remove('show');
  heapTreeContainer.style.display = 'none';
  array = [];
  resetStats();
  clearLog();
  if (lastActiveLine) {
    const prev = document.querySelector(`[data-line="${lastActiveLine}"]`);
    if (prev) prev.classList.remove('active');
    lastActiveLine = null;
  }
});

soundToggle.addEventListener('change', () => {
  const en = soundManager.toggle();
  soundIcon.className = en ? 'fas fa-volume-up sound-icon' : 'fas fa-volume-mute sound-icon';
  addLog(en ? '🔊 Sound on' : '🔇 Sound off');
});

speedSlider.addEventListener('input', () => {
  animationSpeed = parseInt(speedSlider.value);
  speedValue.textContent = animationSpeed;
});

generateBtn.addEventListener('click', () => {
  if (isAnimating) { alert('⚠️ Wait for sorting!'); return; }
  generateArray();
});

customArrayBtn.addEventListener('click', () => {
  const hidden = customArraySection.style.display === 'none';
  customArraySection.style.display = hidden ? 'block' : 'none';
  customArrayBtn.innerHTML = hidden ? '<i class="fas fa-times"></i> Cancel' : '<i class="fas fa-keyboard"></i> Custom Array';
});

setCustomArrayBtn.addEventListener('click', () => {
  const input = customArrayInput.value.trim();
  if (!input) { 
    alert('⚠️ Please enter some values!'); 
    return; 
  }
  
  // Check if input contains only numbers, commas, and spaces
  if (!/^[\d,\s]+$/.test(input)) {
    alert('⚠️ Invalid characters! Please enter only numbers separated by commas (e.g., 50, 20, 80, 10, 90)');
    return;
  }
  
  try {
    // Split by comma, trim, and parse
    const vals = input.split(',')
      .map(v => v.trim())
      .filter(v => v !== '')
      .map(v => {
        const num = parseInt(v, 10);
        if (isNaN(num)) {
          throw new Error(`"${v}" is not a valid number`);
        }
        if (num < 1) {
          throw new Error(`Number must be positive. "${v}" is less than 1`);
        }
        return num;
      });
    
    // Check number of elements
    if (vals.length < 5) { 
      alert(`⚠️ Please enter at least 5 values! You entered only ${vals.length} values.`); 
      return; 
    }
    
    if (vals.length > 10) { 
      alert(`⚠️ Please enter at most 10 values! You entered ${vals.length} values.`); 
      return; 
    }
    
    array = vals;
    renderArray();
    if (currentAlgorithmType === 'heap') { 
      heapSize = array.length; 
      renderHeapTree(); 
    }
    resetStats();
    clearLog();
    addLog(`✨ Custom array: ${vals.length} elements`);
    customArraySection.style.display = 'none';
    customArrayBtn.innerHTML = '<i class="fas fa-keyboard"></i> Custom Array';
    customArrayInput.value = '';
  } catch (e) { 
    alert(`⚠️ ${e.message}`); 
  }
});

sortBtn.addEventListener('click', startSorting);
pauseBtn.addEventListener('click', () => {
  isPaused = !isPaused;
  pauseBtn.innerHTML = isPaused ? '<i class="fas fa-play"></i> Resume' : '<i class="fas fa-pause"></i> Pause';
  addLog(isPaused ? '⏸️ Paused' : '▶️ Resumed');
});

resetBtn.addEventListener('click', () => {
  if (isAnimating) { alert('⚠️ Wait!'); return; }
  generateArray();
});

// View Complete Code Modal functionality
viewCodeBtn.addEventListener('click', () => {
  if (!currentAlgorithmType) {
    alert('Please select an algorithm first!');
    return;
  }
  
  const titles = {
    merge: 'Merge Sort Complete Implementation',
    quick: 'Quick Sort Complete Implementation',
    heap: 'Heap Sort Complete Implementation',
    selection: 'Selection Sort Complete Implementation',
    bubble: 'Bubble Sort Complete Implementation',
    insertion: 'Insertion Sort Complete Implementation'
  };
  
  modalCodeTitle.textContent = titles[currentAlgorithmType];
  modalCodeContent.textContent = COMPLETE_CODE_TEMPLATES[currentAlgorithmType];
  codeModal.classList.add('active');
  addLog(`📄 Viewing complete ${currentAlgorithm} code`);
});

closeModalBtn.addEventListener('click', () => {
  codeModal.classList.remove('active');
});

// Close modal when clicking outside
codeModal.addEventListener('click', (e) => {
  if (e.target === codeModal) {
    codeModal.classList.remove('active');
  }
});

// Close modal with Escape key
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && codeModal.classList.contains('active')) {
    codeModal.classList.remove('active');
  }
});

addLog('🚀 Visualizer ready!');
addLog('💡 Select an algorithm to begin');