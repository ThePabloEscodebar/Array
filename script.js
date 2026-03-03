/* Создание массива, в основном хранят данные отного типа */
const arr = [
    'Привет',
    100,
    true,
    () => console.log('=)'),
    {name: 'Pavel'},
    [1,2,3,4,5],
]

const names = ['Pavel', 'Mihail', 'Vasiliy']
const ages = [25, 30, 32]
const permissions = [true, false, false, false, true]

console.log('arr:', arr)

console.log(arr[4]['name']) /* обращение по индексу и объекту внутри массива */

arr[3]() /* обращение к массиву */

console.log(arr[5][0]) /* обращение к массиву в массиве */


const matrix = [ /* матрица массивов */
    [1, 2, 3],
    [4, 5, 6],
    [7, 8, 9],
]

console.log(matrix[1, 0])


/* Изменение элемента массива */

const arr1 = [
    'Привет',
    100,
    true,
]

console.log('arr1 before:', arr1)

arr1 [0] = 'Пока'
arr1 [1] = 200
arr1 [2] = false
arr1 [3] = 1000 /* если объекта не было ранее, создает новый объект массива
если массив задать с промежутком [100], не заданные объекты будут заполнены empty*/

console.log('arr1 after:', arr1)

console.log(arr[arr.length-1]) /* узнать значение последнего элемента */
console.log(arr.at(-1)) /* современный аналог */


/* Базовые методы - push вставка в конец массива, unshift вставка в начало массива
pop удаляет последний элемент, shift удаляет первый элемент */


const letters = ['A', 'B' , 'G']

console.log('letters before:', letters)

letters.push('V', 'K') /* добавление объекта в конец массива */
letters.unshift('C', 'Y') /* добавление объекта в начало массива, очень ресурсозатратный метод */

letters.pop() /* удаляет последний элемент, можно выводить удаленный элемент и отдавать его */
letters.shift() /* удаляет первый элемент, можно выводить удаленный элемент и отдавать его */

console.log('letters after:', letters)


/* Метод приведения массива к строке toString */


const arr2 = ['Privet', 100, true]

console.log(arr2.toString()) 

console.log(arr2.join()) /* как и toString, только разделяет все элементы ',' */

const message = 'Один, два, три, четыре'

console.log(
    message.split(', ').join(', ') /* разделяем и делаем массив по ', ', делаем строчным значением
    с разделением, используется при удалении или изменение массива, после выборки или перебора */
)


/* Копирование без внесения изменения в изначальный массив */

const arr3 = ['A', 'B' , 'G']
const arr4 = [...arr3] /* arr3.slice(0, 3), еще один метод записи, вырезая весь массив, перемещая в arr4 */

arr4[0] = '_'
console.log('arr3:', arr3)
console.log('arr4:', arr4)



/* Объединение массивов - concat */

const arr5 = ['A', 'B']
const arr6 = ['C', 'D']

const totalArr = [...arr5, ...arr6] /* копия всех значений в сущности */
const totalArr1 = arr5.concat(arr6) /* объединение массивов, неограниченное кол/во раз */

console.log(totalArr1)


/* массивы нельзя сравнивать напрямую, сравнение   */

const arr7 = ['A', 'B' , 'G']
const arr8 = ['A', 'B' , 'G']

const areArraysEqual = (array7, array8) => {
    if (array7.length !== array8.length){
        return false
    }
    for (let i = 0; i < array7.length; i++) {
        const value1 = array7[i]
        const value2 = array8[i]

        const areValuesArrays =  /* проверка на сущность, является ли она массивом */
        Array.isArray(value1) && Array.isArray(value2)

        if (areValuesArrays) {
            if(!areArraysEqual(value1, value2)){
                return false
            } else {
                continue
            }
        }

        if (value1 !== value2){
            return false
        }
    }

    return true
}

console.log(areArraysEqual(arr7, arr8))