# 🖨️ Office Printer Queue Simulation

A robust, First-In-First-Out (FIFO) simulation of a shared office printer system. This project demonstrates the practical application of a **Queue** data structure to manage asynchronous print jobs sent by multiple employees.

---

## 🏗️ Architecture & Logic

The system is built using a custom **Linked List-based Queue** to ensure maximum performance and scalability.

### 1. The Queue Logic (FIFO)

Unlike a standard array where removing the first element requires shifting all other elements ($O(n)$), this implementation uses a Linked List with `head` and `tail` pointers. This ensures that both adding a job and processing a job occur in **$O(1)$ constant time**.

### 2. Printer Components

- **Job Object:** Stores the employee's name, the number of pages, and a timestamp.
- **Enqueue:** Adds a job to the back of the line.
- **Dequeue:** Removes the job at the front of the line once it is "printed."
- **Peek:** Views the next job without removing it from the system.

---

## 🚀 Features

- **ES6 Class Structure:** Fully modular code using modern JavaScript standards.
- **Data Encapsulation:** Uses **Private Fields** (`#`) to protect the internal queue state from external tampering.
- **Robust Error Handling:** - **Underflow Protection:** Prevents system crashes when attempting to process an empty queue.
  - **Validation:** Ensures employee names are strings and page counts are positive integers.
- **Real-time Status:** Provides a `showPendingJobs()` method to visualize the current state of the printer.

---

## 🚦 Getting Started

### 1. Prerequisites

Ensure you have [Node.js](https://nodejs.org/) installed. This project uses ES6 Modules.

### 2. Setup

Initialize your project and enable modules:

```bash
npm init -y
```

In your package.json, add:

```json
"type": "module"
```

### 3. Run the project

```bash
node main.js
```
