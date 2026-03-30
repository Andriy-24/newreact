const Character = ({character}) => {
    let {id, name, status, gender, species, image} = character;
    return (
        <div>
            <ul>
                <li>id: {id}</li>
                <li>name: {name}</li>
                <li>status: {status}</li>
                <li>species: {species}</li>
                <li>gender: {gender}</li>
            </ul>
            <img src={image} alt={name}/>
        </div>
    );
};

export {Character};