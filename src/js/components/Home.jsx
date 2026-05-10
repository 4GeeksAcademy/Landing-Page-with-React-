import React from "react";
import Navbar from "../components/Navbar";
import Jumbotron from "../components/Jumbotron";
import Card from "../components/Card";
import Footer from "../components/Footer";
//include images into your bundle


//create your first component
const Home = () => {
	return (
		
    <>
        <Navbar />

        <div className="container">
            <Jumbotron />
			<div className="row g-4 mb-3">
				<div className="col">
					<Card />
				</div>

				<div className="col">
					<Card />
				</div>

				<div className="col">
					<Card />
				</div>

				<div className="col">
					<Card />
				</div>
			</div>
        </div>

		<Footer />
    </>

	);
};

export default Home;