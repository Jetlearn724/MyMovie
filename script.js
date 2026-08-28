class Movie {
    constructor(title,director,year) {
        this.title = title
        this.director = director
        this.year = year
    }
}
const defaultMovies = [
    {
        title: 'Jurassic Park',
        director: 'Steven Spielberg',
        year: '1990'
    },
    {
        title: 'Deadpool',
        director: 'Tim Miller',
        year: '2016'
    },
    {
        title: 'Spider-Man: No Way Home',
        director: 'Jon Watts',
        year: '2021'
    },
    {
        title: 'Minecraft',
        director: 'Jared Hess',
        year: '2025'
    }
]

class UI {
    static addMovieToList = (movie) =>{
        const list = document.getElementById('movie-list');
        const row = document.createElement('tr')
        row.innerHTML=`<td>${movie.title}</td>  <td>${movie.director}</td> <td>${movie.year}</td> <input "type="button" value="delete" onclick="deleteRow(this)">`
        list.appendChild(row)
    }
    static displayMovies =()=>{
        defaultMovies.forEach(movie=> UI.addMovieToList(movie))
    }
}

UI.displayMovies()
document.querySelector('#movie-form').addEventListener('submit',addAMovie)
function addAMovie(e) {
    e.preventDefault()
    console.log("hello")
    const title=document.querySelector('#title').value;
    const director=document.querySelector('#director').value;
    const year = document.querySelector('#year').value;
    const movie = new Movie(title,director,year)
    UI.addMovieToList(movie)
}
function deleteRow(r) {
    var i = r.parentNode.parentNode.rowIndex;
    document.getElementById("movie-list").deleteRow(i);
}
