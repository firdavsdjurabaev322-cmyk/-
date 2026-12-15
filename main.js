if (name === "" || name === null) {
    name = "Гость";
}

let count = Number(prompt("Сколько блюд вы хотите заказать? От 1 до 5"));

if (count < 1 || count > 5 || isNaN(count)) {
    alert("Нужно число от 1 до 5");
} else {
    let total = 0;
    let accepted = 0;

    for (let i = 1; i <= count; i++) {
        let dish = Number(prompt("Выберите блюдо:\n1 - Пицца\n2 - Паста\n3 - Салат"));

        let price = 0;

        switch (dish) {
            case 1:
                price = 400;
                break;

            case 2:
                price = 350;
                break;

            case 3:
                price = 250;
                break;

            default:
                alert("Такого блюда нет");
                continue;
        }

        total = total + price;
        accepted++;
    }

    let card = confirm("Есть карта кафе?");

    let discount = card ? total * 0.1 : 0;
    total = total - discount;

    let gift = "";

    if (total < 1000 && card) {
        gift = " + Подарок: десерт";
    }

    alert(
        name + ", вы заказали " + accepted +
        " блюд. Итого к оплате: " + total + " сом" + gift
    );
}
