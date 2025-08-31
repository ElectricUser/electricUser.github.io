const counterHeader = document.getElementById("counter");
let counter = 0;

/**
 * Executes the function on page load
 * Initializes the H2 element with the id="counter" with the value of 0
 */
(() => {
	counterHeader.innerHTML = counter;
})();

function increment() {
	counter++;
	counterHeader.innerHTML = counter;
	//console.log("Hello world")
}
