import { Link } from 'react-router-dom'

export default function Layout() {
    return (
        <nav>
            <p>Navigation:</p>
            <div className="nav-links">
            <Link to ="/">Home</Link>
            <Link to ="/TestPage">Test Page</Link>
            </div>
        </nav>
    )
}