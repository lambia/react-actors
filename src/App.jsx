import { useEffect, useState } from 'react'
import axios from "axios";

function App() {

	const [actresses, setActresses] = useState([]);

	function mounted() {
		const apiUrl = "https://lanciweb.github.io/demo/api/actresses/";

		axios.get(apiUrl).then(response => {
			console.log("Ricevuti dati da API: ", response.data);
			setActresses(response.data);

		}).catch(error => {
			console.log("Ops... qualcosa è andato storto!", error.message);
		})
	}

	useEffect(mounted, []);

	return (
		<div>
			<h1>Hello React World</h1>

			<div className="flex-container flex-wrap gap-1">
				{actresses.map(attrice =>
					<div className="card" key={attrice.id}>
						<img src={attrice.image} className="image" />
						<h2>{attrice.name}</h2>
						<p>{attrice.birth_year} - {attrice.nationality}</p>
						<p>{attrice.biography}</p>
						<p>Premi: {attrice.awards}</p>
						<p>Nota per:
							<ul>
								{attrice.most_famous_movies.map(film => <li>{film}</li>)}
							</ul>
						</p>
					</div>
				)}
			</div>
		</div>
	)
}

export default App
