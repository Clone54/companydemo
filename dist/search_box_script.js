// Assuming you have a list of items to search through
const items = ['Strawberry', 'ice cream', 'Item 3', 'Item 4']; // Replace with your actual items

// Function to filter items based on search input
function searchFunction() {
  // Get the search term from the input field
  const searchTerm = document.getElementById('search').value.toLowerCase();

  // Filter the items array
  const filteredItems = items.filter(item => item.toLowerCase().includes(searchTerm));

  // Get the search results container
  const searchResultsContainer = document.getElementById('search');

  // Clear previous results
  searchResultsContainer.innerHTML = '';

  // Add filtered items to the search results container
  filteredItems.forEach(item => {
    const resultElement = document.createElement('div');
    resultElement.textContent = item;
    searchResultsContainer.appendChild(resultElement);
  });
}

// Event listener for the search box input
document.getElementById('search').addEventListener('input', searchFunction);
