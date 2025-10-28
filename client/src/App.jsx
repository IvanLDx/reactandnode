import React, { useState, useEffect } from 'react';
import './css/main.css';

const dishesURL = 'http://localhost:5000/api/dishes';

function App() {
	const [dish, setDish] = useState({ id: '', name: '', ingredients: '' });
	const [dishes, setDishes] = useState([]);

	// Fetch all dishes from the backend API and update state
	const fetchDishes = async () => {
		const res = await fetch(dishesURL);
		const data = await res.json();
		setDishes(data);
	};

	// Fetch dishes when the component mounts
	useEffect(() => {
		fetchDishes();
	}, []);

	// Handle changes in the form inputs and update dish state
	const handleChange = (e) => {
		setDish({ ...dish, [e.target.name]: e.target.value });
	};

	// Handle form submission:
	// - Prevent default form behavior
	// - Send POST request to backend to save the new dish
	// - If successful, reset the form and refresh the dish list
	const handleSubmit = async (e) => {
		e.preventDefault();
		try {
			const response = await fetch(dishesURL, {
				method: 'POST',
				headers: { 'Content-Type': 'application/json' },
				body: JSON.stringify(dish)
			});
			if (response.ok) {
				setDish({ id: '', name: '', ingredients: '' }); // Reset form
				fetchDishes(); // Refresh the list
			} else {
				alert('Failed to save dish');
			}
		} catch (error) {
			alert('Error: ' + error.message);
		}
	};

	return (
		<div>
			<h1>Welcome to My Node and React App</h1>
			<p>This is a simple application built with Node.js and React.</p>
			<h2>Create a Dish</h2>
			{/* Form for creating a new dish */}
			<form onSubmit={handleSubmit}>
				<div>
					<label>ID:</label>
					<input type="text" name="id" value={dish.id} onChange={handleChange} required />
				</div>
				<div>
					<label>Name:</label>
					<input type="text" name="name" value={dish.name} onChange={handleChange} required />
				</div>
				<div>
					<label>Ingredients:</label>
					<input type="text" name="ingredients" value={dish.ingredients} onChange={handleChange} required />
				</div>
				<button type="submit">Create Dish</button>
			</form>

			{/* List of all dishes */}
			<ul>
				{dishes.map((d, idx) => (
					<li key={idx} data-id={d.id}>
						<strong>{d.name}</strong> - Ingredients: {d.ingredients}
					</li>
				))}
			</ul>
		</div>
	);
}

export default App;
