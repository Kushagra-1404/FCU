import React from "react";
import "./Navigation.css";

export default function Navigation({
	logoSrc = process.env.PUBLIC_URL + "/logo192.png",
	isLoggedIn = false,
	onLogout = () => {},
}) {
	return (
		<header className="nav" role="navigation" aria-label="Main">
			<div className="nav__content">
				{/* <a href="" className="nav__logo" aria-label="Home"> */}
					<img className="nav__logo"src={logoSrc} alt="Logo" />
				{/* </a> */}

				<div className="nav__spacer" />

				{isLoggedIn && (
					<button
						type="button"
						className="nav__logout"
						onClick={onLogout}
						aria-label="Logout"
					>
						Logout
					</button>
				)}
			</div>
		</header>
	);
}

