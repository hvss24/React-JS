function Hello({name, textColor}){
    // let style = {color: textColor};
    return(
        <h1 style={ {color: textColor}}>Hello, {name}</h1>
    )
}

export default Hello;