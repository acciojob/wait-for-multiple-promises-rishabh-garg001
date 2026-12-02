//your JS code here. If required.
const output = document.getElementById("output");

// Show Loading... initially
output.innerHTML = `
  <tr>
    <td colspan="2">Loading...</td>
  </tr>
`;

// Create a promise with random delay between 1 and 3 seconds
function createPromise() {
  const delay = Math.floor(Math.random() * 3) + 1;

  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(delay);
    }, delay * 1000);
  });
}

// Create 3 promises
const promise1 = createPromise();
const promise2 = createPromise();
const promise3 = createPromise();

// Start measuring total time
const startTime = performance.now();

Promise.all([promise1, promise2, promise3]).then((results) => {

  const endTime = performance.now();

  const totalTime = (endTime - startTime) / 1000;

  // Remove Loading... and add results
  output.innerHTML = `
    <tr>
      <td>Promise 1</td>
      <td>${results[0].toFixed(3)}</td>
    </tr>

    <tr>
      <td>Promise 2</td>
      <td>${results[1].toFixed(3)}</td>
    </tr>

    <tr>
      <td>Promise 3</td>
      <td>${results[2].toFixed(3)}</td>
    </tr>

    <tr>
      <td>Total</td>
      <td>${totalTime.toFixed(3)}</td>
    </tr>
  `;
});