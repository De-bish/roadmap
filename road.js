function createGreeting(firstName,lastName,timeofDay){
    const name=formatName(firstName,lastName);
    const greeting=getGreeting(timeofDay);

    return `${greeting}, ${name}!`;
}

function formatName(firstName,lastName){
    return`${firstName} ${lastName}`
}

function getGreeting(timeofDay){
    return `Good ${timeofDay}`
}
console.log(createGreeting('Ava', 'stone','morning'));
console.log(createGreeting('Noah','Kim','evening'));
console.log(createGreeting('Mina','Patel','afternoon'));