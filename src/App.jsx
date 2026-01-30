import { useEffect, useState } from 'react'
import axios from "axios";

function App() {

	const [actresses, setActresses] = useState([]); // <-- attrici
	const [actors, setActors] = useState([]); // <-- attori
	const [fullList, setFullList] = useState([]); // <-- presentazione (attori + attrici)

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

	function mergeResults() {
		const arrayUniti = [...actors, ...actresses];
		setFullList(arrayUniti);
	}

	function getPremi(premi) {

		if (typeof premi == "string") {
			return premi;
		} else if (Array.isArray(premi)) {
			return premi.join(", ");
		} else {
			return "Errore"
		}

	}

	function getMovies(oggetto) {

		let doveCercare = null;

		if (oggetto.most_famous_movies) {
			doveCercare = "most_famous_movies";

		} else if (oggetto.known_for) {
			doveCercare = "known_for";
		}

		if (doveCercare) {
			return <ul>{oggetto[doveCercare].map((film, i) => <li key={i}>{film}</li>)}</ul>
		} else {
			return <p>Errore</p>
		}

	}

	useEffect(mounted, []);

	useEffect(mergeResults, [actresses, actors]);

	return (
		<div>
			<h1>Hello React World</h1>

			<h2>Attrici / Attori</h2>
			<div className="flex-container flex-wrap gap-1">
				{fullList.map((attrice, i) =>
					<div className="card" key={i}>
						<img src={attrice.image} className="image" />
						<h3>{i + 1}. {attrice.name}</h3>
						<p>{attrice.birth_year} - {attrice.nationality}</p>
						<p>{attrice.biography}</p>
						<p>Premi: {getPremi(attrice.awards)}</p>
						<div>Film famosi: {getMovies(attrice)}</div>
					</div>
				)}
			</div>

		</div>
	)
}

export default App
