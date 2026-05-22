import {Link} from 'react-router-dom'

function Navbar() {
    return (
        <>
                <Link to="/">Home</Link>
                <Link to="/profile">Profile</Link>
                <Link to="/contact">Contact</Link>
                
                <button onClick={() => navigate('/')}>home</button>
                <button onClick={() => navigate("/contact")}>Contact</button>
                <button onClick={() => navigate("/profile")}>Profile</button>

        </>
    )
}
export default Navbar