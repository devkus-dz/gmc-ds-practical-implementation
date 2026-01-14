import { PrinterQueue } from './Printer.js';

const officePrinter = new PrinterQueue();

console.log("--- Office Printer Simulation Started ---");

try {
  // Adding multiple print jobs
  officePrinter.addJob("Alice", 5);
  officePrinter.addJob("Bob", 12);
  officePrinter.addJob("Charlie", 2);

  // Checking the queue
  officePrinter.showPendingJobs();

  // Processing the first two jobs
  officePrinter.processNextJob(); 
  officePrinter.processNextJob(); 

  // Checking the queue again
  officePrinter.showPendingJobs(); 

  // Test Error Handling (Attempting to process an empty queue)
  officePrinter.processNextJob(); 
  officePrinter.processNextJob();

} catch (err) {
  console.error("Critical System Failure:", err.message);
}