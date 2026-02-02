// << 1 Задача >>
export function getNegativeNumbers(arr) {
    if (arr.length === 0) {
        return []
    }
    const result = []
    for (let num of arr) {
        if (Math.sign(num) == -1) {
            result.push(num)
        }
    }
    return result
}

// console.log(getNegativeNumbers([1,2,3,-5,0,-2]))



// << 2 Задача >>

export function joinArray(arr, char) {
    if (arr.length === 0) {
        return ''
    }
    const result = []
    for (let item of arr) {
        result.push(item)
    }
    return result.join(char)
}
// console.log(joinArray(["banana",'apple']))


// << 3 Задача >>

export function sortArrayAscending(arr) {
    if (arr.length === 0) {
        return []
    }
    const result = arr.sort(
        (a, b) => {
            if (a < b) return -1;
            if (a > b) return 1;
            return 0

        })
    return result
}

// console.log(sortArrayAscending(['Джигурда','apple','banana']))


// << 4 Задача >>

export function getArrayAverage(arr) {
    let result = 0
    if (arr.length === 0) {
        return []
    }
    const arrLength = arr.length
    for (let item of arr) {
        result += item
    }
    return result / arrLength
}

// console.log(getArrayAverage([-10, 5, 0, -5, 10]))


// << 5 Задача >>

export function getNestedArrayLength(arr) {
    if (arr.length === 0) {
        return []
    }
    const result = []
    let numLength = 0
    
    for (let num of arr) {
        numLength = num.length 
        result.push(numLength)
}
return result
}

// console.log(getNestedArrayLength([[1, 2], [3, 4, 5], [6, 7, 8, 9]]))