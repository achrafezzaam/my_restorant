import './NavBar.css';

const NavBar = () => {
    return (
        <nav id="main-nav">
            <h1>My Restaurant</h1>
            <ul>
                <li><a href="#">Home</a></li>
                <li><a href="#meal-list">Menu</a></li>
                <li><a href="#contact-container">Book</a></li>
            </ul>
        </nav>
    );
}

export default NavBar;