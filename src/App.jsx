import { useEffect, useState } from 'react'
import axios from "axios";

function App() {

	const [actresses, setActresses] = useState([]);
	const [actors, setActors] = useState([]);

	function mounted() {
		const apiUrl = "https://lanciweb.github.io/demo/api/";
		const apiUrlActress = "actresses/";
		const apiUrlActors = "actors/";

		//Chiamata API per Attrici
		axios.get(`${apiUrl}${apiUrlActress}`).then(response => {
			console.log("Ricevuti dati da API: ", response.data);
			setActresses(response.data);

		}).catch(error => {
			console.log("Ops... qualcosa è andato storto!", error.message);
		});

		//Chiamata API per Attori
		axios.get(`${apiUrl}${apiUrlActors}`).then(response => {
			console.log("Ricevuti dati da API: ", response.data);
			setActors(response.data);

		}).catch(error => {
			console.log("Ops... qualcosa è andato storto!", error.message);
		});
	}

	useEffect(mounted, []);

	return (
		<div>
			<h1>Hello React World</h1>

			<h2>Attrici</h2>
			<div className="flex-container flex-wrap gap-1">
				{actresses.map(attrice =>
					<div className="card" key={attrice.id}>
						<img src={attrice.image} className="image" />
						<h3>{attrice.name}</h3>
						<p>{attrice.birth_year} - {attrice.nationality}</p>
						<p>{attrice.biography}</p>
						<p>Premi: {attrice.awards}</p>
						<div>Nota per:
							<ul>
								{attrice.most_famous_movies.map(film => <li>{film}</li>)}
							</ul>
						</div>
					</div>
				)}
			</div>

			<h2>Attori</h2>
			<div className="flex-container flex-wrap gap-1">
				{actors.map(attore =>
					<div className="card" key={attore.id}>
						<img src={attore.image} className="image" />
						<h3>{attore.name}</h3>
						<p>{attore.birth_year} - {attore.nationality}</p>
						<p>{attore.biography}</p>
						<p>Premi: {attore.awards.join(", ")}</p>
						<div>Nota per:
							<ul>
								{attore.known_for.map(film => <li>{film}</li>)}
							</ul>
						</div>
					</div>
				)}
			</div>
		</div>
	)
}

export default App
