class DynamicArray {
    constructor() {
        this.array = new Array(1); //внутренний массив (хранилище данных)
        this.count = 0; // текущее количество реальных элементов
        this.size = 1; //размер нашего внутреннего массивы
        this.k = 2;  // коэффициент расширения (приращения)
    }

    //добавляем в конец массива
    add(data) {
        if (this.count === this.size) {
            this.growSize();
        }
        this.array[this.count] = data;
        this.count++;
    }

    //расширяем внутренний массив
    growSize() {
        // расширение массива
        let temp = new Array(this.size * this.k);
        for (let i = 0; i < this.size; i++) {
            temp[i] = this.array[i];      //перекопировали массив
        }
        this.array = temp;                // создали новую ссылку
        this.size = this.size * this.k;     // увеличили размер
    }

    // Удаляет по индексу
    removeAt(index) {
        if (index < 0 || index >= this.count) {
            throw new Error("Индекс вне диапазона");
        }
        
        // Сдвигаем все элементы после удаляемого на одну позицию влево
        for (let i = index; i < this.count - 1; i++) {
            this.array[i] = this.array[i + 1];
        }
        
        // Очищаем последний элемент и уменьшаем счетчик
        this.array[this.count - 1] = undefined;
        this.count--;
    }

    // Удаляет все элементы
    clean() {
        this.array = new Array(1);
        this.count = 0;
        this.size = 1;
    }

    // Проверяет существует ли элемент
    contains(data) {
        for (let i = 0; i < this.count; i++) {
            if (this.array[i] === data) {
                return true;
            }
        }
        return false;
    }

    // Проверяет, пуст ли массив
    isEmpty() {
        return this.count === 0;
    }

         // Вставка по индексу
    addAt(index, data) {
        if (index < 0 || index > this.count) {
            throw new Error("Индекс вне диапазона");
        }
        
        // Проверяем, нужно ли увеличить массив
        if (this.count === this.size) {
            this.growSize();
        }
        
        // Сдвигаем все элементы начиная с index вправо
        for (let i = this.count; i > index; i--) {
            this.array[i] = this.array[i - 1];
        }
        
        // Вставляем новый элемент
        this.array[index] = data;
        this.count++;
    }

    // Вставка в начало массива
    addFirst(data) {
        this.addAt(0, data);
    }

    // Удаляет первый элемент массива
    removeFirst() {
        if (this.count === 0) {
            throw new Error("Массив пустой");
        }
        this.removeAt(0);
    }

}

let da = new DynamicArray();
da.add(22);
da.add(33);
da.add(44);
da.add(55);
da.add(66);

console.log("Элементы DynamicArray:")   // вывести элементы массива
for (let i = 0; i < da.count; i++) {
    console.log(da.array[i] + " ");
}

da.removeAt(2);
console.log("Элементы DynamicArray после удаления по индексу 2:");
for (let i = 0; i < da.count; i++) {
    console.log(da.array[i] + " ");
}

// da.clean();
console.log("Элементы DynamicArray после удаления всех элементов:");
for (let i = 0; i < da.count; i++) {
    console.log(da.array[i] + " ");
}

console.log(da.contains(53));
console.log(da.isEmpty());

da.addAt(1, 14);
console.log("Элементы DynamicArray после вставки поиндексу:");
for (let i = 0; i < da.count; i++) {
    console.log(da.array[i] + " ");
}

da.addFirst(35);
console.log("Элементы DynamicArray после вставки в начало:");
for (let i = 0; i < da.count; i++) {
    console.log(da.array[i] + " ");
}

da.removeFirst(); 
console.log("Элементы DynamicArray после удаления первого элемента:");
for (let i = 0; i < da.count; i++) {
    console.log(da.array[i] + " ");
}
