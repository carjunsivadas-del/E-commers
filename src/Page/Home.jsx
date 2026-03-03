import Carousel from "../Components/Carousel";

function Home() {
	return (
		<div>
			<Carousel />

			<div className="container mt-5">
				<h2>Welcome to MyShop</h2>
				<p className="lead">
					Browse a curated selection of products pulled from the fake store API.
					Click on "Products" in the navbar to get started or use the carousel above
					to jump straight into our latest deals.
				</p>
			</div>
		</div>
	);
}

export default Home;
