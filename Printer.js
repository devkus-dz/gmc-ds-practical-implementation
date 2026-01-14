/**
 * CORE QUEUE CLASS
 * Implements FIFO logic using a Linked List approach for O(1) performance.
 */
class Node {
  constructor(data) {
    this.data = data;
    this.next = null;
  }
}

class Queue {
  #head = null;
  #tail = null;
  #size = 0;

  // Add job to the end of the line
  enqueue(item) {
    const newNode = new Node(item);
    if (this.isEmpty()) {
      this.#head = this.#tail = newNode;
    } else {
      this.#tail.next = newNode;
      this.#tail = newNode;
    }
    this.#size++;
  }

  // Remove and return the first job in line
  dequeue() {
    if (this.isEmpty()) {
      throw new Error("Underflow Error: No jobs in the queue to process.");
    }
    const data = this.#head.data;
    this.#head = this.#head.next;
    if (!this.#head) this.#tail = null;
    this.#size--;
    return data;
  }

  // Look at the next job without removing it
  peek() {
    if (this.isEmpty()) {
      throw new Error("Operation Error: Cannot peek at an empty queue.");
    }
    return this.#head.data;
  }

  isEmpty() {
    return this.#size === 0;
  }

  get size() {
    return this.#size;
  }

  // Helper to convert queue to an array for display
  toArray() {
    const arr = [];
    let current = this.#head;
    while (current) {
      arr.push(current.data);
      current = current.next;
    }
    return arr;
  }
}

/**
 * PRINTER QUEUE SIMULATION
 */
export class PrinterQueue {
  #queue;

  constructor() {
    this.#queue = new Queue();
  }

  /**
   * Adds a new print job to the system.
   * @param {string} employeeName 
   * @param {number} pageCount 
   */
  addJob(employeeName, pageCount) {
    // Error Handling
    if (!employeeName || typeof employeeName !== 'string') {
      throw new Error("Validation Error: A valid employee name is required.");
    }
    if (typeof pageCount !== 'number' || pageCount <= 0) {
      throw new Error(`Validation Error: Page count must be a positive number for ${employeeName}.`);
    }

    const job = { employeeName, pageCount, timestamp: new Date().toLocaleTimeString() };
    this.#queue.enqueue(job);
    console.log(`-> Added Job: [${employeeName}] - ${pageCount} pages.`);
  }

  /**
   * Processes (prints) the next job in line.
   */
  processNextJob() {
    try {
      const job = this.#queue.dequeue();
      console.log(`\n----  Processing...`);
      console.log(`   Printing ${job.pageCount} pages for ${job.employeeName}.`);
      console.log(`   Done!`);
    } catch (error) {
      console.error(`${error.message}`);
    }
  }

  /**
   * Displays all pending jobs.
   */
  showPendingJobs() {
    console.log("\n--- Current Printer Queue Status ---");
    if (this.#queue.isEmpty()) {
      console.log("Empty (No jobs pending).");
    } else {
      const jobs = this.#queue.toArray();
      jobs.forEach((job, index) => {
        console.log(`${index + 1}. ${job.employeeName} (${job.pageCount} pages) @ ${job.timestamp}`);
      });
      console.log(`Total Pending: ${this.#queue.size}`);
    }
    console.log("------------------------------------\n");
  }
}