const bookURL = "https://api.bigbookapi.com/search-books";
const form = document.getElementById("book-search-form");
const input = document.querySelector("#search");
const displayArea = document.getElementById("display-books");
const toReadList = document.getElementById("to-read");

window.onload = () => {
    let bookList = localStorage.getItem(titleString);
    if (bookList !== null) {
        toReadList.appendChild(newBook); 
    }
}

form.onsubmit = async e => {
    e.preventDefault();
    const userQuery = input.value.trim();
    if (!userQuery) return;
    const queryString = `?api-key=5e2649b982064765a6225d6e2cb67216&query=${userQuery}`;
    try {
        const res = await fetch(`${bookURL}${queryString}`);
        const bookInfo = await res.json();
        showBooks(bookInfo.books);
    } catch(err) {
        displayArea.innerHTML = err.message
    }
}
const showBooks = (books) => {
    displayArea.innerHTML = "";
    books.forEach(bookArray => {
        const book = bookArray[0];
        const title = book.title;
        const author = book.authors.map(({author}) => author.name).join(", ")
    
    const bookItem = document.createElement("div");
    const titleEl = document.createElement("h4");
    titleEl.textContent = title;
    const authorEl = document.createElement("h5");
    authorEl.textContent = author;
    const addButton = document.createElement("div");
    addButton.textContent = "Add to list";

    addButton.onclick = () => {
        const newBook = document.createElement("li");
        const titleString = JSON.parse(title);
        newBook.textContent = titleString;
        toReadList.appendChild(newBook);
        localStorage.setItem(titleString);
    }

    bookItem.appendChild(titleEl);
    bookItem.appendChild(authorEl);
    bookItem.appendChild(addButton);
    displayArea.appendChild(bookItem);

    });
}
