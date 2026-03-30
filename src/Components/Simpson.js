const Simpson = ({simpson}) => {
    let {name, surname, img} = simpson;
    return (
        <div>
            <h1>{name} {surname}</h1>
            <img src={img} alt={name}/>
        </div>
    );
};

export {Simpson};