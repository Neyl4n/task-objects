export function personUpdate(data) {
    const person = { ...data };

    if (person.gender === 'female') {
        delete person.age;
    } else if (person.gender === 'male') {
        if (!person.income) {
            person.income = 100000;
        }
    }

    return person;
}

export function objectFieldsList(obj1, obj2, obj3) {
    const fields = new Set([
        ...Object.keys(obj1),
        ...Object.keys(obj2),
        ...Object.keys(obj3),
    ]);
    return Array.from(fields).sort();
}

export function objectClone(obj, count) {
    const clones = [];
    for (let i = 0; i < count; i++) {
        const clone = JSON.parse(JSON.stringify(obj));
        clone.id = i;
        clones.push(clone);
    }
    return clones;
}
