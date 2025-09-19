import ChefLogo from "../images/chef-icon.png"

export default function Header(){
    return(
        <header>
            <img 
            src={ChefLogo}
            alt="ChefLogo"></img>
            <h1>Recipe AI</h1>
        </header>
    )
}