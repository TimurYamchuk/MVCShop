function buyCartClick() {
$.ajax({
url: "/Cart/BuyCart",
type: "POST",
success: function (data) {

```
        if (data.success === true) {
            alert(
                "Замовлення оформлено!\n" +
                "Товарів у кошику: " + data.count + "\n" +
                "Сума замовлення: " + data.total + " грн"
            );
        } else {
            alert("Операція не виконана, повторіть пізніше");
        }
    },
    error: function () {
        alert("Операція не виконана, повторіть пізніше");
    }
});
```

}
}