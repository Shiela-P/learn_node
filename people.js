const people = ['pikachu', 'chikorita', 'charmander', 'eevee'];

const ages = [12, 9, 10, 9];

console.log(people);

// Here we are giving the export some properties. just saying people is the same thing as people:people (making a property named people and setting it to t5he value of the people variable. The property name and variabole name don't have to be the same, but if we do t this way we can do this noce little shorthand)
module.exports = {
    people,
    ages
}
