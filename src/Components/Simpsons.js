import {Simpson} from "./Simpson";

const Simpsons = () => {
    const simpsonsArray= [
        {
            id: 1,
            name: 'Bart',
            surname: 'Simpson',
            img: 'https://upload.wikimedia.org/wikipedia/uk/a/aa/Bart_simpson.png'
        },
        {
            id: 2,
            name: 'Homer',
            surname: 'Simpson',
            img: 'http://upload.wikimedia.org/wikipedia/en/0/02/Homer_Simpson_2006.png'
        },
        {
            id: 3,
            name: 'Marge',
            surname: 'Simpson',
            img: 'https://upload.wikimedia.org/wikipedia/ru/0/0b/Marge_Simpson.png'
        },
        {
            id: 4,
            name: 'Lisa',
            surname: 'Simpson',
            img: 'https://upload.wikimedia.org/wikipedia/ru/e/ec/Lisa_Simpson.png'
        },
        {
            id: 5,
            name: 'Maggie',
            surname: 'Simpson',
            img: 'https://upload.wikimedia.org/wikipedia/ru/9/9d/Maggie_Simpson.png'
        },
    ];
    return (
        <div className={'divSimpsons'}>
            {simpsonsArray.map(simpson=> <Simpson simpson={simpson} key={simpson.id}/>)}
        </div>
    );
};

export {Simpsons};