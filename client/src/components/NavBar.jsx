import './NavBar.css';

const NavBar = () => {
    return (
        <nav id="main-nav">
            <h1>My Restaurant</h1>
            <ul>
                <li><a href="#home">Home</a></li>
                <li><a href="#menu">Menu</a></li>
                <li><a href="#book">Book</a></li>
            </ul>
        </nav>
    );
}

export default NavBar;