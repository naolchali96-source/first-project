import './header.css';
import './App.css';
function Header(){
    return(
        <header className="liquid-glass-header">
          <div classname="body">
        <h1 className="hover">Welcome</h1><hr></hr><hr></hr><hr></hr><hr></hr><hr></hr>
        </div>
        <nav>
          <ul>
            <li><h2><a href="http://WWW.google.com">Google</a></h2></li>
            <li><h2><a href="#">About</a></h2></li>
            <li><h2><a href="#">Contact us</a></h2></li>
            <li><h2><a href="#">Our services</a></h2></li>
          </ul>
        </nav>
        </header>
    );
}
export default Header 