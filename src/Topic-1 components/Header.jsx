const Header = (props) => {
    console.log("props in header:", props);
    
    return <h2>Hello {props.name}</h2>
};

export default Header;