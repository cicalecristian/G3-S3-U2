const libreriaURL = "https://striveschool-api.herokuapp.com/books";

const getData = function () {
  fetch(libreriaURL, {})
    .then((response) => {
      console.log("RESPONSE", response);

      if (response.ok) {
        return response.json();
      } else {
        throw new Error("Errore nella response ottenuta dal server");
      }
    })

    .then((arrayOfBooks) => {
      console.log("ARRAY LIBRI", arrayOfBooks);

      const carrelloList = [];

      console.log(carrelloList);

      const bookSection = document.getElementById("sezione");

      for (let i = 0; i < arrayOfBooks.length; i++) {
        bookSection.innerHTML += ` 
        <div class="col g-3">
            <div class="card h-100">
              <img src="${arrayOfBooks[i].img}" class="card-img-top" style="width: 100%; height: 350px" alt="image" />
              <div class="card-body d-flex flex-column justify-content-between gap-1">
                <h5 class="card-title">${arrayOfBooks[i].title}</h5>
                <p class="card-text flex-grow-1">$ ${arrayOfBooks[i].price}</p>
                <a href="#" class="btn btn-danger btn-delete">Scarta</a>
                <a href="#" class="btn btn-success btn-add">Compra ora</a>
              </div>
            </div>
          </div>
          `;

        bookSection.addEventListener("click", function (e) {
          if (e.target.classList.contains("btn-delete")) {
            e.target.closest(".col").remove();
          }
        });
      }

      bookSection.addEventListener("click", function (e) {
        if (e.target.classList.contains("btn-add")) {
          carrelloList.push(arrayOfBooks);
          console.log("Carrello:", carrelloList);
        }
      });
    })
    .catch((error) => {
      console.log("ERRORE", error);
    });
};

getData();
