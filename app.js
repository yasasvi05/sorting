/***********************
 * Advanced Animated Sorting Visualizer
 * Merge Sort, Quick Sort, Heap Sort with Code Highlighting
 ***********************/

/* ---------- Code Templates ---------- */
const CODE_TEMPLATES = {
  merge: `<span data-line="ln1">public class MergeSort {</span>
<span data-line="ln2">    public void mergeSort(int[] arr, int left, int right) {</span>
<span data-line="ln3">        if (left < right) {</span>
<span data-line="ln4">            int mid = (left + right) / 2;</span>
<span data-line="ln5">            // Sort first half</span>
<span data-line="ln6">            mergeSort(arr, left, mid);</span>
<span data-line="ln7">            // Sort second half</span>
<span data-line="ln8">            mergeSort(arr, mid + 1, right);</span>
<span data-line="ln9">            // Merge the sorted halves</span>
<span data-line="ln10">            merge(arr, left, mid, right);</span>
<span data-line="ln11">        }</span>
<span data-line="ln12">    }</span>

<span data-line="ln13">    private void merge(int[] arr, int left, int mid, int right) {</span>
<span data-line="ln14">        // Create temp arrays</span>
<span data-line="ln15">        int n1 = mid - left + 1;</span>
<span data-line="ln16">        int n2 = right - mid;</span>
<span data-line="ln17">        int[] L = new int[n1];</span>
<span data-line="ln18">        int[] R = new int[n2];</span>
<span data-line="ln19">        // Copy data to temp arrays</span>
<span data-line="ln20">        for (int i = 0; i < n1; i++)</span>
<span data-line="ln21">            L[i] = arr[left + i];</span>
<span data-line="ln22">        for (int j = 0; j < n2; j++)</span>
<span data-line="ln23">            R[j] = arr[mid + 1 + j];</span>

<span data-line="ln24">        // Merge temp arrays back</span>
<span data-line="ln25">        int i = 0, j = 0, k = left;</span>
<span data-line="ln26">        while (i < n1 && j < n2) {</span>
<span data-line="ln27">            if (L[i] <= R[j]) {</span>
<span data-line="ln28">                arr[k] = L[i];</span>
<span data-line="ln29">                i++;</span>
<span data-line="ln30">            } else {</span>
<span data-line="ln31">                arr[k] = R[j];</span>
<span data-line="ln32">                j++;</span>
<span data-line="ln33">            }</span>
<span data-line="ln34">            k++;</span>
<span data-line="ln35">        }</span>

<span data-line="ln36">        // Copy remaining elements</span>
<span data-line="ln37">        while (i < n1) {</span>
<span data-line="ln38">            arr[k++] = L[i++];</span>
<span data-line="ln39">        }</span>
<span data-line="ln40">        while (j < n2) {</span>
<span data-line="ln41">            arr[k++] = R[j++];</span>
<span data-line="ln42">        }</span>
<span data-line="ln43">    }</span>
<span data-line="ln44">}</span>`,
  
  quick: `<span data-line="ln1">public class QuickSort {</span>
<span data-line="ln2">    public void quickSort(int[] arr, int low, int high) {</span>
<span data-line="ln3">        if (low < high) {</span>
<span data-line="ln4">            // Partition the array</span>
<span data-line="ln5">            int pi = partition(arr, low, high);</span>
<span data-line="ln6">            // Recursively sort elements</span>
<span data-line="ln7">            quickSort(arr, low, pi - 1);</span>
<span data-line="ln8">            quickSort(arr, pi + 1, high);</span>
<span data-line="ln9">        }</span>
<span data-line="ln10">    }</span>

<span data-line="ln11">    private int partition(int[] arr, int low, int high) {</span>
<span data-line="ln12">        // Choose rightmost element as pivot</span>
<span data-line="ln13">        int pivot = arr[high];</span>
<span data-line="ln14">        int i = low - 1;</span>

<span data-line="ln15">        // Traverse and rearrange array</span>
<span data-line="ln16">        for (int j = low; j < high; j++) {</span>
<span data-line="ln17">            // If element smaller than pivot</span>
<span data-line="ln18">            if (arr[j] < pivot) {</span>
<span data-line="ln19">                i++;</span>
<span data-line="ln20">                // Swap arr[i] and arr[j]</span>
<span data-line="ln21">                int temp = arr[i];</span>
<span data-line="ln22">                arr[i] = arr[j];</span>
<span data-line="ln23">                arr[j] = temp;</span>
<span data-line="ln24">            }</span>
<span data-line="ln25">        }</span>

<span data-line="ln26">        // Place pivot in correct position</span>
<span data-line="ln27">        int temp = arr[i + 1];</span>
<span data-line="ln28">        arr[i + 1] = arr[high];</span>
<span data-line="ln29">        arr[high] = temp;</span>
<span data-line="ln30">        return i + 1;</span>
<span data-line="ln31">    }</span>
<span data-line="ln32">}</span>`,
  
  heap: `<span data-line="ln1">public class HeapSort {</span>
<span data-line="ln2">    public void heapSort(int[] arr) {</span>
<span data-line="ln3">        int n = arr.length;</span>

<span data-line="ln4">        // Build max heap</span>
<span data-line="ln5">        for (int i = n / 2 - 1; i >= 0; i--)</span>
<span data-line="ln6">            heapify(arr, n, i);</span>

<span data-line="ln7">        // Extract elements from heap</span>
<span data-line="ln8">        for (int i = n - 1; i > 0; i--) {</span>
<span data-line="ln9">            // Move root to end</span>
<span data-line="ln10">            int temp = arr[0];</span>
<span data-line="ln11">            arr[0] = arr[i];</span>
<span data-line="ln12">            arr[i] = temp;</span>

<span data-line="ln13">            // Heapify reduced heap</span>
<span data-line="ln14">            heapify(arr, i, 0);</span>
<span data-line="ln15">        }</span>
<span data-line="ln16">    }</span>

<span data-line="ln17">    private void heapify(int[] arr, int n, int i) {</span>
<span data-line="ln18">        int largest = i;</span>
<span data-line="ln19">        int left = 2 * i + 1;</span>
<span data-line="ln20">        int right = 2 * i + 2;</span>

<span data-line="ln21">        // Check if left child is larger</span>
<span data-line="ln22">        if (left < n && arr[left] > arr[largest])</span>
<span data-line="ln23">            largest = left;</span>

<span data-line="ln24">        // Check if right child is larger</span>
<span data-line="ln25">        if (right < n && arr[right] > arr[largest])</span>
<span data-line="ln26">            largest = right;</span>

<span data-line="ln27">        // Swap and continue heapifying</span>
<span data-line="ln28">        if (largest != i) {</span>
<span data-line="ln29">            int swap = arr[i];</span>
<span data-line="ln30">            arr[i] = arr[largest];</span>
<span data-line="ln31">            arr[largest] = swap;</span>
<span data-line="ln32">            heapify(arr, n, largest);</span>
<span data-line="ln33">        }</span>
<span data-line="ln34">    }</span>
<span data-line="ln35">}</span>`
};

/* ---------- Sound Manager ---------- */
class SoundManager {
  constructor() {
    this.enabled = false;
    this.audioContext = new (window.AudioContext || window.webkitAudioContext)();
  }

  playSound(frequency) {
    if (!this.enabled || !this.audioContext) return;
    
    try {
      const oscillator = this.audioContext.createOscillator();
      const gainNode = this.audioContext.createGain();
      
      oscillator.connect(gainNode);
      gainNode.connect(this.audioContext.destination);
      
      oscillator.frequency.setValueAtTime(frequency, this.audioContext.currentTime);
      oscillator.type = 'sine';
      
      gainNode.gain.setValueAtTime(0.1, this.audioContext.currentTime);
      gainNode.gain.exponentialRampToValueAtTime(0.01, this.audioContext.currentTime + 0.1);
      
      oscillator.start(this.audioContext.currentTime);
      oscillator.stop(this.audioContext.currentTime + 0.1);
    } catch (e) {
      console.log('Sound playback failed:', e);
    }
  }

  toggle() {
    this.enabled = !this.enabled;
    if (this.enabled && this.audioContext.state === 'suspended') {
      this.audioContext.resume();
    }
    return this.enabled;
  }
}

/* ---------- Global Variables ---------- */
const soundManager = new SoundManager();
let array = [];
let currentAlgorithm = '';
let currentAlgorithmType = '';
let isAnimating = false;
let isPaused = false;
let animationSpeed = 300;
let stats = { comparisons: 0, swaps: 0, arrayAccess: 0 };
let lastActiveLine = null;

/* ---------- DOM Elements ---------- */
const homeContainer = document.getElementById('homeContainer');
const visualizerContainer = document.getElementById('visualizerContainer');
const arrayContainer = document.getElementById('arrayContainer');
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

/* ---------- Helper Functions ---------- */
function sleep(ms) {
  return new Promise(resolve => {
    const checkPause = () => {
      if (!isPaused) {
        resolve();
      } else {
        setTimeout(checkPause, 50);
      }
    };
    setTimeout(checkPause, ms);
  });
}

function addLog(message) {
  const entry = document.createElement('div');
  entry.className = 'log-entry';
  entry.textContent = `[${new Date().toLocaleTimeString()}] ${message}`;
  logView.prepend(entry);
  
  while (logView.children.length > 50) {
    logView.removeChild(logView.lastChild);
  }
}

function clearLog() {
  logView.innerHTML = '';
}

function updateStats(type) {
  if (type === 'comparison') stats.comparisons++;
  if (type === 'swap') stats.swaps++;
  if (type === 'access') stats.arrayAccess++;
  
  document.getElementById('comparisons').textContent = stats.comparisons;
  document.getElementById('swaps').textContent = stats.swaps;
  document.getElementById('arrayAccess').textContent = stats.arrayAccess;
}

function resetStats() {
  stats = { comparisons: 0, swaps: 0, arrayAccess: 0 };
  document.getElementById('comparisons').textContent = '0';
  document.getElementById('swaps').textContent = '0';
  document.getElementById('arrayAccess').textContent = '0';
}

function generateArray() {
  const size = parseInt(arraySize.value);
  array = Array.from({ length: size }, () => Math.floor(Math.random() * 100) + 10);
  renderArray();
  resetStats();
  clearLog();
  addLog('✨ New array generated with ' + size + ' elements');
}

function renderArray(highlights = {}) {
  arrayContainer.innerHTML = '';
  const maxHeight = 350;
  const maxValue = Math.max(...array);
  
  if (array.length === 0) {
    const emptyState = document.createElement('div');
    emptyState.className = 'empty-state';
    emptyState.innerHTML = `
      <i class="fas fa-chart-bar"></i>
      <p>Click "Generate New Array" to begin</p>
    `;
    arrayContainer.appendChild(emptyState);
    return;
  }
  
  array.forEach((value, index) => {
    const bar = document.createElement('div');
    bar.className = 'array-bar';
    bar.style.height = `${(value / maxValue) * maxHeight}px`;
    bar.dataset.value = value;
    bar.dataset.index = index;
    
    if (highlights.comparing && highlights.comparing.includes(index)) {
      bar.classList.add('comparing');
    }
    if (highlights.swapping && highlights.swapping.includes(index)) {
      bar.classList.add('swapping');
    }
    if (highlights.sorted && highlights.sorted.includes(index)) {
      bar.classList.add('sorted');
    }
    if (highlights.pivot === index) {
      bar.classList.add('pivot');
    }
    
    arrayContainer.appendChild(bar);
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
  } else {
    lastActiveLine = null;
  }
}

function loadCode(algorithmType) {
  codePane.innerHTML = CODE_TEMPLATES[algorithmType];
  const titles = {
    merge: 'MergeSort.java',
    quick: 'QuickSort.java',
    heap: 'HeapSort.java'
  };
  codeTitle.textContent = titles[algorithmType];
}

/* ---------- Sorting Algorithms ---------- */

// MERGE SORT
async function mergeSort(arr = array, start = 0, end = arr.length - 1) {
  highlightLine('ln3');
  if (start >= end) return;
  
  highlightLine('ln4');
  const mid = Math.floor((start + end) / 2);
  
  highlightLine('ln6');
  await mergeSort(arr, start, mid);
  
  highlightLine('ln8');
  await mergeSort(arr, mid + 1, end);
  
  highlightLine('ln10');
  await merge(arr, start, mid, end);
}

async function merge(arr, start, mid, end) {
  highlightLine('ln13');
  const left = arr.slice(start, mid + 1);
  const right = arr.slice(mid + 1, end + 1);
  
  let i = 0, j = 0, k = start;
  
  highlightLine('ln26');
  while (i < left.length && j < right.length) {
    updateStats('comparison');
    updateStats('access');
    updateStats('access');
    
    highlightLine('ln27');
    renderArray({ comparing: [start + i, mid + 1 + j] });
    soundManager.playSound(200 + left[i] * 5);
    await sleep(animationSpeed);
    
    if (left[i] <= right[j]) {
      highlightLine('ln28');
      arr[k] = left[i];
      i++;
    } else {
      highlightLine('ln31');
      arr[k] = right[j];
      j++;
    }
    
    updateStats('swap');
    renderArray({ swapping: [k] });
    soundManager.playSound(300 + arr[k] * 5);
    await sleep(animationSpeed);
    k++;
  }
  
  highlightLine('ln37');
  while (i < left.length) {
    arr[k] = left[i];
    updateStats('swap');
    renderArray({ swapping: [k] });
    soundManager.playSound(300 + arr[k] * 5);
    await sleep(animationSpeed);
    i++;
    k++;
  }
  
  highlightLine('ln40');
  while (j < right.length) {
    arr[k] = right[j];
    updateStats('swap');
    renderArray({ swapping: [k] });
    soundManager.playSound(300 + arr[k] * 5);
    await sleep(animationSpeed);
    j++;
    k++;
  }
}

// QUICK SORT
async function quickSort(arr = array, low = 0, high = arr.length - 1) {
  highlightLine('ln3');
  if (low < high) {
    highlightLine('ln5');
    const pi = await partition(arr, low, high);
    
    highlightLine('ln7');
    await quickSort(arr, low, pi - 1);
    
    highlightLine('ln8');
    await quickSort(arr, pi + 1, high);
  }
}

async function partition(arr, low, high) {
  highlightLine('ln13');
  const pivot = arr[high];
  addLog(`Pivot selected: ${pivot} at index ${high}`);
  
  highlightLine('ln14');
  let i = low - 1;
  
  highlightLine('ln16');
  for (let j = low; j < high; j++) {
    updateStats('comparison');
    updateStats('access');
    
    highlightLine('ln18');
    renderArray({ comparing: [j, high], pivot: high });
    soundManager.playSound(200 + arr[j] * 5);
    await sleep(animationSpeed);
    
    if (arr[j] < pivot) {
      highlightLine('ln19');
      i++;
      
      if (i !== j) {
        highlightLine('ln21');
        updateStats('swap');
        [arr[i], arr[j]] = [arr[j], arr[i]];
        renderArray({ swapping: [i, j], pivot: high });
        soundManager.playSound(400 + arr[i] * 5);
        await sleep(animationSpeed);
      }
    }
  }
  
  highlightLine('ln27');
  updateStats('swap');
  [arr[i + 1], arr[high]] = [arr[high], arr[i + 1]];
  renderArray({ swapping: [i + 1, high] });
  soundManager.playSound(500 + arr[i + 1] * 5);
  await sleep(animationSpeed);
  
  highlightLine('ln30');
  return i + 1;
}

// HEAP SORT
async function heapSort(arr = array) {
  const n = arr.length;
  
  highlightLine('ln5');
  addLog('Building max heap...');
  for (let i = Math.floor(n / 2) - 1; i >= 0; i--) {
    highlightLine('ln6');
    await heapify(arr, n, i);
  }
  
  highlightLine('ln8');
  addLog('Extracting elements from heap...');
  for (let i = n - 1; i > 0; i--) {
    highlightLine('ln10');
    updateStats('swap');
    [arr[0], arr[i]] = [arr[i], arr[0]];
    renderArray({ swapping: [0, i], sorted: Array.from({ length: n - i }, (_, idx) => n - 1 - idx) });
    soundManager.playSound(300 + arr[i] * 5);
    await sleep(animationSpeed);
    
    highlightLine('ln14');
    await heapify(arr, i, 0);
  }
}

async function heapify(arr, n, i) {
  highlightLine('ln18');
  let largest = i;
  const left = 2 * i + 1;
  const right = 2 * i + 2;
  
  highlightLine('ln22');
  if (left < n) {
    updateStats('comparison');
    updateStats('access');
    updateStats('access');
    renderArray({ comparing: [left, largest] });
    soundManager.playSound(200 + arr[left] * 5);
    await sleep(animationSpeed);
    
    if (arr[left] > arr[largest]) {
      highlightLine('ln23');
      largest = left;
    }
  }
  
  highlightLine('ln25');
  if (right < n) {
    updateStats('comparison');
    updateStats('access');
    updateStats('access');
    renderArray({ comparing: [right, largest] });
    soundManager.playSound(200 + arr[right] * 5);
    await sleep(animationSpeed);
    
    if (arr[right] > arr[largest]) {
      highlightLine('ln26');
      largest = right;
    }
  }
  
  highlightLine('ln28');
  if (largest !== i) {
    highlightLine('ln29');
    updateStats('swap');
    [arr[i], arr[largest]] = [arr[largest], arr[i]];
    renderArray({ swapping: [i, largest] });
    soundManager.playSound(400 + arr[i] * 5);
    await sleep(animationSpeed);
    
    highlightLine('ln32');
    await heapify(arr, n, largest);
  }
}

/* ---------- Main Sorting Function ---------- */
async function startSorting() {
  if (array.length === 0) {
    alert('⚠️ Please generate an array first!');
    return;
  }
  
  if (isAnimating) return;
  
  isAnimating = true;
  isPaused = false;
  sortBtn.disabled = true;
  pauseBtn.disabled = false;
  generateBtn.disabled = true;
  resetBtn.disabled = true;
  
  addLog(`🚀 Starting ${currentAlgorithm} sort...`);
  
  const startTime = Date.now();
  
  try {
    if (currentAlgorithmType === 'merge') {
      await mergeSort();
    } else if (currentAlgorithmType === 'quick') {
      await quickSort();
    } else if (currentAlgorithmType === 'heap') {
      await heapSort();
    }
    
    renderArray({ sorted: Array.from({ length: array.length }, (_, i) => i) });
    
    const endTime = Date.now();
    const duration = ((endTime - startTime) / 1000).toFixed(2);
    
    addLog(`✅ Sorting completed in ${duration} seconds!`);
    addLog(`📊 Stats - Comparisons: ${stats.comparisons}, Swaps: ${stats.swaps}, Array Access: ${stats.arrayAccess}`);
    
  } catch (error) {
    addLog(`❌ Error during sorting: ${error.message}`);
  }
  
  isAnimating = false;
  sortBtn.disabled = false;
  pauseBtn.disabled = true;
  generateBtn.disabled = false;
  resetBtn.disabled = false;
}

/* ---------- Event Listeners ---------- */

// Algorithm selection
document.querySelectorAll('.algorithm-card').forEach(card => {
  card.addEventListener('click', () => {
    const algorithm = card.dataset.algorithm;
    currentAlgorithmType = algorithm;
    
    if (algorithm === 'merge') {
      currentAlgorithm = 'Merge Sort';
    } else if (algorithm === 'quick') {
      currentAlgorithm = 'Quick Sort';
    } else if (algorithm === 'heap') {
      currentAlgorithm = 'Heap Sort';
    }
    
    algorithmName.textContent = currentAlgorithm;
    homeContainer.style.display = 'none';
    visualizerContainer.classList.add('active');
    backBtn.classList.add('show');
    
    loadCode(algorithm);
    generateArray();
    addLog(`📌 Selected algorithm: ${currentAlgorithm}`);
  });
});

// Back to home
backBtn.addEventListener('click', () => {
  homeContainer.style.display = 'block';
  visualizerContainer.classList.remove('active');
  backBtn.classList.remove('show');
  array = [];
  currentAlgorithm = '';
  currentAlgorithmType = '';
  isAnimating = false;
  isPaused = false;
  resetStats();
  clearLog();
  if (lastActiveLine) {
    const prev = document.querySelector(`[data-line="${lastActiveLine}"]`);
    if (prev) prev.classList.remove('active');
    lastActiveLine = null;
  }
});

// Sound toggle
soundToggle.addEventListener('change', () => {
  const enabled = soundManager.toggle();
  soundIcon.className = enabled ? 'fas fa-volume-up sound-icon' : 'fas fa-volume-mute sound-icon';
  
  if (enabled) {
    soundManager.playSound(440);
    addLog('🔊 Sound effects enabled');
  } else {
    addLog('🔇 Sound effects disabled');
  }
});

// Speed slider
speedSlider.addEventListener('input', () => {
  animationSpeed = parseInt(speedSlider.value);
  speedValue.textContent = animationSpeed;
});

// Generate array
generateBtn.addEventListener('click', () => {
  if (isAnimating) {
    alert('⚠️ Please wait for current sorting to finish!');
    return;
  }
  generateArray();
});

// Custom array toggle
customArrayBtn.addEventListener('click', () => {
  const isHidden = customArraySection.style.display === 'none';
  customArraySection.style.display = isHidden ? 'block' : 'none';
  customArrayBtn.innerHTML = isHidden 
    ? '<i class="fas fa-times"></i> Cancel' 
    : '<i class="fas fa-keyboard"></i> Custom Array';
});

// Set custom array
setCustomArrayBtn.addEventListener('click', () => {
  const input = customArrayInput.value.trim();
  if (!input) {
    alert('⚠️ Please enter values!');
    return;
  }
  
  try {
    const values = input.split(',').map(v => {
      const num = parseInt(v.trim());
      if (isNaN(num) || num < 1) throw new Error('Invalid number');
      return num;
    });
    
    if (values.length < 2 || values.length > 50) {
      alert('⚠️ Array size must be between 2 and 50!');
      return;
    }
    
    array = values;
    renderArray();
    resetStats();
    clearLog();
    addLog(`✨ Custom array set with ${values.length} elements`);
    customArraySection.style.display = 'none';
    customArrayBtn.innerHTML = '<i class="fas fa-keyboard"></i> Custom Array';
    customArrayInput.value = '';
  } catch (error) {
    alert('⚠️ Invalid input! Please enter comma-separated positive numbers.');
  }
});

// Sort button
sortBtn.addEventListener('click', startSorting);

// Pause button
pauseBtn.addEventListener('click', () => {
  isPaused = !isPaused;
  pauseBtn.innerHTML = isPaused 
    ? '<i class="fas fa-play"></i> Resume' 
    : '<i class="fas fa-pause"></i> Pause';
  addLog(isPaused ? '⏸️ Sorting paused' : '▶️ Sorting resumed');
});

// Reset button
resetBtn.addEventListener('click', () => {
  if (isAnimating) {
    alert('⚠️ Please wait for current sorting to finish!');
    return;
  }
  generateArray();
});

/* ---------- Initial Setup ---------- */
addLog('🚀 Sorting Algorithm Visualizer ready!');
addLog('💡 Select an algorithm from the home page to begin.');
addLog('🎨 Try different array sizes and animation speeds!');