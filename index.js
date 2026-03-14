const bookURL = "https://api.bigbookapi.com/search-books";
const form = document.getElementById("book-search-form");
const input = document.querySelector("#search");
const displayArea = document.getElementById("display-books");
const toReadList = document.getElementById("to-read");

form.onsubmit = async e => {
    e.preventDefault();
    const userQuery = input.value.trim();
    if (!userQuery) return;
    const queryString = `?api-key=5e2649b982064765a6225d6e2cb67216&query=${userQuery}`;
    try {
        const res = await fetch(`${bookURL}${queryString}`);
        const bookInfo = await res.json();
        showBooks(bookInfo.books);
        console.log(JSON.stringify(bookInfo, null, 2));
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
    displayArea.innerHTML += `
        <h3>${"Title:"}${title}</h3>
        <p>${"Author:"}${author}</p>
        `;
    });
}
