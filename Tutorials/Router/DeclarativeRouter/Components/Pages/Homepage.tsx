import { Link, NavLink, useNavigate } from 'react-router';
import NavigationLayout from '../Layout/NavigationLayout';

export default function HomePage() {
    const navigate=useNavigate();
    function handleClick(){
        navigate("/");
    }
    return (
        <>
            <header>
                This is home page
            </header>
            <nav>
                <NavigationLayout>
                    <NavLink to={{ pathname: "a" }} className={'pr-2'}>AComponent</NavLink>
                    <NavLink to={{ pathname: "a/b" }} className={'pr-2'}>ABComponent</NavLink>
                    <Link to={{ pathname: "b" }} className={'pr-2'}>BComponent</Link>
                </NavigationLayout>
            </nav>
            <main>
                <input type="button" value="Home" onClick={handleClick}/>
            </main>
            <footer>
                {"Router->page->layout->component"}
            </footer>
        </>


    )
}